// OFF/WORK — menú, buscador y año automático
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const dialog = document.querySelector("#search-dialog");
  const input = document.querySelector("#site-search");
  const results = document.querySelector("#search-results");
  const trigger = document.querySelector(".search-open");

  function runSearch(query) {
    if (!results) return;
    results.replaceChildren();
    const term = query.trim().toLocaleLowerCase("es");
    if (!term) {
      results.textContent = "Escribe una palabra para comenzar.";
      return;
    }
    const headings = [...document.querySelectorAll("main h1, main h2, main h3")];
    const found = headings.filter((heading) => {
      const section = heading.closest("section") || heading.parentElement;
      return section.textContent.toLocaleLowerCase("es").includes(term);
    });
    if (!found.length) {
      results.textContent = "No encontramos coincidencias en esta página.";
      return;
    }
    found.forEach((heading) => {
      const section = heading.closest("section");
      if (!section) return;
      if (!section.id) section.id = `resultado-${headings.indexOf(heading)}`;
      const link = document.createElement("a");
      link.href = `#${section.id}`;
      const title = document.createElement("strong");
      title.textContent = heading.textContent.trim();
      const excerpt = document.createElement("span");
      const text = section.textContent.replace(/\s+/g, " ").trim();
      excerpt.textContent = text.length > 130 ? `${text.slice(0, 130)}…` : text;
      link.append(title, excerpt);
      link.addEventListener("click", () => dialog?.close());
      results.append(link);
    });
  }

  if (trigger && dialog && input) {
    trigger.addEventListener("click", () => {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      runSearch(input.value);
      input.focus();
    });
    input.addEventListener("input", () => runSearch(input.value));
  }

  document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Cambia este enlace por la dirección real de la red social o recurso.");
    });
  });
});
