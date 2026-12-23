// Carrega uma cena 3D só quando ela se aproxima da tela. Sem WebGL ou com economia de dados,
// a página segue inteira sem ela: a classe sem-3d no <html> fecha o espaço reservado às cenas.
export function aoAproximar(canvas: HTMLCanvasElement, montar: () => Promise<void>) {
  const rede = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  const desistir = () => document.documentElement.classList.add('sem-3d')
  if (rede?.saveData || !('WebGL2RenderingContext' in window)) return desistir()
  const obs = new IntersectionObserver((itens) => {
    if (!itens.some((i) => i.isIntersecting)) return
    obs.disconnect()
    const comecar = () => montar().catch((e) => { console.warn('Cena 3D indisponível:', e); desistir() })
    if ('requestIdleCallback' in window) requestIdleCallback(comecar, { timeout: 1500 })
    else setTimeout(comecar, 200)
  }, { rootMargin: '300px 0px' })
  obs.observe(canvas)
}
