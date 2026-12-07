const { categories, products } = window.FatiasData;
const pages = window.FatiasPages;
const cart = [];
const favorites = new Set();
const cartCount = document.querySelector("#cartCount");
const toast = document.querySelector("#toast");
const header = document.querySelector(".site-header");
let screen = "home";
let activeCategory = "Todos";
let selectedProduct = products[1];
let selectedSize = "Inteiro";
let selectedExtra = "Sem extra";
let detailQuantity = 1;
let favoritesOnly = false;
let orderNumber = "";
let orderTotal = 0;
let productNote = "";
let activeSlide = 0;
let carouselTimer;
let toastTimer;

const money = window.FatiasComponents.money;
const getProduct = (id) => products.find((product) => product.id === id);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function updateCartCount() {
  cartCount.textContent = String(cart.reduce((sum, item) => sum + item.quantity, 0));
}

function setActiveNav(action) {
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("is-active", item.dataset.action === action));
}

function detailPrice() {
  return Math.max(0, selectedProduct.price - (selectedSize === "Pequeno" ? 8 : 0) + (selectedExtra === "Granulado belga" ? 3 : 0));
}

function renderHome() {
  const searchTerm = document.querySelector("#searchInput").value.trim().toLocaleLowerCase("pt-BR");
  pages.home.render({
    activeCategory,
    activeSlide,
    categories,
    favorites,
    favoritesOnly,
    products,
    searchTerm,
  });
  setActiveNav(favoritesOnly ? "favorites" : "home");
}

function render() {
  updateCartCount();

  if (screen === "home") {
    renderHome();
    if (!carouselTimer) {
      carouselTimer = window.setInterval(() => {
        activeSlide = (activeSlide + 1) % window.FatiasData.slides.length;
        pages.home.updateSlide(activeSlide);
      }, 5000);
    }
    return;
  }

  window.clearInterval(carouselTimer);
  carouselTimer = undefined;

  if (screen === "detail") {
    pages.detail({
      note: productNote,
      price: detailPrice(),
      product: selectedProduct,
      quantity: detailQuantity,
      selectedExtra,
      selectedSize,
    });
  } else if (screen === "cart") {
    pages.cart({ cart, getProduct });
  } else if (screen === "success") {
    pages.success({ orderNumber, orderTotal });
  }

  setActiveNav("");
}

function changeSlide(index) {
  const slideCount = window.FatiasData.slides.length;
  activeSlide = (index + slideCount) % slideCount;
  pages.home.updateSlide(activeSlide);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;

  if (action === "home") {
    screen = "home";
    activeCategory = "Todos";
    favoritesOnly = false;
    header.classList.remove("is-searching");
    document.querySelector("#searchInput").value = "";
  } else if (action === "cart") {
    screen = "cart";
    favoritesOnly = false;
  } else if (action === "detail") {
    selectedProduct = getProduct(id);
    selectedSize = "Inteiro";
    selectedExtra = "Sem extra";
    detailQuantity = 1;
    productNote = "";
    screen = "detail";
  } else if (action === "category") {
    activeCategory = button.dataset.category;
    favoritesOnly = false;
    screen = "home";
  } else if (action === "favorite") {
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    if (screen === "home") render();
    return;
  } else if (action === "quick-add") {
    const product = getProduct(id);
    const existing = cart.find((item) => item.id === id && item.size === "Inteiro" && item.extra === "Sem extra" && !item.note);
    if (existing) existing.quantity += 1;
    else cart.push({ id, quantity: 1, size: "Inteiro", extra: "Sem extra", note: "", price: product.price });
    updateCartCount();
    showToast("Bolo adicionado ao carrinho!");
    return;
  } else if (action === "favorites") {
    favoritesOnly = !favoritesOnly;
    activeCategory = "Todos";
    screen = "home";
  } else if (action === "search-focus") {
    screen = "home";
    activeCategory = "Todos";
    favoritesOnly = false;
    render();
    header.classList.add("is-searching");
    document.querySelector("#searchInput").focus();
    setActiveNav("search-focus");
    return;
  } else if (action === "carousel") {
    changeSlide(activeSlide + Number(button.dataset.delta));
    return;
  } else if (action === "carousel-slide") {
    changeSlide(Number(button.dataset.slide));
    return;
  } else if (action === "profile") {
    showToast("Seu perfil estará disponível em breve.");
    return;
  } else if (action === "size") {
    selectedSize = button.dataset.size;
    render();
    return;
  } else if (action === "extra") {
    selectedExtra = button.dataset.extra;
    render();
    return;
  } else if (action === "detail-quantity") {
    detailQuantity = Math.max(1, detailQuantity + Number(button.dataset.delta));
    render();
    return;
  } else if (action === "add-to-cart") {
    const note = document.querySelector("#productNote").value.trim();
    const existing = cart.find((item) => item.id === selectedProduct.id && item.size === selectedSize && item.extra === selectedExtra && item.note === note);
    if (existing) existing.quantity += detailQuantity;
    else cart.push({ id: selectedProduct.id, quantity: detailQuantity, size: selectedSize, extra: selectedExtra, note, price: detailPrice() });
    updateCartCount();
    showToast("Bolo adicionado ao carrinho!");
    return;
  } else if (action === "cart-quantity") {
    const item = cart[Number(button.dataset.index)];
    item.quantity = Math.max(1, item.quantity + Number(button.dataset.delta));
  } else if (action === "remove-item") {
    cart.splice(Number(button.dataset.index), 1);
  } else if (action === "checkout") {
    const coupon = document.querySelector("#couponInput").value.trim();
    if (coupon) {
      showToast("Esse cupom não é válido.");
      return;
    }
    orderTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0) + 5;
    orderNumber = String(Math.floor(1000 + Math.random() * 9000));
    screen = "success";
    cart.splice(0, cart.length);
  } else if (action === "track-order") {
    showToast("Seu pedido está confirmado e sendo preparado com carinho.");
    return;
  }

  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector("#searchInput").addEventListener("input", () => {
  if (screen !== "home") {
    screen = "home";
    favoritesOnly = false;
  }
  render();
});

document.addEventListener("input", (event) => {
  if (event.target.id === "productNote") productNote = event.target.value;
});

render();
