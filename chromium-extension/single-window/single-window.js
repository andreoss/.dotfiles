(() => {
  window.open = function (url) {
    if (url) {
      window.location.href = new URL(url, window.location.href).href;
    }
    return window;
  };

  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest?.("a[target='_blank']");
      if (!link || !link.href) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      window.location.href = link.href;
    },
    true
  );

  const observer = new MutationObserver(() => {
    document.querySelectorAll("a[target='_blank']").forEach((link) => {
      link.target = "_self";
    });
  });

  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["target"]
  });
})();
