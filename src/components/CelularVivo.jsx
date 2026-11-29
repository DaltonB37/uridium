import { useEffect, useRef, useState } from 'react'
import { Search, MapPin, Clock } from 'lucide-react'

// Celular que conta a venda sozinho: alguém busca, acha o site, toca em Agendar e a mensagem chega no WhatsApp.
const ETAPAS = [
  { nome: 'Busca', tempo: 3800 },
  { nome: 'Site', tempo: 3400 },
  { nome: 'WhatsApp', tempo: 5200 },
]
const BUSCA = 'barbearia em vila velha'

function semMovimento() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function TelaBusca({ ativa }) {
  const [letras, setLetras] = useState(0)
  useEffect(() => {
    if (!ativa) return setLetras(0)
    let n = 0
    const id = setInterval(() => {
      n += 1
      setLetras(n)
      if (n >= BUSCA.length) clearInterval(id)
    }, 70)
    return () => clearInterval(id)
  }, [ativa])
  const pronto = letras >= BUSCA.length

  return (
    <div className="flex h-full flex-col gap-3 bg-[#F6F5FA] px-3 py-4 text-[#1B1530]">
      <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[12px] shadow-sm">
        <Search className="h-3.5 w-3.5 text-[#6B6485]" />
        <span>{BUSCA.slice(0, letras)}</span>
        <span className="cursor-piscando -ml-1 h-3.5 w-px bg-[#1B1530]" />
      </div>
      <div className={`transicao-suave flex flex-col gap-2 ${pronto ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>
        <div className="rounded-xl border-2 border-roxo bg-white p-2.5 shadow-md">
          <p className="text-[10px] text-[#6B6485]">barbeariadocaio.com.br</p>
          <p className="text-[13px] font-bold text-[#4C1D95]">Barbearia do Caio</p>
          <p className="mt-1 flex items-center gap-1 text-[10px] text-[#6B6485]">
            <MapPin className="h-3 w-3" /> Praia da Costa, Vila Velha
          </p>
          <p className="flex items-center gap-1 text-[10px] text-[#15803D]">
            <Clock className="h-3 w-3" /> Aberto agora
          </p>
        </div>
        <div className="h-12 rounded-xl bg-white/70" />
        <div className="h-12 rounded-xl bg-white/50" />
      </div>
    </div>
  )
}

function TelaSite({ ativa }) {
  return (
    <div className="flex h-full flex-col bg-[#14110F] text-[#F5EBDD]">
      <div className="flex items-center justify-between px-3 py-2.5 text-[11px]">
        <span className="font-display font-bold tracking-wide">CAIO</span>
        <span className="text-[#C9A26B]">Cortes · Barba</span>
      </div>
      <div className="mx-3 grid h-28 place-items-end rounded-xl bg-[linear-gradient(160deg,#3A2A1E,#14110F)] p-2.5">
        <p className="font-display text-[15px] font-bold leading-tight">Seu corte de sábado, sem fila.</p>
      </div>
      <div className="mx-3 mt-2.5 grid grid-cols-2 gap-2 text-[10px]">
        <div className="rounded-lg bg-[#221C17] p-2">Corte<br /><b className="text-[#C9A26B]">R$ 40</b></div>
        <div className="rounded-lg bg-[#221C17] p-2">Corte + barba<br /><b className="text-[#C9A26B]">R$ 65</b></div>
      </div>
      <div className="relative mx-3 mt-auto mb-4">
        <div className={`rounded-full bg-zap py-2.5 text-center text-[12px] font-bold text-[#062E16] ${ativa ? 'botao-tocado' : ''}`}>
          Agendar pelo WhatsApp
        </div>
        {ativa && <span className="toque" aria-hidden="true" />}
      </div>
    </div>
  )
}

function TelaZap({ ativa }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 bg-[#1F2C34] px-3.5 py-3">
        <div className="grid h-8 w-8 place-items-center rounded-full bg-zap-escuro font-display text-xs font-bold">BC</div>
        <div className="leading-tight">
          <p className="text-sm font-semibold">Barbearia do Caio</p>
          <p className="text-[11px] text-[#8696A0]">online</p>
        </div>
      </div>
      <div key={ativa ? 'on' : 'off'} className="flex flex-1 flex-col gap-2 bg-[#0B141A] px-3 py-4 text-[13px]">
        <p className="mx-auto mb-1 rounded-md bg-[#182229] px-2 py-0.5 text-[10px] text-[#8696A0]">Mensagem enviada pelo site</p>
        <div className="balao ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#005C4B] px-2.5 py-1.5" style={{ animationDelay: '0.3s' }}>
          Olá! Vi o site e quero agendar um corte no sábado de manhã.
          <span className="mt-0.5 block text-right text-[10px] text-[#8696A0]">09:41</span>
        </div>
        <div className="balao max-w-[85%] rounded-lg rounded-tl-none bg-[#1F2C34] px-2.5 py-1.5" style={{ animationDelay: '1.5s' }}>
          Bom dia! Tenho 9h ou 10h30. Qual fica melhor?
          <span className="mt-0.5 block text-right text-[10px] text-[#8696A0]">09:42</span>
        </div>
        <div className="balao ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#005C4B] px-2.5 py-1.5" style={{ animationDelay: '2.7s' }}>
          9h, fechado!
          <span className="mt-0.5 block text-right text-[10px] text-[#8696A0]">09:42</span>
        </div>
      </div>
    </div>
  )
}

// ?etapa=0|1|2 na barra de endereço congela uma cena (útil para tirar fotos)
function etapaFixa() {
  if (typeof window === 'undefined') return null
  const n = new URLSearchParams(window.location.search).get('etapa')
  return n != null && ETAPAS[n] ? Number(n) : null
}

export function CelularVivo() {
  const fixa = etapaFixa()
  const parado = semMovimento() || fixa != null
  const [etapa, setEtapa] = useState(fixa ?? (parado ? 2 : 0))
  const [visivel, setVisivel] = useState(true)
  const caixa = useRef(null)

  // Só anima quando o celular está na tela (poupa bateria e processador)
  useEffect(() => {
    const el = caixa.current
    if (!el || parado) return
    const obs = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [parado])

  useEffect(() => {
    if (parado || !visivel) return
    const id = setTimeout(() => setEtapa((e) => (e + 1) % ETAPAS.length), ETAPAS[etapa].tempo)
    return () => clearTimeout(id)
  }, [etapa, visivel, parado])

  const telas = [TelaBusca, TelaSite, TelaZap]

  return (
    <div ref={caixa} className="relative z-10 flex flex-col items-center gap-4">
      <div className="w-[230px] rounded-[2.2rem] border border-borda bg-[#0B141A] p-2 shadow-[0_30px_80px_-20px_#8B5CF680]">
        <div className="relative h-[352px] overflow-hidden rounded-[1.8rem] bg-[#0B141A]">
          {telas.map((Tela, i) => (
            <div
              key={i}
              className="tela absolute inset-0"
              data-estado={i === etapa ? 'atual' : i === (etapa + ETAPAS.length - 1) % ETAPAS.length ? 'saindo' : 'esperando'}
              aria-hidden={i !== etapa}
            >
              <Tela ativa={i === etapa} />
            </div>
          ))}
        </div>
      </div>
      <ol className="flex items-center gap-2 text-xs" aria-label="Como o cliente chega até você">
        {ETAPAS.map((e, i) => (
          <li key={e.nome} className="flex items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-1 transition-colors duration-500 ${
                i === etapa ? 'border-zap bg-zap/15 text-texto' : 'border-borda bg-noite text-suave'
              }`}
            >
              {e.nome}
            </span>
            {i < ETAPAS.length - 1 && <span className="text-suave">›</span>}
          </li>
        ))}
      </ol>
    </div>
  )
}

// Inclina a cena em 3D seguindo o mouse (computador) ou a inclinação do celular (Android)
export function useInclinacao() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || semMovimento()) return
    let quadro = 0
    const aplicar = (x, y) => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => {
        el.style.setProperty('--incl-x', `${(-y * 10).toFixed(2)}deg`)
        el.style.setProperty('--incl-y', `${(x * 14).toFixed(2)}deg`)
      })
    }
    const mouse = (ev) => {
      const r = el.getBoundingClientRect()
      const x = Math.max(-1, Math.min(1, (ev.clientX - (r.left + r.width / 2)) / (r.width / 2)))
      const y = Math.max(-1, Math.min(1, (ev.clientY - (r.top + r.height / 2)) / (r.height / 2)))
      aplicar(x, y)
    }
    const sair = () => aplicar(0, 0)
    const giro = (ev) => {
      if (ev.gamma == null) return
      aplicar(Math.max(-1, Math.min(1, ev.gamma / 30)), Math.max(-1, Math.min(1, (ev.beta - 45) / 30)))
    }
    window.addEventListener('pointermove', mouse, { passive: true })
    document.addEventListener('pointerleave', sair)
    window.addEventListener('deviceorientation', giro, { passive: true })
    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('pointermove', mouse)
      document.removeEventListener('pointerleave', sair)
      window.removeEventListener('deviceorientation', giro)
    }
  }, [])
  return ref
}
