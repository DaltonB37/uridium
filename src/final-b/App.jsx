// Versão final B · "Raio": mesma alma da v4, outra identidade. Feixes de luz descendo do topo,
// texto à esquerda e um celular que inclina à direita, demos em blocos e uma esfera de luz no convite final.
import { lazy, Suspense, useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { BotaoZap, preco } from '../components/ui'
import { Duvidas, Rodape } from '../components/Secoes'
import { PROJETOS } from '../config'
import RotatingText from '../terceiros/reactbits/RotatingText'
import SpotlightCard from '../terceiros/reactbits/SpotlightCard'
import TiltedCard from '../terceiros/reactbits/TiltedCard'
import ShinyText from '../terceiros/reactbits/ShinyText'
import { RAMOS, MENOR_PRECO, Topo, Precos, MenuFlutuante, PularConteudo, usaMovimentoReduzido } from '../finais/comum'

const LightRays = lazy(() => import('../terceiros/reactbits/LightRays'))
const Orb = lazy(() => import('../terceiros/reactbits/Orb'))
const NO_CELULAR = ['lanchonete', 'barbearia', 'distribuidora', 'estetica']

function Hero() {
  const parado = usaMovimentoReduzido()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (parado) return
    const t = setInterval(() => setI((x) => (x + 1) % NO_CELULAR.length), 3200)
    return () => clearInterval(t)
  }, [parado])
  const atual = PROJETOS.find((p) => p.pasta === NO_CELULAR[i])
  return (
    <section id="inicio" className="hero-b relative isolate overflow-hidden px-5">
      <div className="raios-b" aria-hidden="true">
        <Suspense fallback={null}>
          <LightRays raysOrigin="top-center" raysColor="#C084FC" raysSpeed={0.8} lightSpread={0.9} rayLength={2.2} glow={0.7} haze={0.3} followMouse mouseInfluence={0.12} cursorShadow={false} clickPulse={false} intro={!parado} pulsating={false} />
        </Suspense>
      </div>
      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 pb-20 pt-28 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h1 className="titulo-b font-display font-extrabold">
            Sites que vendem<br />pelo WhatsApp para
            <RotatingText texts={RAMOS} mainClassName="ramo-b" highlight highlightColor="#25D366" staggerDuration={0.015} staggerFrom="last" rotationInterval={2400} splitLevelClassName="overflow-hidden pb-[0.08em]" />
          </h1>
          <p className="mt-7 max-w-xl text-lg text-texto/75 md:text-xl">
            O cliente acha você no Google, vê o que você vende e chama no WhatsApp com a mensagem pronta. A partir de R$ {MENOR_PRECO}, pronto em até 7 dias úteis.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <BotaoZap className="text-base">Pedir orçamento</BotaoZap>
            <a href="#demos" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold backdrop-blur transition hover:border-roxo">Testar as demos</a>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-2 text-sm text-texto/70">
            {['Metade só na entrega', 'O site é seu', 'Sem mensalidade obrigatória'].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-zap" /> {t}</li>
            ))}
          </ul>
        </div>
        <div className="celular-b mx-auto w-full max-w-[320px]">
          <a href={`./demos/${atual.pasta}/`} target="_blank" rel="noopener" aria-label={`Abrir a demo: ${atual.nome}`}>
            <TiltedCard imageSrc={`./telas/${atual.pasta}.jpeg`} altText={`Tela da demo: ${atual.nome}`} containerHeight="560px" containerWidth="100%" imageHeight="560px" imageWidth="100%" rotateAmplitude={9} scaleOnHover={1.02} showTooltip={false} flipOnClick={false} intro={false} radius={40} glare={0.3} glareColor="#E9D5FF" floating={!parado} displayOverlayContent overlayContent={<span className="selo-nicho">{atual.nicho}</span>} />
          </a>
          <p className="mt-4 text-center text-sm text-suave">Toque no celular para abrir a demo</p>
        </div>
      </div>
    </section>
  )
}

const PASSOS = [
  ['Ele procura', 'Digita "barbearia perto de mim" no Google e encontra o seu site.'],
  ['Ele entende', 'Vê serviços, fotos e preços, rápido na tela do celular.'],
  ['Ele chama', 'Um toque e a mensagem pronta chega no seu WhatsApp.'],
]

function Caminho() {
  return (
    <section id="como-funciona" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">Da busca à venda em três passos.</h2>
        <ol className="linha-b mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {PASSOS.map(([titulo, texto], i) => (
            <li key={titulo} className="relative">
              <span className="marca-b">{i + 1}</span>
              <h3 className="mt-6 text-2xl font-bold">
                <ShinyText text={titulo} color="#E9E3FF" shineColor="#ffffff" speed={3} delay={i * 0.6} />
              </h3>
              <p className="mt-2 max-w-xs text-suave">{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Demos() {
  return (
    <section id="demos" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">8 projetos prontos. Escolha o seu e a gente coloca a sua marca.</h2>
        <div className="blocos-b mt-12">
          {PROJETOS.map((p, n) => (
            <SpotlightCard key={p.pasta} spotlightColor="rgba(192,132,252,0.22)" className={`bloco-b ${n < 2 || n >= PROJETOS.length - 2 ? 'grande' : ''}`}>
              <a href={`./demos/${p.pasta}/`} target="_blank" rel="noopener" className="flex h-full flex-col">
                <div className="tela-b"><img src={`./telas/${p.pasta}.jpeg`} alt="" decoding="async" width="390" height="844" /></div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-roxo-claro">{p.nicho}</p>
                    <h3 className="mt-0.5 text-lg font-bold">{p.nome}</h3>
                    <p className="text-sm text-suave">R$ {preco(p.preco)} · {p.prazo}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold">Testar</span>
                </div>
              </a>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}

function Convite() {
  const parado = usaMovimentoReduzido()
  return (
    <section className="convite-b relative isolate overflow-hidden px-5 py-28 md:py-36">
      <div className="esfera-b" aria-hidden="true">
        <Suspense fallback={null}>
          <Orb colors={['#C084FC', '#25D366', '#4C1D95']} backgroundColor="#07040F" size={0.9} glow={1} paused={parado} clickPulse={false} />
        </Suspense>
      </div>
      <div className="relative mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold md:text-5xl">Vamos colocar o seu negócio em órbita?</h2>
        <p className="mt-5 text-lg text-texto/75">Mande um oi. A gente responde com uma proposta sob medida.</p>
        <BotaoZap className="mt-9 px-8 py-4 text-lg">Falar no WhatsApp</BotaoZap>
      </div>
    </section>
  )
}

export default function FinalB() {
  return (
    <>
      <PularConteudo />
      <Topo />
      <main id="conteudo">
        <Hero />
        <Caminho />
        <Demos />
        <Precos corLuz="rgba(37,211,102,0.16)" />
        <Duvidas />
        <Convite />
      </main>
      <Rodape />
      <MenuFlutuante />
    </>
  )
}
