(function () {
  const { escapeHtml, money, imageSlot } = window.FatiasComponents;

  function render({ product, selectedExtra, selectedSize, quantity, note, price }) {
    document.querySelector("#mainContent").innerHTML = `<div class="content">
      <div class="detail-layout">
        <div class="detail-media"><button class="back-button" data-action="home"><svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6M9 12h12"></path></svg> Voltar para a vitrine</button>${imageSlot({ src: product.image, alt: product.name, label: "Imagem do produto", className: "product-photo detail-photo", kind: product.kind })}</div>
        <section class="detail-info" aria-labelledby="detailTitle">
          <div class="detail-title-row"><div><p class="eyebrow">${escapeHtml(product.category)}</p><h1 id="detailTitle">${escapeHtml(product.name)}</h1></div><span class="detail-rating" aria-label="Favorito">★</span></div>
          <p class="detail-price">${money(product.price)}</p>
          <p class="detail-copy">${escapeHtml(product.description)} Feito com ingredientes selecionados e muito carinho.</p>
          <h2 class="option-title">Tamanho:</h2>
          <div class="option-grid" role="group" aria-label="Escolha o tamanho">
            <button class="option-card ${selectedSize === "Inteiro" ? "is-selected" : ""}" data-action="size" data-size="Inteiro"><strong>Inteiro</strong><span>Serve 8–10 pessoas</span></button>
            <button class="option-card ${selectedSize === "Pequeno" ? "is-selected" : ""}" data-action="size" data-size="Pequeno"><strong>Pequeno</strong><span>Serve 4–6 pessoas · − R$ 8,00</span></button>
          </div>
          <h2 class="option-title">Extras:</h2>
          <div class="option-grid" role="group" aria-label="Escolha um extra">
            <button class="option-card ${selectedExtra === "Sem extra" ? "is-selected" : ""}" data-action="extra" data-extra="Sem extra"><strong>Sem extra</strong><span>Do jeitinho da casa</span></button>
            <button class="option-card ${selectedExtra === "Granulado belga" ? "is-selected" : ""}" data-action="extra" data-extra="Granulado belga"><strong>Granulado belga</strong><span>+ R$ 3,00</span></button>
          </div>
          <h2 class="option-title">Observação</h2><textarea id="productNote" class="note-input" rows="1" placeholder="Algum recadinho para a gente?">${escapeHtml(note)}</textarea>
          <div class="detail-actions">
            <div class="quantity-control" aria-label="Quantidade"><button data-action="detail-quantity" data-delta="-1" aria-label="Diminuir quantidade">−</button><span id="detailQuantity">${quantity}</span><button data-action="detail-quantity" data-delta="1" aria-label="Aumentar quantidade">+</button></div>
            <button class="button" data-action="add-to-cart">Adicionar ao carrinho · ${money(price)}</button>
          </div>
        </section>
      </div>
    </div>`;
  }

  window.FatiasPages = window.FatiasPages || {};
  window.FatiasPages.detail = render;
})();
