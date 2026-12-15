const promoProductGrid = document.querySelector("#promo-product-grid");
const promoKitImages = new Set([
  "promokit.jpeg",
  "promokit1.jpeg",
  "promokit2.jpeg",
  "produitkit85000.jpeg",
  "produit1kit85000.jpeg"
]);
const promoProducts = products.filter(product => promoKitImages.has(product.image));

function escapePromoHTML(value) {
  const element = document.createElement("div");
  element.textContent = value == null ? "" : String(value);
  return element.innerHTML;
}

function formatPromoPrice(amount) {
  return `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;
}

promoProductGrid.innerHTML = promoProducts.map(product => {
  const orderMessage = `Bonjour Bio Nature, je souhaite commander : ${product.name} (${formatPromoPrice(product.price)}).`;
  const orderLink = `https://wa.me/22559157591?text=${encodeURIComponent(orderMessage)}`;
  const badge = product.badge === "Promotion" ? product.badge : "Kit";

  return `
    <article class="product-card promo-product-card">
      <div class="product-image">
        <span class="product-badge sale">${badge}</span>
        <img src="assets/images/${encodeURIComponent(product.image)}" alt="${escapePromoHTML(product.name)}" loading="lazy">
      </div>
      <div class="product-info">
        <span class="product-category">${escapePromoHTML(product.category)}</span>
        <h3 class="product-name">${escapePromoHTML(product.name)}</h3>
        <p>${escapePromoHTML(product.description)}</p>
        <div class="product-bottom">
          <div class="price-wrap">
            ${product.oldPrice ? `<small>${formatPromoPrice(product.oldPrice)}</small>` : ""}
            <strong>${formatPromoPrice(product.price)}</strong>
          </div>
        </div>
        <a class="button button-primary promo-product-order" href="${orderLink}" target="_blank" rel="noopener">Commander sur WhatsApp</a>
      </div>
    </article>
  `;
}).join("");

document.querySelector("#promo-product-count").textContent =
  `${promoProducts.length} kits et offres promotionnelles proposés par Bio Nature.`;
