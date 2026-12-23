// Base das cenas 3D: renderizador transparente, luz de estúdio, enquadramento e um laço que só
// roda com a cena visível. Quem pede menos movimento recebe quadros parados.
import {
  NeutralToneMapping, DirectionalLight, PerspectiveCamera, PMREMGenerator, Scene, WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export interface Quadro {
  /** Segundos desde o quadro anterior, limitado para não saltar ao voltar de outra aba. */
  dt: number
  /** Segundos de animação acumulados. */
  t: number
  /** Ponteiro suavizado, de -1 a 1 nos dois eixos. */
  px: number
  py: number
}

interface Opcoes {
  /** Raio do conteúdo, em unidades da cena, que precisa caber no quadro. */
  raio?: number
  /** Para conteúdo mais largo que alto: metade da largura e metade da altura que precisam caber. */
  caixa?: [number, number]
  /** De onde a câmera olha para a origem (só a direção importa). */
  direcao: [number, number, number]
}

export const menosMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Aproximação exponencial, igual em qualquer taxa de quadros. */
export const aproximar = (atual: number, alvo: number, ritmo: number, dt: number) =>
  atual + (alvo - atual) * (1 - Math.exp(-ritmo * dt))

export function criarPalco(canvas: HTMLCanvasElement, { raio = 1, caixa, direcao }: Opcoes) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.toneMapping = NeutralToneMapping
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))

  const scene = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  const sala = new RoomEnvironment()
  scene.environment = pmrem.fromScene(sala, 0.04).texture
  scene.environmentIntensity = 0.5
  sala.dispose()
  pmrem.dispose()

  const principal = new DirectionalLight('#cfe8ff', 1.5)
  principal.position.set(4, 8, 6)
  const contra = new DirectionalLight('#7E49FC', 5)
  contra.position.set(-7, 1, -5)
  scene.add(principal, contra)

  const camera = new PerspectiveCamera(28, 1, 0.1, 200)
  const parado = menosMovimento()
  let atualizar: (q: Quadro) => void = () => {}
  let visivel = false
  let pedido = 0
  let anterior = 0
  let t = 0
  let px = 0, py = 0, alvoX = 0, alvoY = 0

  const enquadrar = () => {
    const l = canvas.clientWidth, a = canvas.clientHeight
    if (!l || !a) return
    renderer.setSize(l, a, false)
    camera.aspect = l / a
    const meio = (camera.fov * Math.PI) / 360
    const menor = Math.min(meio, Math.atan(Math.tan(meio) * camera.aspect))
    const distancia = caixa
      ? Math.max(caixa[1], caixa[0] / camera.aspect) / Math.tan(meio)
      : raio / Math.sin(menor)
    camera.position.set(...direcao).setLength(distancia)
    camera.near = distancia / 50
    camera.far = distancia * 4
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
  }

  const quadro = (agora: number) => {
    pedido = requestAnimationFrame(quadro)
    const dt = Math.min((agora - anterior) / 1000, 0.05)
    anterior = agora
    t += dt
    px = aproximar(px, alvoX, 4, dt)
    py = aproximar(py, alvoY, 4, dt)
    atualizar({ dt, t, px, py })
    renderer.render(scene, camera)
  }

  /** Quadro único com tudo já assentado, para quem pede menos movimento. */
  const desenhar = () => {
    if (!parado) return
    atualizar({ dt: 100, t: 2, px: 0, py: 0 })
    renderer.render(scene, camera)
  }

  const conferir = () => {
    const rodar = visivel && !document.hidden && !parado
    if (rodar && !pedido) { anterior = performance.now(); pedido = requestAnimationFrame(quadro) }
    if (!rodar && pedido) { cancelAnimationFrame(pedido); pedido = 0 }
  }

  const iniciar = (fn: (q: Quadro) => void) => {
    atualizar = fn
    new ResizeObserver(() => {
      enquadrar()
      if (parado) desenhar()
      else if (canvas.clientWidth) renderer.render(scene, camera)
    }).observe(canvas)
    new IntersectionObserver(([e]) => { visivel = e.isIntersecting; conferir() }).observe(canvas)
    document.addEventListener('visibilitychange', conferir)
    if (matchMedia('(hover: hover)').matches && !parado) {
      addEventListener('pointermove', (e) => {
        alvoX = (e.clientX / innerWidth) * 2 - 1
        alvoY = (e.clientY / innerHeight) * 2 - 1
      }, { passive: true })
    }
    canvas.addEventListener('webglcontextlost', () => canvas.classList.remove('pronta'))
    canvas.addEventListener('webglcontextrestored', () => canvas.classList.add('pronta'))
    canvas.classList.add('pronta')
  }

  return { scene, camera, iniciar, desenhar }
}
