// Gera as páginas por serviço e por cidade (para o Google) em public/<slug>/index.html
// e atualiza public/sitemap.xml. Preços e prazos vêm de src/config.js.
// Rodar: node scripts/gerar-paginas.mjs   (depois: npm run build)
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { AGENCIA, PLANOS, PROJETOS, MANUTENCAO } from '../src/config.js'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const SITE = 'https://uridium.com.br'
const HOJE = new Date().toISOString().slice(0, 10)
const real = (n) => 'R$ ' + n.toLocaleString('pt-BR')
const zap = (msg) => `https://wa.me/${AGENCIA.whatsapp}?text=${encodeURIComponent(msg)}`
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const proj = (p) => PROJETOS.find((x) => x.pasta === p)

// ---------- Páginas de serviço (uma por ramo) ----------
const RAMOS = [
  {
    slug: 'cardapio-digital', pasta: 'lanchonete',
    titulo: 'Cardápio digital para lanchonete e restaurante',
    h1: 'Cardápio digital com pedido no WhatsApp, sem comissão de aplicativo',
    busca: 'cardápio digital',
    intro: 'Seu cliente abre o cardápio no celular, escolhe os lanches com adicionais e observações, e o pedido chega pronto no seu WhatsApp. Sem taxa por pedido: o pagamento é direto com você.',
    para: 'Lanchonetes, hamburguerias, pizzarias, açaís, marmitarias e restaurantes.',
    dor: 'Quem vende pelo WhatsApp perde tempo mandando foto do cardápio e anotando pedido picado em várias mensagens. E quem está nos aplicativos de entrega paga comissão em cada venda.',
    faq: ['Cobra alguma taxa por pedido?', 'Não. O pedido chega no seu WhatsApp e o pagamento é combinado direto com o seu cliente, como você já faz hoje.'],
  },
  {
    slug: 'site-para-barbearia', pasta: 'barbearia',
    titulo: 'Site para barbearia e salão com agendamento',
    h1: 'Site para barbearia com agendamento pelo WhatsApp',
    busca: 'site para barbearia',
    intro: 'O cliente escolhe o serviço, o barbeiro, o dia e o horário. O agendamento chega pronto no seu WhatsApp, e você não precisa parar o corte para responder.',
    para: 'Barbearias, salões de beleza, esmalterias e estúdios de sobrancelha.',
    dor: 'Responder "tem horário hoje?" o dia inteiro atrapalha o atendimento de quem está na cadeira. E cliente que não recebe resposta rápida marca em outro lugar.',
    faq: ['Preciso pagar sistema de agenda por mês?', `Não. O site tem pagamento único. A manutenção de ${real(MANUTENCAO)}/mês é opcional, para quem quer que a gente cuide das alterações.`],
  },
  {
    slug: 'app-de-pedidos-delivery', pasta: 'distribuidora',
    titulo: 'App de pedidos para distribuidora e delivery',
    h1: 'App de pedidos para distribuidora, disk gás e delivery',
    busca: 'app de pedidos',
    intro: 'Um app que o cliente instala no Android ou no iPhone direto pelo navegador, sem loja de aplicativos. Ele monta o carrinho, escolhe o bairro e o troco, e o pedido chega organizado no seu WhatsApp.',
    para: 'Distribuidoras de bebidas, disk gás e água, mercadinhos, depósitos e delivery em geral.',
    dor: 'Pedido por mensagem solta vira confusão: falta o endereço, o troco, a marca certa. Com o app, tudo chega completo e na mesma ordem.',
    faq: ['O cliente precisa baixar na Play Store?', 'Não. Ele abre o link e toca em "Adicionar à tela inicial". O ícone fica no celular como um app comum.'],
  },
  {
    slug: 'loja-virtual-de-roupas', pasta: 'loja',
    titulo: 'Loja virtual para loja de roupas',
    h1: 'Vitrine online para loja de roupas, com venda no WhatsApp',
    busca: 'loja virtual de roupas',
    intro: 'Catálogo com fotos, cores e tamanhos de cada peça, sacola de compras com cupom e o pedido finalizado no seu WhatsApp, com tudo anotado.',
    para: 'Lojas de roupas, moda praia, calçados, acessórios e brechós.',
    dor: 'Mandar foto por foto no WhatsApp e responder "tem no M?" toma o dia. Com a vitrine, o cliente vê tudo e já chama com a peça escolhida.',
    faq: ['Consigo vender para fora da minha cidade?', 'Sim. O cliente de qualquer lugar vê a vitrine e fecha a compra com você pelo WhatsApp. O frete e o pagamento você combina como já faz hoje.'],
  },
  {
    slug: 'site-para-clinica-de-estetica', pasta: 'estetica',
    titulo: 'Site para clínica de estética',
    h1: 'Site para clínica de estética com quiz e agendamento',
    busca: 'site para clínica de estética',
    intro: 'Um quiz que indica o tratamento ideal para cada cliente, o agendamento da avaliação direto no seu WhatsApp e uma área para pacotes e vale-presente.',
    para: 'Clínicas de estética, esteticistas, depilação, massagem e spas.',
    dor: 'Muita gente quer cuidar da pele ou do corpo, mas não sabe qual tratamento pedir. O quiz ajuda a pessoa a escolher e chegar até você já interessada.',
    faq: ['Dá para vender vale-presente?', 'Sim. O site tem uma área de pacotes e vale-presente, e o pedido chega no seu WhatsApp para você combinar o pagamento.'],
  },
  {
    slug: 'site-para-revenda-de-carros', pasta: 'carros',
    titulo: 'Site para revenda de carros',
    h1: 'Site para revenda de carros com estoque online',
    busca: 'site para revenda de carros',
    intro: 'Seu estoque inteiro no celular do cliente, com filtros e ficha completa de cada carro, simulador de financiamento e avaliação do carro na troca. O interesse e o test drive chegam no seu WhatsApp.',
    para: 'Revendas, garagens, lojas de seminovos e lojas de motos.',
    dor: 'Anúncio solto em grupo e marketplace some no meio dos outros. Com o site, você manda um link só com todo o estoque, e o cliente já chega sabendo o que quer.',
    faq: ['Eu consigo atualizar o estoque?', `Sim. Você manda as fotos e os dados pelo WhatsApp e a gente atualiza na manutenção de ${real(MANUTENCAO)}/mês, ou combinamos outro jeito no projeto.`],
  },
  {
    slug: 'site-para-loja-de-bikes', pasta: 'bike',
    titulo: 'Site para loja de bikes elétricas',
    h1: 'Site para loja de bikes elétricas com comparador',
    busca: 'site para loja de bikes',
    intro: 'Catálogo com cores e um comparador de modelos lado a lado, calculadora de economia e agendamento de test ride e revisão no seu WhatsApp.',
    para: 'Lojas de bikes elétricas, scooters, patinetes e oficinas de bike.',
    dor: 'Quem vai comprar uma bike elétrica compara muito antes de decidir. O comparador mostra as diferenças de cada modelo sem você precisar explicar tudo de novo.',
    faq: ['Dá para agendar revisão pelo site?', 'Sim. O cliente escolhe o serviço e o dia, e o pedido chega no seu WhatsApp para você confirmar.'],
  },
  {
    slug: 'site-para-estudio-de-tatuagem', pasta: 'tatuagem',
    titulo: 'Site para estúdio de tatuagem',
    h1: 'Site para estúdio de tatuagem com orçamento e agenda',
    busca: 'site para estúdio de tatuagem',
    intro: 'Portfólio com filtro por estilo, orçamento guiado com valor estimado na hora e agendamento de sessão e flash day pelo seu WhatsApp.',
    para: 'Estúdios de tatuagem, tatuadores independentes e estúdios de piercing.',
    dor: 'Responder "quanto fica?" sem saber tamanho, lugar e estilo toma tempo. O orçamento guiado já manda essas informações para você.',
    faq: ['O valor do orçamento é fechado?', 'Não. O site mostra um valor estimado para o cliente ter uma ideia. O preço final você confirma na conversa pelo WhatsApp.'],
  },
]

// ---------- Páginas por cidade ----------
const CIDADES = [
  { slug: 'criacao-de-sites-vila-velha', nome: 'Vila Velha', bairros: 'Praia da Costa, Itapuã, Centro, Glória, Coqueiral de Itaparica e Praia de Itaparica',
    intro: 'A Uridium é de Vila Velha e cria sites para os negócios da cidade: do comércio da Glória aos restaurantes da orla de Itapuã e da Praia da Costa.' },
  { slug: 'criacao-de-sites-vitoria', nome: 'Vitória', bairros: 'Jardim Camburi, Jardim da Penha, Praia do Canto, Centro, Bento Ferreira e Mata da Praia',
    intro: 'Criamos sites para negócios de Vitória, de Jardim Camburi ao Centro. Somos da Grande Vitória e o atendimento é todo pelo WhatsApp, sem você sair da loja.' },
  { slug: 'criacao-de-sites-serra', nome: 'Serra', bairros: 'Laranjeiras, Jacaraípe, Manguinhos, Serra Sede, Colina de Laranjeiras e Feu Rosa',
    intro: 'Criamos sites para negócios da Serra, de Laranjeiras a Jacaraípe. Somos da Grande Vitória e o atendimento é todo pelo WhatsApp.' },
  { slug: 'criacao-de-sites-cariacica', nome: 'Cariacica', bairros: 'Campo Grande, Itacibá, Jardim América, Alto Lage e Cariacica Sede',
    intro: 'Criamos sites para negócios de Cariacica, de Campo Grande a Itacibá. Somos da Grande Vitória e o atendimento é todo pelo WhatsApp.' },
]

const FAQ_GERAL = [
  ['Preciso pagar mensalidade?', `Não. O site tem pagamento único. A manutenção de ${real(MANUTENCAO)}/mês é opcional, para quem quer que a gente cuide das alterações e da hospedagem.`],
  ['Como é o pagamento?', '50% para começar e 50% na entrega, no Pix ou no cartão por link.'],
  ['Preciso ter domínio (.com.br)?', 'Não para começar: o site pode ir ao ar num endereço gratuito. Quando quiser, você registra o seu domínio (cerca de R$ 40 por ano no Registro.br) e nós conectamos.'],
  ['O site é meu mesmo?', 'Sim. Você recebe todos os arquivos. Se um dia quiser trocar de hospedagem ou de profissional, leva tudo com você.'],
]

// ---------- Peças de HTML ----------
const BOTAO = (msg, texto = 'Pedir orçamento no WhatsApp') =>
  `<a class="zap" href="${esc(zap(msg))}" target="_blank" rel="noopener">${texto}</a>`

const FAQ = (lista) => `<section><h2>Perguntas frequentes</h2>${lista.map(([p, r]) => `<details><summary>${esc(p)}</summary><p>${esc(r)}</p></details>`).join('')}</section>`

const LINKS = (atual) => `<section class="links"><div><h2>Projetos por ramo</h2><ul>${RAMOS.filter((r) => r.slug !== atual).map((r) => `<li><a href="../${r.slug}/">${esc(r.titulo)}</a></li>`).join('')}</ul></div><div><h2>Cidades que atendemos</h2><ul>${CIDADES.filter((c) => c.slug !== atual).map((c) => `<li><a href="../${c.slug}/">Criação de sites em ${c.nome}</a></li>`).join('')}<li>E qualquer cidade do Brasil, pelo WhatsApp</li></ul></div></section>`

const PASSOS = `<section><h2>Como funciona</h2><ol class="passos"><li><b>Você chama no WhatsApp</b> e conta sobre o seu negócio.</li><li><b>A gente manda a proposta</b> com o preço e o prazo, sem surpresa.</li><li><b>Você paga 50% para começar</b> e manda fotos, textos e logo (se tiver).</li><li><b>Você testa a prévia no celular</b> e pede os ajustes.</li><li><b>Paga os outros 50% na entrega</b> e o site vai ao ar.</li></ol></section>`

const faqLd = (lista) => ({ '@type': 'FAQPage', mainEntity: lista.map(([p, r]) => ({ '@type': 'Question', name: p, acceptedAnswer: { '@type': 'Answer', text: r } })) })
const trilha = (nome, url) => ({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Uridium', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: nome, item: url }] })

function pagina({ slug, titulo, descricao, ld, corpo }) {
  const url = `${SITE}/${slug}/`
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#07060B">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.png">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<link rel="icon" type="image/png" sizes="48x48" href="../favicon-48.png">
<link rel="icon" href="../favicon.ico" sizes="any">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../servicos.css">
<script type="application/ld+json">${json}</script>
</head>
<body>
<header class="topo"><a href="../" aria-label="Página inicial da Uridium"><img src="../logo-horizontal-escuro.svg" alt="Uridium" width="132" height="32"></a><a class="topo-zap" href="${esc(zap(MSG(slug)))}" target="_blank" rel="noopener">WhatsApp</a></header>
<main>
${corpo}
${LINKS(slug)}
</main>
<footer class="rodape"><p><b>Uridium</b> · ${esc(AGENCIA.slogan)} Grande Vitória (ES), atendimento em todo o Brasil.</p><p><a href="../">Página inicial</a> <a href="${esc(zap(MSG(slug)))}" target="_blank" rel="noopener">WhatsApp (27) 99274-8728</a> <a href="mailto:${AGENCIA.email}">${AGENCIA.email}</a> <a href="${AGENCIA.instagram}" rel="noopener">Instagram</a> <a href="${AGENCIA.youtube}" rel="noopener">YouTube</a> <a href="${AGENCIA.threads}" rel="noopener">Threads</a><a href="../privacidade.html">Privacidade</a></p></footer>
</body>
</html>
`
}

const MSGS = {}
const MSG = (slug) => MSGS[slug] || 'Olá! Vim pelo site da Uridium e quero um orçamento para o site do meu negócio.'

const ORG = { '@type': 'ProfessionalService', '@id': SITE + '/#empresa', name: 'Uridium', url: SITE + '/', telephone: '+55-27-99274-8728', email: AGENCIA.email, address: { '@type': 'PostalAddress', addressLocality: 'Vila Velha', addressRegion: 'ES', addressCountry: 'BR' } }

const saidas = []

for (const r of RAMOS) {
  const p = proj(r.pasta)
  MSGS[r.slug] = `Olá! Vim pelo site da Uridium e quero um orçamento de ${p.nome.toLowerCase()} (${p.nicho.toLowerCase()}).`
  const faq = [r.faq, ['Em quanto tempo fica pronto?', `Em até ${p.prazo}. O prazo começa a contar quando recebemos a entrada e as informações do seu negócio (fotos, textos e logo, se tiver).`], ...FAQ_GERAL]
  const titulo = `${r.titulo} em Vila Velha e Vitória (ES) | Uridium`
  const descricao = `${r.intro.split('. ')[0]}. ${real(p.preco)}, pronto em até ${p.prazo}. Atendemos Vila Velha, Vitória, Serra, Cariacica e todo o Brasil.`
  const corpo = `<section class="abre">
<div class="texto">
<p class="onde"><a href="../">Uridium</a> / ${esc(p.nicho)}</p>
<h1>${esc(r.h1)}</h1>
<p class="lead">${esc(r.intro)}</p>
<p class="preco"><strong>${real(p.preco)}</strong> pagamento único · pronto em até ${p.prazo}</p>
<div class="acoes">${BOTAO(MSGS[r.slug])}<a class="demo" href="../demos/${p.pasta}/">Testar a demo</a></div>
</div>
<a class="celular" href="../demos/${p.pasta}/" aria-label="Abrir a demo de ${esc(p.nome.toLowerCase())}"><img src="../telas/${p.pasta}.jpeg" alt="Tela da demo de ${esc(p.nome.toLowerCase())} no celular" width="585" height="1266" loading="eager"></a>
</section>
<section><h2>Para quem é</h2><p>${esc(r.para)}</p><p>${esc(r.dor)}</p></section>
<section><h2>O que vem no ${esc(p.nome.toLowerCase())}</h2><ul class="itens">${p.itens.map((i) => `<li>${esc(i)}</li>`).join('')}<li>Adaptado para celular, com a sua marca, suas fotos e seus preços</li><li>Publicação inclusa e botão de WhatsApp com mensagem pronta</li></ul>
<p class="nota">A demo é um exemplo funcionando. O seu projeto sai com o nome, as cores e os produtos do seu negócio.</p></section>
${PASSOS}
${FAQ(faq)}
<section class="final"><h2>Quer ver como fica com o nome do seu negócio?</h2><p>Chama no WhatsApp. A gente responde no mesmo dia útil.</p>${BOTAO(MSGS[r.slug], 'Falar no WhatsApp')}</section>`
  const url = `${SITE}/${r.slug}/`
  saidas.push({ slug: r.slug, html: pagina({ slug: r.slug, titulo, descricao, corpo, ld: [ORG, { '@type': 'Service', name: r.titulo, serviceType: r.busca, provider: { '@id': SITE + '/#empresa' }, areaServed: ['Vila Velha', 'Vitória', 'Serra', 'Cariacica', 'Brasil'], offers: { '@type': 'Offer', price: p.preco, priceCurrency: 'BRL' }, url }, faqLd(faq), trilha(r.titulo, url)] }) })
}

for (const c of CIDADES) {
  MSGS[c.slug] = `Olá! Vim pelo site da Uridium. Tenho um negócio em ${c.nome} e quero um orçamento de site.`
  const faq = [[`Vocês atendem presencialmente em ${c.nome}?`, 'O atendimento é todo pelo WhatsApp: proposta, envio de fotos, prévia e ajustes. Assim você não precisa sair do seu negócio, e tudo fica registrado na conversa.'], ['Em quanto tempo o site fica pronto?', 'De 3 a 10 dias úteis, conforme o projeto. O prazo começa a contar quando recebemos a entrada e as informações do seu negócio.'], ...FAQ_GERAL]
  const titulo = `Criação de sites em ${c.nome} (ES) | Uridium`
  const descricao = `Criação de sites, cardápio digital e app de pedidos para negócios de ${c.nome} (ES). O cliente acha você no Google e chama no seu WhatsApp. A partir de ${real(PLANOS[0].preco)}.`
  const corpo = `<section class="abre so-texto">
<div class="texto">
<p class="onde"><a href="../">Uridium</a> / ${c.nome}</p>
<h1>Criação de sites em ${c.nome}</h1>
<p class="lead">${esc(c.intro)}</p>
<p class="preco">A partir de <strong>${real(PLANOS[0].preco)}</strong> · pagamento único · 50% só na entrega</p>
<div class="acoes">${BOTAO(MSGS[c.slug])}</div>
</div>
</section>
<section><h2>Sites que trazem o cliente para o seu WhatsApp</h2><p>Quem procura no Google um serviço perto de casa, em bairros como ${esc(c.bairros)}, quer resolver rápido. Um site bem feito mostra o que você vende, seus preços e seu horário, e leva a pessoa direto para a conversa no seu WhatsApp, com a mensagem pronta.</p></section>
<section><h2>Planos</h2><div class="planos">${PLANOS.map((p) => `<div class="plano"><h3>${esc(p.nome)}</h3><p class="valor">${real(p.preco)}</p><p class="prazo">${esc(p.prazo)}</p><ul>${p.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section><h2>Projetos prontos por ramo</h2><p>Já temos projetos funcionando que adaptamos para o seu negócio. Toque para ver cada um:</p><ul class="ramos">${RAMOS.map((r) => { const p = proj(r.pasta); return `<li><a href="../${r.slug}/"><b>${esc(p.nicho)}</b><span>${esc(p.nome)} · ${real(p.preco)}</span></a></li>` }).join('')}</ul></section>
${PASSOS}
${FAQ(faq)}
<section class="final"><h2>Tem um negócio em ${c.nome}?</h2><p>Chama no WhatsApp e conta o que você precisa. A gente responde no mesmo dia útil.</p>${BOTAO(MSGS[c.slug], 'Falar no WhatsApp')}</section>`
  const url = `${SITE}/${c.slug}/`
  saidas.push({ slug: c.slug, html: pagina({ slug: c.slug, titulo, descricao, corpo, ld: [{ ...ORG, areaServed: { '@type': 'City', name: c.nome } }, faqLd(faq), trilha(`Criação de sites em ${c.nome}`, url)] }) })
}

for (const s of saidas) {
  mkdirSync(join(RAIZ, s.slug), { recursive: true })
  writeFileSync(join(RAIZ, s.slug, 'index.html'), s.html)
}

// Mapa do site
const urls = ['', 'privacidade.html', 'lgpd.html', 'seguranca.html', ...saidas.map((s) => s.slug + '/'), ...PROJETOS.map((p) => `demos/${p.pasta}/`)]
writeFileSync(join(RAIZ, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}/${u}</loc><lastmod>${HOJE}</lastmod></url>`).join('\n')}\n</urlset>\n`)

console.log(`${saidas.length} páginas geradas; sitemap com ${urls.length} endereços.`)
console.log(saidas.map((s) => '/' + s.slug + '/').join('\n'))
