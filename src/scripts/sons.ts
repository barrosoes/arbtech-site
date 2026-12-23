// Sons da abertura, recortados do vídeo da Central de Atendimento (scripts/recortar-sons.sh).
// Só existem depois que o visitante liga: antes disso nada é baixado nem tocado.
import type { Fase } from './cena3d/equipe'

type Nome = 'fundo' | 'transicao' | 'bipe' | 'aprovado'
const NOMES: Nome[] = ['fundo', 'transicao', 'bipe', 'aprovado']

// Momento (em segundos dentro da fase), som e volume. Na investigação, os bipes acompanham
// a hora em que a Helena e o Marcos são acionados na cena.
const ROTEIRO: Record<Fase, [number, Nome, number][]> = {
  normal: [],
  alerta: [[0, 'transicao', 1.6], [0.5, 'bipe', 3], [0.72, 'bipe', 3]],
  investigando: [[0, 'transicao', 1.2], [0.3, 'bipe', 2.4], [2.2, 'bipe', 2.4]],
  aguardando: [[0, 'transicao', 1.4], [0.6, 'bipe', 3]],
  resolvido: [[0, 'aprovado', 0.75], [0.1, 'transicao', 1]],
}
// O fundo baixa enquanto o plano espera a decisão e volta quando ela vem.
const FUNDO: Record<Fase, number> = { normal: 0.26, alerta: 0.26, investigando: 0.3, aguardando: 0.13, resolvido: 0.26 }

export function criarSons() {
  let ctx: AudioContext | undefined
  let geral: GainNode, fundo: GainNode
  let sons: Record<Nome, AudioBuffer> | undefined
  let tocando: AudioBufferSourceNode[] = []
  let ligado = false
  let visivel = true
  let fase: Fase = 'normal'

  const preparar = async () => {
    ctx = new AudioContext()
    // Dentro do clique, senão o Safari mantém o áudio bloqueado.
    ctx.resume()
    geral = ctx.createGain()
    geral.gain.value = 0
    fundo = ctx.createGain()
    fundo.gain.value = FUNDO[fase]
    fundo.connect(geral).connect(ctx.destination)
    const lidos = await Promise.all(NOMES.map(async (n) => {
      const r = await fetch(`/sons/${n}.mp3`)
      if (!r.ok) throw new Error(`som ${n}: ${r.status}`)
      return [n, await ctx!.decodeAudioData(await r.arrayBuffer())] as const
    }))
    sons = Object.fromEntries(lidos) as Record<Nome, AudioBuffer>
    const laco = ctx.createBufferSource()
    laco.buffer = sons.fundo
    laco.loop = true
    laco.loopStart = 1
    laco.loopEnd = 7.4
    laco.connect(fundo)
    laco.start()
  }

  const calar = () => { tocando.forEach((s) => s.stop()); tocando = [] }

  const tocar = (lista: [number, Nome, number][]) => {
    if (!ctx || !sons || !ligado) return
    for (const [quando, nome, volume] of lista) {
      const s = ctx.createBufferSource(), g = ctx.createGain()
      s.buffer = sons[nome]
      g.gain.value = volume
      s.connect(g).connect(geral)
      s.start(ctx.currentTime + quando)
      s.onended = () => { tocando = tocando.filter((x) => x !== s) }
      tocando.push(s)
    }
  }

  // Fora da tela, em outra aba ou desligado: o áudio para de verdade.
  const conferir = () => {
    if (!ctx || !sons) return
    const soar = ligado && visivel && !document.hidden
    geral.gain.cancelScheduledValues(ctx.currentTime)
    geral.gain.setTargetAtTime(soar ? 0.8 : 0, ctx.currentTime, soar ? 0.25 : 0.06)
    if (soar) ctx.resume()
    else {
      calar()
      setTimeout(() => { if (!(ligado && visivel && !document.hidden)) ctx!.suspend() }, 350)
    }
  }
  document.addEventListener('visibilitychange', conferir)

  return {
    /** Liga ou desliga. Rejeita se os sons não puderem ser carregados. */
    async alternar(novo: boolean) {
      ligado = novo
      if (novo && !ctx) {
        try { await preparar() } catch (e) { ligado = false; ctx = undefined; throw e }
      }
      conferir()
      // Um bipe confirma que o som está ligado.
      if (ligado) tocar([[0.05, 'bipe', 2.4]])
    },
    irPara(nova: Fase) {
      fase = nova
      if (!ctx || !sons) return
      calar()
      fundo.gain.setTargetAtTime(FUNDO[nova], ctx.currentTime, 0.4)
      if (visivel && !document.hidden) tocar(ROTEIRO[nova])
    },
    naTela(v: boolean) { visivel = v; conferir() },
  }
}
