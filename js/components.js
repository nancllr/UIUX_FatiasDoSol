(function () {
  const photoIcon = `<span class="placeholder-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="8.5" cy="9" r="1.5"></circle><path d="m21 15-5-5L5 20"></path></svg></span>`;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
  }

  function money(value) {
    return `R$ ${value.toFixed(2).replace(".", ",")}`;
  }

  function imageSlot({ src, alt, label, className = "", kind = "" }) {
    return `<div class="image-slot ${className}" data-kind="${escapeHtml(kind)}">
      ${src ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}">` : ""}
      <div class="photo-reserved">${photoIcon}<span>${escapeHtml(label)}</span></div>
    </div>`;
  }

  function productCard(product, isFavorite) {
    return `<article class="product-card ${product.id === "holandesa" ? "wide-product" : ""}">
      <button class="product-open" data-action="detail" data-id="${product.id}" aria-label="Ver ${escapeHtml(product.name)}">
        ${imageSlot({ src: product.image, alt: product.name, label: "Imagem do produto", className: "product-photo", kind: product.kind })}
        <div class="product-info"><h3>${escapeHtml(product.name)}</h3><p class="product-description">${escapeHtml(product.description)}</p></div>
      </button>
      <div class="product-bottom"><span class="price">${money(product.price)}</span><button class="add-button" data-action="quick-add" data-id="${product.id}">Adicionar</button></div>
      <button class="heart-button ${isFavorite ? "is-selected" : ""}" data-action="favorite" data-id="${product.id}" aria-label="${isFavorite ? "Remover dos" : "Adicionar aos"} favoritos" aria-pressed="${isFavorite}"><svg viewBox="0 0 24 24"><path d="M20.8 8.8c0 5.2-8.8 10.1-8.8 10.1S3.2 14 3.2 8.8a4.5 4.5 0 0 1 8.1-2.7.9.9 0 0 0 1.4 0 4.5 4.5 0 0 1 8.1 2.7Z"></path></svg></button>
    </article>`;
  }

  window.FatiasComponents = { escapeHtml, imageSlot, money, placeholderIcon: photoIcon, productCard };

  document.addEventListener("error", (event) => {
    if (event.target instanceof HTMLImageElement && event.target.closest(".image-slot")) {
      event.target.closest(".image-slot").classList.add("is-empty");
    }
  }, true);
})();
