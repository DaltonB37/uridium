// Peças em comum das duas versões finais (nascidas da v4 "Galáxia").
import { useEffect, useState } from 'react'
import { Home, LayoutGrid, Tag, HelpCircle, Check } from 'lucide-react'
import { Logo, BotaoZap, IconeZap, preco } from '../components/ui'
import { PLANOS, MANUTENCAO, linkWhatsApp, MSG_PADRAO } from '../config'
import SpotlightCard from '../terceiros/reactbits/SpotlightCard'

export const RAMOS = ['barbearias', 'lanchonetes', 'distribuidoras', 'clínicas', 'lojas', 'estúdios']
export const MENOR_PRECO = Math.min(...PLANOS.map((p) => p.preco))

export function usaMovimentoReduzido() {
  const [parado] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  return parado
}

export function Topo() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Logo />
        <BotaoZap className="!px-5 !py-2.5 text-sm">Orçamento</BotaoZap>
      </div>
    </header>
  )
}

export function Precos({ corLuz = 'rgba(139,92,246,0.22)' }) {
  return (
    <section id="precos" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">Preço fechado. Metade só na entrega.</h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PLANOS.map((p) => (
            <SpotlightCard key={p.nome} spotlightColor={corLuz} className={`cartao-luz flex flex-col ${p.destaque ? 'destaque' : ''}`}>
              {p.destaque && <span className="mb-3 self-start rounded-full bg-zap/15 px-3 py-1 text-xs font-semibold text-zap">O mais escolhido</span>}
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

// Menu flutuante tipo "dock" (inspirado no Dock do React Bits, mais simples e leve)
export function MenuFlutuante() {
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
    <nav className={`dock ${aparece ? 'ver' : ''}`} aria-label="Atalhos">
      {itens.map(({ href, rotulo, Icone }) => (
        <a key={href} href={href} aria-label={rotulo}><Icone className="h-5 w-5" /><span>{rotulo}</span></a>
      ))}
      <a href={linkWhatsApp(MSG_PADRAO)} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" className="zap">
        <IconeZap className="h-5 w-5" /><span>WhatsApp</span>
      </a>
    </nav>
  )
}

export function PularConteudo() {
  return (
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-roxo focus:px-4 focus:py-2">
      Pular para o conteúdo
    </a>
  )
}
