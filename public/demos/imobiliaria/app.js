/* Cais Imóveis · demo de imobiliária v2 (Uridium). Dados fictícios; fotos reais; mapa OpenStreetMap. */
(function () {
  'use strict';

  // WhatsApp do corretor (vazio = o WhatsApp pergunta o contato). Na versão do cliente, coloque o número aqui.
  const WHATSAPP_NEGOCIO = '';
  const zap = (msg) => (WHATSAPP_NEGOCIO ? `https://wa.me/${WHATSAPP_NEGOCIO}?text=` : 'https://wa.me/?text=') + encodeURIComponent(msg);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const real = (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
  const curto = (v) => v >= 1e6 ? 'R$ ' + (v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' mi' : v >= 1e4 ? 'R$ ' + Math.round(v / 1e3) + ' mil' : real(v);
  const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Pontos de referência (aproximados)
  const PRAIA = [[-20.3297, -40.2780], [-20.3368, -40.2826], [-20.3460, -40.2878], [-20.3560, -40.2925], [-20.3680, -40.2985], [-20.3800, -40.3040], [-20.3930, -40.3090], [-20.2660, -40.2560], [-20.2980, -40.2880]];
  const LUGARES = {
    mercado: { nome: 'Supermercado', pts: [[-20.3335, -40.2905], [-20.3510, -40.2975], [-20.3740, -40.3080], [-20.3905, -40.3130], [-20.2675, -40.2665], [-20.2835, -40.2990], [-20.2975, -40.2960], [-20.3275, -40.2960]] },
    escola: { nome: 'Escola', pts: [[-20.3355, -40.2920], [-20.3530, -40.2990], [-20.3770, -40.3070], [-20.3930, -40.3115], [-20.2690, -40.2700], [-20.2820, -40.2960], [-20.2950, -40.2970], [-20.3300, -40.2990]] },
    onibus: { nome: 'Ponto de ônibus', pts: [[-20.3320, -40.2890], [-20.3500, -40.2950], [-20.3720, -40.3050], [-20.3890, -40.3100], [-20.2665, -40.2640], [-20.2805, -40.2945], [-20.2955, -40.2940], [-20.3280, -40.2930]] },
    farmacia: { nome: 'Farmácia', pts: [[-20.3345, -40.2875], [-20.3520, -40.2960], [-20.3755, -40.3060], [-20.3915, -40.3105], [-20.2680, -40.2650], [-20.2815, -40.2975], [-20.2965, -40.2925], [-20.3290, -40.2945]] },
  };
  // Destinos da rotina (coordenadas aproximadas) e palavras que a busca reconhece
  const DESTINOS = {
    ufes: { nome: 'UFES', ll: [-20.2776, -40.3037], chaves: ['ufes', 'universidade federal', 'goiabeiras'] },
    enseada: { nome: 'Enseada do Suá', ll: [-20.3125, -40.2889], chaves: ['enseada', 'shopping vitoria'] },
    'centro-vix': { nome: 'Centro de Vitória', ll: [-20.3196, -40.3378], chaves: ['centro de vitoria'] },
    aeroporto: { nome: 'Aeroporto', ll: [-20.2580, -40.2862], chaves: ['aeroporto'] },
    'centro-vv': { nome: 'Centro de Vila Velha', ll: [-20.3297, -40.2920], chaves: ['centro de vila velha', 'prainha'] },
  };

  // Imóveis (fictícios, só bairro no endereço)
  const IMOVEIS = [
    { id: 'CA-1042', capa: 'predio-4', neg: 'venda', tipo: 'Apartamento', bairro: 'Praia da Costa', cidade: 'Vila Velha', ll: [-20.3338, -40.2848], preco: 1180000, cond: 1450, iptu: 310, m2: 112, q: 3, s: 1, b: 2, v: 2, pet: true, andar: '9º andar', sol: 'nascente', fotos: ['predio-4', 'sala-3', 'cozinha', 'quarto-1', 'banheiro'], destaques: ['Vista lateral para o mar', 'Varanda gourmet', 'Prédio com piscina e academia'], planta: 'tres' },
    { id: 'CA-1051', capa: 'sala-4', neg: 'venda', tipo: 'Apartamento', bairro: 'Itapuã', cidade: 'Vila Velha', ll: [-20.3528, -40.2932], preco: 640000, cond: 780, iptu: 190, m2: 78, q: 2, s: 1, b: 2, v: 1, pet: true, andar: '5º andar', sol: 'nascente', fotos: ['predio-3', 'sala-4', 'cozinha', 'quarto-2', 'banheiro'], destaques: ['A 300 m da praia', 'Reformado em 2025', 'Armários planejados'], planta: 'dois' },
    { id: 'CA-1067', capa: 'sala-1', neg: 'venda', tipo: 'Cobertura', bairro: 'Praia da Costa', cidade: 'Vila Velha', ll: [-20.3372, -40.2858], preco: 2450000, cond: 2300, iptu: 640, m2: 210, q: 4, s: 3, b: 4, v: 3, pet: false, andar: 'Cobertura duplex', sol: 'nascente', fotos: ['predio-1', 'sala-1', 'sala-2', 'cozinha', 'quarto-1'], destaques: ['Piscina privativa', 'Vista frontal para o mar', 'Churrasqueira'], planta: 'tres' },
    { id: 'CA-1073', capa: 'predio-5', neg: 'venda', tipo: 'Apartamento', bairro: 'Itaparica', cidade: 'Vila Velha', ll: [-20.3762, -40.3046], preco: 520000, cond: 690, iptu: 150, m2: 70, q: 2, s: 1, b: 2, v: 1, pet: true, andar: '3º andar', sol: 'poente', fotos: ['predio-5', 'sala-5', 'cozinha', 'quarto-2'], destaques: ['Lazer completo', 'Aceita pet', 'Perto do comércio da Rodovia do Sol'], planta: 'dois' },
    { id: 'CA-1088', capa: 'sala-6', neg: 'venda', tipo: 'Casa', bairro: 'Coqueiral de Itaparica', cidade: 'Vila Velha', ll: [-20.3915, -40.3112], preco: 890000, cond: 0, iptu: 280, m2: 180, q: 3, s: 1, b: 3, v: 2, pet: true, andar: 'Térreo + 1', sol: 'nascente', fotos: ['sala-6', 'sala-4', 'cozinha', 'quarto-1', 'banheiro'], destaques: ['Quintal com jardim', 'Rua tranquila', 'Energia solar'], planta: 'tres' },
    { id: 'CA-1094', capa: 'predio-2', neg: 'venda', tipo: 'Apartamento', bairro: 'Jardim Camburi', cidade: 'Vitória', ll: [-20.2668, -40.2652], preco: 720000, cond: 850, iptu: 230, m2: 85, q: 3, s: 1, b: 2, v: 2, pet: true, andar: '7º andar', sol: 'nascente', fotos: ['predio-2', 'sala-3', 'cozinha', 'quarto-1'], destaques: ['Perto da UFES e do aeroporto', 'Varanda', 'Portaria 24h'], planta: 'tres' },
    { id: 'CA-1102', capa: 'sala-3', neg: 'venda', tipo: 'Apartamento', bairro: 'Praia do Canto', cidade: 'Vitória', ll: [-20.2968, -40.2918], preco: 1350000, cond: 1600, iptu: 420, m2: 128, q: 3, s: 2, b: 3, v: 2, pet: false, andar: '11º andar', sol: 'nascente', fotos: ['predio-4', 'sala-1', 'cozinha', 'quarto-1', 'banheiro'], destaques: ['Vista para a baía', 'Bairro com restaurantes', 'Duas suítes'], planta: 'tres' },
    { id: 'CA-1115', capa: 'predio-3', neg: 'venda', tipo: 'Apartamento', bairro: 'Centro', cidade: 'Vila Velha', ll: [-20.3285, -40.2935], preco: 380000, cond: 520, iptu: 110, m2: 58, q: 2, s: 0, b: 1, v: 1, pet: false, andar: '2º andar', sol: 'poente', fotos: ['predio-3', 'sala-5', 'cozinha', 'quarto-2'], destaques: ['Ótimo para o primeiro imóvel', 'Perto do comércio', 'Aceita financiamento'], planta: 'dois' },
    { id: 'CA-2011', capa: 'sala-2', neg: 'aluguel', tipo: 'Apartamento', bairro: 'Praia da Costa', cidade: 'Vila Velha', ll: [-20.3352, -40.2866], preco: 4200, cond: 950, iptu: 160, m2: 82, q: 2, s: 1, b: 2, v: 1, pet: false, andar: '6º andar', sol: 'nascente', fotos: ['predio-5', 'sala-2', 'cozinha', 'quarto-1'], destaques: ['Mobiliado', 'A uma quadra da praia', 'Varanda'], planta: 'dois' },
    { id: 'CA-2024', capa: 'quarto-2', neg: 'aluguel', tipo: 'Apartamento', bairro: 'Jardim da Penha', cidade: 'Vitória', ll: [-20.2812, -40.2958], preco: 2600, cond: 620, iptu: 95, m2: 64, q: 2, s: 1, b: 2, v: 1, pet: true, andar: '4º andar', sol: 'nascente', fotos: ['predio-2', 'sala-4', 'cozinha', 'quarto-2'], destaques: ['Perto da UFES', 'Aceita pet', 'Reformado'], planta: 'dois' },
    { id: 'CA-2031', capa: 'cozinha', neg: 'aluguel', tipo: 'Casa', bairro: 'Itapuã', cidade: 'Vila Velha', ll: [-20.3545, -40.2968], preco: 5800, cond: 0, iptu: 210, m2: 160, q: 3, s: 2, b: 3, v: 2, pet: true, andar: 'Térreo', sol: 'poente', fotos: ['sala-6', 'sala-3', 'cozinha', 'quarto-1', 'banheiro'], destaques: ['Área gourmet', 'Quintal', 'Garagem para 2 carros'], planta: 'tres' },
    { id: 'CA-2045', capa: 'sala-5', neg: 'aluguel', tipo: 'Studio', bairro: 'Centro', cidade: 'Vila Velha', ll: [-20.3292, -40.2918], preco: 1700, cond: 380, iptu: 60, m2: 34, q: 1, s: 0, b: 1, v: 0, pet: false, andar: '3º andar', sol: 'nascente', fotos: ['predio-1', 'sala-5', 'cozinha'], destaques: ['Mobiliado', 'Contas inclusas no condomínio', 'Perto do Terminal'], planta: 'um' },
  ];

  // Plantas: cômodos [nome, x, y, w, h, área, foto] num SVG 400x260
  const PLANTAS = {
    um: [['Sala e quarto', 10, 10, 250, 160, 22, 'sala'], ['Cozinha', 270, 10, 120, 110, 8, 'cozinha'], ['Banheiro', 270, 130, 120, 120, 4, 'banheiro'], ['Varanda', 10, 180, 250, 70, 0, '']],
    dois: [['Sala', 10, 10, 200, 140, 24, 'sala'], ['Cozinha', 220, 10, 170, 80, 9, 'cozinha'], ['Quarto 1 (suíte)', 220, 100, 170, 150, 14, 'quarto'], ['Quarto 2', 10, 160, 120, 90, 10, 'quarto'], ['Banheiro', 140, 160, 70, 90, 4, 'banheiro']],
    tres: [['Sala de estar e jantar', 10, 10, 210, 150, 34, 'sala'], ['Varanda gourmet', 230, 10, 160, 60, 10, ''], ['Cozinha', 230, 80, 160, 80, 11, 'cozinha'], ['Suíte', 10, 170, 140, 80, 16, 'quarto'], ['Quarto 2', 160, 170, 115, 80, 11, 'quarto'], ['Quarto 3', 285, 170, 105, 80, 10, 'quarto']],
  };

  // ---------- geografia ----------
  function metros(a, b) {
    const R = 6371000, r = Math.PI / 180;
    const dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  const maisPerto = (ll, pts) => pts.reduce((m, p) => Math.min(m, metros(ll, p)), Infinity);
  const distTxt = (m) => m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} km`;
  const aPe = (m) => Math.max(1, Math.round((m * 1.3) / 80)); // 80 m por minuto; ruas não são retas
  // Tempo estimado sem trânsito: carro ~25 km/h na cidade + 3 min para estacionar; bike ~15 km/h
  const tempos = (a, b) => { const d = metros(a, b); return { carro: Math.round((d * 1.45) / 417) + 3, bike: Math.max(1, Math.round((d * 1.3) / 250)), pe: aPe(d) }; };
  const minTxt = (m) => m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`;
  IMOVEIS.forEach((i) => { i.praia = maisPerto(i.ll, PRAIA); });

  // ---------- estado ----------
  const FAV_KEY = 'cais-favoritos';
  const VAZIO = () => ({ tipo: '', pet: false, suite: false, vagas: 0, praiaMax: 0, cidade: '', area: null });
  const estado = { neg: 'venda', bairro: '', quartos: 0, precoMax: Infinity, ordem: 'praia', destino: null, extra: VAZIO(), favs: new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')) };
  const salvarFavs = () => { localStorage.setItem(FAV_KEY, JSON.stringify([...estado.favs])); $('#fav-cont').textContent = estado.favs.size; renderComparar(); };

  const bairros = [...new Set(IMOVEIS.map((i) => i.bairro))].sort();
  $('#f-bairro').insertAdjacentHTML('beforeend', bairros.map((b) => `<option>${b}</option>`).join(''));
  const faixaPreco = () => { const ps = IMOVEIS.filter((i) => i.neg === estado.neg).map((i) => i.preco); return [Math.min(...ps), Math.max(...ps)]; };
  function precoDoSlider() {
    const [mn, mx] = faixaPreco(); const v = +$('#f-preco').value;
    estado.precoMax = v >= 100 ? Infinity : mn + (mx - mn) * (v / 100);
  }
  function precoParaSlider() {
    const [mn, mx] = faixaPreco();
    $('#f-preco').value = estado.precoMax === Infinity || estado.precoMax >= mx ? 100 : Math.max(0, Math.round(((estado.precoMax - mn) / (mx - mn)) * 100));
  }
  const precoTxt = () => estado.precoMax === Infinity ? 'qualquer valor' : curto(estado.precoMax) + (estado.neg === 'aluguel' ? '/mês' : '');

  function passa(i, ignorar = '') {
    const x = estado.extra;
    return i.neg === estado.neg
      && (ignorar === 'bairro' || !estado.bairro || i.bairro === estado.bairro)
      && (ignorar === 'quartos' || i.q >= estado.quartos)
      && (ignorar === 'preco' || i.preco <= estado.precoMax)
      && (!x.tipo || i.tipo === x.tipo)
      && (!x.pet || i.pet)
      && (!x.suite || i.s >= 1)
      && i.v >= x.vagas
      && (!x.praiaMax || i.praia <= x.praiaMax)
      && (!x.cidade || i.cidade === x.cidade)
      && (!x.area || x.area.contains(i.ll));
  }
  function ordenar(l) {
    if (estado.destino) l.forEach((i) => { i.rot = tempos(i.ll, estado.destino.ll); });
    const ord = { praia: (a, b) => a.praia - b.praia, rotina: (a, b) => a.rot.carro - b.rot.carro, menor: (a, b) => a.preco - b.preco, maior: (a, b) => b.preco - a.preco, m2: (a, b) => b.m2 - a.m2 }[estado.ordem];
    return l.sort(ord);
  }
  // Quando nada passa, mostra os que chegam mais perto (quantos critérios cada um quebra)
  function maisParecidos() {
    const x = estado.extra;
    const nota = (i) => [estado.bairro && i.bairro !== estado.bairro, i.q < estado.quartos, i.preco > estado.precoMax ? 1 + (i.preco - estado.precoMax) / estado.precoMax : 0, x.tipo && i.tipo !== x.tipo, x.pet && !i.pet, x.suite && !i.s, i.v < x.vagas, x.praiaMax && i.praia > x.praiaMax, x.cidade && i.cidade !== x.cidade, x.area && !x.area.contains(i.ll)].reduce((s, v) => s + (+v || 0), 0);
    return IMOVEIS.filter((i) => i.neg === estado.neg).map((i) => [nota(i), i]).sort((a, b) => a[0] - b[0]).slice(0, 3).map(([, i]) => i);
  }

  // ---------- busca por conversa ----------
  const NUM = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4 };
  function entender(texto) {
    let t = ' ' + semAcento(texto) + ' ';
    const r = { extra: VAZIO(), achou: 0 };
    if (/alug|locar|locacao|mensal/.test(t)) { r.neg = 'aluguel'; r.achou++; } else if (/compr|venda|financi|quitad/.test(t)) { r.neg = 'venda'; r.achou++; }
    for (const b of bairros) { const n = semAcento(b); if (t.includes(n)) { r.bairro = b; t = t.replace(n, ' '); r.achou++; break; } }
    for (const [id, d] of Object.entries(DESTINOS)) if (d.chaves.some((c) => t.includes(c))) { r.destino = id; d.chaves.forEach((c) => { t = t.replace(c, ' '); }); r.achou++; break; }
    if (/vila velha/.test(t)) { r.extra.cidade = 'Vila Velha'; r.achou++; } else if (/vitoria/.test(t)) { r.extra.cidade = 'Vitória'; r.achou++; }
    const q = t.match(/(\d|um|uma|dois|duas|tres|quatro)\s*(quartos?|qtos?|dorm)/);
    if (q) { r.quartos = NUM[q[1]] || +q[1]; r.achou++; }
    if (/studio|kitnet|kitinete|quitinete/.test(t)) { r.extra.tipo = 'Studio'; r.achou++; } else if (/cobertura/.test(t)) { r.extra.tipo = 'Cobertura'; r.achou++; } else if (/\bcasa\b/.test(t)) { r.extra.tipo = 'Casa'; r.achou++; } else if (/\bap(to|artamento)?\b/.test(t)) { r.extra.tipo = 'Apartamento'; r.achou++; }
    if (/\bpet|cachorro|gato|bicho/.test(t)) { r.extra.pet = true; r.achou++; }
    if (/suite/.test(t)) { r.extra.suite = true; r.achou++; }
    const v = t.match(/(\d|duas|uma)\s*vagas?/); if (v) { r.extra.vagas = NUM[v[1]] || +v[1]; r.achou++; } else if (/garagem|vaga/.test(t)) { r.extra.vagas = 1; r.achou++; }
    if (/pe na areia|beira[- ]mar|frente (para o|pro) mar/.test(t)) { r.extra.praiaMax = 400; r.achou++; } else if (/praia|\bmar\b/.test(t)) { r.extra.praiaMax = 800; r.achou++; }
    const p = t.match(/(ate|maximo|max|menos de|no maximo|por)\s*(r\$)?\s*([\d.,]+)\s*(milhoes|milhao|mil|mi|k)?/);
    if (p) {
      let n = parseFloat(p[3].replace(/\.(?=\d{3})/g, '').replace(',', '.'));
      const u = p[4] || '';
      if (u === 'mil' || u === 'k') n *= 1e3; else if (/^mi/.test(u)) n *= 1e6;
      else if (r.neg === 'venda') n = n < 20 ? n * 1e6 : n < 10000 ? n * 1e3 : n;
      else if (!r.neg) n = n < 20 ? n * 1e6 : n < 1000 ? n * 1e3 : n;
      if (!r.neg) r.neg = n < 30000 ? 'aluguel' : 'venda';
      r.precoMax = n; r.achou++;
    }
    return r;
  }
  function aplicarConversa(texto) {
    const r = entender(texto);
    if (!r.achou) { mostrarEntendi(`Não reconheci nada nessa frase. Tente algo como “2 quartos perto da praia até 700 mil”.`); return; }
    estado.neg = r.neg || 'venda'; estado.bairro = r.bairro || ''; estado.quartos = r.quartos || 0;
    estado.precoMax = r.precoMax || Infinity; estado.extra = r.extra;
    if (r.destino) { definirDestino(r.destino, false); estado.destino.daFrase = true; } else if (estado.destino && estado.destino.daFrase) definirDestino('', false);
    sincronizarFormulario(); render();
    $('#explorar').scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' });
  }
  function sincronizarFormulario() {
    $$('input[name=negocio]').forEach((x) => { x.checked = x.value === estado.neg; });
    $('#f-bairro').value = estado.bairro; $('#f-quartos').value = Math.min(estado.quartos, 4); precoParaSlider();
    $('#f-preco-txt').textContent = precoTxt();
  }
  // Chips do que foi entendido; cada um pode ser removido
  function chips() {
    const x = estado.extra, c = [];
    if (estado.bairro) c.push(['bairro', estado.bairro]);
    if (x.cidade) c.push(['cidade', x.cidade]);
    if (x.tipo) c.push(['tipo', x.tipo]);
    if (estado.quartos) c.push(['quartos', `${estado.quartos}+ quartos`]);
    if (x.suite) c.push(['suite', 'Com suíte']);
    if (x.vagas) c.push(['vagas', `${x.vagas}+ vaga${x.vagas > 1 ? 's' : ''}`]);
    if (x.pet) c.push(['pet', 'Aceita pet']);
    if (x.praiaMax) c.push(['praia', `Até ${distTxt(x.praiaMax)} da praia`]);
    if (estado.precoMax !== Infinity) c.push(['preco', `Até ${precoTxt()}`]);
    if (estado.destino) c.push(['destino', `Rotina: ${estado.destino.nome}`]);
    if (x.area) c.push(['area', 'Só na área do mapa']);
    return c;
  }
  function mostrarEntendi(aviso) {
    const el = $('#entendi'); const c = chips();
    if (!c.length && !aviso) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = aviso ? `<p>${aviso}</p>` : `<span class="entendi-rot">Buscando:</span>${c.map(([k, n]) => `<button type="button" class="chip" data-tirar="${k}" aria-label="Tirar ${n}">${n}<span aria-hidden="true">×</span></button>`).join('')}<button type="button" class="link" data-tirar="tudo">limpar</button>`;
  }
  function tirar(k) {
    const x = estado.extra;
    if (k === 'tudo') { Object.assign(estado, { bairro: '', quartos: 0, precoMax: Infinity, extra: VAZIO() }); definirDestino(''); $('#c-texto').value = ''; }
    else if (k === 'bairro') estado.bairro = ''; else if (k === 'quartos') estado.quartos = 0; else if (k === 'preco') estado.precoMax = Infinity;
    else if (k === 'destino') definirDestino(''); else if (k === 'praia') x.praiaMax = 0; else if (k === 'area') x.area = null;
    else x[k] = VAZIO()[k];
    sincronizarFormulario(); render();
  }

  // ---------- mapa ----------
  let mapa = null, camada = null, camadaDestino = null, programatico = false, marcandoPonto = false;
  const camadasPoi = {};
  function iniciarMapa() {
    if (mapa || typeof L === 'undefined') return;
    mapa = L.map('mapa', { zoomControl: true, scrollWheelZoom: false }).setView([-20.33, -40.29], 12);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(mapa);
    camada = L.layerGroup().addTo(mapa); camadaDestino = L.layerGroup().addTo(mapa);
    const poi = { praia: [PRAIA, '#0EA5A4', 'Praia'], escola: [LUGARES.escola.pts, '#7C5CFF', 'Escola'], mercado: [LUGARES.mercado.pts, '#F59E0B', 'Supermercado'] };
    for (const [k, [pts, cor, nome]] of Object.entries(poi)) camadasPoi[k] = L.layerGroup(pts.map((p) => L.circleMarker(p, { radius: 7, color: '#fff', weight: 2, fillColor: cor, fillOpacity: 1 }).bindTooltip(nome)));
    mapa.on('moveend', () => { if (programatico) { programatico = false; return; } if (!marcandoPonto) $('#area-btn').hidden = false; });
    mapa.on('click', (e) => { if (!marcandoPonto) return; marcandoPonto = false; $('#rotina-aviso').hidden = true; $('#mapa-aviso').hidden = true; $('#mapa').classList.remove('marcando');
      estado.destino = { id: 'mapa', nome: 'ponto marcado', ll: [e.latlng.lat, e.latlng.lng] }; ativarOrdemRotina(); render(); });
  }
  function renderMapa(lista) {
    iniciarMapa(); if (!mapa) return;
    camada.clearLayers(); camadaDestino.clearLayers();
    lista.forEach((i) => {
      const ic = L.divIcon({ className: '', html: `<button type="button" class="pino" data-id="${i.id}">${curto(i.preco)}${i.rot ? `<small>${minTxt(i.rot.carro)}</small>` : ''}</button>`, iconSize: null });
      L.marker(i.ll, { icon: ic, keyboard: false }).addTo(camada).on('click', () => abrir(i.id));
    });
    const pts = lista.map((i) => i.ll);
    if (estado.destino) {
      L.marker(estado.destino.ll, { icon: L.divIcon({ className: '', html: `<span class="pino pino-destino">★ ${estado.destino.nome}</span>`, iconSize: null }), keyboard: false }).addTo(camadaDestino);
      pts.push(estado.destino.ll);
    }
    if (pts.length && !estado.extra.area) { programatico = true; mapa.fitBounds(L.latLngBounds(pts).pad(0.2), { maxZoom: 15 }); }
  }
  const destacar = (id, on) => { const el = document.querySelector(`.pino[data-id="${id}"]`); if (el) el.classList.toggle('ativo', on); };

  function definirDestino(id, atualizar = true) {
    $('#f-destino').value = id && DESTINOS[id] ? id : id === 'mapa' ? 'mapa' : '';
    if (!id) { estado.destino = null; if (estado.ordem === 'rotina') { estado.ordem = 'praia'; $('#ordem').value = 'praia'; } $('#ordem option[value=rotina]').disabled = true; }
    else if (id === 'mapa') {
      marcandoPonto = true; $('#rotina-aviso').hidden = false; $('#mapa-aviso').hidden = false; $('#mapa').classList.add('marcando'); $('#area-btn').hidden = true;
      mostrarVista('mapa'); setTimeout(() => $('.mapa-caixa').scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'center' }), 120); return;
    } else { estado.destino = { id, ...DESTINOS[id] }; ativarOrdemRotina(); }
    if (atualizar) render();
  }
  function ativarOrdemRotina() { $('#ordem option[value=rotina]').disabled = false; estado.ordem = 'rotina'; $('#ordem').value = 'rotina'; }

  // ---------- lista ----------
  function cartao(i) {
    const fav = estado.favs.has(i.id);
    const rot = i.rot && estado.destino ? `<span class="card-rotina" title="Tempo estimado até ${estado.destino.nome}, sem trânsito"><span><svg aria-hidden="true"><use href="#i-carro"/></svg>${minTxt(i.rot.carro)}</span><span><svg aria-hidden="true"><use href="#i-bike"/></svg>${minTxt(i.rot.bike)}</span><span><svg aria-hidden="true"><use href="#i-pe"/></svg>${minTxt(i.rot.pe)}</span><em>até ${estado.destino.nome}</em></span>` : '';
    return `<li class="card" data-id="${i.id}">
      <button type="button" class="card-abre" data-abrir="${i.id}" aria-label="Ver ${i.tipo.toLowerCase()} em ${i.bairro}, ${real(i.preco)}">
        <span class="card-foto"><img src="fotos/${i.capa}.jpg" alt="" loading="lazy"><span class="card-praia"><svg aria-hidden="true"><use href="#i-onda"/></svg>${distTxt(i.praia)} da praia</span></span>
        <span class="card-info">
          <span class="card-preco">${real(i.preco)}${i.neg === 'aluguel' ? '<small>/mês</small>' : ''}</span>
          <span class="card-tit">${i.tipo} · ${i.bairro}</span>
          <span class="card-ficha"><span><svg aria-hidden="true"><use href="#i-area"/></svg>${i.m2} m²</span><span><svg aria-hidden="true"><use href="#i-cama"/></svg>${i.q} qto${i.q > 1 ? 's' : ''}</span><span><svg aria-hidden="true"><use href="#i-carro"/></svg>${i.v} vaga${i.v === 1 ? '' : 's'}</span></span>
          ${rot}
        </span>
      </button>
      <button type="button" class="card-fav" data-fav="${i.id}" aria-pressed="${fav}" aria-label="${fav ? 'Tirar dos' : 'Adicionar aos'} favoritos"><svg aria-hidden="true"><use href="#i-cor"/></svg></button>
    </li>`;
  }
  function render() {
    $('#f-preco-txt').textContent = precoTxt();
    const l = ordenar(IMOVEIS.filter((i) => passa(i)));
    $('#lista').innerHTML = l.map(cartao).join('');
    $('#exp-cont').textContent = l.length;
    $('#exp-negocio').textContent = estado.neg === 'venda' ? 'à venda' : 'para alugar';
    $('#vazio').hidden = l.length > 0;
    if (!l.length) $('#perto').innerHTML = ordenar(maisParecidos()).map(cartao).join('');
    $('#lista').hidden = !l.length;
    mostrarEntendi();
    renderMapa(l.length ? l : []);
  }
  function mostrarVista(v) {
    $$('.alterna button').forEach((o) => o.setAttribute('aria-selected', o.dataset.vista === v)); $('#exp-grade').dataset.vista = v;
    if (mapa) setTimeout(() => { mapa.invalidateSize(); render(); }, 50);
  }

  // ---------- bairros medidos ----------
  function renderBairros() {
    const html = bairros.map((b) => {
      const l = IMOVEIS.filter((i) => i.bairro === b);
      const c = [l.reduce((s, i) => s + i.ll[0], 0) / l.length, l.reduce((s, i) => s + i.ll[1], 0) / l.length];
      const praia = Math.min(...l.map((i) => i.praia));
      const vendas = l.filter((i) => i.neg === 'venda');
      const m2 = vendas.length ? vendas.reduce((s, i) => s + i.preco / i.m2, 0) / vendas.length : 0;
      const itens = [['Praia', `${aPe(praia)} min a pé`], ['Mercado', `${aPe(maisPerto(c, LUGARES.mercado.pts))} min a pé`], ['Escola', `${aPe(maisPerto(c, LUGARES.escola.pts))} min a pé`], ['Preço médio', m2 ? `${real(m2)}/m²` : 'só aluguel aqui']];
      return `<article class="bairro"><h3>${b}</h3><p class="bairro-cid">${l[0].cidade} · ${l.length} imóve${l.length > 1 ? 'is' : 'l'}</p>
        <dl>${itens.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <button type="button" class="link" data-bairro="${b}">Ver imóveis em ${b}</button></article>`;
    }).join('');
    $('#bairros-grade').innerHTML = html;
  }

  // ---------- ficha ----------
  // Foto de cada cômodo: usa a foto do imóvel do mesmo tipo (sem repetir foto: cômodo sem foto própria fica fora do tour)
  function comodosComFoto(i) {
    const cont = {};
    return PLANTAS[i.planta].map(([n, x, y, w, h, a, f], k) => {
      if (!f) return { n, a, k, foto: '' };
      const opc = i.fotos.filter((p) => p.startsWith(f)); const j = cont[f] = (cont[f] ?? -1) + 1;
      return { n, a, k, foto: opc[j] || '' };
    });
  }
  function svgPlanta(i, ativo = -1) {
    return `<svg viewBox="0 0 400 260" role="img" aria-label="Planta do imóvel">${PLANTAS[i.planta].map(([n, x, y, w, h], k) =>
      `<g class="comodo${k === ativo ? ' ativo' : ''}" tabindex="0" data-k="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle">${n}</text></g>`).join('')}</svg>`;
  }
  function morar(i) {
    const linhas = [['Praia', i.praia], ...Object.values(LUGARES).map((g) => [g.nome, maisPerto(i.ll, g.pts)])];
    return `<ul class="morar">${linhas.map(([n, m]) => `<li><span>${n}</span><b>${distTxt(m)}</b><small>${aPe(m)} min a pé</small></li>`).join('')}</ul>`;
  }
  function parcela(valor, entradaPct, meses, jurosAno) {
    const pv = valor * (1 - entradaPct / 100), j = Math.pow(1 + jurosAno / 100, 1 / 12) - 1;
    return pv * j / (1 - Math.pow(1 + j, -meses));
  }
  function simulador(i) {
    if (i.neg !== 'venda') return `<h3>Quanto fica por mês</h3><ul class="custo"><li><span>Aluguel</span><b>${real(i.preco)}</b></li><li><span>Condomínio</span><b>${i.cond ? real(i.cond) : '—'}</b></li><li><span>IPTU (mensal)</span><b>${real(i.iptu)}</b></li><li class="total"><span>Total por mês</span><b>${real(i.preco + i.cond + i.iptu)}</b></li></ul>`;
    return `<div class="sim" id="sim"><h3>Quanto fica por mês</h3>
      <label>Entrada <b id="s-ent-t"></b><input type="range" id="s-ent" min="20" max="70" value="30"></label>
      <label>Prazo <b id="s-prz-t"></b><input type="range" id="s-prz" min="120" max="420" step="12" value="360"></label>
      <ul class="custo custo-escuro"><li><span>Parcela do financiamento</span><b id="s-parc"></b></li><li><span>Condomínio</span><b>${i.cond ? real(i.cond) : '—'}</b></li><li><span>IPTU (mensal)</span><b>${real(i.iptu)}</b></li><li class="total"><span>Total por mês</span><b id="s-total"></b></li></ul>
      <p class="sim-nota">Tabela Price, juros de 11,5% ao ano. Simulação aproximada; o banco confirma.</p></div>`;
  }
  function solBloco(i) {
    return `<h3>Sol ao longo do dia</h3><p class="bloco-sub">A frente do imóvel é ${i.sol === 'nascente' ? 'virada para o nascente (leste)' : 'virada para o poente (oeste)'}. Arraste para ver.</p>
      <div class="sol"><svg viewBox="0 0 240 150" aria-hidden="true">
        <path class="sol-arco" d="M30 120 A90 90 0 0 1 210 120"/>
        <text x="22" y="140">Oeste</text><text x="190" y="140">Leste</text>
        <rect class="sol-casa" x="90" y="92" width="60" height="40" rx="3"/>
        <rect class="sol-frente" id="sol-frente" x="${i.sol === 'nascente' ? 146 : 88}" y="92" width="6" height="40"/>
        <circle class="sol-bola" id="sol-bola" cx="210" cy="120" r="10"/>
      </svg>
      <label class="sol-hora">Hora <b id="sol-h">8h</b><input type="range" id="sol-r" min="6" max="18" value="8"></label>
      <p class="sol-txt" id="sol-txt"></p></div>`;
  }
  function atualizarSol(i) {
    const h = +$('#sol-r').value; const ang = Math.PI * ((h - 6) / 12); // 6h = leste (direita), 18h = oeste (esquerda)
    const x = 120 + 90 * Math.cos(ang), y = 120 - 90 * Math.sin(ang);
    $('#sol-bola').setAttribute('cx', x.toFixed(1)); $('#sol-bola').setAttribute('cy', y.toFixed(1));
    const manha = h < 11, tarde = h > 13; const direto = (i.sol === 'nascente' && manha) || (i.sol === 'poente' && tarde);
    $('#sol-frente').classList.toggle('acesa', direto);
    $('#sol-h').textContent = `${h}h`;
    $('#sol-txt').textContent = direto ? (manha ? 'Sol direto na frente: sala e varanda claras de manhã, e a tarde fica mais fresca.' : 'Sol direto na frente: luz de fim de tarde na sala; esquenta mais. Cortina ajuda.')
      : h >= 11 && h <= 13 ? 'Sol alto: luz indireta nos dois lados.' : 'O sol está do outro lado: a frente fica na sombra.';
  }
  function abrir(id) {
    const i = IMOVEIS.find((x) => x.id === id); if (!i) return;
    $('#galeria').innerHTML = i.fotos.map((f, k) => `<img src="fotos/${f}.jpg" alt="${i.tipo} em ${i.bairro}, foto ${k + 1}" ${k ? 'loading="lazy"' : ''}>`).join('') + `<span class="gal-cont">${i.fotos.length} fotos · deslize</span>`;
    const dias = Array.from({ length: 6 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k + 1); return d; });
    const rot = estado.destino ? tempos(i.ll, estado.destino.ll) : null;
    $('#ficha-corpo').innerHTML = `
      <p class="ficha-cod">${i.id} · ${i.tipo} · ${i.andar}</p>
      <h2 id="ficha-t">${i.tipo} com ${i.q} quarto${i.q > 1 ? 's' : ''} em ${i.bairro}, ${i.cidade}</h2>
      <p class="ficha-preco">${real(i.preco)}${i.neg === 'aluguel' ? '<small>/mês</small>' : ''}</p>
      <ul class="ficha-dados"><li><b>${i.m2} m²</b>área útil</li><li><b>${i.q}</b>quartos</li><li><b>${i.s}</b>suíte${i.s === 1 ? '' : 's'}</li><li><b>${i.v}</b>vaga${i.v === 1 ? '' : 's'}</li><li><b>${i.cond ? real(i.cond) : '—'}</b>condomínio</li></ul>
      <ul class="tags">${i.destaques.map((d) => `<li>${d}</li>`).join('')}${i.pet && !i.destaques.includes('Aceita pet') ? '<li>Aceita pet</li>' : ''}</ul>
      ${rot ? `<section class="bloco rotina-ficha"><h3>Até ${estado.destino.nome}</h3><ul class="morar"><li><span>De carro</span><b>${minTxt(rot.carro)}</b><small>sem trânsito</small></li><li><span>De bike</span><b>${minTxt(rot.bike)}</b><small>~15 km/h</small></li><li><span>A pé</span><b>${minTxt(rot.pe)}</b><small>${distTxt(metros(i.ll, estado.destino.ll))} em linha reta</small></li></ul></section>` : ''}
      <section class="bloco"><h3>Tour pela planta</h3><p class="bloco-sub">Toque num cômodo para ver a foto em tela cheia e passar pelos outros.</p><div class="planta" id="planta">${svgPlanta(i)}</div><p class="planta-info" id="planta-info"></p></section>
      <section class="bloco">${solBloco(i)}</section>
      <section class="bloco"><h3>Como é morar aqui</h3><p class="bloco-sub">Distâncias a partir do imóvel, em linha reta, e o tempo aproximado a pé.</p>${morar(i)}<div class="mini-mapa" id="mini-mapa"></div></section>
      <section class="bloco">${simulador(i)}</section>
      <section class="bloco visita"><h3>Agende a visita</h3>
        <div class="dias" role="radiogroup" aria-label="Dia da visita">${dias.map((d, k) => `<label><input type="radio" name="dia" value="${d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' })}" ${k ? '' : 'checked'}><span><small>${d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</small>${d.getDate()}</span></label>`).join('')}</div>
        <div class="periodos" role="radiogroup" aria-label="Período">${['Manhã', 'Tarde', 'Fim da tarde'].map((p, k) => `<label><input type="radio" name="periodo" value="${p}" ${k ? '' : 'checked'}><span>${p}</span></label>`).join('')}</div>
        <a class="btn btn-zap btn-largo" id="zap-visita" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-zap"/></svg>Agendar visita pelo WhatsApp</a>
        <button type="button" class="btn btn-linha btn-largo" data-fav="${i.id}" aria-pressed="${estado.favs.has(i.id)}">${estado.favs.has(i.id) ? '♥ Nos favoritos' : '♡ Salvar nos favoritos'}</button>
      </section>`;
    const f = $('#ficha'); f.hidden = false; document.body.classList.add('travado');
    f.dataset.id = i.id; $('.ficha-x').focus();
    // planta → tour
    const cs = comodosComFoto(i);
    $$('.comodo', f).forEach((g) => {
      const ir = () => { const c = cs[+g.dataset.k]; if (c.foto) abrirTour(i, c.k); else $('#planta-info').innerHTML = `<b>${c.n}</b>${c.a ? ` · cerca de ${c.a} m²` : ''} · sem foto deste cômodo`; };
      g.addEventListener('click', ir); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
    });
    $('#sol-r').addEventListener('input', () => atualizarSol(i)); atualizarSol(i);
    const sim = $('#sim');
    if (sim) { const at = () => { const e = +$('#s-ent').value, p = +$('#s-prz').value, pc = parcela(i.preco, e, p, 11.5); $('#s-ent-t').textContent = `${e}% · ${real(i.preco * e / 100)}`; $('#s-prz-t').textContent = `${p / 12} anos`; $('#s-parc').textContent = real(pc); $('#s-total').textContent = real(pc + i.cond + i.iptu); };
      sim.addEventListener('input', at); at(); }
    const atVisita = () => { const dia = $('input[name=dia]:checked', f).value, per = $('input[name=periodo]:checked', f).value;
      $('#zap-visita').href = zap(`Olá, Cais Imóveis! Quero agendar uma visita ao imóvel *${i.id}* (${i.tipo} em ${i.bairro}, ${real(i.preco)}${i.neg === 'aluguel' ? '/mês' : ''}).\n📅 ${dia}, ${per.toLowerCase()}.\nVi pelo site.`); };
    f.addEventListener('change', atVisita); atVisita();
    setTimeout(() => {
      if (typeof L === 'undefined') return;
      const mm = L.map('mini-mapa', { zoomControl: false, attributionControl: false, scrollWheelZoom: false }).setView(i.ll, 15);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(mm);
      L.circle(i.ll, { radius: 800, color: '#0EA5A4', weight: 1, fillOpacity: 0.06 }).addTo(mm);
      L.circle(i.ll, { radius: 400, color: '#0EA5A4', weight: 1, fillOpacity: 0.1 }).addTo(mm);
      L.marker(i.ll, { icon: L.divIcon({ className: '', html: '<span class="pino pino-casa">Você mora aqui</span>', iconSize: null }) }).addTo(mm);
      f._mini = mm;
    }, 60);
  }
  function fechar() { const f = $('#ficha'); if (f.hidden) return; if (f._mini) { f._mini.remove(); f._mini = null; } f.hidden = true; document.body.classList.remove('travado'); const c = document.querySelector(`[data-abrir="${f.dataset.id}"]`); if (c) c.focus(); }

  // ---------- tour em tela cheia ----------
  let tourAtual = null;
  function abrirTour(i, k) {
    const cs = comodosComFoto(i).filter((c) => c.foto);
    tourAtual = { i, cs };
    $('#tour-trilho').innerHTML = cs.map((c) => `<figure class="tour-slide" data-k="${c.k}"><img src="fotos/${c.foto}.jpg" alt="${c.n}"></figure>`).join('');
    const t = $('#tour'); t.hidden = false; document.body.classList.add('em-tour');
    const alvo = Math.max(0, cs.findIndex((c) => c.k === k));
    requestAnimationFrame(() => { $('#tour-trilho').scrollLeft = alvo * $('#tour-trilho').clientWidth; legendaTour(alvo); });
    $('.tour-x').focus();
  }
  function legendaTour(n) {
    const { i, cs } = tourAtual; const c = cs[n]; if (!c) return;
    $('#tour-nome').textContent = c.n; $('#tour-area').textContent = c.a ? `cerca de ${c.a} m² · ${n + 1} de ${cs.length}` : `${n + 1} de ${cs.length}`;
    $('#tour-mini').innerHTML = svgPlanta(i, c.k);
  }
  const posTour = () => Math.round($('#tour-trilho').scrollLeft / $('#tour-trilho').clientWidth);
  $('#tour-trilho').addEventListener('scroll', () => { clearTimeout(legendaTour.t); legendaTour.t = setTimeout(() => legendaTour(posTour()), 60); });
  function fecharTour() { const t = $('#tour'); if (t.hidden) return; t.hidden = true; tourAtual = null; document.body.classList.remove('em-tour'); const p = $('#planta .comodo'); if (p) p.focus(); }

  // ---------- favoritos e comparação ----------
  function renderComparar() {
    const l = IMOVEIS.filter((i) => estado.favs.has(i.id));
    if (!l.length) { $('#comparar').innerHTML = '<p class="comparar-vazio">Nenhum favorito ainda. Toque no coração de um imóvel.</p>'; return; }
    const linhas = [['Preço', (i) => real(i.preco) + (i.neg === 'aluguel' ? '/mês' : '')], ['Bairro', (i) => i.bairro], ['Área', (i) => i.m2 + ' m²'], ['Quartos', (i) => i.q], ['Vagas', (i) => i.v], ['Condomínio', (i) => (i.cond ? real(i.cond) : '—')], ['Praia', (i) => distTxt(i.praia)], ['Preço por m²', (i) => (i.neg === 'venda' ? real(i.preco / i.m2) : '—')]];
    if (estado.destino) linhas.push([`Até ${estado.destino.nome} (carro)`, (i) => minTxt(tempos(i.ll, estado.destino.ll).carro)]);
    $('#comparar').innerHTML = `<div class="tabela-rola"><table><thead><tr><th></th>${l.map((i) => `<th><button type="button" class="link" data-abrir="${i.id}">${i.tipo}<br><small>${i.id}</small></button></th>`).join('')}</tr></thead>
      <tbody>${linhas.map(([n, fn]) => `<tr><th scope="row">${n}</th>${l.map((i) => `<td>${fn(i)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  // ---------- eventos ----------
  $('#conversa').addEventListener('submit', (e) => { e.preventDefault(); aplicarConversa($('#c-texto').value); });
  $$('[data-exemplo]').forEach((b) => b.addEventListener('click', () => { $('#c-texto').value = b.dataset.exemplo; aplicarConversa(b.dataset.exemplo); }));
  $('#busca').addEventListener('input', (e) => {
    if (e.target.name === 'negocio') { estado.neg = e.target.value; estado.precoMax = Infinity; $('#f-preco').value = 100; }
    if (e.target.name === 'bairro') estado.bairro = e.target.value;
    if (e.target.name === 'quartos') estado.quartos = +e.target.value;
    if (e.target.name === 'preco') precoDoSlider();
    render();
  });
  $('#busca').addEventListener('submit', (e) => e.preventDefault());
  $('#f-destino').addEventListener('change', (e) => definirDestino(e.target.value));
  $('#ordem').addEventListener('change', (e) => { estado.ordem = e.target.value; render(); });
  $('#limpar').addEventListener('click', () => tirar('tudo'));
  $$('.alterna button').forEach((b) => b.addEventListener('click', () => mostrarVista(b.dataset.vista)));
  $$('.camadas button').forEach((b) => b.addEventListener('click', () => {
    iniciarMapa(); const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
    const c = camadasPoi[b.dataset.camada]; if (c) on ? c.addTo(mapa) : c.remove();
  }));
  $('#area-btn').addEventListener('click', () => { estado.extra.area = mapa.getBounds(); $('#area-btn').hidden = true; render(); });
  document.addEventListener('click', (e) => {
    const tr = e.target.closest('[data-tirar]'); if (tr) { tirar(tr.dataset.tirar); return; }
    const ba = e.target.closest('[data-bairro]'); if (ba) { estado.bairro = ba.dataset.bairro; if (!IMOVEIS.some((i) => passa(i))) { estado.neg = estado.neg === 'venda' ? 'aluguel' : 'venda'; estado.precoMax = Infinity; } sincronizarFormulario(); render(); $('#explorar').scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' }); return; }
    const ab = e.target.closest('[data-abrir]'); if (ab) { e.preventDefault(); fechar(); abrir(ab.dataset.abrir); return; }
    const fv = e.target.closest('[data-fav]'); if (fv) { const id = fv.dataset.fav; estado.favs.has(id) ? estado.favs.delete(id) : estado.favs.add(id); salvarFavs();
      $$(`[data-fav="${id}"]`).forEach((b) => { b.setAttribute('aria-pressed', estado.favs.has(id)); if (b.classList.contains('btn')) b.textContent = estado.favs.has(id) ? '♥ Nos favoritos' : '♡ Salvar nos favoritos'; }); return; }
    const ts = e.target.closest('[data-tour]'); if (ts) { const n = Math.min(Math.max(posTour() + +ts.dataset.tour, 0), tourAtual.cs.length - 1); $('#tour-trilho').scrollTo({ left: n * $('#tour-trilho').clientWidth, behavior: calmo ? 'auto' : 'smooth' }); return; }
    if (e.target.closest('[data-tour-fechar]')) { fecharTour(); return; }
    if (e.target.closest('[data-fechar]')) fechar();
  });
  document.addEventListener('keydown', (e) => {
    if (!$('#tour').hidden) { if (e.key === 'Escape') fecharTour(); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') $(`[data-tour="${e.key === 'ArrowRight' ? 1 : -1}"]`).click(); return; }
    if (e.key === 'Escape') fechar();
  });
  $('#lista').addEventListener('mouseover', (e) => { const c = e.target.closest('.card'); $$('.pino.ativo').forEach((p) => p.classList.remove('ativo')); if (c) destacar(c.dataset.id, true); });

  $('#zap-topo').href = zap('Olá, Cais Imóveis! Vi o site e quero falar com um corretor.');
  $('#zap-anunciar').href = zap('Olá, Cais Imóveis! Quero anunciar meu imóvel. Ele fica no bairro: ');

  renderBairros(); render(); salvarFavs();
  if (location.hash.startsWith('#imovel-')) abrir(location.hash.slice(8));
})();
