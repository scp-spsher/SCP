/* Декоративный снег. Не перехватывает нажатия и не влияет на содержимое страниц. */
(() => {
  const startSnow = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.getElementById("winter-snow")) return;

    const layer = document.createElement("div");
    layer.id = "winter-snow";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);

    const count = Math.min(42, Math.max(18, Math.floor(window.innerWidth / 24)));
    for (let i = 0; i < count; i++) {
      const flake = document.createElement("span");
      flake.className = "winter-flake";
      flake.textContent = Math.random() > 0.55 ? "❄" : "•";
      flake.style.left = Math.random() * 100 + "vw";
      flake.style.fontSize = (Math.random() * 9 + 7) + "px";
      flake.style.animationDuration = (Math.random() * 9 + 9) + "s";
      flake.style.animationDelay = (-Math.random() * 18) + "s";
      flake.style.setProperty("--snow-drift", (Math.random() * 100 - 50) + "px");
      layer.appendChild(flake);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startSnow, { once: true });
  } else {
    startSnow();
  }
})();
