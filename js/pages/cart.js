(function () {
  const { escapeHtml, imageSlot, money, placeholderIcon } = window.FatiasComponents;

  function render({ cart, getProduct }) {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = cart.length ? 5 : 0;
    const items = cart.map((item, index) => {
      const product = getProduct(item.id);
      return `<article class="cart-item">${imageSlot({ src: product.image, alt: product.name, label: "Imagem do produto", className: "product-photo cart-thumb", kind: product.kind })}<div class="cart-item-info"><h3>${item.quantity}x ${escapeHtml(product.name)}</h3>${item.note || item.size !== "Inteiro" || item.extra !== "Sem extra" ? `<div class="cart-item-options">${escapeHtml(item.size)} · ${escapeHtml(item.extra)}${item.note ? ` · “${escapeHtml(item.note)}”` : ""}</div>` : ""}<p>${money(item.price * item.quantity)}</p><div class="cart-item-controls"><div class="small-quantity"><button data-action="cart-quantity" data-index="${index}" data-delta="-1" aria-label="Diminuir quantidade">−</button><span>${item.quantity}</span><button data-action="cart-quantity" data-index="${index}" data-delta="1" aria-label="Aumentar quantidade">+</button></div></div></div><button class="remove-button" data-action="remove-item" data-index="${index}" aria-label="Remover ${escapeHtml(product.name)}"><svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3"></path></svg></button></article>`;
    }).join("");

    document.querySelector("#mainContent").innerHTML = `<div class="content">
      <div class="cart-layout">
        <section><h1 class="cart-title">Seu Carrinho</h1>
        ${cart.length ? `<div class="cart-list">${items}</div>` : `<div class="empty-cart">${placeholderIcon}<h2>Seu carrinho está vazio</h2><p>Tem um bolo esperando para adoçar seu dia.</p><button class="button" data-action="home">Escolher meu bolo</button></div>`}
        </section>
        ${cart.length ? `<aside class="summary-card"><h2>Resumo do pedido</h2><div class="summary-line"><span>Subtotal:</span><span>${money(subtotal)}</span></div><div class="summary-line"><span>Taxa de entrega:</span><span>${money(delivery)}</span></div><div class="summary-line total"><span>Total:</span><span>${money(subtotal + delivery)}</span></div><input class="coupon-input" id="couponInput" placeholder="Cupom de desconto" aria-label="Cupom de desconto"><button class="button full-button" data-action="checkout">Finalizar pedido</button><p class="delivery-info"><svg viewBox="0 0 24 24"><path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"></path><circle cx="7.5" cy="19" r="1.5"></circle><circle cx="17.5" cy="19" r="1.5"></circle></svg> Entrega em 35–50 min <span>·</span> Pagamento: Pix</p></aside>` : ""}
      </div>
    </div>`;
  }

  window.FatiasPages = window.FatiasPages || {};
  window.FatiasPages.cart = render;
})();
