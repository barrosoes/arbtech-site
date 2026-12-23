// Chamada final: o "A" da marca com volume, nas mesmas cores e no mesmo contorno do icone.svg.
import { CanvasTexture, ExtrudeGeometry, Group, Mesh, MeshPhysicalMaterial, Path, Shape, SRGBColorSpace, type Vector2 } from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js'
import { CONTORNO } from './contorno-da-marca'
import { criarPalco } from './palco'

// icone.svg: viewBox 156 163.5 303 303; o traço usa escala 0,0125 e altura 630.
const ESCALA = 0.0125, ALTURA = 630, X0 = 156, Y0 = 163.5, LADO = 303
const CENTRO_X = 308, CENTRO_Y = 314

function pintura() {
  const tela = document.createElement('canvas')
  tela.width = tela.height = 1024
  const c = tela.getContext('2d')!
  c.scale(1024 / LADO, 1024 / LADO)
  c.translate(-X0, -Y0)
  const faixa = (pontos: [number, number][], eixo: [number, number, number, number], cores: [number, string][]) => {
    const g = c.createLinearGradient(...eixo)
    cores.forEach(([k, cor]) => g.addColorStop(k, cor))
    c.fillStyle = g
    c.beginPath()
    pontos.forEach(([x, y]) => c.lineTo(x, y))
    c.fill()
  }
  faixa([[X0, Y0], [X0 + LADO, Y0], [X0 + LADO, Y0 + LADO], [X0, Y0 + LADO]], [0, 228, 0, 395],
    [[0, '#101A6E'], [0.25, '#1B1B99'], [0.5, '#432DDA'], [0.8, '#7E49FC'], [1, '#8850FC']])
  faixa([[X0, 215], [361.3, 215], [245.3, 402], [X0, 402]], [0, 227, 0, 402],
    [[0, '#17ECFB'], [0.42, '#089CFC'], [0.72, '#0077FC'], [1, '#00A9FB']])
  faixa([[291, 326], [380, 326], [380, 383], [256, 383]], [270, 0, 372, 0],
    [[0, '#06A0F8'], [0.35, '#0051F5'], [0.7, '#0119D5'], [1, '#020A91']])
  const textura = new CanvasTexture(tela)
  textura.colorSpace = SRGBColorSpace
  textura.anisotropy = 8
  return textura
}

// O contorno veio de um bitmap e treme um pouco nas retas, o que o volume deixa evidente.
// Douglas-Peucker: descarta os pontos que se afastam menos que a tolerância da reta.
function alisar(pontos: Vector2[], tolerancia: number): Vector2[] {
  if (pontos.length < 3) return pontos
  const a = pontos[0], b = pontos[pontos.length - 1]
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy)
  let maior = 0, onde = 0
  for (let i = 1; i < pontos.length - 1; i++) {
    const p = pontos[i]
    const d = l ? Math.abs(dy * (p.x - a.x) - dx * (p.y - a.y)) / l : p.distanceTo(a)
    if (d > maior) { maior = d; onde = i }
  }
  if (maior <= tolerancia) return [a, b]
  return [...alisar(pontos.slice(0, onde + 1), tolerancia).slice(0, -1), ...alisar(pontos.slice(onde), tolerancia)]
}

/** Devolve a curva aos cantos: corta cada quina bem perto dela, algumas vezes, sem mexer nas retas. */
function arredondar(pontos: Vector2[], alcance: number, vezes = 3): Vector2[] {
  if (!vezes) return pontos
  const n = pontos.length
  const novos = pontos.flatMap((p, i) => [pontos[(i + n - 1) % n], pontos[(i + 1) % n]].map((vizinho) => {
    const l = p.distanceTo(vizinho)
    return p.clone().lerp(vizinho, l ? Math.min(0.25, alcance / l) : 0)
  }))
  return arredondar(novos, alcance, vezes - 1)
}

/** Contorno fechado, sem o ponto final repetido. */
function limpar(pontos: Vector2[]) {
  const p = alisar(pontos, 0.7 / ESCALA)
  if (p[0].distanceTo(p[p.length - 1]) < 0.5 / ESCALA) p.pop()
  return arredondar(p, 4 / ESCALA)
}

export function montarMarca(canvas: HTMLCanvasElement) {
  const palco = criarPalco(canvas, { raio: 125, direcao: [0, 0.8, 10] })
  const { paths } = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${CONTORNO}"/></svg>`)
  const formas = paths.flatMap((p) => p.toShapes()).map((f) => {
    const { shape, holes } = f.extractPoints(4)
    const limpa = new Shape(limpar(shape))
    limpa.holes.push(...holes.map((h) => new Path(limpar(h))))
    return limpa
  })
  const bruta = new ExtrudeGeometry(formas, {
    depth: 34 / ESCALA, bevelEnabled: true, bevelThickness: 3 / ESCALA, bevelSize: 1.6 / ESCALA,
    bevelOffset: -1.6 / ESCALA, bevelSegments: 4, curveSegments: 4,
  })
  bruta.scale(ESCALA, ESCALA, ESCALA)
  const geo = toCreasedNormals(bruta, 0.7)
  // A cor vem da posição no desenho original, na frente e nas laterais.
  const pos = geo.attributes.position, uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) - X0) / LADO, 1 - (ALTURA - pos.getY(i) - Y0) / LADO)
  geo.translate(-CENTRO_X, -(ALTURA - CENTRO_Y), -17)

  const cores = pintura()
  const grupo = new Group()
  grupo.add(new Mesh(geo, new MeshPhysicalMaterial({
    map: cores, emissive: '#ffffff', emissiveMap: cores, emissiveIntensity: 0.3,
    roughness: 0.4, metalness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.2,
  })))
  palco.scene.environmentIntensity = 0.3
  palco.scene.add(grupo)
  palco.iniciar(({ t, px, py }) => {
    grupo.rotation.y = -0.42 + Math.sin(t * 0.5) * 0.22 + px * 0.35
    grupo.rotation.x = 0.06 + py * 0.14
    grupo.position.y = Math.sin(t * 0.9) * 3
  })
  palco.desenhar()
}
