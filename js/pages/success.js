(function () {
  const { imageSlot, money } = window.FatiasComponents;

  function render({ orderNumber, orderTotal }) {
    document.querySelector("#mainContent").innerHTML = `<div class="content success-wrap"><section class="success-card">
      <div class="success-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 4.5 4.5L19 6"></path></svg></div>
      <p class="eyebrow">Pedido confirmado</p><h1>Sucesso!</h1>
      <p class="success-message">Seu pedido <strong>#${orderNumber}</strong> foi recebido com sucesso e já está sendo preparado com muito carinho!</p>
      <div class="order-card"><div><h2>Pedido #${orderNumber}</h2><p>Total: ${money(orderTotal)}</p><p>Pagamento: Pix</p><div class="delivery-info"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg> 45 min</div></div>${imageSlot({ src: window.FatiasData.orderImage, alt: "Pedido pronto para entrega", label: "Ilustração da entrega", className: "success-art" })}</div>
      <div class="success-actions"><button class="button" data-action="track-order">Acompanhar pedido</button><button class="text-button" data-action="home">Voltar ao início</button></div>
    </section></div>`;
  }

  window.FatiasPages = window.FatiasPages || {};
  window.FatiasPages.success = render;
})();
