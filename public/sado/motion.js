
(() => {
  if (window.__sadoMotionEnhancements) return;
  window.__sadoMotionEnhancements = true;

  // Tugmalar bosilganda mayin ripple effekti.
  document.addEventListener("click", (event) => {
    const target = event.target.closest("button, .btn, .chip-action");
    if (!target || target.closest("#intro, #audienceModal") || target.disabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height) * 1.25;
    ripple.setAttribute("aria-hidden", "true");
    Object.assign(ripple.style, {
      position: "absolute", width: size + "px", height: size + "px",
      left: (event.clientX ? event.clientX - rect.left : rect.width / 2) - size / 2 + "px",
      top: (event.clientY ? event.clientY - rect.top : rect.height / 2) - size / 2 + "px",
      borderRadius: "50%", pointerEvents: "none",
      background: "rgba(255,255,255,.22)", transform: "scale(0)",
      opacity: "1", transition: "transform .55s ease, opacity .55s ease", zIndex: "0"
    });
    target.appendChild(ripple);
    requestAnimationFrame(() => { ripple.style.transform = "scale(1)"; ripple.style.opacity = "0"; });
    setTimeout(() => ripple.remove(), 600);
  }, { passive: true });

  // DOM ichida dinamik paydo bo‘ladigan natijalarni ham muloyim jonlantirish.
  const watched = ".result-sentence, .token-pill, .transcript-box, .quick-replies .qr-btn";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.matches?.(watched)) {
          node.animate([{ opacity: 0, transform: "translateY(8px) scale(.98)" },
                        { opacity: 1, transform: "translateY(0) scale(1)" }],
                       { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
        }
        node.querySelectorAll?.(watched).forEach(el => {
          el.animate([{ opacity: 0, transform: "translateY(8px) scale(.98)" },
                      { opacity: 1, transform: "translateY(0) scale(1)" }],
                     { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
        });
      }
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();
