// Abertura: um cluster de 64 cargas. Uma falha, o agente entra para investigar, o bloco abre,
// a carga com problema sai e fica esperando. Só volta ao lugar depois da aprovação.
import {
  Color, Group, InstancedMesh, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, Object3D,
  PointLight, SphereGeometry, TorusGeometry, Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { aproximar, criarPalco } from './palco'

export type Fase = 'normal' | 'alerta' | 'investigando' | 'aguardando' | 'resolvido'

const ALVOS: Record<Fase, { abrir: number; sair: number; anel: number; agente: number }> = {
  normal: { abrir: 0, sair: 0, anel: 0, agente: 0 },
  alerta: { abrir: 0.12, sair: 0, anel: 0, agente: 0 },
  investigando: { abrir: 0.44, sair: 0.15, anel: 0, agente: 1 },
  aguardando: { abrir: 0.3, sair: 1, anel: 1, agente: 1 },
  resolvido: { abrir: 0, sair: 0, anel: 0, agente: 0 },
}

const CIANO = new Color('#17E6FB'), AZUL = new Color('#1396FB'), ROXO = new Color('#7E49FC')
const AMBAR = new Color('#FF9D0A'), VERDE = new Color('#3DDC97')
const LADO = 4

export function montarCluster(canvas: HTMLCanvasElement) {
  const palco = criarPalco(canvas, { raio: 4.45, direcao: [0, 3.4, 10] })
  const grupo = new Group()
  palco.scene.add(grupo)

  const caixa = new RoundedBoxGeometry(0.8, 0.8, 0.8, 4, 0.1)
  const cargas: { casa: Vector3; cor: Color }[] = []
  const falhaCasa = new Vector3(0.5, 0.5, 0.5)
  for (let x = 0; x < LADO; x++) for (let y = 0; y < LADO; y++) for (let z = 0; z < LADO; z++) {
    const casa = new Vector3(x - 1.5, y - 1.5, z - 1.5)
    if (casa.equals(falhaCasa)) continue
    // Gradiente da marca na diagonal: ciano no alto, roxo na base.
    const g = (casa.x - casa.z - casa.y * 2 + 6) / 12
    const cor = g < 0.45 ? CIANO.clone().lerp(AZUL, g / 0.45) : AZUL.clone().lerp(ROXO, (g - 0.45) / 0.55)
    cargas.push({ casa, cor: cor.multiplyScalar(0.58) })
  }
  const malha = new InstancedMesh(caixa, new MeshPhysicalMaterial({ roughness: 0.32, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.08 }), cargas.length)
  malha.frustumCulled = false
  grupo.add(malha)

  const matFalha = new MeshStandardMaterial({ roughness: 0.3, metalness: 0.1 })
  const falha = new Mesh(caixa, matFalha)
  const luzFalha = new PointLight(AMBAR, 0, 6, 1.6)
  const matAnel = new MeshBasicMaterial({ transparent: true, toneMapped: false, depthWrite: false })
  const anel = new Mesh(new TorusGeometry(0.92, 0.018, 8, 72), matAnel)
  grupo.add(falha, luzFalha, anel)

  const agente = new Mesh(new SphereGeometry(0.1, 20, 14), new MeshBasicMaterial({ color: '#C9FBFF', toneMapped: false }))
  const luzAgente = new PointLight(CIANO, 0, 5, 1.4)
  grupo.add(agente, luzAgente)

  let fase: Fase = 'normal'
  let desde = 0
  let agora = 0
  const v = { ...ALVOS.normal, problema: 0 }
  const boneco = new Object3D()
  const cor = new Color(), corFalha = new Color(), p = new Vector3(), rumo = new Vector3(), alvo = new Vector3()
  const saida = new Vector3(1.75, 0.95, 1.75)

  palco.iniciar(({ dt, t, px, py }) => {
    agora = t
    const a = ALVOS[fase]
    v.abrir = aproximar(v.abrir, a.abrir, 2.6, dt)
    v.sair = aproximar(v.sair, a.sair, 2.4, dt)
    v.anel = aproximar(v.anel, a.anel, 4, dt)
    v.agente = aproximar(v.agente, a.agente, 2.4, dt)
    v.problema = aproximar(v.problema, fase === 'normal' || fase === 'resolvido' ? 0 : 1, 5, dt)
    const passou = t - desde

    grupo.rotation.y = -Math.PI / 4 + Math.sin(t * 0.22) * 0.2 + px * 0.16
    grupo.rotation.x = py * 0.07
    grupo.position.y = 0.15 + Math.sin(t * 0.7) * 0.05

    falha.position.copy(falhaCasa).multiplyScalar(1 + v.abrir * 0.5).addScaledVector(saida, v.sair)

    cargas.forEach(({ casa, cor: base }, i) => {
      p.copy(casa).multiplyScalar(1 + v.abrir * 0.5)
      // As vizinhas dão passagem para a carga que sai.
      rumo.copy(p).sub(falha.position)
      const d = rumo.length() || 1
      p.addScaledVector(rumo, (v.sair * Math.exp(-d * d * 0.55) * 0.9) / d)
      boneco.position.copy(p)
      cor.copy(base)
      // Depois da aprovação, uma onda verde confirma a saúde do cluster a partir do conserto.
      if (fase === 'resolvido' && passou < 4) {
        const onda = Math.exp(-((casa.distanceTo(falhaCasa) - (passou - 0.7) * 2.4) ** 2) * 2.5)
        cor.lerp(VERDE, onda * 0.9)
        boneco.scale.setScalar(1 + onda * 0.12)
      } else boneco.scale.setScalar(1)
      boneco.updateMatrix()
      malha.setMatrixAt(i, boneco.matrix)
      malha.setColorAt(i, cor)
    })
    malha.instanceMatrix.needsUpdate = true
    if (malha.instanceColor) malha.instanceColor.needsUpdate = true

    const pulso = 0.5 + 0.5 * Math.sin(t * 4)
    const curando = fase === 'resolvido' ? Math.max(0, 1 - passou / 2.6) : 0
    corFalha.copy(AZUL).multiplyScalar(0.58).lerp(AMBAR, v.problema).lerp(VERDE, curando)
    matFalha.color.copy(corFalha)
    matFalha.emissive.copy(corFalha)
    matFalha.emissiveIntensity = v.problema * (0.35 + pulso * 0.3) + curando * 0.4
    luzFalha.color.copy(curando ? VERDE : AMBAR)
    luzFalha.intensity = v.problema * (9 + pulso * 7) + curando * 14
    luzFalha.position.copy(falha.position)

    anel.position.copy(falha.position)
    anel.quaternion.copy(grupo.quaternion).invert().multiply(palco.camera.quaternion)
    anel.scale.setScalar(curando ? 1 + passou * 1.6 : 1.25 - v.anel * 0.25 + pulso * 0.04)
    matAnel.color.copy(curando ? VERDE : AMBAR)
    matAnel.opacity = v.anel
    anel.visible = v.anel > 0.01

    // O agente percorre as cargas por dentro e depois para ao lado do problema.
    alvo.set(Math.cos(t * 1.7) * 2.1, Math.sin(t * 2.3) * 1.5, Math.sin(t * 1.7) * 2.1)
    if (fase === 'aguardando') alvo.copy(falha.position).add(rumo.set(Math.cos(t) * 0.75, 0.75, Math.sin(t) * 0.75))
    agente.position.lerp(alvo, 1 - Math.exp(-3.5 * dt))
    luzAgente.position.copy(agente.position)
    agente.scale.setScalar(Math.max(v.agente, 0.001))
    luzAgente.intensity = v.agente * 14
  })

  return {
    irPara(nova: Fase) {
      fase = nova
      desde = agora
      palco.desenhar()
    },
  }
}
