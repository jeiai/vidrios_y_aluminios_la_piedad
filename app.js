const STORAGE_KEY = "va-la-piedad-site";
const CLIENTS_KEY = "va-la-piedad-clients";
const ADMIN_AUTH_KEY = "va-la-piedad-admin-auth";
const ADMIN_PASSWORD = "LaPiedadAdmin2026!";

const DEFAULT_STATE = {
  businessName: "Vidrios y Aluminios La Piedad",
  businessEmail: "contacto@vidriosyaluminioslapiedad.com",
  businessPhone: "352 000 0000",
  address: "La Piedad, Michoacan, Mexico",
  hours: "Lunes a sabado de 9:00 a 18:00",
  heroText: "Soluciones a medida para puertas, ventanas, canceles, barandales y fachadas con instalacion profesional.",
  mapEmbed: "https://www.google.com/maps?q=La%20Piedad%2C%20Michoacan%2C%20Mexico&output=embed",
  emailPublicKey: "",
  emailServiceId: "",
  emailTemplateId: "",
  pricing: {
    base: { ventana: 850, puerta: 1650, cancel: 2100, fachada: 2800 },
    aluminumTypes: [
      { id: "natural", label: "Natural", price: 0 },
      { id: "blanco", label: "Blanco", price: 220 },
      { id: "negro", label: "Negro mate", price: 420 },
      { id: "eurovent", label: "Linea Eurovent", price: 780 }
    ],
    glassTypes: [
      { id: "claro", label: "Claro", price: 0 },
      { id: "filtrasol", label: "Filtrasol", price: 260 },
      { id: "templado", label: "Templado", price: 520 },
      { id: "laminado", label: "Laminado", price: 680 }
    ],
    glassThickness: [
      { id: "6mm", label: "6 mm", price: 0 },
      { id: "9mm", label: "9 mm", price: 240 },
      { id: "12mm", label: "12 mm", price: 520 }
    ],
    handleTypes: [
      { id: "sencilla", label: "Sencilla", price: 120 },
      { id: "premium", label: "Premium", price: 320 },
      { id: "jaladera", label: "Jaladera tubular", price: 560 }
    ],
    lockTypes: [
      { id: "sin", label: "Sin chapa", price: 0 },
      { id: "estandar", label: "Chapa estandar", price: 380 },
      { id: "seguridad", label: "Chapa de seguridad", price: 780 }
    ]
  },
  products: [
    {
      id: "ventanas",
      title: "Ventanas de aluminio",
      category: "Residencial y comercial",
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
      description: "Ventanas corredizas, abatibles y fijas fabricadas a medida con perfiles resistentes y sellado correcto.",
      features: ["Corredizas, fijas o abatibles", "Opciones en aluminio natural, blanco o negro", "Vidrio claro, filtrasol, templado o laminado"]
    },
    {
      id: "puertas",
      title: "Puertas de aluminio y vidrio",
      category: "Accesos",
      image: "https://images.unsplash.com/photo-1604014238170-4def1e4e6fcf?auto=format&fit=crop&w=900&q=80",
      description: "Puertas para entrada, patio, balcon y comercio con herrajes funcionales y acabados duraderos.",
      features: ["Medidas especiales", "Chapas estandar o de seguridad", "Manijas sencillas, premium o tubulares"]
    },
    {
      id: "canceles",
      title: "Canceles de bano",
      category: "Interiores",
      image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80",
      description: "Canceles para bano con vidrio templado, sistemas corredizos o abatibles y herrajes de larga vida.",
      features: ["Vidrio templado", "Herrajes inoxidables", "Diseno limpio para espacios reducidos"]
    },
    {
      id: "fachadas",
      title: "Fachadas y aparadores",
      category: "Comercial",
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
      description: "Frentes comerciales, divisiones y aparadores con una imagen profesional para negocios.",
      features: ["Soluciones para local comercial", "Instalacion segura", "Vidrios de mayor espesor disponibles"]
    }
  ],
  catalog: [
    { title: "Ventana corrediza residencial", category: "ventanas", image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=80" },
    { title: "Puerta de aluminio para patio", category: "puertas", image: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=900&q=80" },
    { title: "Cancel templado minimalista", category: "canceles", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80" },
    { title: "Fachada de vidrio comercial", category: "fachadas", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80" },
    { title: "Ventanal fijo panoramico", category: "ventanas", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80" },
    { title: "Acceso principal en vidrio", category: "puertas", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80" }
  ],
  faqs: [
    {
      question: "Cuanto anticipo se solicita?",
      answer: "Normalmente se solicita un anticipo del 50% para iniciar fabricacion y el resto se liquida al terminar la instalacion."
    },
    {
      question: "Cual es el tiempo de entrega?",
      answer: "El tiempo habitual es de 5 a 15 dias habiles, segun medidas, tipo de vidrio, disponibilidad de material y carga de trabajo."
    },
    {
      question: "La cotizacion del sitio es final?",
      answer: "Es una estimacion inicial. El precio final se confirma despues de revisar medidas reales, accesos, instalacion y especificaciones tecnicas."
    },
    {
      question: "Que garantia ofrecen?",
      answer: "Se ofrece garantia por defectos de fabricacion e instalacion. El mal uso, golpes o modificaciones externas no quedan cubiertos."
    },
    {
      question: "Pueden ir a tomar medidas?",
      answer: "Si. Se puede agendar una visita de medicion para validar medidas, tipo de muro, nivel, acceso y recomendaciones de material."
    },
    {
      question: "Cuales son los terminos normales del servicio?",
      answer: "El trabajo inicia con anticipo, se agenda fabricacion e instalacion, y cualquier cambio posterior en medidas o materiales puede modificar precio y fecha de entrega."
    }
  ]
};

let state = loadState();
let currentQuote = null;

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(DEFAULT_STATE);
  try {
    return mergeState(structuredClone(DEFAULT_STATE), JSON.parse(saved));
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function mergeState(base, saved) {
  return { ...base, ...saved, pricing: { ...base.pricing, ...(saved.pricing || {}) } };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getClients() {
  try {
    return JSON.parse(localStorage.getItem(CLIENTS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveClients(clients) {
  localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients));
}

function money(value) {
  return new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(value);
}

function byName(form, name) {
  return form.elements[name];
}

function init() {
  bindStaticContent();
  renderProducts();
  renderCatalog();
  renderLocation();
  renderQuoteOptions();
  bindQuoteForm();
  renderFaqs();
  initChat();
  bindAdminLogin();
  bindAdmin();
  bindNavigation();
  renderClients();
  handleHashRoute();
  window.addEventListener("hashchange", handleHashRoute);
  if (window.lucide) window.lucide.createIcons();
}

function bindStaticContent() {
  document.querySelectorAll("[data-bind]").forEach((node) => {
    const key = node.dataset.bind;
    node.textContent = state[key] || "";
  });
}

function bindNavigation() {
  document.querySelector("[data-action='toggle-menu']").addEventListener("click", () => {
    document.querySelector("[data-nav]").classList.toggle("open");
  });
  document.querySelector("[data-action='back-products']").addEventListener("click", () => {
    location.hash = "#productos";
  });
  document.querySelector("[data-action='copy-quote']").addEventListener("click", copyQuote);
  document.querySelector("[data-action='reset-content']").addEventListener("click", () => {
    if (!confirm("Restaurar el contenido de demostracion? Se conservaran los clientes guardados.")) return;
    state = structuredClone(DEFAULT_STATE);
    saveState();
    renderAll();
    toast("Contenido restaurado.");
  });
  document.querySelector("[data-action='admin-logout']").addEventListener("click", () => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    location.hash = "#inicio";
    handleHashRoute();
    toast("Sesion de administrador cerrada.");
  });
  document.querySelector("[data-action='export-clients']").addEventListener("click", exportClients);
  document.querySelectorAll(".chip").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((chip) => chip.classList.remove("active"));
      button.classList.add("active");
      renderCatalog(button.dataset.filter);
    });
  });
}

function renderAll() {
  bindStaticContent();
  renderProducts();
  renderCatalog();
  renderLocation();
  renderQuoteOptions();
  bindAdminValues();
  renderFaqs();
  renderClients();
  calculateQuote();
  if (window.lucide) window.lucide.createIcons();
}

function renderProducts() {
  const grid = document.querySelector("[data-products]");
  grid.innerHTML = state.products.map((product) => `
    <button class="product-card" type="button" data-product="${product.id}">
      <img src="${product.image}" alt="${product.title}" loading="lazy">
      <div>
        <p class="eyebrow">${product.category}</p>
        <h3>${product.title}</h3>
        <p>${product.description}</p>
      </div>
    </button>
  `).join("");
  grid.querySelectorAll("[data-product]").forEach((card) => {
    card.addEventListener("click", () => {
      location.hash = `#producto/${card.dataset.product}`;
    });
  });
}

function showProduct(id) {
  const product = state.products.find((item) => item.id === id);
  const detail = document.querySelector("#producto-detalle");
  if (!product) {
    detail.hidden = true;
    return;
  }
  detail.hidden = false;
  document.querySelector("[data-detail-image]").src = product.image;
  document.querySelector("[data-detail-image]").alt = product.title;
  document.querySelector("[data-detail-category]").textContent = product.category;
  document.querySelector("[data-detail-title]").textContent = product.title;
  document.querySelector("[data-detail-description]").textContent = product.description;
  document.querySelector("[data-detail-features]").innerHTML = product.features.map((feature) => `<li>${feature}</li>`).join("");
  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderCatalog(filter = document.querySelector(".chip.active")?.dataset.filter || "todos") {
  const items = filter === "todos" ? state.catalog : state.catalog.filter((item) => item.category === filter);
  document.querySelector("[data-catalog]").innerHTML = items.map((item) => `
    <article class="catalog-card">
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div>
        <h3>${item.title}</h3>
        <p>${labelFromCategory(item.category)}</p>
      </div>
    </article>
  `).join("");
}

function labelFromCategory(category) {
  return ({ ventanas: "Ventanas", puertas: "Puertas", canceles: "Canceles", fachadas: "Fachadas" })[category] || category;
}

function renderLocation() {
  const mapSrc = normalizeMapSrc(state.mapEmbed);
  const container = document.querySelector("[data-map-container]");
  container.innerHTML = `<iframe title="Mapa de ${state.businessName}" loading="lazy" allowfullscreen src="${mapSrc}"></iframe>`;
  document.querySelector("[data-map-link]").href = mapSrc.replace("&output=embed", "").replace("?output=embed", "");
}

function normalizeMapSrc(value) {
  if (!value) return DEFAULT_STATE.mapEmbed;
  const match = value.match(/src=["']([^"']+)["']/i);
  return match ? match[1] : value.trim();
}

function renderQuoteOptions() {
  const form = document.querySelector("[data-quote-form]");
  fillSelect(byName(form, "aluminumType"), state.pricing.aluminumTypes);
  fillSelect(byName(form, "glassType"), state.pricing.glassTypes);
  fillSelect(byName(form, "glassThickness"), state.pricing.glassThickness);
  fillSelect(byName(form, "handleType"), state.pricing.handleTypes);
  fillSelect(byName(form, "lockType"), state.pricing.lockTypes);
  calculateQuote();
}

function fillSelect(select, options) {
  const previous = select.value;
  select.innerHTML = options.map((option) => `<option value="${option.id}">${option.label} (${option.price ? "+" + money(option.price) : "incluido"})</option>`).join("");
  if (previous) select.value = previous;
}

function bindQuoteForm() {
  const form = document.querySelector("[data-quote-form]");
  form.addEventListener("input", calculateQuote);
  form.addEventListener("change", calculateQuote);
  form.addEventListener("submit", submitQuote);
  calculateQuote();
}

function optionPrice(collection, id) {
  return collection.find((item) => item.id === id)?.price || 0;
}

function optionLabel(collection, id) {
  return collection.find((item) => item.id === id)?.label || id;
}

function calculateQuote() {
  const form = document.querySelector("[data-quote-form]");
  if (!form) return;
  const data = Object.fromEntries(new FormData(form).entries());
  const height = Number(data.height || 0);
  const width = Number(data.width || 0);
  const area = Math.max((height * width) / 10000, 0.25);
  const base = state.pricing.base[data.productType] || 0;
  const aluminum = optionPrice(state.pricing.aluminumTypes, data.aluminumType);
  const glass = optionPrice(state.pricing.glassTypes, data.glassType);
  const thickness = optionPrice(state.pricing.glassThickness, data.glassThickness);
  const handle = optionPrice(state.pricing.handleTypes, data.handleType);
  const lock = optionPrice(state.pricing.lockTypes, data.lockType);
  const frame = Number(data.frameThickness || 1) * 180;
  const mosquito = byName(form, "mosquitero").checked ? 450 : 0;
  const install = byName(form, "instalacion").checked ? Math.max(650, area * 360) : 0;
  const materials = area * (base + aluminum + glass + thickness + frame);
  const subtotal = materials + handle + lock + mosquito + install;
  const iva = subtotal * 0.16;
  const total = Math.round(subtotal + iva);

  currentQuote = {
    ...data,
    area,
    subtotal,
    iva,
    total,
    labels: {
      productType: labelFromProductType(data.productType),
      aluminumType: optionLabel(state.pricing.aluminumTypes, data.aluminumType),
      glassType: optionLabel(state.pricing.glassTypes, data.glassType),
      glassThickness: optionLabel(state.pricing.glassThickness, data.glassThickness),
      handleType: optionLabel(state.pricing.handleTypes, data.handleType),
      lockType: optionLabel(state.pricing.lockTypes, data.lockType)
    }
  };

  document.querySelector("[data-quote-total]").textContent = `${money(total)} MXN`;
  document.querySelector("[data-quote-breakdown]").innerHTML = [
    ["Area", `${area.toFixed(2)} m2`],
    ["Materiales", money(materials)],
    ["Accesorios", money(handle + lock + mosquito)],
    ["Instalacion", money(install)],
    ["IVA estimado", money(iva)]
  ].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("");
}

function labelFromProductType(type) {
  return ({ ventana: "Ventana", puerta: "Puerta", cancel: "Cancel", fachada: "Fachada" })[type] || type;
}

async function submitQuote(event) {
  event.preventDefault();
  calculateQuote();
  const quote = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...currentQuote
  };
  const clients = getClients();
  clients.unshift(quote);
  saveClients(clients);
  renderClients();

  const sent = await sendQuoteEmail(quote);
  if (sent) {
    toast("Cotizacion guardada y enviada.");
  } else {
    openMailto(quote);
    toast("Cotizacion guardada. Se abrio un correo prellenado para enviarla.");
  }
}

function quoteText(quote = currentQuote) {
  if (!quote) return "";
  return [
    `${state.businessName} - Cotizacion estimada`,
    "",
    `Cliente: ${quote.customerName || ""}`,
    `Telefono: ${quote.phone || ""}`,
    `Correo: ${quote.email || ""}`,
    `Producto: ${quote.labels.productType}`,
    `Medidas: ${quote.height} cm alto x ${quote.width} cm ancho`,
    `Grosor de marco: ${quote.frameThickness}"`,
    `Aluminio: ${quote.labels.aluminumType}`,
    `Vidrio: ${quote.labels.glassType}`,
    `Grosor de vidrio: ${quote.labels.glassThickness}`,
    `Manija: ${quote.labels.handleType}`,
    `Chapa: ${quote.labels.lockType}`,
    `Mosquitero: ${quote.mosquitero ? "Si" : "No"}`,
    `Instalacion: ${quote.instalacion ? "Si" : "No"}`,
    `Comentarios: ${quote.notes || "Sin comentarios"}`,
    "",
    `Subtotal: ${money(quote.subtotal)}`,
    `IVA estimado: ${money(quote.iva)}`,
    `Total estimado: ${money(quote.total)} MXN`,
    "",
    "El precio es estimado y se confirma despues de revisar medidas reales y condiciones de instalacion."
  ].join("\n");
}

async function copyQuote() {
  calculateQuote();
  try {
    await navigator.clipboard.writeText(quoteText());
    toast("Cotizacion copiada.");
  } catch {
    toast("No se pudo copiar automaticamente.");
  }
}

async function sendQuoteEmail(quote) {
  const ready = state.emailPublicKey && state.emailServiceId && state.emailTemplateId && window.emailjs;
  if (!ready) return false;
  try {
    window.emailjs.init({ publicKey: state.emailPublicKey });
    await window.emailjs.send(state.emailServiceId, state.emailTemplateId, {
      to_email: quote.email,
      business_email: state.businessEmail,
      customer_name: quote.customerName,
      customer_phone: quote.phone,
      customer_email: quote.email,
      quote_total: money(quote.total),
      quote_details: quoteText(quote)
    });
    return true;
  } catch (error) {
    console.warn("EmailJS error", error);
    return false;
  }
}

function openMailto(quote) {
  const subject = encodeURIComponent(`Cotizacion ${state.businessName}`);
  const body = encodeURIComponent(quoteText(quote));
  const recipients = `${quote.email},${state.businessEmail}`;
  window.location.href = `mailto:${recipients}?subject=${subject}&body=${body}`;
}

function renderFaqs() {
  const list = document.querySelector("[data-faq-list]");
  list.innerHTML = state.faqs.map((faq) => `
    <article class="faq-item">
      <button type="button" data-faq-question="${faq.question}">${faq.question}</button>
      <p>${faq.answer}</p>
    </article>
  `).join("");
  list.querySelectorAll("[data-faq-question]").forEach((button) => {
    button.addEventListener("click", () => answerQuestion(button.dataset.faqQuestion));
  });
}

function initChat() {
  addMessage("Hola. Puedo responder dudas frecuentes sobre anticipos, tiempos de entrega, garantias, medicion y condiciones de servicio.", "bot");
  document.querySelector("[data-chat-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = event.currentTarget.elements.question;
    const question = input.value.trim();
    if (!question) return;
    input.value = "";
    answerQuestion(question);
  });
}

function answerQuestion(question) {
  addMessage(question, "user");
  const answer = findAnswer(question);
  addMessage(answer, "bot");
}

function findAnswer(question) {
  const normalized = normalize(question);
  const match = state.faqs.find((faq) => {
    const text = normalize(`${faq.question} ${faq.answer}`);
    return normalized.split(" ").filter(Boolean).some((word) => word.length > 4 && text.includes(word));
  });
  return match ? match.answer : "Puedo ayudarte con anticipos, tiempos de entrega, garantias, medicion, materiales y condiciones de servicio. Para una respuesta especifica, deja tus datos en el cotizador y te contactamos.";
}

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function addMessage(text, type) {
  const log = document.querySelector("[data-chat-log]");
  const message = document.createElement("div");
  message.className = `message ${type === "user" ? "user" : "bot"}`;
  message.textContent = text;
  log.appendChild(message);
  log.scrollTop = log.scrollHeight;
}

function bindAdminLogin() {
  document.querySelector("[data-admin-login-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    const password = event.currentTarget.elements.password.value;
    if (password !== ADMIN_PASSWORD) {
      toast("Contrasena incorrecta.");
      return;
    }
    sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
    event.currentTarget.reset();
    location.hash = "#admin";
    handleHashRoute();
    toast("Acceso de administrador concedido.");
  });
}

function isAdminAuthenticated() {
  return sessionStorage.getItem(ADMIN_AUTH_KEY) === "true";
}

function showAdminLogin() {
  document.querySelector("#admin-login").hidden = false;
  document.querySelector("#admin").hidden = true;
  document.querySelector("#producto-detalle").hidden = true;
  document.querySelector("#admin-login").scrollIntoView({ behavior: "smooth", block: "start" });
}

function showAdminPanel() {
  document.querySelector("#admin-login").hidden = true;
  document.querySelector("#admin").hidden = false;
  document.querySelector("#producto-detalle").hidden = true;
  document.querySelector("#admin").scrollIntoView({ behavior: "smooth", block: "start" });
}

function hideAdminAreas() {
  document.querySelector("#admin-login").hidden = true;
  document.querySelector("#admin").hidden = true;
}

function bindAdmin() {
  bindAdminValues();
  document.querySelector("[data-admin-form]").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    ["businessName", "businessEmail", "businessPhone", "address", "hours", "heroText", "mapEmbed", "emailPublicKey", "emailServiceId", "emailTemplateId"].forEach((key) => {
      state[key] = data[key] || "";
    });
    const file = form.elements.imageFile.files[0];
    if (file && data.imageTitle) {
      const image = await fileToDataUrl(file);
      state.catalog.unshift({ title: data.imageTitle, category: data.imageCategory, image });
      form.elements.imageTitle.value = "";
      form.elements.imageFile.value = "";
    }
    const productImageFile = form.elements.productImageFile.files[0];
    if (productImageFile) {
      const product = state.products.find((item) => item.id === data.productImageTarget);
      if (product) {
        product.image = await fileToDataUrl(productImageFile);
      }
      form.elements.productImageFile.value = "";
    }
    saveState();
    renderAll();
    toast("Cambios guardados en este navegador.");
  });
}

function bindAdminValues() {
  const form = document.querySelector("[data-admin-form]");
  ["businessName", "businessEmail", "businessPhone", "address", "hours", "heroText", "mapEmbed", "emailPublicKey", "emailServiceId", "emailTemplateId"].forEach((key) => {
    form.elements[key].value = state[key] || "";
  });
  form.elements.productImageTarget.innerHTML = state.products.map((product) => `<option value="${product.id}">${product.title}</option>`).join("");
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function renderClients() {
  const clients = getClients();
  const list = document.querySelector("[data-client-list]");
  if (!clients.length) {
    list.innerHTML = `<p class="fine-print">Aun no hay clientes guardados.</p>`;
    return;
  }
  list.innerHTML = clients.map((client) => `
    <article class="client-row">
      <strong>${client.customerName}</strong>
      <span>${client.phone} · ${client.email}</span>
      <span>${client.labels?.productType || "Producto"} · ${money(client.total || 0)}</span>
      <span>${new Date(client.createdAt).toLocaleString("es-MX")}</span>
    </article>
  `).join("");
}

function exportClients() {
  const clients = getClients();
  if (!clients.length) {
    toast("No hay clientes para exportar.");
    return;
  }
  const headers = ["fecha", "nombre", "telefono", "correo", "producto", "alto_cm", "ancho_cm", "total_mxn", "comentarios"];
  const rows = clients.map((client) => [
    client.createdAt,
    client.customerName,
    client.phone,
    client.email,
    client.labels?.productType || "",
    client.height,
    client.width,
    client.total,
    client.notes || ""
  ]);
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "clientes-cotizador.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function handleHashRoute() {
  const detail = document.querySelector("#producto-detalle");
  const hash = decodeURIComponent(location.hash || "#inicio");
  if (hash.startsWith("#producto/")) {
    hideAdminAreas();
    showProduct(hash.split("/")[1]);
  } else if (hash === "#admin" || hash === "#admin-login") {
    if (isAdminAuthenticated()) {
      showAdminPanel();
    } else {
      showAdminLogin();
    }
  } else {
    detail.hidden = true;
    hideAdminAreas();
  }
  document.querySelector("[data-nav]").classList.remove("open");
}

function toast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  document.body.appendChild(node);
  setTimeout(() => node.remove(), 3600);
}

document.addEventListener("DOMContentLoaded", init);
