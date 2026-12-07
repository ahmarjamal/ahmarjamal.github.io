(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  function setTheme(theme, persist = false) {
    const dark = theme !== "light";
    root.dataset.theme = dark ? "dark" : "light";
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    toggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
    if (themeColor) themeColor.content = dark ? "#111a24" : "#ffffff";
    if (persist) {
      try { localStorage.setItem("ahmar-site-theme", root.dataset.theme); } catch {}
    }
  }
  setTheme(root.dataset.theme || "dark");
  toggle.hidden = false;
  toggle.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));
})();
