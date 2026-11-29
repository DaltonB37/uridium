// Versão 4 "Galáxia": escura e imersiva. Efeitos do React Bits (uso permitido em sites):
// fundo de galáxia que reage ao mouse/toque, título que troca o ramo sozinho, cartões com luz e cartões que inclinam.
import { lazy, Suspense, useEffect, useState } from 'react'
import { Search, MonitorSmartphone, MessageCircle, Home, LayoutGrid, Tag, HelpCircle, Check } from 'lucide-react'
import { Logo, BotaoZap, IconeZap, preco } from '../components/ui'
import { Duvidas, ChamadaFinal, Rodape } from '../components/Secoes'
import { PROJETOS, PLANOS, MANUTENCAO, linkWhatsApp, MSG_PADRAO } from '../config'
import RotatingText from '../terceiros/reactbits/RotatingText'
import SpotlightCard from '../terceiros/reactbits/SpotlightCard'
import TiltedCard from '../terceiros/reactbits/TiltedCard'

const Galaxy = lazy(() => import('../terceiros/reactbits/Galaxy'))
const RAMOS = ['barbearias', 'lanchonetes', 'distribuidoras', 'clínicas', 'lojas', 'estúdios']

function Hero() {
  const [parado] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const menor = Math.min(...PLANOS.map((p) => p.preco))
  return (
    <section id="inicio" className="hero-v4 relative isolate overflow-hidden px-5">
      <div className="galaxia-v4" aria-hidden="true">
        <Suspense fallback={null}>
          <Galaxy
            hueShift={250}
            saturation={0.55}
            density={1.1}
            glowIntensity={0.35}
            twinkleIntensity={0.4}
            rotationSpeed={0.06}
            starSpeed={0.4}
            mouseRepulsion
            repulsionStrength={1.6}
            disableAnimation={parado}
            dpr={1.25}
          />
        </Suspense>
      </div>
      <div className="relative mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center pb-24 pt-28 text-center">
        <Logo className="mb-10 md:hidden" />
        <h1 className="titulo-v4 font-display font-extrabold">
          Sites que vendem<br />para
          <RotatingText
            texts={RAMOS}
            mainClassName="ramo-v4"
            staggerDuration={0.02}
            staggerFrom="last"
            rotationInterval={2200}
            splitLevelClassName="overflow-hidden pb-[0.12em]"
          />
        </h1>
        <p className="mt-7 max-w-xl text-lg text-texto/75 md:text-xl">
          O cliente acha você no Google e chama no WhatsApp com a mensagem pronta. A partir de R$ {menor}, pronto em até 7 dias úteis.
        </p>
        <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <BotaoZap className="text-base">Pedir orçamento</BotaoZap>
          <a href="#demos" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold backdrop-blur transition hover:border-roxo">
            Testar as demos
          </a>
        </div>
        <p className="mt-10 text-sm text-texto/55">Mexa o mouse ou toque nas estrelas</p>
      </div>
    </section>
  )
}

const PASSOS = [
  { Icone: Search, titulo: 'Ele procura', texto: '"barbearia perto de mim" e encontra o seu site no Google.', cor: 'rgba(196,181,253,0.25)' },
  { Icone: MonitorSmartphone, titulo: 'Ele entende', texto: 'Serviços, fotos e preços, rápido na tela do celular.', cor: 'rgba(217,70,239,0.25)' },
  { Icone: MessageCircle, titulo: 'Ele chama', texto: 'Um toque e a mensagem pronta chega no seu WhatsApp.', cor: 'rgba(37,211,102,0.22)' },
]

function Caminho() {
  return (
    <section id="como-funciona" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">Três passos entre a busca e a venda.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PASSOS.map(({ Icone, titulo, texto, cor }, i) => (
            <SpotlightCard key={titulo} spotlightColor={cor} className="cartao-luz-v4">
              <div className="flex items-center justify-between">
                <Icone className="h-7 w-7 text-roxo-claro" />
                <span className="font-display text-5xl font-extrabold text-white/10">{i + 1}</span>
              </div>
              <h3 className="mt-8 text-2xl font-bold">{titulo}</h3>
              <p className="mt-2 text-suave">{texto}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}

function Demos() {
  return (
    <section id="demos" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">8 projetos prontos para testar no seu celular.</h2>
        <p className="mt-4 max-w-2xl text-lg text-suave">Incline a tela ou passe o mouse. Toque em "Testar" para abrir a demo de verdade.</p>
        <div className="trilho-v4 mt-12">
          {PROJETOS.map((p) => (
            <article key={p.pasta} className="item-v4">
              <TiltedCard
                imageSrc={`./telas/${p.pasta}.jpeg`}
                altText={`Tela da demo: ${p.nome}`}
                containerHeight="430px"
                containerWidth="100%"
                imageHeight="430px"
                imageWidth="100%"
                rotateAmplitude={10}
                scaleOnHover={1.03}
                showTooltip={false}
                flipOnClick={false}
                intro={false}
                radius={28}
                glare={0.35}
                glareColor="#C4B5FD"
                displayOverlayContent
                overlayContent={<span className="selo-nicho-v4">{p.nicho}</span>}
              />
              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">{p.nome}</h3>
                  <p className="text-sm text-suave">R$ {preco(p.preco)} · {p.prazo}</p>
                </div>
                <a href={`./demos/${p.pasta}/`} target="_blank" rel="noopener" className="shrink-0 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold transition hover:border-roxo">Testar</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Precos() {
  return (
    <section id="precos" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">Preço fechado. Metade só na entrega.</h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PLANOS.map((p) => (
            <SpotlightCard key={p.nome} spotlightColor="rgba(139,92,246,0.22)" className={`cartao-luz-v4 flex flex-col ${p.destaque ? 'destaque-v4' : ''}`}>
              <h3 className="text-xl font-bold">{p.nome}</h3>
              <p className="mt-1 text-sm text-suave">{p.resumo}</p>
              <p className="mt-6 flex items-baseline gap-1"><span className="text-suave">R$</span><span className="font-display text-5xl font-extrabold">{preco(p.preco)}</span></p>
              <p className="text-sm text-suave">Pronto em {p.prazo}</p>
              <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                {p.itens.map((i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-zap" /> {i}</li>)}
              </ul>
              <BotaoZap mensagem={`Olá! Quero o ${p.nome} (R$ ${preco(p.preco)}).`} className="mt-7">Quero este</BotaoZap>
            </SpotlightCard>
          ))}
        </div>
        <p className="mt-6 text-sm text-suave">Pagamento único, sem mensalidade obrigatória. Manutenção opcional por R$ {MANUTENCAO}/mês. O site e os arquivos são seus.</p>
      </div>
    </section>
  )
}

// Menu flutuante tipo "dock" (inspirado no Dock do React Bits, feito mais simples e leve)
function MenuFlutuante() {
  const [aparece, setAparece] = useState(false)
  useEffect(() => {
    const f = () => setAparece(window.scrollY > window.innerHeight * 0.6)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const itens = [
    { href: '#inicio', rotulo: 'Início', Icone: Home },
    { href: '#demos', rotulo: 'Demos', Icone: LayoutGrid },
    { href: '#precos', rotulo: 'Preços', Icone: Tag },
    { href: '#duvidas', rotulo: 'Dúvidas', Icone: HelpCircle },
  ]
  return (
    <nav className={`dock-v4 ${aparece ? 'ver' : ''}`} aria-label="Atalhos">
      {itens.map(({ href, rotulo, Icone }) => (
        <a key={href} href={href} aria-label={rotulo}><Icone className="h-5 w-5" /><span>{rotulo}</span></a>
      ))}
      <a href={linkWhatsApp(MSG_PADRAO)} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" className="zap-v4">
        <IconeZap className="h-5 w-5" /><span>WhatsApp</span>
      </a>
    </nav>
  )
}

function Topo() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 hidden md:block">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Logo />
        <BotaoZap className="!px-5 !py-2.5 text-sm">Orçamento</BotaoZap>
      </div>
    </header>
  )
}

export default function AppV4() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-roxo focus:px-4 focus:py-2">
        Pular para o conteúdo
      </a>
      <Topo />
      <main id="conteudo">
        <Hero />
        <Caminho />
        <Demos />
        <Precos />
        <Duvidas />
        <ChamadaFinal />
      </main>
      <Rodape />
      <MenuFlutuante />
    </>
  )
}
