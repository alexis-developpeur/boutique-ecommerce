const productGrid = document.querySelector("#product-grid");
const categoryGrid = document.querySelector("#category-grid");
const categoryFilter = document.querySelector("#category-filter");
const priceSort = document.querySelector("#price-sort");
const productSearch = document.querySelector("#product-search");
const emptyState = document.querySelector("#empty-state");
const loadMoreButton = document.querySelector("#load-more");
let visibleLimit = 17;

function escapeHTML(value) {
  const element = document.createElement("div");
  element.textContent = value == null ? "" : String(value);
  return element.innerHTML;
}

function renderCategories() {
  categoryGrid.innerHTML = categories.map((category, index) => `
    <article class="category-card reveal" style="--delay:${index * 70}ms">
      <img src="assets/images/${encodeURIComponent(category.image)}" alt="${escapeHTML(category.name)}" loading="lazy">
      <div class="category-overlay"></div>
      <div class="category-content">
        <h3>${escapeHTML(category.name)}</h3>
        <button type="button" data-category="${escapeHTML(category.name)}" aria-label="Découvrir ${escapeHTML(category.name)}">Découvrir <span>→</span></button>
      </div>
    </article>
  `).join("");
  categoryFilter.insertAdjacentHTML("beforeend", categories.map(category =>
    `<option value="${escapeHTML(category.name)}">${escapeHTML(category.name)}</option>`
  ).join(""));
  observeRevealElements();
}

function getFilteredProducts() {
  const search = productSearch.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let filtered = products.filter(product =>
    (category === "all" || product.category === category) &&
    (product.name.toLowerCase().includes(search) || product.description.toLowerCase().includes(search))
  );
  if (priceSort.value === "asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (priceSort.value === "desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const visible = filtered.slice(0, visibleLimit);
  productGrid.innerHTML = visible.map((product, index) => `
    <article class="product-card reveal" style="--delay:${(index % 4) * 70}ms" data-id="${product.id}">
      <div class="product-image">
        ${product.badge ? `<span class="product-badge ${product.badge === "Promotion" ? "sale" : ""}">${escapeHTML(product.badge)}</span>` : ""}
        <button class="product-view-image" type="button" data-view="${product.id}" aria-label="Voir ${escapeHTML(product.name)}">
          <img src="assets/images/${encodeURIComponent(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
        </button>
      </div>
      <div class="product-info">
        <span class="product-category">${escapeHTML(product.category)}</span>
        <button class="product-name" type="button" data-view="${product.id}">${escapeHTML(product.name)}</button>
        <p>${escapeHTML(product.description)}</p>
        <div class="product-bottom">
          <div class="price-wrap">
            ${product.oldPrice ? `<small>${formatPrice(product.oldPrice)}</small>` : ""}
            <strong>${formatPrice(product.price)}</strong>
          </div>
          <button class="add-cart" type="button" data-add="${product.id}" aria-label="Ajouter ${escapeHTML(product.name)} au panier">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.4 11.1a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H7"/><circle cx="10" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>
          </button>
        </div>
        <button class="product-detail-link" type="button" data-view="${product.id}">Voir le produit</button>
      </div>
    </article>
  `).join("");
  emptyState.hidden = filtered.length !== 0;
  loadMoreButton.parentElement.hidden = filtered.length <= visibleLimit;
  observeRevealElements();
}

function openProductModal(id) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;
  document.querySelector("#modal-content").innerHTML = `
    <div class="modal-gallery">
      <img id="modal-main-image" src="assets/images/${encodeURIComponent(product.image)}" alt="${escapeHTML(product.name)}">
      <div class="modal-thumbnails">
        <button class="active" type="button" data-modal-image="assets/images/${encodeURIComponent(product.image)}"><img src="assets/images/${encodeURIComponent(product.image)}" alt=""></button>
        <button type="button" data-modal-image="assets/images/imghero1.jpeg"><img src="assets/images/imghero1.jpeg" alt=""></button>
        <button type="button" data-modal-image="assets/images/imghero3.jpeg"><img src="assets/images/imghero3.jpeg" alt=""></button>
      </div>
    </div>
    <div class="modal-details">
      <span class="product-category">${escapeHTML(product.category)}</span>
      <h2>${escapeHTML(product.name)}</h2>
      <div class="modal-price">${formatPrice(product.price)}</div>
      <p>${escapeHTML(product.description)}</p>
      <ul>${product.features.map(feature => `<li>${escapeHTML(feature)}</li>`).join("")}</ul>
      ${product.stock ? `<p class="stock">Disponibilité : ${escapeHTML(String(product.stock))}</p>` : ""}
      <div class="modal-actions">
        <div class="quantity-selector" aria-label="Quantité">
          <button type="button" id="modal-minus">−</button>
          <input id="modal-quantity" type="number" min="1" max="99" value="1" aria-label="Quantité">
          <button type="button" id="modal-plus">+</button>
        </div>
        <button class="button button-primary" type="button" id="modal-add">Ajouter au panier</button>
      </div>
      <button class="button button-outline modal-whatsapp" type="button" id="modal-whatsapp">Commander sur WhatsApp</button>
    </div>
  `;
  const modal = document.querySelector("#product-modal");
  modal.showModal();
  document.body.classList.add("modal-open");
  bindModalEvents(product);
}

function bindModalEvents(product) {
  const quantity = document.querySelector("#modal-quantity");
  document.querySelector("#modal-minus").addEventListener("click", () => quantity.value = Math.max(1, Number(quantity.value) - 1));
  document.querySelector("#modal-plus").addEventListener("click", () => quantity.value = Math.min(99, Number(quantity.value) + 1));
  document.querySelector("#modal-add").addEventListener("click", () => {
    cart.add(product, Number(quantity.value) || 1);
    updateCart();
    showToast(`${product.name} ajouté au panier`);
  });
  document.querySelector("#modal-whatsapp").addEventListener("click", () => {
    const tempItem = { ...product, quantity: Number(quantity.value) || 1 };
    const oldItems = cart.items;
    cart.items = [tempItem];
    checkoutWhatsApp();
    cart.items = oldItems;
  });
  document.querySelectorAll("[data-modal-image]").forEach(button => button.addEventListener("click", () => {
    document.querySelector("#modal-main-image").src = button.dataset.modalImage;
    document.querySelectorAll("[data-modal-image]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
  }));
}

function renderCart() {
  const cartItems = document.querySelector("#cart-items");
  document.querySelector("#cart-count").textContent = cart.count;
  document.querySelector("#cart-summary").textContent = `${cart.count} article${cart.count > 1 ? "s" : ""}`;
  document.querySelector("#cart-total").textContent = formatPrice(cart.total);
  if (!cart.items.length) {
    cartItems.innerHTML = `<div class="cart-empty"><div>🛒</div><h3>Votre panier est vide</h3><p>Découvrez nos produits et ajoutez vos favoris.</p><button type="button" id="empty-shop">Voir nos produits</button></div>`;
    document.querySelector("#empty-shop").addEventListener("click", () => {
      closeCart();
      document.querySelector("#produits").scrollIntoView({ behavior: "smooth" });
    });
  } else {
    cartItems.innerHTML = cart.items.map(item => `
      <article class="cart-item">
        <img src="assets/images/${encodeURIComponent(item.image)}" alt="${escapeHTML(item.name)}">
        <div class="cart-item-info">
          <h3>${escapeHTML(item.name)}</h3>
          <strong>${formatPrice(item.price)}</strong>
          <div class="cart-item-actions">
            <div class="cart-qty"><button type="button" data-minus="${item.id}" aria-label="Diminuer">−</button><span>${item.quantity}</span><button type="button" data-plus="${item.id}" aria-label="Augmenter">+</button></div>
            <button class="cart-remove" type="button" data-remove="${item.id}" aria-label="Supprimer ${escapeHTML(item.name)}">Supprimer</button>
          </div>
        </div>
      </article>
    `).join("");
  }
}

function updateCart() {
  renderCart();
  const count = document.querySelector("#cart-count");
  count.classList.remove("bump");
  void count.offsetWidth;
  count.classList.add("bump");
}

function openCart() {
  document.querySelector("#cart-panel").classList.add("open");
  document.querySelector("#cart-overlay").classList.add("open");
  document.querySelector("#cart-panel").setAttribute("aria-hidden", "false");
  document.querySelector("#cart-overlay").setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-open");
}

function closeCart() {
  document.querySelector("#cart-panel").classList.remove("open");
  document.querySelector("#cart-overlay").classList.remove("open");
  document.querySelector("#cart-panel").setAttribute("aria-hidden", "true");
  document.querySelector("#cart-overlay").setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-open");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.querySelector("#toast-region").appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

function observeRevealElements() {
  const elements = document.querySelectorAll(".reveal:not(.is-visible)");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }
  if (!window.revealObserver) {
    window.revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          window.revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  elements.forEach(element => window.revealObserver.observe(element));
}

function setupMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.classList.toggle("active", !isOpen);
    nav.classList.toggle("open", !isOpen);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.classList.remove("active");
    nav.classList.remove("open");
  }));
}

function setupHeroSlider() {
  const slider = document.querySelector("#hero-slider");
  if (!slider) return;

  const slides = [...slider.querySelectorAll(".hero-slide")];
  const dots = [...slider.querySelectorAll(".hero-slider-dot")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let autoplayTimer;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === activeIndex;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  function stopAutoplay() {
    window.clearInterval(autoplayTimer);
  }

  function startAutoplay() {
    stopAutoplay();
    if (reducedMotion.matches || document.hidden) return;
    autoplayTimer = window.setInterval(() => showSlide(activeIndex + 1), 5000);
  }

  slider.querySelectorAll("[data-slide-step]").forEach(button => {
    button.addEventListener("click", () => {
      showSlide(activeIndex + Number(button.dataset.slideStep));
      startAutoplay();
    });
  });
  dots.forEach((dot, index) => dot.addEventListener("click", () => {
    showSlide(index);
    startAutoplay();
  }));
  slider.addEventListener("mouseenter", stopAutoplay);
  slider.addEventListener("mouseleave", startAutoplay);
  slider.addEventListener("focusin", stopAutoplay);
  slider.addEventListener("focusout", event => {
    if (!slider.contains(event.relatedTarget)) startAutoplay();
  });
  document.addEventListener("visibilitychange", startAutoplay);
  reducedMotion.addEventListener("change", startAutoplay);

  showSlide(0);
  startAutoplay();
}

function setupRipple() {
  document.addEventListener("click", event => {
    const button = event.target.closest(".button, .add-cart");
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const product = products.find(item => item.id === Number(addButton.dataset.add));
    if (product) {
      cart.add(product);
      updateCart();
      showToast(`${product.name} ajouté au panier`);
    }
  }
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) openProductModal(viewButton.dataset.view);
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    categoryFilter.value = categories.find(category => category.name === categoryButton.dataset.category)?.name || "all";
    visibleLimit = 8;
    renderProducts();
    document.querySelector("#produits").scrollIntoView({ behavior: "smooth" });
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) { cart.remove(Number(removeButton.dataset.remove)); updateCart(); }
  const plusButton = event.target.closest("[data-plus]");
  if (plusButton) {
    const item = cart.items.find(entry => entry.id === Number(plusButton.dataset.plus));
    if (item) cart.update(item.id, item.quantity + 1);
    updateCart();
  }
  const minusButton = event.target.closest("[data-minus]");
  if (minusButton) {
    const item = cart.items.find(entry => entry.id === Number(minusButton.dataset.minus));
    if (item) cart.update(item.id, item.quantity - 1);
    updateCart();
  }
});

document.querySelector("#cart-open").addEventListener("click", openCart);
document.querySelector("#cart-close").addEventListener("click", closeCart);
document.querySelector("#cart-overlay").addEventListener("click", closeCart);
document.querySelector("#cart-clear").addEventListener("click", () => { cart.clear(); updateCart(); showToast("Panier vidé"); });
document.querySelector("#cart-checkout").addEventListener("click", checkoutWhatsApp);
document.querySelector("#modal-close").addEventListener("click", () => {
  document.querySelector("#product-modal").close();
  document.body.classList.remove("modal-open");
});
document.querySelector("#product-modal").addEventListener("click", event => {
  if (event.target === event.currentTarget) {
    event.currentTarget.close();
    document.body.classList.remove("modal-open");
  }
});
document.querySelector("#product-modal").addEventListener("close", () => document.body.classList.remove("modal-open"));

[productSearch, categoryFilter, priceSort].forEach(control => control.addEventListener("input", () => { visibleLimit = 8; renderProducts(); }));
loadMoreButton.addEventListener("click", () => { visibleLimit += 4; renderProducts(); });
document.querySelectorAll("[data-filter-link]").forEach(link => link.addEventListener("click", () => {
  categoryFilter.value = link.dataset.filterLink;
  visibleLimit = 8;
  renderProducts();
}));

window.addEventListener("scroll", () => {
  document.querySelector(".site-header").classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

document.addEventListener("keydown", event => { if (event.key === "Escape") closeCart(); });
document.querySelector("#copyright-year").textContent = new Date().getFullYear();
setupMenu();
setupHeroSlider();
setupRipple();
renderCategories();
renderProducts();
renderCart();
observeRevealElements();
