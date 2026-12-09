try {
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "light" || saved === "dark")
    document.documentElement.dataset.theme = saved;
} catch {
  // The CSS system preference also works when browser storage is unavailable.
}
