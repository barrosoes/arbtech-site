// Abertura: o time de agentes da Central de Atendimento. O Tech Lead no centro recebe o chamado,
// aciona os especialistas e o gate de segurança segura a mudança até a aprovação do visitante.
import {
  AdditiveBlending, CanvasTexture, CircleGeometry, Color, CylinderGeometry, DoubleSide, Group, InstancedMesh, Mesh,
  MeshBasicMaterial, MeshPhysicalMaterial, Object3D, PlaneGeometry, PointLight, Quaternion, RingGeometry,
  SphereGeometry, SRGBColorSpace, TorusGeometry, Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { aproximar, criarPalco } from './palco'

export type Fase = 'normal' | 'alerta' | 'investigando' | 'aguardando' | 'resolvido'
type Estado = 'ok' | 'ativo' | 'atencao' | 'feito'

const CIANO = '#17E6FB', AZUL = '#1396FB', AMBAR = '#FFB020', VERDE = '#3DDC97'
const COR: Record<Estado, string> = { ok: '#3E7FB8', ativo: CIANO, atencao: AMBAR, feito: VERDE }
const SELO: Record<Estado, string> = { ok: 'OK', ativo: 'ATIVO', atencao: 'ATENÇÃO', feito: 'OK' }

const HELENA = 1, MARCOS = 2, LINO = 4
const AGENTES = [
  { nome: 'Eduardo', papel: 'Arquitetura', lugar: new Vector3(-2.75, 0.75, -2.3) },
  { nome: 'Helena', papel: 'Cloud e infra', lugar: new Vector3(2.75, 0.75, -2.3) },
  { nome: 'Marcos', papel: 'DevOps e GitOps', lugar: new Vector3(-2.95, 0.65, 1.1) },
  { nome: 'Beatriz', papel: 'Backend e APIs', lugar: new Vector3(2.95, 0.65, 1.1) },
  { nome: 'Lino', papel: 'Segurança', lugar: new Vector3(0, 0.6, 3.1) },
]
const FONTE = '"Onest Variable", system-ui, sans-serif'

/** Placa com espessura e o texto pintado na frente. */
function criarPlaca(l: number, a: number) {
  const tela = document.createElement('canvas')
  tela.width = 640
  tela.height = Math.round((640 * a) / l)
  const c = tela.getContext('2d')!
  const textura = new CanvasTexture(tela)
  textura.colorSpace = SRGBColorSpace
  textura.anisotropy = 8
  const grupo = new Group()
  const corpo = new Mesh(
    new RoundedBoxGeometry(l, a, 0.16, 4, 0.075),
    new MeshPhysicalMaterial({ color: '#13254F', roughness: 0.3, metalness: 0.5, clearcoat: 1, clearcoatRoughness: 0.1 }),
  )
  const frente = new Mesh(new PlaneGeometry(l, a), new MeshBasicMaterial({ map: textura, transparent: true, toneMapped: false }))
  frente.position.z = 0.083
  grupo.add(corpo, frente)
  const pintar = (cor: string, desenho: (c: CanvasRenderingContext2D, w: number, h: number) => void) => {
    const { width: w, height: h } = tela
    c.clearRect(0, 0, w, h)
    c.beginPath(); c.roundRect(5, 5, w - 10, h - 10, 34)
    c.fillStyle = '#08122E'; c.fill()
    c.globalAlpha = 0.14; c.fillStyle = cor; c.fill(); c.globalAlpha = 1
    c.lineWidth = 7; c.strokeStyle = cor; c.stroke()
    c.textBaseline = 'middle'
    desenho(c, w, h)
    textura.needsUpdate = true
  }
  return { grupo, corpo, pintar }
}

function selo(c: CanvasRenderingContext2D, texto: string, cor: string, direita: number, y: number) {
  c.font = `700 34px ${FONTE}`
  const l = c.measureText(texto).width + 36
  c.beginPath(); c.roundRect(direita - l, y - 28, l, 56, 16)
  c.globalAlpha = 0.2; c.fillStyle = cor; c.fill(); c.globalAlpha = 1
  c.fillStyle = cor; c.textAlign = 'center'; c.fillText(texto, direita - l / 2, y + 2); c.textAlign = 'left'
}

/** Facho do radar: gradiente que gira sobre o piso. */
function pinturaDoRadar() {
  const tela = document.createElement('canvas')
  tela.width = tela.height = 512
  const c = tela.getContext('2d')!
  const g = c.createConicGradient(0, 256, 256)
  g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(0.17, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,0)')
  c.fillStyle = g
  c.fillRect(0, 0, 512, 512)
  return new CanvasTexture(tela)
}

export async function montarEquipe(canvas: HTMLCanvasElement) {
  // O texto das placas é pintado uma vez: espera a fonte do site para não sair com outra.
  await Promise.all([600, 700].map((p) => document.fonts.load(`${p} 40px "Onest Variable"`))).catch(() => {})

  const palco = criarPalco(canvas, { caixa: [4.95, 2.75], direcao: [0, 6.6, 10] })
  const grupo = new Group()
  palco.scene.add(grupo)
  const deitar = <T extends Mesh>(m: T, y = 0) => { m.rotation.x = -Math.PI / 2; m.position.y = y; grupo.add(m); return m }
  const brilho = (cor: string, opacity: number) =>
    new MeshBasicMaterial({ color: cor, transparent: true, opacity, toneMapped: false, depthWrite: false, side: DoubleSide })

  // Piso: órbitas, marcações e o radar.
  for (const [r, o] of [[1.75, 0.5], [2.6, 0.22], [3.45, 0.4]]) deitar(new Mesh(new TorusGeometry(r, 0.012, 6, 128), brilho(AZUL, o)))
  const marcas = new InstancedMesh(new PlaneGeometry(0.02, 0.13), brilho('#5CC2FF', 0.5), 72)
  const boneco = new Object3D()
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2
    boneco.position.set(Math.cos(a) * 3.62, 0, Math.sin(a) * 3.62)
    boneco.rotation.set(-Math.PI / 2, 0, -a + Math.PI / 2)
    boneco.updateMatrix(); marcas.setMatrixAt(i, boneco.matrix)
  }
  grupo.add(marcas)
  const matRadar = new MeshBasicMaterial({ map: pinturaDoRadar(), transparent: true, opacity: 0.5, blending: AdditiveBlending, depthWrite: false, toneMapped: false })
  const radar = deitar(new Mesh(new CircleGeometry(3.45, 64), matRadar), 0.01)
  const matOnda = brilho(VERDE, 0)
  const onda = deitar(new Mesh(new RingGeometry(0.86, 1, 96), matOnda), 0.03)

  // Centro: base metálica, esfera do Tech Lead e o aro que mostra a situação.
  const base = new Mesh(new CylinderGeometry(1.2, 1.36, 0.24, 72), new MeshPhysicalMaterial({ color: '#13254F', roughness: 0.28, metalness: 0.7, clearcoat: 1 }))
  base.position.y = 0.06
  const matEsfera = new MeshPhysicalMaterial({ color: '#1456D8', roughness: 0.5, metalness: 0.2, clearcoat: 0.45, clearcoatRoughness: 0.3, emissive: '#0A3CB0', emissiveIntensity: 0.45 })
  const esfera = new Mesh(new SphereGeometry(0.98, 64, 40), matEsfera)
  const centro = new Vector3(0, 1.12, 0)
  esfera.position.copy(centro)
  const matBorda = brilho(CIANO, 0.9)
  const borda = deitar(new Mesh(new TorusGeometry(1.24, 0.022, 8, 96), matBorda), 0.19)
  const matAro = brilho(CIANO, 0.9)
  const aro = new Mesh(new TorusGeometry(1.14, 0.02, 8, 96), matAro)
  aro.position.copy(centro)
  const luz = new PointLight(CIANO, 10, 7, 1.5)
  luz.position.set(0, 0.35, 2.3)
  grupo.add(base, esfera, borda, aro, luz)

  const telaNome = document.createElement('canvas')
  telaNome.width = 512; telaNome.height = 256
  const cn = telaNome.getContext('2d')!
  cn.textAlign = 'center'; cn.textBaseline = 'middle'; cn.fillStyle = '#fff'
  cn.shadowColor = 'rgba(4,14,60,.85)'; cn.shadowBlur = 22
  cn.font = `700 106px ${FONTE}`; cn.fillText('Ricardo', 256, 100)
  cn.font = `600 60px ${FONTE}`; cn.fillStyle = '#E3F0FF'; cn.fillText('Tech Lead', 256, 190)
  const texturaNome = new CanvasTexture(telaNome)
  texturaNome.colorSpace = SRGBColorSpace
  texturaNome.anisotropy = 8
  const nome = new Mesh(new PlaneGeometry(1.6, 0.8), new MeshBasicMaterial({ map: texturaNome, transparent: true, toneMapped: false, depthWrite: false }))
  grupo.add(nome)

  // Especialistas, cada um com o seu pé e a sua ligação com o centro.
  const agentes = AGENTES.map((a) => {
    const placa = criarPlaca(2.35, 0.98)
    const matLinha = brilho(AZUL, 0.5)
    const de = new Vector3(a.lugar.x, 0, a.lugar.z).setLength(1.3).setY(0.1)
    const ate = new Vector3(a.lugar.x, 0.1, a.lugar.z)
    const linha = new Mesh(new CylinderGeometry(0.018, 0.018, de.distanceTo(ate), 6), matLinha)
    linha.position.lerpVectors(de, ate, 0.5)
    linha.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), ate.clone().sub(de).normalize())
    const matPe = brilho(AZUL, 0.8)
    const pe = new Mesh(new TorusGeometry(0.3, 0.022, 8, 48), matPe)
    pe.rotation.x = -Math.PI / 2
    pe.position.copy(ate)
    grupo.add(placa.grupo, linha, pe)
    return { ...a, placa, matLinha, matPe, de, ate, realce: 0, cor: new Color(COR.ok), estado: '' as Estado | '' }
  })
  const pintarAgente = (a: (typeof agentes)[number], estado: Estado) => {
    if (a.estado === estado) return
    a.estado = estado
    const cor = COR[estado]
    a.placa.pintar(cor, (c, w, h) => {
      c.fillStyle = '#fff'; c.font = `700 80px ${FONTE}`; c.fillText(a.nome, 38, h * 0.36)
      c.fillStyle = '#BFD0EA'; c.font = `600 48px ${FONTE}`; c.fillText(a.papel, 38, h * 0.72)
      selo(c, SELO[estado], estado === 'ok' ? VERDE : cor, w - 30, h * 0.34)
    })
  }

  // Mensagens que correm pelas ligações.
  const POR_LINHA = 3
  const pulsos = new InstancedMesh(new SphereGeometry(0.075, 14, 10), new MeshBasicMaterial({ toneMapped: false }), agentes.length * POR_LINHA)
  pulsos.frustumCulled = false
  grupo.add(pulsos)

  // O chamado.
  const chamado = criarPlaca(2.3, 0.66)
  chamado.grupo.scale.setScalar(0.001)
  grupo.add(chamado.grupo)
  const pintarChamado = (feito: boolean) => chamado.pintar(feito ? VERDE : AMBAR, (c, w, h) => {
    c.fillStyle = feito ? VERDE : AMBAR
    c.beginPath(); c.arc(56, h / 2, 15, 0, Math.PI * 2); c.fill()
    c.fillStyle = '#fff'; c.font = `700 62px ${FONTE}`; c.textAlign = 'center'
    c.fillText(feito ? 'Resolvido' : 'pod/checkout', w / 2 + 26, h / 2 + 2); c.textAlign = 'left'
  })
  pintarChamado(false)

  let fase: Fase = 'normal'
  let desde = 0, agora = 0, giro = 0, vezChamado = 0, tensao = 0
  const cor = new Color(), alvoCor = new Color(), p = new Vector3(), inverso = new Quaternion(), olhar = new Quaternion()
  const casaChamado = new Vector3(0, 2.92, 0), foraChamado = new Vector3(0, 3.25, -0.4)
  chamado.grupo.position.copy(foraChamado)

  const estadoDe = (i: number, passou: number): Estado => {
    if (fase === 'investigando') return (i === HELENA && passou > 0.3) || (i === MARCOS && passou > 2.2) ? 'ativo' : 'ok'
    if (fase === 'aguardando') return i === LINO ? 'atencao' : 'ok'
    // A confirmação chega a cada um junto com a onda verde.
    if (fase === 'resolvido') return passou * 2.6 > AGENTES[i].lugar.length() - 0.9 || passou === 0 ? 'feito' : 'ok'
    return 'ok'
  }

  palco.iniciar(({ dt, t, px, py }) => {
    agora = t
    const passou = t - desde
    const pulso = 0.5 + 0.5 * Math.sin(t * 4)
    grupo.rotation.y = Math.sin(t * 0.35) * 0.07 + px * 0.12
    grupo.rotation.x = py * 0.05
    grupo.position.y = -0.55
    // Placas sempre de frente para quem vê, com um leve resto de inclinação.
    inverso.copy(grupo.quaternion).invert()
    olhar.copy(inverso).multiply(palco.camera.quaternion)

    const situacao = fase === 'alerta' || fase === 'aguardando' ? AMBAR : fase === 'resolvido' ? VERDE : CIANO
    alvoCor.set(situacao)
    matAro.color.lerp(alvoCor, 1 - Math.exp(-5 * dt))
    matBorda.color.copy(matAro.color)
    luz.color.copy(matAro.color)
    tensao = aproximar(tensao, fase === 'aguardando' || fase === 'alerta' ? 1 : 0, 4, dt)
    luz.intensity = 10 + tensao * pulso * 14
    aro.quaternion.copy(olhar)
    aro.scale.setScalar(1 + tensao * pulso * 0.07)

    // Enquanto espera a aprovação, o radar quase para: ninguém avança sozinho.
    giro += dt * (fase === 'aguardando' ? 0.25 : fase === 'investigando' ? 1.9 : 0.9)
    radar.rotation.z = -giro
    matRadar.color.copy(matAro.color)

    const k = fase === 'resolvido' ? passou / 2 : 1
    onda.scale.setScalar(0.9 + k * 4)
    matOnda.opacity = Math.max(0, 1 - k) * 0.8

    esfera.position.y = centro.y + Math.sin(t * 1.1) * 0.04
    aro.position.y = esfera.position.y
    nome.quaternion.copy(olhar)
    nome.position.copy(esfera.position).add(p.set(0, 0, 1.02).applyQuaternion(olhar))

    agentes.forEach((a, i) => {
      const estado = estadoDe(i, passou)
      pintarAgente(a, estado)
      const ativo = estado === 'ativo' || estado === 'atencao'
      a.realce = aproximar(a.realce, ativo ? 1 : 0, 4, dt)
      a.cor.lerp(alvoCor.set(COR[estado]), 1 - Math.exp(-5 * dt))
      a.matLinha.color.copy(a.cor); a.matLinha.opacity = 0.45 + a.realce * 0.5
      a.matPe.color.copy(a.cor)
      const g = a.placa.grupo
      g.position.copy(a.lugar)
      g.position.y += 0.12 + Math.sin(t * 0.9 + i * 1.7) * 0.05 + a.realce * 0.14
      g.quaternion.copy(olhar)
      g.scale.setScalar(1 + a.realce * 0.09)

      for (let j = 0; j < POR_LINHA; j++) {
        const n = i * POR_LINHA + j
        // Pedido que espera aprovação fica parado no meio do caminho, piscando.
        const preso = estado === 'atencao'
        const f = preso ? 0.35 + j * 0.15 : (t * (0.16 + a.realce * 0.4) + j / POR_LINHA + i * 0.21) % 1
        const visivel = preso || a.realce > 0.2 || j === 0
        // Ida nos ativos; nos demais, um sinal ocasional que volta ao centro.
        boneco.position.lerpVectors(a.de, a.ate, ativo ? f : 1 - f)
        boneco.rotation.set(0, 0, 0)
        boneco.scale.setScalar(visivel ? (preso ? 0.8 + pulso * 0.5 : Math.min(1, Math.sin(f * Math.PI) * 3) * (0.65 + a.realce * 0.5)) : 0)
        boneco.updateMatrix(); pulsos.setMatrixAt(n, boneco.matrix)
        pulsos.setColorAt(n, cor.copy(a.cor).lerp(alvoCor.set('#ffffff'), 0.35))
      }
    })
    pulsos.instanceMatrix.needsUpdate = true
    if (pulsos.instanceColor) pulsos.instanceColor.needsUpdate = true

    // O chamado chega no alerta, fica com o Tech Lead e sai quando está resolvido.
    const presente = fase !== 'normal' && !(fase === 'resolvido' && passou > 3)
    vezChamado = aproximar(vezChamado, presente ? 1 : 0, 3, dt)
    chamado.grupo.position.lerpVectors(foraChamado, casaChamado, vezChamado)
    chamado.grupo.position.y += Math.sin(t * 1.3) * 0.04
    chamado.grupo.quaternion.copy(olhar)
    chamado.grupo.scale.setScalar(Math.max(0.001, vezChamado * (1 + tensao * pulso * 0.035)))
    chamado.grupo.visible = vezChamado > 0.02
  })

  return {
    irPara(nova: Fase) {
      if (nova !== fase) {
        // Ao recomeçar, um chamado já resolvido volta a ser um alerta.
        if (nova === 'resolvido') pintarChamado(true)
        else if (nova === 'alerta' || nova === 'aguardando') pintarChamado(false)
      }
      fase = nova
      desde = agora
      palco.desenhar()
    },
  }
}
