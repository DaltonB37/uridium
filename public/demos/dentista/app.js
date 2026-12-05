/* Clínica Maré Odontologia · demo (Uridium). Clínica e nomes fictícios. */
(function () {
  'use strict';

  // WhatsApp da clínica (vazio = o WhatsApp pergunta o contato). Na versão do cliente, coloque o número aqui.
  const WHATSAPP_NEGOCIO = '';
  const zap = (msg) => (WHATSAPP_NEGOCIO ? `https://wa.me/${WHATSAPP_NEGOCIO}?text=` : 'https://wa.me/?text=') + encodeURIComponent(msg);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const zapIc = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-zap"/></svg>';

  // ---------- desenho dos dentes (numeração FDI) ----------
  // Visto de frente: o lado direito do paciente fica à esquerda da tela.
  const NOMES = ['incisivo central', 'incisivo lateral', 'canino', '1º pré-molar', '2º pré-molar', '1º molar', '2º molar', 'siso'];
  const TAM = [11, 10, 11, 12, 12, 15, 15, 14];
  const dentes = [];
  [[1, -1, 'cima'], [2, 1, 'cima'], [3, 1, 'baixo'], [4, -1, 'baixo']].forEach(([q, lado, arco]) => {
    for (let n = 1; n <= 8; n++) {
      const t = ((n - 0.5) / 8) * 1.45 * lado; // ângulo a partir da frente
      const x = 200 + 165 * Math.sin(t);
      const y = arco === 'cima' ? 160 - 135 * Math.cos(t) : 190 + 135 * Math.cos(t);
      dentes.push({ cod: `${q}${n}`, nome: NOMES[n - 1], arco, lado: lado < 0 ? 'direito' : 'esquerdo', x, y, r: TAM[n - 1], ang: (arco === 'cima' ? t : -t) * 180 / Math.PI });
    }
  });
  const marcados = new Set();
  $('#boca').innerHTML = `<text x="200" y="176" text-anchor="middle" class="boca-meio">cima</text><text x="200" y="190" text-anchor="middle" class="boca-meio">baixo</text>` +
    dentes.map((d) => `<g class="dente" data-cod="${d.cod}" tabindex="0" role="checkbox" aria-checked="false" aria-label="Dente ${d.cod}, ${d.nome} de ${d.arco}, lado ${d.lado}" transform="translate(${d.x.toFixed(1)} ${d.y.toFixed(1)}) rotate(${d.ang.toFixed(1)})">
      <rect x="${-d.r}" y="${-d.r * 1.15}" width="${d.r * 2}" height="${d.r * 2.3}" rx="${d.r * 0.8}"/><text y="4" text-anchor="middle" transform="rotate(${-d.ang.toFixed(1)})">${d.cod}</text></g>`).join('');
  function alternar(g) {
    const c = g.dataset.cod; marcados.has(c) ? marcados.delete(c) : marcados.add(c);
    g.classList.toggle('marcado', marcados.has(c)); g.setAttribute('aria-checked', marcados.has(c));
    const l = dentes.filter((d) => marcados.has(d.cod));
    $('#boca-sel').textContent = l.length ? `Marcado: ${l.map((d) => `${d.cod} (${d.nome} de ${d.arco}, lado ${d.lado})`).join('; ')}.` : 'Nenhum dente marcado.';
    resultado();
  }
  $('#boca').addEventListener('click', (e) => { const g = e.target.closest('.dente'); if (g) alternar(g); });
  $('#boca').addEventListener('keydown', (e) => { const g = e.target.closest('.dente'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); alternar(g); } });

  // ---------- sintomas e orientação ----------
  const SINTOMAS = [
    { id: 'dor', nome: 'Dor ao mastigar', nivel: 2 },
    { id: 'frio', nome: 'Sensibilidade a gelado ou doce', nivel: 1 },
    { id: 'gengiva', nome: 'Gengiva sangrando', nivel: 1 },
    { id: 'quebrado', nome: 'Dente quebrado ou lascado', nivel: 2 },
    { id: 'inchaco', nome: 'Inchaço no rosto ou na gengiva', nivel: 3 },
    { id: 'constante', nome: 'Dor forte e constante', nivel: 3 },
    { id: 'estetica', nome: 'Quero melhorar o sorriso', nivel: 0 },
    { id: 'revisao', nome: 'Só uma revisão e limpeza', nivel: 0 },
  ];
  const sint = new Set();
  $('#sintomas').innerHTML = SINTOMAS.map((s) => `<button type="button" class="sintoma" data-sint="${s.id}" aria-pressed="false">${s.nome}</button>`).join('');
  $('#sintomas').addEventListener('click', (e) => {
    const b = e.target.closest('[data-sint]'); if (!b) return;
    const id = b.dataset.sint; sint.has(id) ? sint.delete(id) : sint.add(id); b.setAttribute('aria-pressed', sint.has(id)); resultado();
  });
  const ORIENT = [
    { t: 'Consulta de rotina', d: 'Pode marcar no horário que for melhor para você.', cls: 'n0' },
    { t: 'Avaliação nos próximos dias', d: 'Não é urgente, mas não deixe para depois: quanto antes, mais simples costuma ser.', cls: 'n1' },
    { t: 'Melhor ver ainda esta semana', d: 'Evite mastigar do lado que incomoda até a consulta.', cls: 'n2' },
    { t: 'Procure atendimento hoje', d: 'Inchaço ou dor forte e constante pedem avaliação no mesmo dia. Se tiver febre ou dificuldade para engolir ou respirar, vá a um pronto-socorro.', cls: 'n3' },
  ];
  function resultado() {
    if (!sint.size && !marcados.size) { $('#triagem-res').innerHTML = '<p class="res-vazio">Marque um dente ou um sintoma para ver a orientação.</p>'; return; }
    const nivel = Math.max(0, ...[...sint].map((id) => SINTOMAS.find((s) => s.id === id).nivel));
    const o = ORIENT[nivel];
    const ds = dentes.filter((d) => marcados.has(d.cod)).map((d) => `${d.cod} (${d.nome} de ${d.arco}, lado ${d.lado})`);
    const ss = SINTOMAS.filter((s) => sint.has(s.id)).map((s) => s.nome.toLowerCase());
    const msg = `Olá, Clínica Maré! ${nivel === 3 ? 'Preciso de atendimento *hoje*, se possível.' : 'Quero marcar uma avaliação.'}${ss.length ? `\n*O que sinto:* ${ss.join(', ')}` : ''}${ds.length ? `\n*Dente(s):* ${ds.join('; ')}` : ''}\nVi pelo site.`;
    $('#triagem-res').innerHTML = `<div class="res ${o.cls}"><b>${o.t}</b><p>${o.d}</p></div>
      <a class="btn btn-zap btn-largo" target="_blank" rel="noopener" href="${zap(msg)}">${zapIc}${nivel === 3 ? 'Pedir encaixe hoje pelo WhatsApp' : 'Enviar pelo WhatsApp'}</a>
      ${nivel < 3 ? '<a class="link" href="#horarios">Ou escolha um horário livre</a>' : ''}`;
  }

  // ---------- tratamentos (sem preços: Código de Ética Odontológica) ----------
  const TRAT = [
    ['Limpeza e prevenção', 'Tira o tártaro, previne cárie e problema de gengiva.', '1 sessão de 40 a 60 min', 'A cada 6 meses'],
    ['Restauração', 'Recupera o dente com cárie ou lascado, na cor do dente.', '1 sessão por dente, 30 a 60 min', 'Anestesia local'],
    ['Tratamento de canal', 'Para dor causada por infecção dentro do dente. Salva o dente.', '1 a 3 sessões', 'Depois, o dente recebe restauração ou coroa'],
    ['Clareamento', 'Deixa os dentes alguns tons mais claros.', 'No consultório: 2 a 3 sessões. Caseiro: 2 a 3 semanas', 'Começa com avaliação e limpeza'],
    ['Implante', 'Repõe o dente que foi perdido, com raiz de titânio.', 'Planejamento, cirurgia e, meses depois, a coroa', 'Precisa de exame de imagem'],
    ['Aparelho e alinhadores', 'Alinha os dentes com aparelho fixo ou placas transparentes.', 'Revisões mensais, em geral de 1 a 2 anos', 'O tempo depende de cada caso'],
    ['Odontopediatria', 'Atendimento para crianças, com calma e sem pressa.', 'A partir do primeiro dente', 'Revisão a cada 6 meses'],
    ['Prótese', 'Coroas, pontes e dentaduras para mastigar e sorrir com segurança.', '2 a 5 sessões', 'Feita sob medida'],
  ];
  $('#trat-grade').innerHTML = TRAT.map(([n, p, s, o]) => `<article class="trat-card"><h3>${n}</h3><p>${p}</p><dl><div><dt>Como é</dt><dd>${s}</dd></div><div><dt>Bom saber</dt><dd>${o}</dd></div></dl></article>`).join('');

  // ---------- agenda (horários simulados) ----------
  const HORAS = ['08:00', '08:40', '09:20', '10:00', '10:40', '11:20', '13:30', '14:10', '14:50', '15:30', '16:10', '16:50', '17:30'];
  const dias = []; for (let n = 1; dias.length < 5 && n < 14; n++) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); if (d.getDay() && d.getDay() < 6) dias.push(d); }
  // ocupação "aleatória" mas fixa para cada data
  const livre = (d, h) => ((d.getDate() * 31 + d.getMonth() * 7 + h * 13) % 5) > 1;
  const ag = { dia: 0, hora: '' };
  const diaTxt = (d) => d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' });
  function renderAgenda() {
    $('#agenda-dias').innerHTML = dias.map((d, k) => { const n = HORAS.filter((_, h) => livre(d, h)).length;
      return `<button type="button" role="tab" aria-selected="${k === ag.dia}" data-dia="${k}"><small>${d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</small><b>${d.getDate()}</b><em>${n} livres</em></button>`; }).join('');
    const d = dias[ag.dia];
    $('#agenda-horas').innerHTML = HORAS.map((h, k) => livre(d, k) ? `<button type="button" class="hora" data-hora="${h}" aria-pressed="${ag.hora === h}">${h}</button>` : `<span class="hora ocupada" aria-label="${h} ocupado">${h}</span>`).join('');
    if (!ag.hora) { $('#agenda-acao').innerHTML = '<p class="agenda-vazio">Toque num horário livre.</p>'; return; }
    const msg = `Olá, Clínica Maré! Quero marcar uma avaliação.\n📅 ${diaTxt(d)}, às ${ag.hora}.\nPode confirmar?\nVi pelo site.`;
    $('#agenda-acao').innerHTML = `<p class="agenda-esc"><b>${diaTxt(d)}, às ${ag.hora}</b></p>
      <a class="btn btn-zap" target="_blank" rel="noopener" href="${zap(msg)}">${zapIc}Pedir este horário</a>
      <button type="button" class="btn btn-claro" data-ics="consulta">Pôr na agenda do celular</button>
      <button type="button" class="link" data-ics="retorno">Lembrete de revisão em 6 meses</button>`;
  }
  $('#agenda-dias').addEventListener('click', (e) => { const b = e.target.closest('[data-dia]'); if (b) { ag.dia = +b.dataset.dia; ag.hora = ''; renderAgenda(); } });
  $('#agenda-horas').addEventListener('click', (e) => { const b = e.target.closest('[data-hora]'); if (b) { ag.hora = b.dataset.hora; renderAgenda(); $('#agenda-acao .btn')?.focus(); } });

  // arquivo .ics para a agenda do celular (gerado no próprio navegador)
  const icsData = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  function baixarIcs(tipo) {
    const [h, m] = ag.hora.split(':').map(Number); const ini = new Date(dias[ag.dia]); ini.setHours(h, m, 0, 0);
    let titulo = 'Consulta na Clínica Maré (aguardando confirmação)', inicio = ini, dur = 40;
    if (tipo === 'retorno') { inicio = new Date(ini); inicio.setMonth(inicio.getMonth() + 6); titulo = 'Marcar revisão e limpeza na Clínica Maré'; dur = 30; }
    const fim = new Date(inicio.getTime() + dur * 60000);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Clinica Mare//Demo//PT', 'BEGIN:VEVENT', `UID:${Date.now()}@clinica-mare-demo`, `DTSTAMP:${icsData(new Date())}`, `DTSTART:${icsData(inicio)}`, `DTEND:${icsData(fim)}`, `SUMMARY:${titulo}`, 'LOCATION:Clínica Maré Odontologia\\, Praia da Costa\\, Vila Velha - ES', 'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Lembrete', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = tipo === 'retorno' ? 'revisao-clinica-mare.ics' : 'consulta-clinica-mare.ics';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  $('#agenda-acao').addEventListener('click', (e) => { const b = e.target.closest('[data-ics]'); if (b) baixarIcs(b.dataset.ics); });

  resultado(); renderAgenda();
})();
