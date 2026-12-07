(function () {
  const { imageSlot, productCard } = window.FatiasComponents;

  function slideCopy(slide) {
    return `<p class="eyebrow">${slide.eyebrow}</p>
      <h1>${slide.title}</h1>
      <p>${slide.description}</p>
      <button class="button" data-action="category" data-category="${slide.category}">Ver bolos</button>`;
  }

  function updateSlide(index) {
    const slide = window.FatiasData.slides[index];
    const promo = document.querySelector(".promo");
    if (!promo) return;

    promo.querySelector(".promo-copy").innerHTML = slideCopy(slide);
    promo.querySelector(".promo-art").outerHTML = imageSlot({
      src: slide.image,
      alt: slide.alt,
      label: slide.imageLabel,
      className: "promo-art",
    });
    promo.classList.remove("is-changing");
    void promo.offsetWidth;
    promo.classList.add("is-changing");

    document.querySelectorAll(".carousel-dot").forEach((dot, dotIndex) => {
      const selected = dotIndex === index;
      dot.classList.toggle("is-active", selected);
      dot.setAttribute("aria-pressed", String(selected));
    });
  }

  function render({ categories, favorites, favoritesOnly, products, searchTerm, activeCategory, activeSlide }) {
    let visibleProducts = products.filter((product) => activeCategory === "Todos" || product.category === activeCategory);
    if (favoritesOnly) visibleProducts = visibleProducts.filter((product) => favorites.has(product.id));
    if (searchTerm) visibleProducts = visibleProducts.filter((product) => product.name.toLocaleLowerCase("pt-BR").includes(searchTerm));

    const slides = window.FatiasData.slides;
    const slide = slides[activeSlide];
    document.querySelector("#mainContent").innerHTML = `
      <div class="content">
        <section class="promo-carousel" aria-label="Destaques da Fatias do Sol">
          <div class="promo" aria-live="off">
            <div class="promo-copy">${slideCopy(slide)}</div>
            ${imageSlot({ src: slide.image, alt: slide.alt, label: slide.imageLabel, className: "promo-art" })}
          </div>
          <div class="carousel-controls" aria-label="Controles do carrossel">
            <button class="carousel-arrow" data-action="carousel" data-delta="-1" aria-label="Destaque anterior">‹</button>
            <div class="carousel-dots" role="group" aria-label="Escolher destaque">
              ${slides.map((item, index) => `<button class="carousel-dot ${index === activeSlide ? "is-active" : ""}" data-action="carousel-slide" data-slide="${index}" aria-label="Mostrar destaque: ${item.eyebrow}" aria-pressed="${index === activeSlide}"></button>`).join("")}
            </div>
            <button class="carousel-arrow" data-action="carousel" data-delta="1" aria-label="Próximo destaque">›</button>
          </div>
        </section>
        <section aria-label="Categorias e produtos">
          <div class="categories" role="group" aria-label="Filtrar por categoria">
            ${categories.map((category) => {
              const categoryIcons = {
                "Todos": "todos",
                "Bolos caseiros": "bolo",
                "Bolos recheados": "recheado",
                "Tortas": "torta",
                "Doces": "doces"
              };
              const icon = categoryIcons[category];
              return `<button class="category ${activeCategory === category ? "is-active" : ""}" data-action="category" data-category="${category}"><span class="category-icon" style="--category-icon: url('assets/images/menu/${icon}.svg')" aria-hidden="true"></span>${category}</button>`;
            }).join("")}
          </div>
          <div class="product-grid">
            ${visibleProducts.length ? visibleProducts.map((product) => productCard(product, favorites.has(product.id))).join("") : `<div class="empty-state">${favoritesOnly ? "Você ainda não favoritou nenhum docinho." : "Não encontramos bolos com esse nome."}</div>`}
          </div>
        </section>
      </div>`;
  }

  window.FatiasPages = window.FatiasPages || {};
  window.FatiasPages.home = { render, updateSlide };
})();
