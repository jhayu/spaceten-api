const searchInput = document.getElementById("endpointSearch");
const endpoints = Array.from(document.querySelectorAll(".endpoint"));
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("backdrop");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");

function setMobileMenu(open) {
  sidebar.classList.toggle("open", open);
  backdrop.classList.toggle("open", open);
}

mobileMenuBtn?.addEventListener("click", () => {
  setMobileMenu(!sidebar.classList.contains("open"));
});

backdrop?.addEventListener("click", () => setMobileMenu(false));

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#ep-")) {
      const target = document.querySelector(href);
      if (target && target.tagName === "DETAILS") {
        target.open = true;
      }
    }
    if (window.innerWidth <= 860) {
      setMobileMenu(false);
    }
  });
});

searchInput?.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  endpoints.forEach((ep) => {
    const text = ep.textContent.toLowerCase();
    ep.classList.toggle("hidden", q.length > 0 && !text.includes(q));
  });
  navLinks.forEach((link) => {
    const filterText = (link.dataset.filter || link.textContent).toLowerCase();
    if (link.dataset.filter) {
      link.style.display =
        q.length === 0 || filterText.includes(q) ? "" : "none";
    }
  });
});

const trackedSections = Array.from(
  document.querySelectorAll("h2[id], details.endpoint[id]"),
);

function updateActiveNav() {
  const scrollPos = window.scrollY + 110;
  let currentId = trackedSections[0]?.id || "";
  for (const el of trackedSections) {
    if (el.offsetTop <= scrollPos) {
      currentId = el.id;
    }
  }
  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", active);
  });
}

window.addEventListener("scroll", updateActiveNav, {
  passive: true,
});
updateActiveNav();

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const codeEl = btn.parentElement.querySelector("code");
    if (!codeEl) return;
    try {
      await navigator.clipboard.writeText(codeEl.innerText);
      const prev = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => {
        btn.textContent = prev;
      }, 1200);
    } catch (_) {}
  });
});
