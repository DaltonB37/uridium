// Versão 2.0 do site: mais direta (6 blocos em vez de 16) e com o cristal em 3D no topo.
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Check, Search, MonitorSmartphone, MessageCircle } from 'lucide-react'
import { Logo, BotaoZap } from '../components/ui'
import { ProjetosProntos } from '../components/Catalogo'
import { Planos, Duvidas, ChamadaFinal, Rodape, BotaoFlutuante } from '../components/Secoes'
import { PLANOS } from '../config'

const Cena3D = lazy(() => import('./Cena3D'))

function temWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

function Cabecalho() {
  const [rolou, setRolou] = useState(false)
  useEffect(() => {
    const f = () => setRolou(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${rolou ? 'border-b border-borda bg-espaco/80 backdrop-blur-md' : ''}`}>
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="flex items-center gap-7" aria-label="Principal">
          <a href="#projetos" className="hidden text-sm text-suave transition hover:text-texto md:inline">Demos</a>
          <a href="#planos" className="hidden text-sm text-suave transition hover:text-texto md:inline">Preços</a>
          <a href="#duvidas" className="hidden text-sm text-suave transition hover:text-texto md:inline">Dúvidas</a>
          <BotaoZap className="!px-5 !py-2.5 text-sm">Orçamento</BotaoZap>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const caixa = useRef(null)
  const ponteiro = useRef({ x: 0, y: 0 })
  const [visivel, setVisivel] = useState(true)
  const [webgl] = useState(temWebGL)
  const [parado] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const el = caixa.current
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.05 })
    io.observe(el)
    const mover = (e) => {
      const r = el.getBoundingClientRect()
      ponteiro.current.x = ((e.clientX - r.left) / r.width) * 2 - 1
      ponteiro.current.y = ((e.clientY - r.top) / r.height) * 2 - 1
    }
    const girar = (e) => {
      if (e.gamma == null) return
      ponteiro.current.x = Math.max(-1, Math.min(1, e.gamma / 30))
      ponteiro.current.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30))
    }
    window.addEventListener('pointermove', mover, { passive: true })
    window.addEventListener('deviceorientation', girar, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('pointermove', mover)
      window.removeEventListener('deviceorientation', girar)
    }
  }, [])

  const imagemReserva = <img src="./simbolo.svg" alt="" className="mx-auto h-[70%] w-auto drop-shadow-[0_0_60px_#D946EF88]" />
  const menor = Math.min(...PLANOS.map((p) => p.preco))

  return (
    <section id="inicio" className="hero-v2 relative isolate overflow-hidden px-5 pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="grade-v2" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10">
          <h1 className="titulo-v2 font-display font-extrabold">
            Sites que vendem<br />pelo WhatsApp.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-suave md:text-xl">
            O cliente acha você no Google, vê o que você vende e chama no WhatsApp com a mensagem pronta.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BotaoZap className="text-base">Pedir orçamento</BotaoZap>
            <a href="#projetos" className="inline-flex items-center justify-center rounded-full border border-borda px-6 py-3.5 font-semibold transition hover:border-roxo hover:bg-noite">
              Testar as demos
            </a>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-borda pt-6">
            <div>
              <dt className="text-xs text-suave">A partir de</dt>
              <dd className="mt-1 font-display text-2xl font-bold">R$ {menor}</dd>
            </div>
            <div>
              <dt className="text-xs text-suave">Pronto em</dt>
              <dd className="mt-1 font-display text-2xl font-bold">até 7 dias</dd>
            </div>
            <div>
              <dt className="text-xs text-suave">Pagamento</dt>
              <dd className="mt-1 font-display text-2xl font-bold">50% na entrega</dd>
            </div>
          </dl>
        </div>
        <div ref={caixa} className="palco-3d relative h-[360px] sm:h-[440px] lg:h-[560px]" aria-hidden="true">
          {webgl ? (
            <Suspense fallback={<div className="grid h-full place-items-center">{imagemReserva}</div>}>
              <Cena3D ativo={visivel} ponteiro={ponteiro} parado={parado} />
            </Suspense>
          ) : (
            <div className="grid h-full place-items-center">{imagemReserva}</div>
          )}
        </div>
      </div>
    </section>
  )
}

const PASSOS = [
  { Icone: Search, titulo: 'Ele procura', texto: '"barbearia perto de mim" no Google e encontra o seu site.' },
  { Icone: MonitorSmartphone, titulo: 'Ele entende', texto: 'Serviços, fotos e preços, rápido no celular.' },
  { Icone: MessageCircle, titulo: 'Ele chama', texto: 'Um toque e a mensagem pronta chega no seu WhatsApp.' },
]

function Caminho() {
  return (
    <section id="como-funciona" className="px-5 py-16 md:py-20" aria-labelledby="caminho-titulo">
      <div className="mx-auto max-w-6xl">
        <h2 id="caminho-titulo" className="sr-only">Como o site vende por você</h2>
        <ol className="caminho-v2 grid gap-4 md:grid-cols-3">
          {PASSOS.map(({ Icone, titulo, texto }, i) => (
            <li key={titulo} className="relative rounded-3xl border border-borda bg-noite/60 p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-roxo/15 text-roxo-claro">
                  <Icone className="h-5 w-5" />
                </span>
                <span className="font-display text-sm text-suave">Passo {i + 1}</span>
              </div>
              <h3 className="mt-5 text-2xl font-bold">{titulo}</h3>
              <p className="mt-2 text-suave">{texto}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-suave">
          {['O site é seu, sem fidelidade', 'Sem mensalidade obrigatória', 'Feito para o celular'].map((t) => (
            <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-zap" /> {t}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function AppV2() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-roxo focus:px-4 focus:py-2">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Caminho />
        <ProjetosProntos />
        <Planos />
        <Duvidas />
        <ChamadaFinal />
      </main>
      <Rodape />
      <BotaoFlutuante />
    </>
  )
}
