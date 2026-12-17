/* Lótus Boutique: Header, Footer, Menu, Horário, Botões Flutuantes */
(function () {
  const C = window.CONFIG;
  const WHATS = C.whatsapp;
  const NOME = C.nome;
  const TELEFONE = C.telefone || "+244 935 026 167";

  // S = stroke (contorno) | SF = solid fill (preenchido, para ícones oficiais das redes)
  const S = (d, extra = "") => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const SF = (d, extra = "") => `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true" ${extra}>${d}</svg>`;

  const ICON = {
    whatsapp: SF('<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>'),

tiktok: SF('<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>'),


    instagram: SF('<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>'),
    facebook: SF('<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>'),
    arrowRight: S('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    arrowUp: S('<path d="M12 19V5M6 11l6-6 6 6"/>'),
    left: S('<path d="M15 5l-7 7 7 7"/>'),
    right: S('<path d="M9 5l7 7-7 7"/>'),
    menu: S('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: S('<path d="M6 6l12 12M18 6L6 18"/>'),
    search: S('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    pin: S('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    phone: S('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    mail: S('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
    clock: S('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    sparkles: S('<path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/>'),
    check: S('<path d="M20 6L9 17l-5-5"/>'),
    heart: S('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/>')
  };
  
  const waLink = (msg) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
  const preco = (n) => n.toLocaleString("pt-AO") + " Kz";
  window.GH = { WHATS, NOME, ICON, waLink, preco };

  function verificarHorario() {
    const agora = new Date();
    const dia = agora.getDay();
    const hora = agora.getHours();
    
    if (dia === 0 || hora < C.horaAbertura || hora >= C.horaFecho) {
      return `<span style="display:inline-block; background:#ffebee; color:#c62828; padding:0.3rem 0.8rem; border-radius:999px; font-size:0.8rem; font-weight:600; margin-top:0.5rem;">🔴 Loja fechada. Abre às 9h.</span>`;
    }
    return `<span style="display:inline-block; background:#e8f5e9; color:#2e7d32; padding:0.3rem 0.8rem; border-radius:999px; font-size:0.8rem; font-weight:600; margin-top:0.5rem;">🟢 Loja aberta agora</span>`;
  }

  const hidratarIcones = (root = document) => root.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = ICON[el.dataset.icon] || ""; });

  const links = [["index.html","Início"],["produtos.html","Produtos"],["sobre.html","Sobre"],["contacto.html","Contacto"]];
  const pagina = location.pathname.split("/").pop() || "index.html";
  const ativa = (h) => (h === pagina || (pagina === "produto-detalhe.html" && h === "produtos.html")) ? ' aria-current="page"' : "";

  const header = document.getElementById("site-header");
  if (header) {
    header.outerHTML = `<header class="site-header"><div class="container nav">
      <a class="brand" href="index.html" aria-label="${NOME}, página inicial">
        <img class="brand-img" src="assets/images/logo.jpeg" alt="${NOME}">
        <span class="brand-fallback" hidden><b>L</b><span>LÓTUS BOUTIQUE</span></span>
      </a>
      <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">${ICON.menu}</button>
      <nav aria-label="Principal"><ul class="nav-links" id="menu">${links.map(([h,t]) => `<li><a href="${h}"${ativa(h)}>${t}</a></li>`).join("")}</ul></nav>
    </div></header>`;
  }
  
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML = `<footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div>
          <h3>${NOME}</h3>
          <p>${C.slogan}. Peças escolhidas com cuidado para renovar o teu estilo e elevar a tua confiança.</p>
          
          <p style="font-weight:600; margin: 1.5rem 0 0.7rem; color: #fff;">Siga-nos:</p>
          <div class="socials">
            <a href="${C.instagram}" target="_blank" rel="noopener" aria-label="Instagram da ${NOME}" class="social-instagram">${ICON.instagram}</a>
            <a href="${C.facebook}" target="_blank" rel="noopener" aria-label="Facebook da ${NOME}" class="social-facebook">${ICON.facebook}</a>
            <a href="${waLink("Olá! Gostaria de falar com a Lótus Boutique.")}" target="_blank" rel="noopener" aria-label="WhatsApp da ${NOME}" class="social-whatsapp">${ICON.whatsapp}</a>
          </div>
        </div>
        <div>
          <h3>Navegar</h3>
          <ul class="footer-links">${links.map(([h,t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h3>Contacto</h3>
          <ul class="footer-links">
            <li>${C.morada}</li>
            <li>${C.horario}</li>
            ${verificarHorario()}
            <li><a href="${waLink("Olá!")}" target="_blank" rel="noopener" style="display:inline-block; margin-top:0.5rem; color:var(--gold-l);">Falar no WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <p class="copy">&copy; ${new Date().getFullYear()} ${NOME}. Todos os direitos reservados.</p>
    </div></footer>`;
  }

  const fab = document.createElement("div");
  fab.className = "fab-wrap";
  fab.innerHTML = `<button class="fab fab-top" aria-label="Voltar ao topo">${ICON.arrowUp}</button>
    <a class="fab fab-wa" href="${waLink("Olá! Gostaria de mais informações sobre a Lótus Boutique.")}" target="_blank" rel="noopener" aria-label="Falar connosco no WhatsApp">${ICON.whatsapp}</a>`;
  document.body.appendChild(fab);
  const topo = fab.querySelector(".fab-top");
  topo.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  const onScroll = () => topo.classList.toggle("show", window.scrollY > 400);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const toggle = document.querySelector(".menu-toggle"), menu = document.getElementById("menu");
  if (toggle && menu) {
    const set = (open) => { menu.classList.toggle("open", open); toggle.setAttribute("aria-expanded", open); toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); toggle.innerHTML = open ? ICON.close : ICON.menu; };
    toggle.addEventListener("click", () => set(!menu.classList.contains("open")));
    menu.addEventListener("click", (e) => e.target.closest("a") && set(false));
    document.addEventListener("keydown", (e) => e.key === "Escape" && set(false));
  }

  const logo = document.querySelector(".brand-img");
  const logoFalhou = () => { if (!logo) return; logo.hidden = true; logo.nextElementSibling.hidden = false; };
  if (logo) { logo.addEventListener("error", logoFalhou); if (logo.complete && logo.naturalWidth === 0) logoFalhou(); }

  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function placeholder(nome) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
      <rect width="800" height="800" fill="#FAF7F2"/>
      <rect x="40" y="40" width="720" height="720" rx="24" fill="none" stroke="#C5A059" stroke-width="2"/>
      <text x="400" y="360" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="150" fill="#C5A059">L</text>
      <text x="400" y="450" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="34" fill="#1A1A2E">${esc(nome)}</text>
      <text x="400" y="500" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="20" letter-spacing="6" fill="#4A4A5E">LÓTUS BOUTIQUE</text>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  window.GH.placeholder = placeholder;
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName !== "IMG" || img.classList.contains("brand-img") || img.dataset.fb) return;
    img.dataset.fb = "1";
    img.src = placeholder(img.dataset.nome || img.alt || "Lótus Boutique");
  }, true);

  // Injetar dados de contacto na página de Contacto
  const listaContactos = document.getElementById("lista-contactos");
  if (listaContactos) {
    listaContactos.innerHTML = `
      <li><span data-icon="pin"></span><span>${C.morada}</span></li>
      <li><span data-icon="phone"></span><span>${TELEFONE}</span></li>
      <li><span data-icon="mail"></span><span>${C.email}</span></li>
      <li><span data-icon="clock"></span><span>${C.horario}</span></li>
    `;
    
    const btnWaContacto = document.getElementById("btn-wa-contacto");
    if (btnWaContacto) {
      btnWaContacto.href = waLink("Olá! Gostaria de falar com a Lótus Boutique.");
    }
  }

  // Formulário de contacto: valida e envia a mensagem por WhatsApp
  const form = document.getElementById("form-contacto");
  if (form) {
    const regras = { 
      nome: (v) => v.trim().length >= 2 || "Indica o teu nome.", 
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Indica um email válido.", 
      mensagem: (v) => v.trim().length >= 10 || "Escreve pelo menos 10 caracteres." 
    };
    
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      
      Object.keys(regras).forEach((c) => {
        const campo = form.elements[c];
        const r = regras[c](campo.value);
        form.querySelector(`[data-err="${c}"]`).textContent = r === true ? "" : r;
        campo.setAttribute("aria-invalid", r !== true);
        if (r !== true) ok = false;
      });
      
      if (!ok) return;
      
      const f = form.elements;
      const texto = `Olá! Sou ${f.nome.value.trim()} (${f.email.value.trim()}).\n\n${f.mensagem.value.trim()}`;
      const link = `https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`;
      
      window.location.href = link;
      
      document.getElementById("form-ok").textContent = "Obrigado! Abrimos o WhatsApp para enviares a tua mensagem.";
      form.reset();
    });
  }

  // Animação de entrada nas secções (reveal on scroll)
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach((el) => observer.observe(el));
  }

  // Por fim, hidratar todos os ícones
  hidratarIcones();
})();