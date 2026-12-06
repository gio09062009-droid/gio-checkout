(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const selectors = [
    ".hero-copy", ".hero-art", ".trust-strip", ".section-heading",
    ".how-intro", ".steps article", ".site-footer"
  ];

  if (reduceMotion || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("reveal-enabled");

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  function observeRevealElements(root = document) {
    root.querySelectorAll(selectors.join(",")).forEach((element) => {
      if (element.dataset.revealObserved) return;
      element.dataset.revealObserved = "true";
      element.classList.add("reveal-item");
      observer.observe(element);
    });
  }

  function observeProductCards() {
    document.querySelectorAll(".product-card").forEach((card) => {
      if (card.dataset.revealObserved) return;
      card.dataset.revealObserved = "true";
      card.classList.add("reveal-item");
      observer.observe(card);
    });
  }

  observeRevealElements();
  observeProductCards();

  const productGrid = document.getElementById("product-grid");
  if (productGrid && "MutationObserver" in window) {
    const productsObserver = new MutationObserver(observeProductCards);
    productsObserver.observe(productGrid, { childList: true });
  }
})();