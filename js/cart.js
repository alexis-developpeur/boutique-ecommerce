class ShoppingCart {
  constructor() {
    this.storageKey = "lbs_cart";
    this.items = this.load();
  }

  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.storageKey));
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.warn("Impossible de charger le panier :", error);
      return [];
    }
  }

  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch (error) {
      console.warn("Impossible d’enregistrer le panier :", error);
    }
  }

  add(product, quantity = 1) {
    const existing = this.items.find(item => item.id === product.id);
    if (existing) existing.quantity += quantity;
    else this.items.push({ ...product, quantity });
    this.save();
  }

  remove(id) {
    this.items = this.items.filter(item => item.id !== id);
    this.save();
  }

  update(id, quantity) {
    const item = this.items.find(entry => entry.id === id);
    if (!item) return;
    item.quantity = Math.max(1, Math.min(99, quantity));
    this.save();
  }

  clear() {
    this.items = [];
    this.save();
  }

  get count() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  get total() {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
  }
}

const cart = new ShoppingCart();
