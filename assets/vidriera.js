// Arma la vidriera a partir de assets/catalogo.js: familias, cinta y catálogo con filtros.
(() => {
  const { familias, productos } = window.CATALOGO;
  const $ = (s) => document.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const k of kids) n.append(k);
    return n;
  };
  const medialuna = () => el("img", { src: "assets/medialuna.svg", alt: "", width: "60", height: "32" });

  // Familias
  const catGrid = $("#cat-grid");
  for (const [key, f] of Object.entries(familias)) {
    const incluye = productos.filter((p) => p.familia === key).map((p) => p.nombre).join(", ");
    catGrid.append(el("article", { class: `cat cat-${f.color}` },
      el("div", { class: "cat-text" },
        el("h3", {}, f.nombre),
        el("p", {}, f.detalle),
        el("p", { class: "cat-list" }, incluye),
        el("button", { class: "btn btn-light", type: "button", onclick: () => { setFiltro(key); $("#catalogo").scrollIntoView(); } }, "Ver productos")
      ),
      f.foto
        ? el("div", { class: "cat-photo", "aria-hidden": "true" }, el("img", { src: f.foto, alt: "", width: "500", height: "500", loading: "lazy" }))
        : el("div", { class: "cat-art", "aria-hidden": "true" }, medialuna())
    ));
  }

  // Cinta con los nombres
  const tira = () => {
    const s = el("span", { class: "ribbon-set" });
    for (const p of productos) s.append(el("span", {}, p.nombre), medialuna());
    return s;
  };
  $("#ribbon").append(tira(), tira());

  // Filtros
  const filters = $("#filters");
  const opciones = [["todos", "Todos"], ...Object.entries(familias).map(([k, f]) => [k, f.nombre])];
  for (const [k, label] of opciones) {
    filters.append(el("button", { type: "button", class: "chip", "data-f": k, onclick: () => setFiltro(k) }, label));
  }

  // Catálogo
  const list = $("#products");
  function foto(p) {
    if (p.foto) return el("img", { class: "prod-img", src: p.foto, alt: p.nombre, loading: "lazy", width: "600", height: "450" });
    return el("div", { class: `prod-ph ph-${familias[p.familia].color}`, "aria-hidden": "true" }, el("span", {}, p.nombre), medialuna());
  }
  function setFiltro(k) {
    filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.f === k)));
    list.replaceChildren(...productos
      .filter((p) => k === "todos" || p.familia === k)
      .map((p) => el("li", { class: "prod" },
        foto(p),
        el("div", { class: "prod-body" },
          el("p", { class: "prod-fam" }, familias[p.familia].nombre),
          el("h3", {}, p.nombre),
          p.detalle ? el("p", { class: "prod-det" }, p.detalle) : ""
        )
      )));
  }
  setFiltro("todos");

  // Instagram: grilla con las publicaciones guardadas en assets/instagram.js
  const ig = window.INSTAGRAM, grid = $("#ig-grid");
  if (ig && grid) {
    grid.replaceChildren(...ig.posts.map((p) => el("li", {},
      el("a", { href: `https://www.instagram.com/${ig.usuario}/${p.tipo}/${p.codigo}/`, target: "_blank", rel: "noopener", class: p.tipo === "reel" ? "is-reel" : "" },
        el("img", { src: `assets/instagram/${p.codigo}.jpg`, alt: p.alt, width: "600", height: "600", loading: "lazy" })
      )
    )));
  }
})();
