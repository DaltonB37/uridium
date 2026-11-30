// Versão final A · "Órbita": a v4 lapidada. Galáxia no fundo, o cristal da marca no centro,
// título que troca o ramo, passos com luz, demos em carrossel de cartões que inclinam.
import { lazy, Suspense } from 'react'
import { Search, MonitorSmartphone, MessageCircle, Check } from 'lucide-react'
import { BotaoZap, preco } from '../components/ui'
import { Duvidas, ChamadaFinal, Rodape } from '../components/Secoes'
import { Carrossel } from '../components/Catalogo'
import { PROJETOS } from '../config'
import RotatingText from '../terceiros/reactbits/RotatingText'
import SpotlightCard from '../terceiros/reactbits/SpotlightCard'
import TiltedCard from '../terceiros/reactbits/TiltedCard'
import { RAMOS, MENOR_PRECO, Topo, Precos, MenuFlutuante, PularConteudo, usaMovimentoReduzido } from '../finais/comum'

const Galaxy = lazy(() => import('../terceiros/reactbits/Galaxy'))

function Hero() {
  const parado = usaMovimentoReduzido()
  return (
    <section id="inicio" className="hero-a relative isolate overflow-hidden px-5">
      <div className="galaxia-a" aria-hidden="true">
        <Suspense fallback={null}>
          <Galaxy hueShift={250} saturation={0.55} density={1.1} glowIntensity={0.35} twinkleIntensity={0.4} rotationSpeed={0.06} starSpeed={0.4} mouseRepulsion repulsionStrength={1.6} disableAnimation={parado} dpr={1.25} />
        </Suspense>
      </div>
      <div className="relative mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center pb-20 pt-28 text-center">
        <img src="./simbolo.svg" alt="" className="cristal-a" width="96" height="96" />
        <h1 className="titulo-a mt-6 font-display font-extrabold">
          Sites que vendem<br />para
          <RotatingText texts={RAMOS} mainClassName="ramo-a" staggerDuration={0.02} staggerFrom="last" rotationInterval={2200} splitLevelClassName="overflow-hidden pb-[0.12em]" />
        </h1>
        <p className="mt-7 max-w-xl text-lg text-texto/75 md:text-xl">
          O cliente acha você no Google e chama no WhatsApp com a mensagem pronta.
        </p>
        <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <BotaoZap className="text-base">Pedir orçamento</BotaoZap>
          <a href="#demos" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold backdrop-blur transition hover:border-roxo">Testar as demos</a>
        </div>
        <ul className="fatos-a mt-12">
          <li><b>R$ {MENOR_PRECO}</b><span>a partir de</span></li>
          <li><b>7 dias</b><span>até ficar pronto</span></li>
          <li><b>50%</b><span>só na entrega</span></li>
        </ul>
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
            <SpotlightCard key={titulo} spotlightColor={cor} className="cartao-luz">
              <div className="flex items-center justify-between">
                <Icone className="h-7 w-7 text-roxo-claro" />
                <span className="font-display text-5xl font-extrabold text-white/10">{i + 1}</span>
              </div>
              <h3 className="mt-8 text-2xl font-bold">{titulo}</h3>
              <p className="mt-2 text-suave">{texto}</p>
            </SpotlightCard>
          ))}
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-suave">
          {['O site é seu, sem fidelidade', 'Sem mensalidade obrigatória', 'Feito para o celular'].map((t) => (
            <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-zap" /> {t}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Demos() {
  return (
    <section id="demos" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">8 projetos prontos para testar no seu celular.</h2>
        <p className="mb-12 mt-4 max-w-2xl text-lg text-suave">Incline a tela ou passe o mouse. Toque em "Testar" para abrir a demo de verdade.</p>
        <Carrossel total={PROJETOS.length} rotulo="Projetos prontos">
          {PROJETOS.map((p) => (
            <article key={p.pasta} className="item-carrossel item-a">
              <TiltedCard imageSrc={`./telas/${p.pasta}.jpeg`} altText={`Tela da demo: ${p.nome}`} containerHeight="440px" containerWidth="100%" imageHeight="440px" imageWidth="100%" rotateAmplitude={10} scaleOnHover={1.03} showTooltip={false} flipOnClick={false} intro={false} radius={28} glare={0.35} glareColor="#C4B5FD" displayOverlayContent overlayContent={<span className="selo-nicho">{p.nicho}</span>} />
              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">{p.nome}</h3>
                  <p className="text-sm text-suave">R$ {preco(p.preco)} · {p.prazo}</p>
                </div>
                <a href={`./demos/${p.pasta}/`} target="_blank" rel="noopener" className="shrink-0 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold transition hover:border-roxo">Testar</a>
              </div>
            </article>
          ))}
        </Carrossel>
      </div>
    </section>
  )
}

export default function FinalA() {
  return (
    <>
      <PularConteudo />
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
