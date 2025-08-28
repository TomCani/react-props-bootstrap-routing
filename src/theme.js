(function () {
  const KEY = "theme";

  function resolveTheme() {
    const saved = localStorage.getItem(KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-bs-theme", resolveTheme());
  }

  applyTheme();

  window.addEventListener("storage", (e) => {
    if (e.key === KEY) applyTheme();
  });
})();
