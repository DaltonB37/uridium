/* Moreira Lins Advocacia · demo (Uridium). Escritório e nomes fictícios. */
(function () {
  'use strict';

  // WhatsApp do escritório (vazio = o WhatsApp pergunta o contato). Na versão do cliente, coloque o número aqui.
  const WHATSAPP_NEGOCIO = '';
  const zap = (msg) => (WHATSAPP_NEGOCIO ? `https://wa.me/${WHATSAPP_NEGOCIO}?text=` : 'https://wa.me/?text=') + encodeURIComponent(msg);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const data = (d) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

  const AREAS = [
    { id: 'familia', nome: 'Família e sucessões', resumo: 'Separação, filhos e herança, com conversa franca e sem expor a família mais do que o necessário.',
      situacoes: ['Divórcio', 'Pensão alimentícia', 'Guarda e convivência', 'Inventário', 'União estável'],
      docs: ['RG e CPF', 'Certidão de casamento ou de nascimento dos filhos', 'Comprovantes de renda', 'Lista dos bens (imóveis, carros, contas)', 'Comprovante de residência'],
      prazo: 'Pensão atrasada: a cobrança das parcelas prescreve em 2 anos (Código Civil, art. 206, § 2º).' },
    { id: 'trabalho', nome: 'Trabalhista', resumo: 'Para quem saiu do emprego sem receber tudo, fez hora extra sem pagamento ou trabalhou sem carteira.',
      situacoes: ['Demissão sem receber tudo', 'Horas extras não pagas', 'Trabalho sem carteira assinada', 'Assédio no trabalho', 'Acidente de trabalho'],
      docs: ['Carteira de trabalho', 'Contracheques', 'Termo de rescisão (TRCT)', 'Extrato do FGTS', 'Mensagens e e-mails do trabalho', 'Nome de colegas que podem ser testemunhas'],
      prazo: 'Até 2 anos depois de sair do emprego, cobrando os últimos 5 anos (Constituição, art. 7º, XXIX).' },
    { id: 'consumidor', nome: 'Consumidor', resumo: 'Produto com defeito, cobrança indevida, nome sujo sem motivo, voo cancelado e plano de saúde.',
      situacoes: ['Produto com defeito', 'Cobrança indevida', 'Nome negativado sem motivo', 'Voo atrasado ou cancelado', 'Plano de saúde negou cobertura'],
      docs: ['Nota fiscal ou contrato', 'Protocolos de atendimento', 'Prints das conversas', 'Faturas e boletos', 'Fotos do problema'],
      prazo: 'Defeito em produto durável: 90 dias para reclamar (CDC, art. 26). Danos causados pelo produto ou serviço: 5 anos (CDC, art. 27).' },
    { id: 'inss', nome: 'Previdenciário (INSS)', resumo: 'Aposentadoria, benefício negado, auxílio por incapacidade, BPC e revisão do valor.',
      situacoes: ['Aposentadoria', 'Benefício negado', 'Auxílio por incapacidade (auxílio-doença)', 'BPC / LOAS', 'Revisão de benefício'],
      docs: ['RG e CPF', 'Todas as carteiras de trabalho', 'Extrato do CNIS (aplicativo Meu INSS)', 'Carta de indeferimento, se houver', 'Laudos e exames médicos'],
      prazo: 'Revisão de benefício: até 10 anos depois do primeiro pagamento (Lei 8.213/91, art. 103).' },
    { id: 'imoveis', nome: 'Imobiliário', resumo: 'Compra e venda segura, aluguel, despejo, usucapião e escritura que nunca foi feita.',
      situacoes: ['Compra e venda', 'Contrato de aluguel', 'Despejo', 'Usucapião', 'Regularizar escritura'],
      docs: ['Matrícula do imóvel (cartório)', 'Contrato de compra ou de aluguel', 'Carnê do IPTU', 'Comprovantes de pagamento', 'Fotos do imóvel'],
      prazo: 'Usucapião: de 2 a 15 anos de posse, conforme o caso (Código Civil, arts. 1.238 a 1.242 e 1.240-A).' },
    { id: 'empresa', nome: 'Empresarial', resumo: 'Para quem tem negócio: contratos, sócios, cobrança de clientes e registro de marca.',
      situacoes: ['Abrir ou alterar a empresa', 'Contratos com clientes e fornecedores', 'Cobrar clientes', 'Entrada ou saída de sócio', 'Registro de marca (INPI)'],
      docs: ['Contrato social', 'Cartão do CNPJ', 'Contratos assinados', 'Notas fiscais e boletos', 'Conversas com a outra parte'],
      prazo: 'Cheque: 6 meses para executar, contados do fim do prazo de apresentação (Lei 7.357/85, art. 59).' },
  ];

  // ---------- áreas ----------
  let areaAtual = AREAS[0].id;
  function renderAreas() {
    $('#areas-lista').innerHTML = AREAS.map((a) => `<button type="button" role="tab" id="tab-${a.id}" aria-selected="${a.id === areaAtual}" aria-controls="area-painel" data-area="${a.id}">${a.nome}</button>`).join('');
    const a = AREAS.find((x) => x.id === areaAtual);
    $('#area-painel').setAttribute('aria-labelledby', `tab-${a.id}`);
    $('#area-painel').innerHTML = `<h3>${a.nome}</h3><p class="area-resumo">${a.resumo}</p>
      <div class="area-cols"><div><h4>Situações comuns</h4><ul>${a.situacoes.map((s) => `<li>${s}</li>`).join('')}</ul></div>
      <div><h4>Documentos que costumam ser pedidos</h4><ul>${a.docs.map((s) => `<li>${s}</li>`).join('')}</ul></div></div>
      <p class="area-prazo"><b>Prazo que importa</b>${a.prazo}</p>
      <button type="button" class="btn btn-escuro" data-iniciar="${a.id}">Contar um caso de ${a.nome.split(' ')[0].toLowerCase()}</button>`;
  }
  $('#areas-lista').addEventListener('click', (e) => { const b = e.target.closest('[data-area]'); if (b) { areaAtual = b.dataset.area; renderAreas(); $(`#tab-${areaAtual}`).focus(); } });
  $('#areas-lista').addEventListener('keydown', (e) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return; e.preventDefault();
    const k = AREAS.findIndex((a) => a.id === areaAtual), d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    areaAtual = AREAS[(k + d + AREAS.length) % AREAS.length].id; renderAreas(); $(`#tab-${areaAtual}`).focus();
  });

  // ---------- triagem em 4 passos ----------
  const QUANDO = ['Menos de 1 mês', 'De 1 a 6 meses', 'De 6 meses a 2 anos', 'Mais de 2 anos', 'Ainda está acontecendo'];
  const PASSOS = ['Área', 'Situação', 'Quando', 'Documentos'];
  const caso = { passo: 0, area: '', situacao: '', quando: '', docs: new Set() };
  function renderTriagem() {
    $('#passos').innerHTML = PASSOS.map((p, k) => `<li class="${k < caso.passo ? 'feito' : k === caso.passo ? 'atual' : ''}" ${k === caso.passo ? 'aria-current="step"' : ''}><span>${k + 1}</span>${p}</li>`).join('') + `<li class="${caso.passo === 4 ? 'atual' : ''}"><span>✓</span>Pronto</li>`;
    const a = AREAS.find((x) => x.id === caso.area);
    const opcoes = (lista, campo) => `<div class="escolhas">${lista.map((o) => `<button type="button" class="escolha" data-campo="${campo}" data-valor="${o.id || o}" aria-pressed="${caso[campo] === (o.id || o)}">${o.nome || o}</button>`).join('')}</div>`;
    const voltar = caso.passo ? '<button type="button" class="link" data-voltar>Voltar</button>' : '';
    let h = '';
    if (caso.passo === 0) h = `<h3>Sobre o que é o seu caso?</h3>${opcoes(AREAS, 'area')}`;
    if (caso.passo === 1) h = `<h3>O que aconteceu?</h3>${opcoes([...a.situacoes, 'Outra situação'], 'situacao')}`;
    if (caso.passo === 2) h = `<h3>Quando isso aconteceu?</h3>${opcoes(QUANDO, 'quando')}`;
    if (caso.passo === 3) h = `<h3>Quais destes você já tem?</h3><p class="etapa-sub">Marque o que já está com você. O que faltar entra na lista para separar.</p>
      <div class="checks">${a.docs.map((d, k) => `<label><input type="checkbox" value="${k}" ${caso.docs.has(k) ? 'checked' : ''}><span>${d}</span></label>`).join('')}</div>
      <button type="button" class="btn btn-escuro" data-avancar>Ver o resumo</button>`;
    if (caso.passo === 4) {
      const tem = a.docs.filter((_, k) => caso.docs.has(k)), falta = a.docs.filter((_, k) => !caso.docs.has(k));
      const alerta = caso.quando === 'Mais de 2 anos' ? `<p class="alerta">Faz mais de 2 anos: em algumas situações o prazo pode já ter passado, em outras não. Vale conversar logo para conferir.</p>` : '';
      const msg = `Olá, Moreira Lins Advocacia! Quero agendar uma consulta.\n\n*Área:* ${a.nome}\n*Situação:* ${caso.situacao}\n*Quando:* ${caso.quando.toLowerCase()}\n*Documentos que já tenho:* ${tem.length ? tem.join(', ') : 'nenhum ainda'}\n\nVi pelo site.`;
      h = `<h3>Resumo do seu caso</h3>
        <dl class="resumo"><div><dt>Área</dt><dd>${a.nome}</dd></div><div><dt>Situação</dt><dd>${caso.situacao}</dd></div><div><dt>Quando</dt><dd>${caso.quando}</dd></div></dl>
        ${alerta}
        <p class="area-prazo"><b>Prazo que importa</b>${a.prazo}</p>
        <div class="listas">${tem.length ? `<div><h4>Já tem</h4><ul class="ok">${tem.map((d) => `<li>${d}</li>`).join('')}</ul></div>` : ''}
        ${falta.length ? `<div><h4>Separe antes da consulta</h4><ul class="falta">${falta.map((d) => `<li>${d}</li>`).join('')}</ul></div>` : ''}</div>
        <a class="btn btn-zap btn-largo" target="_blank" rel="noopener" href="${zap(msg)}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-zap"/></svg>Enviar resumo pelo WhatsApp</a>
        <button type="button" class="link" data-recomecar>Começar de novo</button>`;
    }
    $('#etapa').innerHTML = h + (caso.passo && caso.passo < 4 ? voltar : '');
  }
  $('#triagem').addEventListener('click', (e) => {
    const es = e.target.closest('[data-campo]');
    if (es) { const c = es.dataset.campo; caso[c] = es.dataset.valor; if (c === 'area') { caso.docs.clear(); } caso.passo++; renderTriagem(); focoEtapa(); return; }
    if (e.target.closest('[data-voltar]')) { caso.passo--; renderTriagem(); focoEtapa(); }
    if (e.target.closest('[data-avancar]')) { caso.passo = 4; renderTriagem(); focoEtapa(); }
    if (e.target.closest('[data-recomecar]')) { Object.assign(caso, { passo: 0, area: '', situacao: '', quando: '' }); caso.docs.clear(); renderTriagem(); focoEtapa(); }
  });
  $('#triagem').addEventListener('change', (e) => { if (e.target.type === 'checkbox') { const k = +e.target.value; e.target.checked ? caso.docs.add(k) : caso.docs.delete(k); } });
  $('#triagem').addEventListener('submit', (e) => e.preventDefault());
  const focoEtapa = () => { const h = $('#etapa h3'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: false }); } };
  document.addEventListener('click', (e) => {
    const ini = e.target.closest('[data-iniciar]'); if (!ini) return;
    Object.assign(caso, { area: ini.dataset.iniciar, passo: 1, situacao: '', quando: '' }); caso.docs.clear(); renderTriagem();
    $('#caso').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); setTimeout(focoEtapa, 500);
  });

  // ---------- ainda dá tempo? ----------
  const CALC = {
    trab: { rot: 'Data em que saiu do emprego', limite: (d) => somaAnos(d, 2), base: 'Constituição, art. 7º, XXIX: até 2 anos depois do fim do contrato. Valores dos últimos 5 anos antes da ação.' },
    cons: { rot: 'Data em que percebeu o defeito', limite: (d) => somaDias(d, 90), base: 'CDC, art. 26: 90 dias para reclamar de defeito em produto durável (para defeito escondido, conta de quando ele apareceu).' },
    inss: { rot: 'Data do primeiro pagamento do benefício', limite: (d) => somaAnos(new Date(d.getFullYear(), d.getMonth() + 1, 1), 10), base: 'Lei 8.213/91, art. 103: 10 anos, contados do dia 1º do mês seguinte ao primeiro pagamento.' },
  };
  const somaAnos = (d, n) => new Date(d.getFullYear() + n, d.getMonth(), d.getDate());
  const somaDias = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  function calcular() {
    const c = CALC[$('#calc-tipo').value]; $('#calc-rot').textContent = c.rot;
    const v = $('#calc-data').value;
    if (!v) { $('#calc-res').innerHTML = '<p class="calc-vazio">Escolha a data para ver o prazo.</p>'; return; }
    const [a, m, d] = v.split('-').map(Number); const ini = new Date(a, m - 1, d);
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    if (ini > hoje) { $('#calc-res').innerHTML = '<p class="calc-vazio">Essa data ainda não chegou. Confira o dia escolhido.</p>'; return; }
    const lim = c.limite(ini), dias = Math.round((lim - hoje) / 864e5);
    const estado = dias < 0 ? 'passou' : dias <= 60 ? 'perto' : 'ok';
    const titulo = { passou: 'Pela regra geral, o prazo já passou', perto: `Faltam ${dias} dia${dias === 1 ? '' : 's'}: não deixe para depois`, ok: `Ainda dá tempo: faltam ${dias.toLocaleString('pt-BR')} dias` }[estado];
    const total = Math.max(1, Math.round((lim - ini) / 864e5)), usado = Math.min(100, Math.max(0, ((total - Math.max(dias, 0)) / total) * 100));
    $('#calc-res').innerHTML = `<div class="calc-card ${estado}"><b>${titulo}</b><span>Data limite estimada: ${data(lim)}</span>
      <div class="barra" role="img" aria-label="${Math.round(usado)}% do prazo já passou"><i style="width:${usado}%"></i></div>
      <small>${c.base}</small>
      ${estado === 'passou' ? '<small>Existem exceções que podem mudar a conta. Vale uma consulta para conferir.</small>' : ''}</div>`;
  }
  $('#calc').addEventListener('input', calcular); $('#calc').addEventListener('submit', (e) => e.preventDefault());
  $('#calc-data').max = new Date().toISOString().slice(0, 10);

  // ---------- agendar ----------
  const ag = { modo: 'Presencial em Vitória', dia: '', per: 'Manhã' };
  $('#ag-modo').innerHTML = ['Presencial em Vitória', 'Presencial em Vila Velha', 'Por vídeo'].map((m, k) => `<label><input type="radio" name="modo" value="${m}" ${k ? '' : 'checked'}><span>${m}</span></label>`).join('');
  $('#ag-per').innerHTML = ['Manhã', 'Tarde', 'Fim do dia'].map((m, k) => `<label><input type="radio" name="per" value="${m}" ${k ? '' : 'checked'}><span>${m}</span></label>`).join('');
  const dias = []; for (let d = new Date(), n = 0; dias.length < 6 && n < 14; n++) { d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); if (d.getDay() && d.getDay() < 6) dias.push(d); }
  ag.dia = dias[0].toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' });
  $('#ag-dias').innerHTML = dias.map((d, k) => `<label><input type="radio" name="dia" value="${d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' })}" ${k ? '' : 'checked'}><span><small>${d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</small>${d.getDate()}</span></label>`).join('');
  function atAgenda() {
    const f = $('#ag-form'); ag.modo = $('input[name=modo]:checked', f).value; ag.dia = $('input[name=dia]:checked', f).value; ag.per = $('input[name=per]:checked', f).value;
    const ass = $('#ag-assunto').value.trim();
    $('#ag-zap').href = zap(`Olá, Moreira Lins Advocacia! Quero agendar uma consulta.\n📍 ${ag.modo}\n📅 ${ag.dia}, ${ag.per.toLowerCase()}${ass ? `\n📝 Assunto: ${ass}` : ''}\nVi pelo site.`);
  }
  $('#ag-form').addEventListener('input', atAgenda); $('#ag-form').addEventListener('submit', (e) => e.preventDefault());

  renderAreas(); renderTriagem(); calcular(); atAgenda();
})();
