/* Cais Imóveis · demo de imobiliária (Uridium). Dados fictícios; fotos reais; mapa OpenStreetMap/CARTO. */
(function () {
  'use strict';

  // WhatsApp do corretor (vazio = o WhatsApp pergunta o contato). Na versão do cliente, coloque o número aqui.
  const WHATSAPP_NEGOCIO = '';
  const zap = (msg) => (WHATSAPP_NEGOCIO ? `https://wa.me/${WHATSAPP_NEGOCIO}?text=` : 'https://wa.me/?text=') + encodeURIComponent(msg);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const real = (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
  const curto = (v) => v >= 1e6 ? 'R$ ' + (v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' mi' : v >= 1e4 ? 'R$ ' + Math.round(v / 1e3) + ' mil' : real(v);

  // Pontos de referência (aproximados) para "como é morar aqui"
  const PRAIA = [[-20.3297, -40.2780], [-20.3368, -40.2826], [-20.3460, -40.2878], [-20.3560, -40.2925], [-20.3680, -40.2985], [-20.3800, -40.3040], [-20.3930, -40.3090], [-20.2660, -40.2560], [-20.2980, -40.2880]];
  const LUGARES = {
    mercado: { nome: 'Supermercado', pts: [[-20.3335, -40.2905], [-20.3510, -40.2975], [-20.3740, -40.3080], [-20.3905, -40.3130], [-20.2675, -40.2665], [-20.2835, -40.2990], [-20.2975, -40.2960], [-20.3275, -40.2960]] },
    escola: { nome: 'Escola', pts: [[-20.3355, -40.2920], [-20.3530, -40.2990], [-20.3770, -40.3070], [-20.3930, -40.3115], [-20.2690, -40.2700], [-20.2820, -40.2960], [-20.2950, -40.2970], [-20.3300, -40.2990]] },
    onibus: { nome: 'Ponto de ônibus', pts: [[-20.3320, -40.2890], [-20.3500, -40.2950], [-20.3720, -40.3050], [-20.3890, -40.3100], [-20.2665, -40.2640], [-20.2805, -40.2945], [-20.2955, -40.2940], [-20.3280, -40.2930]] },
    farmacia: { nome: 'Farmácia', pts: [[-20.3345, -40.2875], [-20.3520, -40.2960], [-20.3755, -40.3060], [-20.3915, -40.3105], [-20.2680, -40.2650], [-20.2815, -40.2975], [-20.2965, -40.2925], [-20.3290, -40.2945]] },
  };

  // Imóveis (fictícios, só bairro no endereço)
  const IMOVEIS = [
    { id: 'CA-1042', capa: 'predio-4', neg: 'venda', tipo: 'Apartamento', bairro: 'Praia da Costa', cidade: 'Vila Velha', ll: [-20.3338, -40.2848], preco: 1180000, cond: 1450, iptu: 310, m2: 112, q: 3, s: 1, b: 2, v: 2, andar: '9º andar', sol: 'nascente', fotos: ['predio-4', 'sala-3', 'cozinha', 'quarto-1', 'banheiro'], destaques: ['Vista lateral para o mar', 'Varanda gourmet', 'Prédio com piscina e academia'], planta: 'tres' },
    { id: 'CA-1051', capa: 'sala-4', neg: 'venda', tipo: 'Apartamento', bairro: 'Itapuã', cidade: 'Vila Velha', ll: [-20.3528, -40.2932], preco: 640000, cond: 780, iptu: 190, m2: 78, q: 2, s: 1, b: 2, v: 1, andar: '5º andar', sol: 'nascente', fotos: ['predio-3', 'sala-4', 'cozinha', 'quarto-2', 'banheiro'], destaques: ['A 300 m da praia', 'Reformado em 2025', 'Armários planejados'], planta: 'dois' },
    { id: 'CA-1067', capa: 'sala-1', neg: 'venda', tipo: 'Cobertura', bairro: 'Praia da Costa', cidade: 'Vila Velha', ll: [-20.3372, -40.2858], preco: 2450000, cond: 2300, iptu: 640, m2: 210, q: 4, s: 3, b: 4, v: 3, andar: 'Cobertura duplex', sol: 'nascente', fotos: ['predio-1', 'sala-1', 'sala-2', 'cozinha', 'quarto-1'], destaques: ['Piscina privativa', 'Vista frontal para o mar', 'Churrasqueira'], planta: 'tres' },
    { id: 'CA-1073', capa: 'predio-5', neg: 'venda', tipo: 'Apartamento', bairro: 'Itaparica', cidade: 'Vila Velha', ll: [-20.3762, -40.3046], preco: 520000, cond: 690, iptu: 150, m2: 70, q: 2, s: 1, b: 2, v: 1, andar: '3º andar', sol: 'poente', fotos: ['predio-5', 'sala-5', 'cozinha', 'quarto-2'], destaques: ['Lazer completo', 'Pet friendly', 'Perto do Shopping Vila Velha'], planta: 'dois' },
    { id: 'CA-1088', capa: 'sala-6', neg: 'venda', tipo: 'Casa', bairro: 'Coqueiral de Itaparica', cidade: 'Vila Velha', ll: [-20.3915, -40.3112], preco: 890000, cond: 0, iptu: 280, m2: 180, q: 3, s: 1, b: 3, v: 2, andar: 'Térreo + 1', sol: 'nascente', fotos: ['sala-6', 'sala-4', 'cozinha', 'quarto-1', 'banheiro'], destaques: ['Quintal com jardim', 'Rua tranquila', 'Energia solar'], planta: 'tres' },
    { id: 'CA-1094', capa: 'predio-2', neg: 'venda', tipo: 'Apartamento', bairro: 'Jardim Camburi', cidade: 'Vitória', ll: [-20.2668, -40.2652], preco: 720000, cond: 850, iptu: 230, m2: 85, q: 3, s: 1, b: 2, v: 2, andar: '7º andar', sol: 'nascente', fotos: ['predio-2', 'sala-3', 'cozinha', 'quarto-1'], destaques: ['Perto da UFES e do aeroporto', 'Varanda', 'Portaria 24h'], planta: 'tres' },
    { id: 'CA-1102', capa: 'sala-3', neg: 'venda', tipo: 'Apartamento', bairro: 'Praia do Canto', cidade: 'Vitória', ll: [-20.2968, -40.2918], preco: 1350000, cond: 1600, iptu: 420, m2: 128, q: 3, s: 2, b: 3, v: 2, andar: '11º andar', sol: 'nascente', fotos: ['predio-4', 'sala-1', 'cozinha', 'quarto-1', 'banheiro'], destaques: ['Vista para a baía', 'Bairro com restaurantes', 'Duas suítes'], planta: 'tres' },
    { id: 'CA-1115', capa: 'predio-3', neg: 'venda', tipo: 'Apartamento', bairro: 'Centro', cidade: 'Vila Velha', ll: [-20.3285, -40.2935], preco: 380000, cond: 520, iptu: 110, m2: 58, q: 2, s: 0, b: 1, v: 1, andar: '2º andar', sol: 'poente', fotos: ['predio-3', 'sala-5', 'cozinha', 'quarto-2'], destaques: ['Ótimo para o primeiro imóvel', 'Perto do comércio', 'Aceita financiamento'], planta: 'dois' },
    { id: 'CA-2011', capa: 'sala-2', neg: 'aluguel', tipo: 'Apartamento', bairro: 'Praia da Costa', cidade: 'Vila Velha', ll: [-20.3352, -40.2866], preco: 4200, cond: 950, iptu: 160, m2: 82, q: 2, s: 1, b: 2, v: 1, andar: '6º andar', sol: 'nascente', fotos: ['predio-5', 'sala-2', 'cozinha', 'quarto-1'], destaques: ['Mobiliado', 'A uma quadra da praia', 'Varanda'], planta: 'dois' },
    { id: 'CA-2024', capa: 'quarto-2', neg: 'aluguel', tipo: 'Apartamento', bairro: 'Jardim da Penha', cidade: 'Vitória', ll: [-20.2812, -40.2958], preco: 2600, cond: 620, iptu: 95, m2: 64, q: 2, s: 1, b: 2, v: 1, andar: '4º andar', sol: 'nascente', fotos: ['predio-2', 'sala-4', 'cozinha', 'quarto-2'], destaques: ['Perto da UFES', 'Aceita pet', 'Reformado'], planta: 'dois' },
    { id: 'CA-2031', capa: 'cozinha', neg: 'aluguel', tipo: 'Casa', bairro: 'Itapuã', cidade: 'Vila Velha', ll: [-20.3545, -40.2968], preco: 5800, cond: 0, iptu: 210, m2: 160, q: 3, s: 2, b: 3, v: 2, andar: 'Térreo', sol: 'poente', fotos: ['sala-6', 'sala-3', 'cozinha', 'quarto-1', 'banheiro'], destaques: ['Área gourmet', 'Quintal', 'Garagem para 2 carros'], planta: 'tres' },
    { id: 'CA-2045', capa: 'sala-5', neg: 'aluguel', tipo: 'Studio', bairro: 'Centro', cidade: 'Vila Velha', ll: [-20.3292, -40.2918], preco: 1700, cond: 380, iptu: 60, m2: 34, q: 1, s: 0, b: 1, v: 0, andar: '3º andar', sol: 'nascente', fotos: ['predio-1', 'sala-5', 'cozinha'], destaques: ['Mobiliado', 'Contas inclusas no condomínio', 'Perto do Terminal'], planta: 'um' },
  ];

  // Plantas interativas: cômodos com área e foto relacionada (SVG 400x260)
  const PLANTAS = {
    um: [['Sala e quarto', 10, 10, 250, 160, 22, 'sala'], ['Cozinha', 270, 10, 120, 110, 8, 'cozinha'], ['Banheiro', 270, 130, 120, 120, 4, 'banheiro'], ['Varanda', 10, 180, 250, 70, 0, '']],
    dois: [['Sala', 10, 10, 200, 140, 24, 'sala'], ['Cozinha', 220, 10, 170, 80, 9, 'cozinha'], ['Quarto 1 (suíte)', 220, 100, 170, 150, 14, 'quarto'], ['Quarto 2', 10, 160, 120, 90, 10, 'quarto'], ['Banheiro', 140, 160, 70, 90, 4, 'banheiro']],
    tres: [['Sala de estar e jantar', 10, 10, 210, 150, 34, 'sala'], ['Varanda gourmet', 230, 10, 160, 60, 10, ''], ['Cozinha', 230, 80, 160, 80, 11, 'cozinha'], ['Suíte', 10, 170, 140, 80, 16, 'quarto'], ['Quarto 2', 160, 170, 115, 80, 11, 'quarto'], ['Quarto 3', 285, 170, 105, 80, 10, 'quarto']],
  };

  // ---------- utilidades geográficas ----------
  function metros(a, b) {
    const R = 6371000, r = Math.PI / 180;
    const dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  const maisPerto = (ll, pts) => pts.reduce((m, p) => Math.min(m, metros(ll, p)), Infinity);
  const distTxt = (m) => m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} km`;
  const aPe = (m) => Math.max(1, Math.round((m * 1.3) / 80)); // 80 m por minuto, ruas não são retas
  IMOVEIS.forEach((i) => { i.praia = maisPerto(i.ll, PRAIA); });

  // ---------- estado ----------
  const FAV_KEY = 'cais-favoritos';
  const estado = { neg: 'venda', bairro: '', quartos: 0, precoMax: Infinity, ordem: 'praia', favs: new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')) };
  const salvarFavs = () => { localStorage.setItem(FAV_KEY, JSON.stringify([...estado.favs])); $('#fav-cont').textContent = estado.favs.size; renderComparar(); };

  // ---------- filtros ----------
  const bairros = [...new Set(IMOVEIS.map((i) => i.bairro))].sort();
  $('#f-bairro').insertAdjacentHTML('beforeend', bairros.map((b) => `<option>${b}</option>`).join(''));
  function faixaPreco() {
    const ps = IMOVEIS.filter((i) => i.neg === estado.neg).map((i) => i.preco);
    return [Math.min(...ps), Math.max(...ps)];
  }
  function lerPreco() {
    const [mn, mx] = faixaPreco(); const v = +$('#f-preco').value;
    estado.precoMax = v >= 100 ? Infinity : mn + (mx - mn) * (v / 100);
    $('#f-preco-txt').textContent = estado.precoMax === Infinity ? 'qualquer valor' : curto(estado.precoMax) + (estado.neg === 'aluguel' ? '/mês' : '');
  }
  function filtrados() {
    const l = IMOVEIS.filter((i) => i.neg === estado.neg && (!estado.bairro || i.bairro === estado.bairro) && i.q >= estado.quartos && i.preco <= estado.precoMax);
    const ord = { praia: (a, b) => a.praia - b.praia, menor: (a, b) => a.preco - b.preco, maior: (a, b) => b.preco - a.preco, m2: (a, b) => b.m2 - a.m2 }[estado.ordem];
    return l.sort(ord);
  }

  // ---------- mapa ----------
  let mapa = null, camada = null; const marcadores = {};
  function iniciarMapa() {
    if (mapa || typeof L === 'undefined') return;
    mapa = L.map('mapa', { zoomControl: true, scrollWheelZoom: false, attributionControl: true }).setView([-20.33, -40.29], 12);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(mapa);
    camada = L.layerGroup().addTo(mapa);
  }
  function renderMapa(lista) {
    iniciarMapa(); if (!mapa) return;
    camada.clearLayers();
    lista.forEach((i) => {
      const ic = L.divIcon({ className: '', html: `<button type="button" class="pino" data-id="${i.id}">${curto(i.preco)}</button>`, iconSize: null });
      const m = L.marker(i.ll, { icon: ic, keyboard: false }).addTo(camada);
      m.on('click', () => abrir(i.id));
      marcadores[i.id] = m;
    });
    if (lista.length) mapa.fitBounds(L.latLngBounds(lista.map((i) => i.ll)).pad(0.25), { maxZoom: 15 });
  }
  const destacar = (id, on) => { const el = document.querySelector(`.pino[data-id="${id}"]`); if (el) el.classList.toggle('ativo', on); };

  // ---------- lista ----------
  function cartao(i) {
    const fav = estado.favs.has(i.id);
    return `<li class="card" data-id="${i.id}">
      <button type="button" class="card-abre" data-abrir="${i.id}" aria-label="Ver ${i.tipo.toLowerCase()} em ${i.bairro}, ${real(i.preco)}">
        <span class="card-foto"><img src="fotos/${i.capa}.jpg" alt="" loading="lazy"><span class="card-praia"><svg aria-hidden="true"><use href="#i-onda"/></svg>${distTxt(i.praia)} da praia</span></span>
        <span class="card-info">
          <span class="card-preco">${real(i.preco)}${i.neg === 'aluguel' ? '<small>/mês</small>' : ''}</span>
          <span class="card-tit">${i.tipo} · ${i.bairro}</span>
          <span class="card-ficha"><span><svg aria-hidden="true"><use href="#i-area"/></svg>${i.m2} m²</span><span><svg aria-hidden="true"><use href="#i-cama"/></svg>${i.q} qto${i.q > 1 ? 's' : ''}</span><span><svg aria-hidden="true"><use href="#i-carro"/></svg>${i.v} vaga${i.v === 1 ? '' : 's'}</span></span>
        </span>
      </button>
      <button type="button" class="card-fav" data-fav="${i.id}" aria-pressed="${fav}" aria-label="${fav ? 'Tirar dos' : 'Adicionar aos'} favoritos"><svg aria-hidden="true"><use href="#i-cor"/></svg></button>
    </li>`;
  }
  function render() {
    lerPreco();
    const l = filtrados();
    $('#lista').innerHTML = l.map(cartao).join('');
    $('#exp-cont').textContent = l.length;
    $('#exp-negocio').textContent = estado.neg === 'venda' ? 'à venda' : 'para alugar';
    $('#vazio').hidden = l.length > 0;
    renderMapa(l);
  }

  // ---------- ficha ----------
  function planta(i) {
    const cs = PLANTAS[i.planta];
    return `<div class="planta"><svg viewBox="0 0 400 260" role="img" aria-label="Planta do imóvel">${cs.map(([n, x, y, w, h, a, f], k) =>
      `<g class="comodo" tabindex="0" data-k="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle">${n}</text></g>`).join('')}</svg>
      <p class="planta-info" id="planta-info">Toque num cômodo para ver a área e a foto.</p></div>`;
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
    if (i.neg !== 'venda') return `<div class="sim"><h3>Quanto fica por mês</h3><ul class="custo"><li><span>Aluguel</span><b>${real(i.preco)}</b></li><li><span>Condomínio</span><b>${i.cond ? real(i.cond) : '—'}</b></li><li><span>IPTU (mensal)</span><b>${real(i.iptu)}</b></li><li class="total"><span>Total</span><b>${real(i.preco + i.cond + i.iptu)}</b></li></ul></div>`;
    return `<div class="sim" id="sim"><h3>Simule o financiamento</h3>
      <label>Entrada <b id="s-ent-t"></b><input type="range" id="s-ent" min="20" max="70" value="30"></label>
      <label>Prazo <b id="s-prz-t"></b><input type="range" id="s-prz" min="120" max="420" step="12" value="360"></label>
      <p class="sim-res">Parcela estimada <b id="s-parc"></b><small>Tabela Price, juros de 11,5% ao ano. Simulação aproximada; o banco confirma.</small></p></div>`;
  }
  function abrir(id) {
    const i = IMOVEIS.find((x) => x.id === id); if (!i) return;
    $('#galeria').innerHTML = i.fotos.map((f, k) => `<img src="fotos/${f}.jpg" alt="${i.tipo} em ${i.bairro}, foto ${k + 1}" ${k ? 'loading="lazy"' : ''}>`).join('') + `<span class="gal-cont">${i.fotos.length} fotos · deslize</span>`;
    const dias = Array.from({ length: 6 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k + 1); return d; });
    $('#ficha-corpo').innerHTML = `
      <p class="ficha-cod">${i.id} · ${i.tipo} · ${i.andar}</p>
      <h2 id="ficha-t">${i.tipo} com ${i.q} quarto${i.q > 1 ? 's' : ''} em ${i.bairro}, ${i.cidade}</h2>
      <p class="ficha-preco">${real(i.preco)}${i.neg === 'aluguel' ? '<small>/mês</small>' : ''}</p>
      <ul class="ficha-dados"><li><b>${i.m2} m²</b>área útil</li><li><b>${i.q}</b>quartos</li><li><b>${i.s}</b>suíte${i.s === 1 ? '' : 's'}</li><li><b>${i.v}</b>vaga${i.v === 1 ? '' : 's'}</li><li><b>${i.cond ? real(i.cond) : '—'}</b>condomínio</li></ul>
      <ul class="tags">${i.destaques.map((d) => `<li>${d}</li>`).join('')}<li>Sol da ${i.sol === 'nascente' ? 'manhã (nascente)' : 'tarde (poente)'}</li></ul>
      <section class="bloco"><h3>Como é morar aqui</h3><p class="bloco-sub">Distâncias a partir do imóvel, em linha reta, e o tempo aproximado a pé.</p>${morar(i)}<div class="mini-mapa" id="mini-mapa"></div></section>
      <section class="bloco"><h3>Planta interativa</h3>${planta(i)}</section>
      <section class="bloco">${simulador(i)}</section>
      <section class="bloco visita"><h3>Agende a visita</h3>
        <div class="dias" role="radiogroup" aria-label="Dia da visita">${dias.map((d, k) => `<label><input type="radio" name="dia" value="${d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' })}" ${k ? '' : 'checked'}><span><small>${d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</small>${d.getDate()}</span></label>`).join('')}</div>
        <div class="periodos" role="radiogroup" aria-label="Período">${['Manhã', 'Tarde', 'Fim da tarde'].map((p, k) => `<label><input type="radio" name="periodo" value="${p}" ${k ? '' : 'checked'}><span>${p}</span></label>`).join('')}</div>
        <a class="btn btn-zap btn-largo" id="zap-visita" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-zap"/></svg>Agendar visita pelo WhatsApp</a>
        <button type="button" class="btn btn-linha btn-largo" data-fav="${i.id}" aria-pressed="${estado.favs.has(i.id)}">${estado.favs.has(i.id) ? '♥ Nos favoritos' : '♡ Salvar nos favoritos'}</button>
      </section>`;
    const f = $('#ficha'); f.hidden = false; document.body.classList.add('travado');
    f.dataset.id = i.id; $('.ficha-x').focus();
    // planta: cômodo clicado
    const cs = PLANTAS[i.planta];
    $$('.comodo', f).forEach((g) => {
      const ver = () => { $$('.comodo', f).forEach((o) => o.classList.toggle('ativo', o === g)); const [n, , , , , a, foto] = cs[+g.dataset.k];
        $('#planta-info').innerHTML = `<b>${n}</b>${a ? ` · cerca de ${a} m²` : ''}${foto && i.fotos.some((x) => x.startsWith(foto)) ? ' · <button type="button" class="link" data-foto="' + foto + '">ver foto</button>' : ''}`; };
      g.addEventListener('click', ver); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ver(); } });
    });
    // simulador
    const sim = $('#sim');
    if (sim) { const at = () => { const e = +$('#s-ent').value, p = +$('#s-prz').value; $('#s-ent-t').textContent = `${e}% · ${real(i.preco * e / 100)}`; $('#s-prz-t').textContent = `${p / 12} anos`; $('#s-parc').textContent = real(parcela(i.preco, e, p, 11.5)) + '/mês'; };
      sim.addEventListener('input', at); at(); }
    // visita
    const atVisita = () => { const dia = $('input[name=dia]:checked', f).value, per = $('input[name=periodo]:checked', f).value;
      $('#zap-visita').href = zap(`Olá, Cais Imóveis! Quero agendar uma visita ao imóvel *${i.id}* (${i.tipo} em ${i.bairro}, ${real(i.preco)}${i.neg === 'aluguel' ? '/mês' : ''}).\n📅 ${dia}, ${per.toLowerCase()}.\nVi pelo site.`); };
    f.addEventListener('change', atVisita); atVisita();
    // mini mapa com raio de 5 e 10 minutos a pé
    setTimeout(() => {
      if (typeof L === 'undefined') return;
      const mm = L.map('mini-mapa', { zoomControl: false, attributionControl: false, dragging: true, scrollWheelZoom: false }).setView(i.ll, 15);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(mm);
      L.circle(i.ll, { radius: 800, color: '#0EA5A4', weight: 1, fillOpacity: 0.06 }).addTo(mm);
      L.circle(i.ll, { radius: 400, color: '#0EA5A4', weight: 1, fillOpacity: 0.1 }).addTo(mm);
      L.marker(i.ll, { icon: L.divIcon({ className: '', html: '<span class="pino pino-casa">Você mora aqui</span>', iconSize: null }) }).addTo(mm);
      f._mini = mm;
    }, 60);
  }
  function fechar() { const f = $('#ficha'); if (f.hidden) return; if (f._mini) { f._mini.remove(); f._mini = null; } f.hidden = true; document.body.classList.remove('travado'); const c = document.querySelector(`[data-abrir="${f.dataset.id}"]`); if (c) c.focus(); }

  // ---------- favoritos e comparação ----------
  function renderComparar() {
    const l = IMOVEIS.filter((i) => estado.favs.has(i.id));
    if (!l.length) { $('#comparar').innerHTML = '<p class="comparar-vazio">Nenhum favorito ainda. Toque no coração de um imóvel.</p>'; return; }
    const linhas = [['Preço', (i) => real(i.preco) + (i.neg === 'aluguel' ? '/mês' : '')], ['Bairro', (i) => i.bairro], ['Área', (i) => i.m2 + ' m²'], ['Quartos', (i) => i.q], ['Vagas', (i) => i.v], ['Condomínio', (i) => (i.cond ? real(i.cond) : '—')], ['Praia', (i) => distTxt(i.praia)], ['Preço por m²', (i) => (i.neg === 'venda' ? real(i.preco / i.m2) : '—')]];
    $('#comparar').innerHTML = `<div class="tabela-rola"><table><thead><tr><th></th>${l.map((i) => `<th><button type="button" class="link" data-abrir="${i.id}">${i.tipo}<br><small>${i.id}</small></button></th>`).join('')}</tr></thead>
      <tbody>${linhas.map(([n, fn]) => `<tr><th scope="row">${n}</th>${l.map((i) => `<td>${fn(i)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  // ---------- eventos ----------
  $('#busca').addEventListener('input', (e) => {
    if (e.target.name === 'negocio') { estado.neg = e.target.value; $('#f-preco').value = 100; }
    if (e.target.name === 'bairro') estado.bairro = e.target.value;
    if (e.target.name === 'quartos') estado.quartos = +e.target.value;
    render();
  });
  $('#busca').addEventListener('submit', (e) => { e.preventDefault(); $('#explorar').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  $('#ordem').addEventListener('change', (e) => { estado.ordem = e.target.value; render(); });
  $('#limpar').addEventListener('click', () => { $('#busca').reset(); Object.assign(estado, { neg: 'venda', bairro: '', quartos: 0 }); render(); });
  $$('.alterna button').forEach((b) => b.addEventListener('click', () => {
    $$('.alterna button').forEach((o) => o.setAttribute('aria-selected', o === b)); $('#exp-grade').dataset.vista = b.dataset.vista;
    if (mapa) setTimeout(() => { mapa.invalidateSize(); render(); }, 50);
  }));
  document.addEventListener('click', (e) => {
    const ab = e.target.closest('[data-abrir]'); if (ab) { e.preventDefault(); fechar(); abrir(ab.dataset.abrir); return; }
    const fv = e.target.closest('[data-fav]'); if (fv) { const id = fv.dataset.fav; estado.favs.has(id) ? estado.favs.delete(id) : estado.favs.add(id); salvarFavs();
      $$(`[data-fav="${id}"]`).forEach((b) => { b.setAttribute('aria-pressed', estado.favs.has(id)); if (b.classList.contains('btn')) b.textContent = estado.favs.has(id) ? '♥ Nos favoritos' : '♡ Salvar nos favoritos'; }); return; }
    const ft = e.target.closest('[data-foto]'); if (ft) { const g = $('#galeria'); const imgs = $$('img', g); const id = $('#ficha').dataset.id; const im = IMOVEIS.find((x) => x.id === id); const k = im.fotos.findIndex((x) => x.startsWith(ft.dataset.foto)); if (k >= 0) { g.scrollTo({ left: imgs[k].offsetLeft, behavior: 'smooth' }); g.scrollIntoView({ behavior: 'smooth' }); } return; }
    if (e.target.closest('[data-fechar]')) fechar();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
  $('#lista').addEventListener('mouseover', (e) => { const c = e.target.closest('.card'); $$('.pino.ativo').forEach((p) => p.classList.remove('ativo')); if (c) destacar(c.dataset.id, true); });

  $('#zap-topo').href = zap('Olá, Cais Imóveis! Vi o site e quero falar com um corretor.');
  $('#zap-anunciar').href = zap('Olá, Cais Imóveis! Quero anunciar meu imóvel. Ele fica no bairro: ');

  render(); salvarFavs();
  if (location.hash.startsWith('#imovel-')) abrir(location.hash.slice(8));
})();
