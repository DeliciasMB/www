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

  // Pedido guardado en el navegador para no perderlo al recargar
  const KEY = "deliciasmb-pedido";
  let pedido = {};
  try { pedido = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { pedido = {}; }
  const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(pedido)); } catch {} };
  const byId = Object.fromEntries(productos.map((p) => [p.id, p]));
  for (const id of Object.keys(pedido)) if (!byId[id] || !(pedido[id] > 0)) delete pedido[id];

  let filtro = "todos";

  // Categorías
  const catGrid = $("#cat-grid");
  for (const [key, f] of Object.entries(familias)) {
    const cuantos = productos.filter((p) => p.familia === key);
    catGrid.append(el("article", { class: `cat cat-${f.color}` },
      el("div", { class: "cat-text" },
        el("h3", {}, f.nombre),
        el("p", {}, f.detalle),
        el("p", { class: "cat-list" }, cuantos.map((p) => p.nombre).join(", ")),
        el("button", { class: "btn btn-light", type: "button", onclick: () => { setFiltro(key); $("#pedido").scrollIntoView(); } }, "Ver productos")
      ),
      el("div", { class: "cat-art", "aria-hidden": "true" }, medialuna())
    ));
  }

  // Cinta con los nombres
  const ribbon = $("#ribbon");
  const tira = () => {
    const s = el("span", { class: "ribbon-set" });
    for (const p of productos) s.append(el("span", {}, p.nombre), medialuna());
    return s;
  };
  ribbon.append(tira(), tira());

  // Filtros
  const filters = $("#filters");
  const opciones = [["todos", "Todos"], ...Object.entries(familias).map(([k, f]) => [k, f.nombre])];
  for (const [k, label] of opciones) {
    filters.append(el("button", { type: "button", class: "chip", "data-f": k, onclick: () => setFiltro(k) }, label));
  }
  function setFiltro(k) {
    filtro = k;
    filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.f === k)));
    renderProductos();
  }

  // Productos
  const list = $("#products");
  function stepper(p, onChange) {
    const n = pedido[p.id] || 0;
    if (!n) {
      return el("button", { class: "btn add", type: "button", onclick: () => { cambiar(p.id, 1); onChange(); } }, "Agregar");
    }
    return el("div", { class: "stepper", role: "group", "aria-label": `Cantidad de ${p.nombre}` },
      el("button", { type: "button", "aria-label": `Quitar uno de ${p.nombre}`, onclick: () => { cambiar(p.id, -1); onChange(); } }, "−"),
      el("output", { "aria-live": "polite" }, String(n)),
      el("button", { type: "button", "aria-label": `Sumar uno de ${p.nombre}`, onclick: () => { cambiar(p.id, 1); onChange(); } }, "+")
    );
  }
  function foto(p) {
    const f = familias[p.familia];
    if (p.foto) return el("img", { class: "prod-img", src: p.foto, alt: p.nombre, loading: "lazy", width: "600", height: "450" });
    return el("div", { class: `prod-ph ph-${f.color}`, "aria-hidden": "true" }, el("span", {}, p.nombre), medialuna());
  }
  function renderProductos() {
    list.replaceChildren();
    for (const p of productos) {
      if (filtro !== "todos" && p.familia !== filtro) continue;
      const slot = el("div", { class: "prod-action" });
      const pinta = () => slot.replaceChildren(stepper(p, pinta));
      pinta();
      list.append(el("li", { class: "prod" },
        foto(p),
        el("div", { class: "prod-body" },
          el("p", { class: "prod-fam" }, familias[p.familia].nombre),
          el("h3", {}, p.nombre),
          p.detalle ? el("p", { class: "prod-det" }, p.detalle) : "",
          slot
        )
      ));
    }
  }

  function cambiar(id, d) {
    const n = Math.max(0, (pedido[id] || 0) + d);
    if (n) pedido[id] = n; else delete pedido[id];
    guardar();
    renderBarra();
  }

  // Barra y diálogo del pedido
  const bar = $("#cartbar"), dlg = $("#cart"), cartList = $("#cart-list");
  function renderBarra() {
    const items = Object.keys(pedido).length;
    bar.hidden = items === 0;
    document.body.classList.toggle("has-cart", items > 0);
    $("#cartbar-count").textContent = items === 1 ? "1 producto en tu pedido" : `${items} productos en tu pedido`;
    if (dlg.open) renderCarrito();
  }
  function renderCarrito() {
    cartList.replaceChildren();
    const ids = Object.keys(pedido);
    if (!ids.length) {
      cartList.append(el("li", { class: "cart-empty" }, "Tu pedido está vacío. Sumá productos desde la lista."));
    }
    for (const id of ids) {
      const p = byId[id];
      const slot = el("div");
      const pinta = () => { slot.replaceChildren(stepper(p, () => { pinta(); renderProductos(); })); };
      pinta();
      cartList.append(el("li", {}, el("span", {}, p.nombre), slot));
    }
    dlg.querySelectorAll("[data-to]").forEach((b) => (b.disabled = !ids.length));
  }
  $("#cartbar-open").addEventListener("click", () => { renderCarrito(); dlg.showModal(); });
  dlg.addEventListener("close", renderProductos);
  $("#cart-close").addEventListener("click", () => dlg.close());
  // Cerrar tocando fuera del cuadro
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  dlg.querySelectorAll("[data-to]").forEach((b) => b.addEventListener("click", () => {
    const comercio = $("#cart-shop").value.trim();
    const notas = $("#cart-notes").value.trim();
    const lineas = Object.entries(pedido).map(([id, n]) => `• ${n} × ${byId[id].nombre}`);
    let msg = `Hola, quiero hacer un pedido${comercio ? ` para *${comercio}*` : ""}:\n\n${lineas.join("\n")}`;
    if (notas) msg += `\n\nAclaraciones: ${notas}`;
    window.open(`https://wa.me/${b.dataset.to}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  }));

  setFiltro("todos");
  renderBarra();
})();
