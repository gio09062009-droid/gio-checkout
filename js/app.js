(function () {
  "use strict";

  const products = [
    { id: "headphones", name: "Auriculares Nova", category: "Audio", description: "Para escuchar música, podcasts o lo que pinte.", price: 150000, image: "https://images.unsplash.com/photo-1795265362187-ab9f4bdaa5ee?auto=format&fit=crop&w=1000&q=82", imageAlt: "Auriculares inalámbricos negros sobre una mesa de madera", tag: "DE LOS FAVORITOS" },
    { id: "watch", name: "Smartwatch Pulse", category: "Wearables", description: "Un reloj sencillo para acompañar tu rutina.", price: 225000, image: "https://images.unsplash.com/photo-1434494493852-d1871af5c0a6?auto=format&fit=crop&w=1000&q=82", imageAlt: "Reloj inteligente negro usado en la muñeca", tag: "PARA TODOS LOS DÍAS" },
    { id: "speaker", name: "Parlante Mini", category: "Audio", description: "Un parlante chico para llevar de una habitación a otra.", price: 98000, image: "https://images.unsplash.com/photo-1790013339698-d2f999a638eb?auto=format&fit=crop&w=1000&q=82", imageAlt: "Parlante portátil beige con cubierta de tela", tag: "TAMAÑO MINI" },
    { id: "keyboard", name: "Teclado Studio", category: "Accesorios", description: "Para escribir, estudiar o trabajar un rato.", price: 185000, image: "https://images.unsplash.com/photo-1781120199829-824818a2383d?auto=format&fit=crop&w=1000&q=82", imageAlt: "Teclado mecánico verde y blanco sobre un escritorio", tag: "PARA EL ESCRITORIO" },
    { id: "camera", name: "Cámara Snap", category: "Tecnología", description: "Una cámara de ejemplo para tus próximas salidas.", price: 310000, image: "https://images.unsplash.com/photo-1756334324139-b1e23f33cc03?auto=format&fit=crop&w=1000&q=82", imageAlt: "Cámara fotográfica compacta sobre una mesa de madera", tag: "RECIÉN LLEGADO" },
    { id: "lamp", name: "Lámpara Aura", category: "Hogar", description: "Una luz cálida para el escritorio o la mesa de noche.", price: 125000, image: "https://images.unsplash.com/photo-1708931311324-9a8b2663918d?auto=format&fit=crop&w=1000&q=82", imageAlt: "Lámpara de escritorio sobre una mesa de madera", tag: "PARA CASA" }
  ];

  const $ = (selector) => document.querySelector(selector);
  const money = (value) => "G. " + new Intl.NumberFormat("es-PY", {
    maximumFractionDigits: 0
  }).format(value);

  let cart = {};
  try {
    const saved = JSON.parse(localStorage.getItem("gio_checkout_demo_cart") || "{}");
    if (saved && typeof saved === "object" && !Array.isArray(saved)) cart = saved;
  } catch (_) { cart = {}; }

  const grid = $("#product-grid");
  const drawer = $("#cart-drawer");
  const overlay = $("#cart-overlay");
  const checkoutModal = $("#checkout-modal");
  let toastTimer;

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  function saveCart() {
    try { localStorage.setItem("gio_checkout_demo_cart", JSON.stringify(cart)); }
    catch (_) { /* La tienda sigue funcionando aunque el almacenamiento esté desactivado. */ }
  }

  function cartEntries() {
    return Object.entries(cart)
      .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity: Number(quantity) }))
      .filter((entry) => entry.product && Number.isInteger(entry.quantity) && entry.quantity > 0);
  }

  function cartTotal() {
    return cartEntries().reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  }

  function cartCount() {
    return cartEntries().reduce((sum, entry) => sum + entry.quantity, 0);
  }

  function renderProducts() {
    grid.innerHTML = products.map((product) => `
      <article class="product-card">
        <div class="product-visual"><img class="product-photo" src="${product.image}" alt="${product.imageAlt}" loading="lazy" decoding="async"><span class="product-tag">${product.tag}</span></div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-buy"><strong class="product-price">${money(product.price)}</strong><button class="add-button" type="button" data-add="${product.id}" aria-label="Agregar ${product.name} al carrito">+</button></div>
        </div>
      </article>
    `).join("");
  }

  function renderCart() {
    const entries = cartEntries();
    $("#cart-count").textContent = cartCount();
    $("#cart-items").innerHTML = entries.map(({ product, quantity }) => `
      <article class="cart-line">
        <div class="cart-line-visual"><img src="${product.image}" alt="" loading="lazy"></div>
        <div><h4>${product.name}</h4><small>${money(product.price)} c/u</small>
          <div class="quantity"><button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Quitar una unidad">−</button><span>${quantity}</span><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Agregar una unidad">+</button></div>
        </div>
        <strong class="line-price">${money(product.price * quantity)}</strong>
      </article>
    `).join("");
    $("#cart-empty").hidden = entries.length > 0;
    $("#cart-summary").hidden = entries.length === 0;
    $("#cart-subtotal").textContent = money(cartTotal());
    $("#cart-total").textContent = money(cartTotal());
    $("#checkout-total").textContent = money(cartTotal());
  }

  function openCart() {
    drawer.hidden = false;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    $("#close-cart").focus();
  }

  function closeCart() {
    drawer.hidden = true;
    overlay.hidden = true;
    document.body.style.overflow = "";
    $("#open-cart").focus();
  }

  function openCheckout() {
    if (!cartCount()) return;
    closeCart();
    checkoutModal.hidden = false;
    $("#checkout-form").hidden = false;
    $("#result-panel").hidden = true;
    $("#checkout-total").textContent = money(cartTotal());
    document.body.style.overflow = "hidden";
    $("#customer-name").focus();
  }

  function closeCheckout() {
    checkoutModal.hidden = true;
    document.body.style.overflow = "";
    $("#open-cart").focus();
  }

  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (!button) return;
    const id = button.dataset.add;
    cart[id] = Math.min(99, (Number(cart[id]) || 0) + 1);
    saveCart();
    renderCart();
    showToast("Producto agregado al carrito");
  });

  $("#cart-items").addEventListener("click", (event) => {
    const button = event.target.closest("[data-quantity]");
    if (!button) return;
    const id = button.dataset.quantity;
    const next = (Number(cart[id]) || 0) + Number(button.dataset.change);
    if (next <= 0) delete cart[id];
    else cart[id] = Math.min(99, next);
    saveCart();
    renderCart();
  });

  $("#open-cart").addEventListener("click", openCart);
  $("#close-cart").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  $("#continue-shopping").addEventListener("click", closeCart);
  $("#go-checkout").addEventListener("click", openCheckout);
  $("#close-checkout").addEventListener("click", closeCheckout);
  checkoutModal.querySelector("[data-close-checkout]").addEventListener("click", closeCheckout);

  $("#checkout-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const amount = cartTotal();
    if (!amount) {
      closeCheckout();
      showToast("Tu carrito está vacío");
      return;
    }

    try {
      const result = window.GioDemoPayments.simulatePayment({
        amount,
        method: data.get("method"),
        outcome: data.get("result")
      });
      $("#checkout-form").hidden = true;
      const panel = $("#result-panel");
      panel.hidden = false;
      panel.className = "result-panel " + result.status;
      $("#result-symbol").textContent = result.symbol;
      $("#result-title").textContent = result.title;
      $("#result-message").textContent = result.message;
      $("#order-reference").textContent = result.reference + " · " + money(result.amount);
      if (result.status === "approved") {
        cart = {};
        saveCart();
        renderCart();
      }
    } catch (error) {
      showToast(error.message || "No se pudo completar la simulación");
    }
  });

  $("#finish-order").addEventListener("click", () => {
    closeCheckout();
    renderCart();
    showToast("Gracias por probar Gio Checkout");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!checkoutModal.hidden) closeCheckout();
      else if (!drawer.hidden) closeCart();
    }
  });

  renderProducts();
  renderCart();
})();