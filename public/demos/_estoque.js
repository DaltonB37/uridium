/* Estoque ao vivo (demonstração da Uridium)
   Na demo, o estoque fica guardado no próprio navegador e o painel avisa o cardápio/catálogo
   na hora, mesmo em outra aba. No site de um cliente de verdade, o mesmo papel é feito por um
   banco de dados na internet: o painel grava lá e o site lê de lá. */
(function () {
  'use strict';
  const prefixo = 'uridium-estoque:';
  const canais = {};

  function canal(loja) {
    if (!('BroadcastChannel' in window)) return null;
    if (!canais[loja]) canais[loja] = new BroadcastChannel(prefixo + loja);
    return canais[loja];
  }

  function ler(loja, padrao) {
    try {
      const raw = localStorage.getItem(prefixo + loja);
      if (raw) return JSON.parse(raw);
    } catch (_) { /* sem armazenamento */ }
    return JSON.parse(JSON.stringify(padrao || {}));
  }

  function gravar(loja, dados) {
    try { localStorage.setItem(prefixo + loja, JSON.stringify(dados)); } catch (_) { /* ignora */ }
    const c = canal(loja);
    if (c) c.postMessage(dados);
  }

  function aoMudar(loja, fn) {
    const c = canal(loja);
    if (c) c.addEventListener('message', () => fn(ler(loja)));
    // reserva para navegadores sem BroadcastChannel
    window.addEventListener('storage', (e) => {
      if (e.key === prefixo + loja) fn(ler(loja));
    });
  }

  function zerar(loja) {
    try { localStorage.removeItem(prefixo + loja); } catch (_) { /* ignora */ }
    const c = canal(loja);
    if (c) c.postMessage(null);
  }

  window.Estoque = { ler, gravar, aoMudar, zerar };
})();
