import { useState, useEffect, useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import {
  Check, ExternalLink, Circle, Scissors, Truck, Sandwich, Sparkles, Shirt, PenTool, QrCode,
  Clapperboard, Film, ChevronLeft, ChevronRight, ChevronDown, Captions, Languages, Mic, LayoutGrid, MessageCircle, MapPin, CreditCard, Car, Bike, House, Scale, Smile, TrendingUp, Rocket,
} from 'lucide-react'

const Icones = { Scissors, Truck, Sandwich, Sparkles, Shirt, PenTool, QrCode, Clapperboard, Film, Captions, Languages, Mic, LayoutGrid, MessageCircle, MapPin, CreditCard, Car, Bike, House, Scale, Smile, TrendingUp, Rocket }
import { Secao, BotaoZap, preco } from './ui'
import { PROJETOS, SERVICOS, MANUTENCAO, TRAFEGO_PROMO } from '../config'

function Icone({ nome, ...props }) {
  const C = Icones[nome] || Circle
  return <C {...props} />
}

/* Mini "tela de celular" que representa a demo no card */
function PreviaCelular({ projeto }) {
  const [a, b] = projeto.cor
  return (
    <div
      className="relative mx-auto h-44 w-28 rotate-[-6deg] rounded-[1.4rem] border border-white/15 p-1.5 shadow-[0_20px_40px_-15px_#000] transition-transform duration-300 group-hover:rotate-0"
      style={{ background: `linear-gradient(160deg, ${a}, ${b})` }}
      aria-hidden="true"
    >
      <div className="flex h-full flex-col gap-1.5 rounded-[1.05rem] bg-black/25 p-2">
        <div className="mx-auto h-1 w-8 rounded-full bg-white/40" />
        <Icone nome={projeto.icone} className="mx-auto mt-2 h-8 w-8 text-white" strokeWidth={1.75} />
        <div className="mt-2 h-1.5 w-full rounded-full bg-white/50" />
        <div className="h-1.5 w-3/4 rounded-full bg-white/30" />
        <div className="mt-auto grid grid-cols-2 gap-1">
          <div className="h-6 rounded-md bg-white/20" />
          <div className="h-6 rounded-md bg-white/20" />
        </div>
        <div className="h-5 rounded-md bg-[#25D366]" />
      </div>
    </div>
  )
}


/* Carrossel: Embla (biblioteca pronta e testada) cuida do arraste com dedo e mouse, do encaixe e das setas. */
export function Carrossel({ children, total, rotulo }) {
  const [viewport, api] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    slidesToScroll: 'auto',
    dragFree: false,
    inViewThreshold: 0.6, // só conta como "visível" o cartão que aparece quase inteiro
    duration: matchMediaSeguro('(prefers-reduced-motion: reduce)') ? 1 : 25,
  })
  const [faixa, setFaixa] = useState({ de: 1, ate: 1 })
  const [pode, setPode] = useState({ voltar: false, avancar: false })

  const atualizar = useCallback((e) => {
    const vistos = e.slidesInView()
    if (vistos.length) setFaixa({ de: Math.min(...vistos) + 1, ate: Math.max(...vistos) + 1 })
    setPode({ voltar: e.canScrollPrev(), avancar: e.canScrollNext() })
  }, [])

  useEffect(() => {
    if (!api) return
    atualizar(api)
    api.on('select', atualizar).on('reInit', atualizar).on('slidesInView', atualizar)
    return () => { api.off('select', atualizar).off('reInit', atualizar).off('slidesInView', atualizar) }
  }, [api, atualizar])

  const seta = 'grid h-11 w-11 place-items-center rounded-full border border-borda bg-noite/80 transition hover:border-roxo disabled:opacity-30 disabled:hover:border-borda'
  const teclado = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); api?.scrollNext() }
    if (e.key === 'ArrowLeft') { e.preventDefault(); api?.scrollPrev() }
  }

  return (
    <div role="region" aria-roledescription="carrossel" aria-label={rotulo}>
      <div ref={viewport} tabIndex={0} onKeyDown={teclado} className="trilho-carrossel -mx-5 overflow-hidden px-5 pb-2">
        <div className="flex gap-5 touch-pan-y">{children}</div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-sm text-suave" aria-live="polite">
          {faixa.ate > faixa.de ? `${faixa.de} a ${faixa.ate}` : faixa.de} de {total}
          <span className="sm:hidden"> · arraste para o lado</span>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => api?.scrollPrev()} disabled={!pode.voltar} aria-label="Ver anteriores" className={seta}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => api?.scrollNext()} disabled={!pode.avancar} aria-label="Ver próximos" className={seta}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

function matchMediaSeguro(q) {
  return typeof window !== 'undefined' && window.matchMedia(q).matches
}

export function ProjetosProntos() {
  return (
    <Secao
      id="projetos"
      titulo="Projetos prontos para o seu negócio"
      subtitulo="Abra a demonstração no seu celular e teste de verdade: agende, monte um pedido, envie pelo WhatsApp. Colocamos a sua marca, seus produtos e seus preços."
    >
      <Carrossel total={PROJETOS.length + 1} rotulo="Projetos prontos">
        {PROJETOS.map((p) => (
          <article key={p.pasta} className="item-carrossel group flex flex-col overflow-hidden rounded-3xl border border-borda bg-noite/60 transition hover:border-roxo/60">
            <div
              className="relative px-6 pb-4 pt-8"
              style={{ background: `radial-gradient(80% 90% at 50% 100%, ${p.cor[0]}33, transparent 70%)` }}
            >
              <PreviaCelular projeto={p} />
            </div>
            <div className="flex flex-1 flex-col p-6 pt-4">
              <p className="text-sm text-roxo-claro">{p.nicho}</p>
              <h3 className="mt-1 text-xl font-semibold">{p.nome}</h3>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-suave">
                {p.itens.map((i) => (
                  <li key={i} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-zap" /> {i}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-baseline gap-1.5">
                <span className="text-sm text-suave">R$</span>
                <span className="font-display text-3xl font-extrabold">{preco(p.preco)}</span>
                <span className="text-sm text-suave">· pronto em {p.prazo}</span>
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={`./demos/${p.pasta}/`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-borda px-4 py-3 text-sm font-semibold transition hover:border-roxo hover:bg-noite"
                >
                  <ExternalLink className="h-4 w-4" /> Testar demo
                </a>
                <BotaoZap
                  mensagem={`Olá! Vi o projeto "${p.nome}" para ${p.nicho.toLowerCase()} no site e quero um para o meu negócio.`}
                  className="!px-4 !py-3 text-sm"
                >
                  Quero este
                </BotaoZap>
              </div>
            </div>
          </article>
        ))}
        <article className="item-carrossel flex flex-col justify-center rounded-3xl border border-dashed border-borda p-8">
          <h3 className="text-xl font-semibold">Seu nicho não está aqui?</h3>
          <p className="mt-3 text-suave">
            Oficina, pet shop, academia, contabilidade, escola... Partimos do projeto mais parecido e adaptamos para o seu negócio.
          </p>
          <BotaoZap mensagem="Olá! Tenho um negócio que não está nos projetos prontos e quero saber se vocês fazem." className="mt-6 self-start">
            Falar sobre o meu negócio
          </BotaoZap>
        </article>
      </Carrossel>
      <p className="mt-6 text-sm text-suave/80">
        Hospedagem gratuita inclusa. Manutenção opcional por R$ {MANUTENCAO}/mês. Domínio próprio (.com.br) é registrado em seu nome, cerca de R$ 40 por ano.
      </p>
    </Secao>
  )
}

const CATEGORIAS = ['Todos', ...new Set(SERVICOS.map((s) => s.cat))]

export function Estudio() {
  const [filtro, setFiltro] = useState('Todos')
  const lista = filtro === 'Todos' ? SERVICOS : SERVICOS.filter((s) => s.cat === filtro)

  return (
    <Secao
      id="servicos"
      className="fundo-faixa"
      titulo="Estúdio: marca, vídeo, redes e tráfego"
      subtitulo="Serviços avulsos com preço fechado. Toque num serviço para ver o que vem incluso."
    >
      <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Filtrar serviços">
        {CATEGORIAS.map((c) => (
          <button
            key={c}
            onClick={() => setFiltro(c)}
            aria-pressed={filtro === c}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
              filtro === c ? 'bg-texto text-espaco' : 'border border-borda text-suave hover:text-texto'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="grid gap-x-8 overflow-hidden rounded-2xl border border-borda bg-espaco/60 px-4 md:grid-cols-2 md:px-6">
        {lista.map((s) => (
          <li key={s.nome} className="border-b border-borda/70 last:border-b-0 md:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
            <details className="group">
              <summary className="flex min-h-14 items-center gap-3 py-3">
                <Icone nome={s.icone} className="h-5 w-5 shrink-0 text-roxo-claro" strokeWidth={1.75} />
                <span className="flex-1 font-medium leading-snug">{s.nome}</span>
                <span className="whitespace-nowrap text-right">
                  <span className="font-display font-bold">R$ {preco(s.preco)}</span>
                  {s.unidade && <span className="block text-xs text-suave">{s.unidade}</span>}
                </span>
                <ChevronDown className="h-4 w-4 shrink-0 text-suave transition group-open:rotate-180" />
              </summary>
              <div className="flex flex-col gap-3 pb-4 pl-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm text-suave">{s.desc}</p>
                  {s.promo && TRAFEGO_PROMO.vagas > 0 && (
                    <p className="mt-2 text-sm font-medium text-roxo-claro">Lançamento: os {TRAFEGO_PROMO.vagas} primeiros clientes pagam R$ {preco(s.promo)} por mês nos {TRAFEGO_PROMO.meses} primeiros meses.</p>
                  )}
                  {s.pagina && (
                    <a href={`./${s.pagina}/`} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-roxo-claro underline underline-offset-4">
                      Ver como funciona <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <BotaoZap
                  mensagem={`Olá! Quero contratar: ${s.nome} (R$ ${preco(s.preco)}${s.unidade ? ' ' + s.unidade : ''}).`}
                  className="!px-4 !py-2 shrink-0 self-start text-sm"
                >
                  Pedir
                </BotaoZap>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </Secao>
  )
}
