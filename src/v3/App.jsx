// Versão 3 "Vitrine viva": clara, direta e com a demo funcionando dentro do celular no topo.
// Efeitos do Magic UI (MIT): feixe animado ligando Google → Site → WhatsApp, faixa de demos e borda com brilho.
import { forwardRef, useEffect, useRef, useState } from 'react'
import { Search, MonitorSmartphone, Check, ExternalLink } from 'lucide-react'
import { Logo, BotaoZap, IconeZap, preco } from '../components/ui'
import { Duvidas, ChamadaFinal, Rodape, BotaoFlutuante } from '../components/Secoes'
import { PROJETOS, PLANOS, MANUTENCAO } from '../config'
import { AnimatedBeam } from '../terceiros/magicui/animated-beam'
import { Marquee } from '../terceiros/magicui/marquee'
import { BorderBeam } from '../terceiros/magicui/border-beam'

const NO_TOPO = ['lanchonete', 'barbearia', 'distribuidora']

function Cabecalho() {
  const [rolou, setRolou] = useState(false)
  useEffect(() => {
    const f = () => setRolou(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${rolou ? 'border-b border-borda bg-espaco/85 backdrop-blur-md' : ''}`}>
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="flex items-center gap-7" aria-label="Principal">
          <a href="#demos" className="hidden text-sm font-medium text-suave transition hover:text-texto md:inline">Demos</a>
          <a href="#precos" className="hidden text-sm font-medium text-suave transition hover:text-texto md:inline">Preços</a>
          <a href="#duvidas" className="hidden text-sm font-medium text-suave transition hover:text-texto md:inline">Dúvidas</a>
          <BotaoZap className="!px-5 !py-2.5 text-sm">Orçamento</BotaoZap>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const [demo, setDemo] = useState(NO_TOPO[0])
  const projeto = PROJETOS.find((p) => p.pasta === demo)
  return (
    <section id="inicio" className="hero-v3 relative isolate overflow-hidden px-5 pb-20 pt-28 md:pt-32">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[1.1fr_auto]">
        <div className="min-w-0">
          <p className="selo-v3"><span className="ponto-v3" /> <span>Toque no celular <span className="lg:hidden">abaixo</span><span className="hidden lg:inline">ao lado</span>: é um site de verdade</span></p>
          <h1 className="titulo-v3 mt-6 font-display font-extrabold">
            Seu cliente procura.<br />Seu site mostra.<br /><span className="text-zap-escuro">Ele chama no WhatsApp.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-suave">
            Criamos sites e cardápios para negócios locais, prontos em até 7 dias úteis, a partir de R$ {Math.min(...PLANOS.map((p) => p.preco))}. Metade só na entrega.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BotaoZap className="text-base">Pedir orçamento</BotaoZap>
            <a href="#demos" className="inline-flex items-center justify-center rounded-full border border-borda bg-noite px-6 py-3.5 font-semibold transition hover:border-roxo">
              Ver as 8 demos
            </a>
          </div>
        </div>

        <div className="mx-auto flex flex-col items-center gap-4">
          <div className="celular-v3" aria-label={`Demonstração: ${projeto.nome}`}>
            <iframe key={demo} src={`./demos/${demo}/index.html?aberto=1`} title={`Demonstração: ${projeto.nome} para ${projeto.nicho.toLowerCase()}`} />
          </div>
          <div className="abas-v3" role="tablist" aria-label="Escolha a demonstração">
            {NO_TOPO.map((p) => {
              const pr = PROJETOS.find((x) => x.pasta === p)
              return (
                <button key={p} role="tab" aria-selected={demo === p} onClick={() => setDemo(p)}>
                  {pr.nicho.split(' ')[0]}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

const No = forwardRef(function No({ children, rotulo, cor }, ref) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div ref={ref} className="no-v3" style={{ '--cor': cor }}>{children}</div>
      <span className="text-sm font-semibold">{rotulo}</span>
    </div>
  )
})

function Caminho() {
  const caixa = useRef(null)
  const a = useRef(null)
  const b = useRef(null)
  const c = useRef(null)
  return (
    <section id="como-funciona" className="px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-xl text-3xl font-bold md:text-[2.6rem] md:leading-[1.1]">Do Google ao WhatsApp, sem o cliente se perder no caminho.</h2>
        <div ref={caixa} className="relative mt-12 flex items-center justify-between rounded-[2rem] border border-borda bg-noite px-6 py-12 sm:px-16">
          <No ref={a} rotulo="Ele procura" cor="#7C3AED"><Search className="h-7 w-7" /></No>
          <No ref={b} rotulo="Vê o seu site" cor="#C026D3"><MonitorSmartphone className="h-7 w-7" /></No>
          <No ref={c} rotulo="Chama você" cor="#16A34A"><IconeZap className="h-7 w-7" /></No>
          <AnimatedBeam containerRef={caixa} fromRef={a} toRef={b} gradientStartColor="#7C3AED" gradientStopColor="#C026D3" pathColor="#7C3AED" pathOpacity={0.15} />
          <AnimatedBeam containerRef={caixa} fromRef={b} toRef={c} gradientStartColor="#C026D3" gradientStopColor="#16A34A" pathColor="#7C3AED" pathOpacity={0.15} delay={1.2} />
        </div>
        <ul className="mt-8 grid gap-4 text-suave sm:grid-cols-3">
          <li><b className="text-texto">Aparece no Google</b> para quem procura o seu ramo perto de casa.</li>
          <li><b className="text-texto">Mostra o que você vende</b>, com fotos e preços, rápido no celular.</li>
          <li><b className="text-texto">Um toque</b> e a mensagem pronta chega no seu WhatsApp.</li>
        </ul>
      </div>
    </section>
  )
}

function CartaoDemo({ p }) {
  return (
    <a href={`./demos/${p.pasta}/`} target="_blank" rel="noopener" className="cartao-demo-v3 group">
      <div className="tela-v3"><img src={`./telas/${p.pasta}.jpeg`} alt="" loading="lazy" width="390" height="844" /></div>
      <div className="mt-4 px-1">
        <p className="text-xs font-semibold text-roxo-claro">{p.nicho}</p>
        <p className="mt-0.5 font-display text-lg font-bold">{p.nome}</p>
        <p className="mt-1 flex items-center justify-between text-sm text-suave">
          <span>R$ {preco(p.preco)} · {p.prazo}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-texto group-hover:text-roxo-claro">Testar <ExternalLink className="h-3.5 w-3.5" /></span>
        </p>
      </div>
    </a>
  )
}

function Demos() {
  const metade = Math.ceil(PROJETOS.length / 2)
  return (
    <section id="demos" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-3xl font-bold md:text-[2.6rem] md:leading-[1.1]">8 projetos prontos.<br />Escolha o seu e a gente coloca a sua marca.</h2>
        <p className="mt-4 max-w-2xl text-lg text-suave">Toque em qualquer um para testar no celular: agende, monte um pedido, envie pelo WhatsApp.</p>
      </div>
      <div className="faixa-v3 relative mt-12">
        <Marquee pauseOnHover className="[--duration:55s] [--gap:1.5rem]">
          {PROJETOS.slice(0, metade).map((p) => <CartaoDemo key={p.pasta} p={p} />)}
        </Marquee>
        <Marquee reverse pauseOnHover className="mt-4 [--duration:55s] [--gap:1.5rem]">
          {PROJETOS.slice(metade).map((p) => <CartaoDemo key={p.pasta} p={p} />)}
        </Marquee>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-5 text-sm text-suave">
        Seu ramo não está aqui? Oficina, pet shop, academia, imobiliária: partimos do projeto mais parecido.{' '}
        <a className="font-semibold text-roxo-claro underline-offset-4 hover:underline" href="#contato">Fale com a gente</a>.
      </p>
    </section>
  )
}

function Precos() {
  return (
    <section id="precos" className="px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold md:text-[2.6rem] md:leading-[1.1]">Preço fechado. Metade só na entrega.</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PLANOS.map((p) => (
            <article key={p.nome} className={`relative flex flex-col overflow-hidden rounded-[1.75rem] border bg-noite p-7 ${p.destaque ? 'border-roxo/40 shadow-[0_30px_80px_-40px_#7C3AED]' : 'border-borda'}`}>
              {p.destaque && <BorderBeam size={120} duration={7} colorFrom="#7C3AED" colorTo="#16A34A" borderWidth={2} />}
              {p.destaque && <span className="mb-3 self-start rounded-full bg-roxo/10 px-3 py-1 text-xs font-semibold text-roxo-claro">O mais escolhido</span>}
              <h3 className="text-xl font-bold">{p.nome}</h3>
              <p className="mt-1 text-sm text-suave">{p.resumo}</p>
              <p className="mt-6 flex items-baseline gap-1"><span className="text-suave">R$</span><span className="font-display text-5xl font-extrabold tracking-tight">{preco(p.preco)}</span></p>
              <p className="text-sm text-suave">Pronto em {p.prazo}</p>
              <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                {p.itens.map((i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-zap-escuro" /> {i}</li>)}
              </ul>
              <BotaoZap mensagem={`Olá! Quero o ${p.nome} (R$ ${preco(p.preco)}).`} className="mt-7">Quero este</BotaoZap>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-suave">Pagamento único, sem mensalidade obrigatória. Manutenção opcional por R$ {MANUTENCAO}/mês. O site e os arquivos são seus.</p>
      </div>
    </section>
  )
}

export default function AppV3() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-roxo focus:px-4 focus:py-2 focus:text-white">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Caminho />
        <Demos />
        <Precos />
        <Duvidas />
        <div id="contato"><ChamadaFinal /></div>
      </main>
      <Rodape />
      <BotaoFlutuante />
    </>
  )
}
