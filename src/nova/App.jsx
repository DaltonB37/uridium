// Uridium · versão nova (prévia em nova.html). Preços e textos vêm de src/config.js.
import { useState, useRef } from 'react'
import { Check, ArrowRight, Plus, Smartphone, Search, MessageCircle, ExternalLink } from 'lucide-react'
import { AGENCIA, PLANOS, PROJETOS, COMBOS, SERVICOS, MANUTENCAO, linkWhatsApp, MSG_PADRAO } from '../config'
import { COMPARA, DUVIDAS } from '../textos'
import { IconeZap, IconeInstagram, IconeYouTube, IconeThreads } from '../components/ui'

const real = (v) => 'R$ ' + v.toLocaleString('pt-BR')
const PAGINA = { lanchonete: 'cardapio-digital', barbearia: 'site-para-barbearia', distribuidora: 'app-de-pedidos-delivery', loja: 'loja-virtual-de-roupas', estetica: 'site-para-clinica-de-estetica', carros: 'site-para-revenda-de-carros', bike: 'site-para-loja-de-bikes', tatuagem: 'site-para-estudio-de-tatuagem' }
// Exemplo do que chega no WhatsApp do dono quando o cliente usa a demo de cada ramo (texto ilustrativo)
const PEDIDO = {
  lanchonete: '🍔 Pedido: 2x X-Bacon (sem cebola), 1 Coca 2L. Entrega no Itapuã. Troco pra R$ 100.',
  barbearia: '✂️ Agendamento: Corte + barba com o Rafa, sábado às 10h.',
  distribuidora: '🚚 Pedido: 1 botijão P13 + 2 galões de água. Entrega na Praia da Costa, pago no Pix.',
  estetica: '✨ Quero agendar uma avaliação de limpeza de pele na quinta à tarde.',
  loja: '👗 Pedido: Vestido midi (M, verde) + cupom PRIMEIRA10. Retiro na loja.',
  carros: '🚗 Tenho interesse no Onix 2021 e quero agendar um test drive.',
  bike: '🚲 Quero agendar um test ride da bike urbana no sábado.',
  tatuagem: '🖋️ Orçamento: fineline no antebraço, 10 cm, preto. Tenho referência.',
}

function BotaoZap({ mensagem = MSG_PADRAO, children = 'Pedir orçamento no WhatsApp', className = '' }) {
  return (
    <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener" className={`btn btn-zap ${className}`}>
      <IconeZap className="h-5 w-5" /> {children}
    </a>
  )
}

function Topo() {
  return (
    <header className="topo">
      <div className="wrap flex h-[68px] items-center justify-between gap-6">
        <a href="#inicio" aria-label="Uridium, voltar ao início"><img src="./logo-horizontal-escuro.svg" alt="Uridium" width="150" height="29" className="h-7 w-auto" /></a>
        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          <a className="link" href="#projetos">Projetos prontos</a>
          <a className="link" href="#planos">Preços</a>
          <a className="link" href="#duvidas">Dúvidas</a>
        </nav>
        <a href={linkWhatsApp(MSG_PADRAO)} target="_blank" rel="noopener" className="btn btn-zap !min-h-[44px] !px-4 text-sm">
          <IconeZap className="h-4 w-4" /> <span className="hidden sm:inline">Falar no WhatsApp</span><span className="sm:hidden">WhatsApp</span>
        </a>
      </div>
    </header>
  )
}

function Hero() {
  const [ramo, setRamo] = useState('lanchonete')
  const [trocando, setTrocando] = useState(false)
  const timer = useRef(0)
  const atual = PROJETOS.find((p) => p.pasta === ramo)
  const [src, setSrc] = useState(`./demos/${ramo}/index.html`)

  const escolher = (pasta) => {
    if (pasta === ramo) return
    setRamo(pasta)
    setTrocando(false)
    requestAnimationFrame(() => setTrocando(true))
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setSrc(`./demos/${pasta}/index.html`), 320)
  }

  return (
    <section id="inicio" className="hero">
      <div className="malha" aria-hidden="true" />
      <div className="wrap grid items-center gap-14 pb-20 pt-12 lg:grid-cols-[1.15fr_.85fr] lg:pb-24 lg:pt-14">
        <div>
          <h1 className="titulo entra text-[clamp(2.6rem,5.2vw,4.6rem)]">
            Seu cliente acha você no Google e pede no seu WhatsApp.
          </h1>
          <p className="lead entra entra-2 mt-6">
            Sites, cardápios digitais e apps de pedidos para negócios da Grande Vitória. A partir de <strong className="text-texto">{real(PLANOS[0].preco)}</strong>, pronto em até 7 dias úteis, sem mensalidade.
          </p>
          <div className="entra entra-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <BotaoZap />
            <a href="#projetos" className="btn btn-linha">Ver projetos prontos <ArrowRight className="h-4 w-4" /></a>
          </div>
          <p className="entra entra-4 mt-6 text-sm text-suave">50% para começar e 50% só na entrega · O site e os arquivos são seus</p>
        </div>

        <div className="flex flex-col items-center gap-5">
          <div className="entra-cel relative">
            <div className="celular">
              <div className="tela">
                <div className="ilha" aria-hidden="true" />
                <iframe key={src} src={src} title={`Demonstração: ${atual.nome} para ${atual.nicho.toLowerCase()}`} loading="eager" />
                <div className={`cortina ${trocando ? 'ativa' : ''}`} style={{ '--cor': atual.cor[1] }} onAnimationEnd={() => setTrocando(false)} aria-hidden="true" />
              </div>
            </div>
            <div className="balao absolute -left-6 hidden w-60 sm:block lg:-left-36" style={{ top: "38%" }} aria-live="polite">
              {PEDIDO[ramo]}
              <small>chegou no seu WhatsApp ✓✓</small>
            </div>
          </div>
          <div className="w-full max-w-md">
            <p className="mb-3 text-center text-sm text-suave">Toque no seu ramo e teste a demo de verdade:</p>
            <div className="ramos" role="group" aria-label="Escolha o ramo da demonstração">
              {PROJETOS.map((p) => (
                <button key={p.pasta} type="button" className="ramo" style={{ '--cor': p.cor[0] }} aria-pressed={ramo === p.pasta} onClick={() => escolher(p.pasta)}>
                  <span className="ponto" aria-hidden="true" /> {p.nicho.split(' e ')[0].replace('Lojas de roupas', 'Lojas')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Caminho() {
  return (
    <section className="secao" aria-labelledby="caminho-t">
      <div className="wrap">
        <h2 id="caminho-t" className="h2 max-w-3xl">Do Google ao seu WhatsApp, sem pagar comissão.</h2>
        <p className="lead mt-5">É assim que um cliente novo chega até você. Exemplo ilustrativo com a demo de lanchonete.</p>
        <div className="passos mt-14">
          <div className="passo">
            <p className="marca flex items-center gap-2"><Search className="h-4 w-4" /> Procura no Google</p>
            <div className="google mt-5" aria-label="Exemplo de resultado no Google">
              <p className="url">uridium.com.br › demos › lanchonete</p>
              <p className="tit">Brasa &amp; Pão · Cardápio e pedidos em Vila Velha</p>
              <p className="desc">Monte seu lanche, escolha entrega ou retirada e peça direto no WhatsApp.</p>
            </div>
            <p className="mt-5 text-suave">Com SEO e perfil no Google Meu Negócio, quem procura perto de você te encontra.</p>
          </div>
          <div className="passo">
            <p className="marca flex items-center gap-2"><Smartphone className="h-4 w-4" /> Monta o pedido no site</p>
            <div className="miniapp mt-5"><img src="./telas/lanchonete.jpeg" alt="Tela do cardápio digital da demo de lanchonete" loading="lazy" /></div>
            <p className="mt-5 text-suave">Escolhe, personaliza e confere o total, sem baixar aplicativo.</p>
          </div>
          <div className="passo">
            <p className="marca flex items-center gap-2"><MessageCircle className="h-4 w-4" /> Chega pronto no WhatsApp</p>
            <div className="mt-5 flex min-h-[230px] flex-col justify-end gap-3 rounded-2xl bg-[#0b141a] p-4">
              <div className="balao ml-auto max-w-[90%]">{PEDIDO.lanchonete}<small>19:42 ✓✓</small></div>
            </div>
            <p className="mt-5 text-suave">Você confirma e vende. O dinheiro é seu, sem taxa por pedido.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Projetos() {
  return (
    <section id="projetos" className="secao border-t border-linha" aria-labelledby="projetos-t">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 id="projetos-t" className="h2">Projetos prontos para o seu ramo</h2>
            <p className="lead mt-5">Cada um já funciona: abra no celular e teste. A gente coloca a sua marca, seus produtos e seus preços.</p>
          </div>
        </div>
        <div className="vitrine mt-14">
          {PROJETOS.map((p) => (
            <article key={p.pasta} className="projeto" style={{ '--cor': p.cor[0] }}>
              <div className="foto"><img src={`./telas/${p.pasta}.jpeg`} alt={`Tela do projeto ${p.nome}`} loading="lazy" /></div>
              <div className="corpo">
                <p className="text-sm text-suave">{p.nicho}</p>
                <h3 className="font-display text-xl font-semibold tracking-tight">{p.nome}</h3>
                <p className="num mt-1"><span className="font-display text-2xl font-bold">{real(p.preco)}</span> <span className="text-sm text-suave">· {p.prazo}</span></p>
                <div className="mt-4 flex gap-2">
                  <a href={`./demos/${p.pasta}/`} target="_blank" rel="noopener" className="btn btn-linha !min-h-[44px] flex-1 !px-3 text-sm"><ExternalLink className="h-4 w-4" /> Testar demo</a>
                  <a href={linkWhatsApp(`Olá! Vi o projeto "${p.nome}" para ${p.nicho.toLowerCase()} no site e quero um para o meu negócio.`)} target="_blank" rel="noopener" className="btn btn-zap !min-h-[44px] flex-1 !px-3 text-sm">Quero este</a>
                </div>
                <a href={`./${PAGINA[p.pasta]}/`} className="mt-3 text-sm text-suave underline decoration-[#3a3548] hover:text-texto">Saiba mais sobre {p.nome.toLowerCase()}</a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-suave">Seu ramo não está aqui? Oficina, pet shop, academia, imobiliária... <a className="text-texto underline decoration-[#5b5470] hover:decoration-white" href={linkWhatsApp('Olá! Tenho um negócio que não está nos projetos prontos e quero saber se vocês fazem.')} target="_blank" rel="noopener">Fale com a gente</a> e adaptamos o projeto mais parecido.</p>
      </div>
    </section>
  )
}

function Planos() {
  return (
    <section id="planos" className="secao border-t border-linha" aria-labelledby="planos-t">
      <div className="wrap">
        <h2 id="planos-t" className="h2 max-w-3xl">Preço fechado, pagamento único.</h2>
        <p className="lead mt-5">Sem mensalidade obrigatória. A manutenção de {real(MANUTENCAO)}/mês é opcional, para quem quer que a gente cuide das alterações.</p>
        <div className="planos mt-14">
          {PLANOS.map((p) => (
            <article key={p.nome} className={`plano ${p.destaque ? 'destaque' : ''}`}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold">{p.nome}</h3>
                {p.destaque && <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-tinta">Mais escolhido</span>}
              </div>
              <p className="mt-2 text-suave">{p.resumo}</p>
              <p className="num mt-6 font-display text-5xl font-extrabold tracking-tight">{real(p.preco)}</p>
              <p className="mt-1 text-sm text-suave">pronto em {p.prazo}</p>
              <ul className="mt-6 flex-1">
                {p.itens.map((i) => <li key={i}><Check className="h-4 w-4" /> {i}</li>)}
              </ul>
              <BotaoZap mensagem={`Olá! Vim pelo site da Uridium e quero o plano ${p.nome}.`} className="mt-7 w-full">Quero o {p.nome}</BotaoZap>
            </article>
          ))}
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight">Pacotes de lançamento</h3>
            <p className="mt-2 text-suave">Combinações com desconto para começar completo.</p>
            <div className="tabela mt-6">
              {COMBOS.map((c) => (
                <div key={c.nome}>
                  <div>
                    <p className="font-medium">{c.nome}</p>
                    <p className="text-sm text-suave">{c.itens.join(' + ')}</p>
                  </div>
                  <p className="valor num text-right">
                    {c.adicional ? `+ ${real(c.adicional)}` : real(c.por)}
                    <span className="block text-xs font-normal text-suave line-through">{real(c.adicional ? c.adicionalDe : c.de)}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div id="estudio">
            <h3 className="font-display text-2xl font-semibold tracking-tight">Serviços avulsos</h3>
            <p className="mt-2 text-suave">Marca, vídeo, Google e WhatsApp configurado.</p>
            <div className="tabela mt-6">
              {SERVICOS.map((s) => (
                <div key={s.nome}>
                  <div>
                    <p className="font-medium">{s.nome}</p>
                    <p className="text-sm text-suave">{s.desc}</p>
                  </div>
                  <p className="valor num text-right">{real(s.preco)}{s.unidade && <span className="block text-xs font-normal text-suave">{s.unidade}</span>}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Comparativo() {
  const linhas = [
    ['Quanto custa', COMPARA[0].preco, COMPARA[1].preco, `A partir de ${real(PLANOS[0].preco)}`],
    ['Prazo', '30 a 60 dias', 'Você monta sozinho', 'Até 7 dias úteis'],
    ['Mensalidade', 'Depende', 'Para sempre', 'Não tem (manutenção opcional)'],
    ['Se parar de pagar', 'Depende do contrato', 'O site sai do ar', 'O site continua seu'],
  ]
  return (
    <section className="secao border-t border-linha" aria-labelledby="compara-t">
      <div className="wrap">
        <h2 id="compara-t" className="h2 max-w-3xl">Quanto custa ter um site de verdade?</h2>
        <p className="lead mt-5">Comparando com os caminhos mais comuns para um pequeno negócio. Valores de referência de mercado, que variam por região.</p>
        <div className="mt-12 overflow-x-auto">
          <table className="compara min-w-[680px]">
            <thead><tr><th scope="col"><span className="sr-only">Item</span></th><th scope="col">{COMPARA[0].nome}</th><th scope="col">{COMPARA[1].nome}</th><th scope="col" className="nos">Uridium</th></tr></thead>
            <tbody>
              {linhas.map(([t, a, b, n]) => (
                <tr key={t}><th scope="row" className="font-medium">{t}</th><td className="text-suave">{a}</td><td className="text-suave">{b}</td><td className="nos font-medium">{n}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Duvidas() {
  return (
    <section id="duvidas" className="secao border-t border-linha" aria-labelledby="duvidas-t">
      <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 id="duvidas-t" className="h2">Dúvidas comuns</h2>
          <p className="lead mt-5">Não achou a sua? Pergunte no WhatsApp, a gente responde rápido.</p>
        </div>
        <div className="border-t border-linha">
          {DUVIDAS.map(([q, r]) => (
            <details key={q} className="duvida">
              <summary>{q}<span className="mais" aria-hidden="true"><Plus className="h-4 w-4" /></span></summary>
              <p>{r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Fecho() {
  return (
    <section className="pb-20" aria-labelledby="fecho-t">
      <div className="wrap">
        <div className="fecho px-6 py-16 text-center sm:px-14 sm:py-24">
          <h2 id="fecho-t" className="titulo mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4rem)]">Bora colocar o seu negócio no Google e no WhatsApp?</h2>
          <p className="lead mx-auto mt-5">Conte o que você vende. Respondemos com uma proposta e uma prévia de como fica com a sua marca.</p>
          <div className="mt-9 flex justify-center"><BotaoZap /></div>
        </div>
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer className="border-t border-linha py-12 text-sm text-suave">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3">
          <img src="./logo-horizontal-escuro.svg" alt="Uridium" width="150" height="29" className="h-7 w-auto self-start" />
          <p>{AGENCIA.slogan} Grande Vitória (ES).</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="#projetos" className="py-2 hover:text-texto">Projetos prontos</a>
          <a href="#planos" className="py-2 hover:text-texto">Preços</a>
          <a href="#duvidas" className="py-2 hover:text-texto">Dúvidas</a>
          <span className="flex gap-4 pl-1">
            <a href={AGENCIA.instagram} target="_blank" rel="noopener" aria-label="Instagram da Uridium" className="p-1 hover:text-texto"><IconeInstagram className="h-5 w-5" /></a>
            <a href={AGENCIA.youtube} target="_blank" rel="noopener" aria-label="YouTube da Uridium" className="p-1 hover:text-texto"><IconeYouTube className="h-5 w-5" /></a>
            <a href={AGENCIA.threads} target="_blank" rel="noopener" aria-label="Threads da Uridium" className="p-1 hover:text-texto"><IconeThreads className="h-5 w-5" /></a>
          </span>
        </nav>
      </div>
      <div className="wrap mt-10 flex flex-col justify-between gap-2 border-t border-linha pt-6 sm:flex-row">
        <p>© {new Date().getFullYear()} Uridium · {AGENCIA.email}</p>
        <p><a href="./privacidade.html" className="hover:text-texto">Privacidade</a> · <a href="./lgpd.html" className="hover:text-texto">LGPD</a></p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-tinta">Pular para o conteúdo</a>
      <Topo />
      <main id="conteudo">
        <Hero />
        <Caminho />
        <Projetos />
        <Planos />
        <Comparativo />
        <Duvidas />
        <Fecho />
      </main>
      <Rodape />
    </>
  )
}
