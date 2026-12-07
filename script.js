// Mobile nav toggle
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  nav.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    nav.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Menu tabs
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.toggle("active", t === tab);
      t.setAttribute("aria-selected", String(t === tab));
    });
    document.querySelectorAll(".menu-panel").forEach((p) => {
      p.classList.toggle("active", p.id === "tab-" + tab.dataset.tab);
    });
    tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  });
});

// Fade the tab bar's edges when it scrolls sideways
const tabBar = document.querySelector(".tabs");
if (tabBar) {
  const updateFade = () => {
    const max = tabBar.scrollWidth - tabBar.clientWidth;
    tabBar.classList.toggle("fade-start", tabBar.scrollLeft > 4);
    tabBar.classList.toggle("fade-end", tabBar.scrollLeft < max - 4);
  };
  tabBar.addEventListener("scroll", updateFade, { passive: true });
  window.addEventListener("resize", updateFade);
  updateFade();
}

// Dining option pop-ups
document.querySelectorAll("[data-dialog]").forEach((btn) => {
  const dialog = document.getElementById(btn.dataset.dialog);
  btn.addEventListener("click", () => dialog.showModal());
});
document.querySelectorAll(".plan-dialog").forEach((dialog) => {
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
});

document.getElementById("year").textContent = new Date().getFullYear();
