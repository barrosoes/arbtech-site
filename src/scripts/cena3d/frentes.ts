// Seis frentes: os mesmos 64 cubos se reorganizam em uma forma para cada serviço.
import { Color, Group, InstancedMesh, MeshPhysicalMaterial, Object3D, Vector3 } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { aproximar, criarPalco } from './palco'

const N = 64
const C = {
  ciano: new Color('#0C9DC4'), azul: new Color('#0B57B4'), roxo: new Color('#5A2FCB'),
  apagado: new Color('#2A3A60'), ambar: new Color('#FF9D0A'), verde: new Color('#22A873'),
}

interface Peca { p: Vector3; s: Vector3; cor: Color; giro: number }
type Forma = (i: number, t: number, o: Peca) => void

// Cloud e migração: o bloco antigo, apertado e apagado, sai aos poucos para um espaço aberto e alto.
const migracao: Forma = (i, t, o) => {
  if (i < 24) {
    o.p.set(-2.9 + (i % 3) * 0.52, -1.7 + Math.floor(i / 6) * 0.52, (Math.floor(i / 3) % 2) * 0.52 - 0.26)
    o.s.setScalar(0.48); o.cor.copy(C.apagado)
  } else if (i < 37) {
    const k = ((i - 24) / 13 + t * 0.07) % 1
    o.p.set(-2.1 + k * 3.9, -0.3 + k * 1.1 + Math.sin(k * Math.PI) * 1.5, Math.sin(k * 6) * 0.25)
    // Some nas pontas para o recomeço do percurso não aparecer.
    o.s.setScalar(0.4 * Math.min(1, Math.sin(k * Math.PI) * 4)); o.giro = k * 5
    o.cor.copy(C.apagado).lerp(C.ciano, k)
  } else {
    const j = i - 37
    o.p.set(1.2 + (j % 3) * 0.85, -0.5 + Math.floor(j / 9) * 0.85, (Math.floor(j / 3) % 3) * 0.85 - 0.85)
    o.s.setScalar(0.56); o.cor.copy(C.ciano).lerp(C.azul, (j % 9) / 9)
  }
}

// Kubernetes e GitOps: roda de sete lados. Um centro, sete raios de quatro, borda de sete por cinco.
const roda: Forma = (i, t, o) => {
  const giro = t * 0.12
  const ponto = (k: number, r: number) => {
    const a = giro + (k * Math.PI * 2) / 7 + Math.PI / 2
    return new Vector3(Math.cos(a) * r, Math.sin(a) * r, 0)
  }
  if (i === 0) { o.s.setScalar(0.95); o.giro = giro; o.cor.copy(C.ciano); return }
  if (i < 29) {
    const j = i - 1
    o.p.copy(ponto(j % 7, 0.85 + Math.floor(j / 7) * 0.43)); o.s.setScalar(0.27); o.cor.copy(C.azul)
    return
  }
  const j = i - 29
  const lado = Math.floor(j / 5)
  o.p.copy(ponto(lado, 2.65)).lerp(ponto(lado + 1, 2.65), (j % 5) / 5)
  o.s.setScalar(j % 5 ? 0.36 : 0.58)
  o.cor.copy(j % 5 ? C.azul : C.roxo)
}

// CI/CD: as mudanças atravessam quatro portões em fila e saem verdes do último.
const esteira: Forma = (i, t, o) => {
  if (i < 48) {
    const portao = Math.floor(i / 12), j = i % 12
    const l = Math.floor(j / 3), k = (j % 3) - 1.5
    const [y, z] = [[k, -1.5], [1.5, k], [-k, 1.5], [-1.5, -k]][l]
    o.p.set(-2.4 + portao * 1.6, y * 0.72, z * 0.72)
    o.s.setScalar(0.42); o.cor.copy(C.azul).lerp(C.roxo, portao / 3)
    return
  }
  const k = ((i - 48) / 16 + t * 0.06) % 1
  o.p.set(-3.6 + k * 7.2, 0, 0)
  o.s.setScalar(0.34 * Math.min(1, Math.sin(k * Math.PI) * 5))
  o.cor.copy(k > 0.84 ? C.verde : C.ciano)
}

// Observabilidade: métricas em movimento, com um pico que chama atenção.
const metricas: Forma = (i, t, o) => {
  const x = i % 8, z = Math.floor(i / 8)
  const pico = x === 5 && z === 5
  const h = pico ? 3 + Math.sin(t * 2.4) * 0.25 : 0.5 + (Math.sin(x * 0.8 + t) + Math.cos(z * 0.7 + t * 0.8) + 2) * 0.4
  o.p.set((x - 3.5) * 0.6, h / 2 - 1.3, (z - 3.5) * 0.6)
  o.s.set(0.46, h, 0.46)
  if (pico) o.cor.copy(C.ambar)
  else o.cor.copy(C.roxo).lerp(C.ciano, Math.min(1, h / 2.1))
}

// DevSecOps: casca de 56 cubos ao redor de um núcleo de 8, que é o que se protege.
const ORDEM = (() => {
  const nucleo: Vector3[] = [], casca: Vector3[] = []
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) {
    const p = new Vector3(x - 1.5, y - 1.5, z - 1.5)
    const dentro = Math.max(Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)) < 1
    ;(dentro ? nucleo : casca).push(p)
  }
  return [...nucleo, ...casca]
})()
const casca: Forma = (i, t, o) => {
  const nucleo = i < 8
  o.p.copy(ORDEM[i]).multiplyScalar(nucleo ? 0.62 : 1.06 + Math.sin(t * 0.9) * 0.07)
  o.s.setScalar(nucleo ? 0.58 : 0.5)
  o.cor.copy(nucleo ? C.verde : C.azul)
  if (!nucleo) o.cor.lerp(C.roxo, (1.5 - ORDEM[i].y) / 3)
}

// Agentes de IA: sete equipes ao redor de quem decide.
const equipe: Forma = (i, t, o) => {
  if (i === 0) { o.s.setScalar(1.15); o.giro = t * 0.3; o.cor.copy(C.ambar); return }
  const j = i - 1, grupo = Math.floor(j / 9), k = j % 9
  const a = (grupo / 7) * Math.PI * 2 + t * 0.16
  o.p.set(
    Math.cos(a) * 2.5 + ((k % 3) - 1) * 0.36,
    Math.sin(a * 2 + t * 0.5) * 0.35 + (Math.floor(k / 3) - 1) * 0.36,
    Math.sin(a) * 2.5,
  )
  o.s.setScalar(0.31)
  o.cor.copy(grupo % 2 ? C.azul : C.ciano)
  if (grupo % 3 === 2) o.cor.copy(C.roxo)
}

const FORMAS: { forma: Forma; giro: number }[] = [
  { forma: migracao, giro: -0.2 }, { forma: roda, giro: -0.4 }, { forma: esteira, giro: -0.6 },
  { forma: metricas, giro: -0.65 }, { forma: casca, giro: -0.6 }, { forma: equipe, giro: 0 },
]

export function montarFrentes(canvas: HTMLCanvasElement) {
  const palco = criarPalco(canvas, { raio: 3.35, direcao: [0, 4, 10] })
  const grupo = new Group()
  palco.scene.add(grupo)
  const malha = new InstancedMesh(
    new RoundedBoxGeometry(1, 1, 1, 3, 0.11),
    new MeshPhysicalMaterial({ roughness: 0.32, metalness: 0.45, clearcoat: 1, clearcoatRoughness: 0.08 }), N,
  )
  malha.frustumCulled = false
  grupo.add(malha)

  const nova = (): Peca => ({ p: new Vector3(), s: new Vector3(), cor: new Color(), giro: 0 })
  const pecas = Array.from({ length: N }, nova)
  const alvo = nova()
  const boneco = new Object3D()
  let atual = 0
  let mistura = 1

  palco.iniciar(({ dt, t, px, py }) => {
    const { forma, giro } = FORMAS[atual]
    // Logo após a troca os cubos viajam devagar; depois acompanham a forma de perto.
    mistura = Math.min(1, mistura + dt / 1.8)
    grupo.rotation.y = aproximar(grupo.rotation.y, giro + Math.sin(t * 0.3) * 0.12 + px * 0.2, 3, dt)
    grupo.rotation.x = py * 0.08
    pecas.forEach((o, i) => {
      alvo.p.set(0, 0, 0); alvo.giro = 0
      forma(i, t, alvo)
      const ritmo = 2.2 + (i % 8) * 0.35 + mistura ** 3 * 22
      const k = 1 - Math.exp(-ritmo * dt)
      // Peça que recomeça o percurso está com escala zero: vai direto, sem cruzar a cena.
      if (mistura === 1 && o.p.distanceToSquared(alvo.p) > 4) o.p.copy(alvo.p)
      else o.p.lerp(alvo.p, k)
      o.s.lerp(alvo.s, k); o.cor.lerp(alvo.cor, k)
      o.giro += (alvo.giro - o.giro) * k
      boneco.position.copy(o.p); boneco.scale.copy(o.s)
      boneco.rotation.set(o.giro * 0.4, o.giro, 0)
      boneco.updateMatrix()
      malha.setMatrixAt(i, boneco.matrix)
      malha.setColorAt(i, o.cor)
    })
    malha.instanceMatrix.needsUpdate = true
    if (malha.instanceColor) malha.instanceColor.needsUpdate = true
  })

  return {
    mostrar(i: number) {
      if (i === atual || !FORMAS[i]) return
      atual = i
      mistura = 0
      palco.desenhar()
    },
  }
}
