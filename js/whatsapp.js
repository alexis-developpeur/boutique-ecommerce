const whatsappNumber = "22559157591";

function formatPrice(amount) {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}

function checkoutWhatsApp() {
  if (!cart.items.length) {
    showToast("Votre panier est vide.");
    return;
  }

  const lines = cart.items.map((item, index) => {
    const subtotal = item.price * item.quantity;
    return `${index + 1}. Produit : ${item.name}\nQuantité : ${item.quantity}\nPrix unitaire : ${formatPrice(item.price)}\nSous-total : ${formatPrice(subtotal)}`;
  });

  const message = [
    "Bonjour La Boutique Bio Santé !",
    "",
    "Je souhaite passer une commande.",
    "",
    "Voici les détails de ma commande :",
    "",
    lines.join("\n\n"),
    "",
    `TOTAL : ${formatPrice(cart.total)}`,
    "",
    "Merci de me confirmer la disponibilité de ces produits."
  ].join("\n");

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
}
