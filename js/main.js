/* Lótus Boutique: Header, Footer, Menu, Horário, Botões Flutuantes */
(function () {
  const C = window.CONFIG;
  const WHATS = C.whatsapp;
  const NOME = C.nome;
  const TELEFONE = C.telefone || "+244 935 026 167";

  const S = (d, extra = "") => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const ICON = {
    whatsapp: S('<path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2z"/><path d="M8.7 7.9c.3-.5.6-.5.9-.1l.9 1.3c.2.3.1.6-.1.8l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.3-.3.6-.3.9-.1l1.3.9c.4.3.3.7-.1 1.1-.6.7-1.5.9-2.4.6-2.4-.9-4.3-2.8-5-5.1-.2-.7 0-1.4.7-2.1z" fill="currentColor" stroke="none"/>'),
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
    instagram: S('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/>'),
    facebook: S('<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>'),
    
    sparkles: S('<path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/>'),
    check: S('<path d="M20 6L9 17l-5-5"/>'),
    heart: S('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/>'),


  };
  
  const waLink = (msg) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
  const preco = (n) => n.toLocaleString("pt-AO") + " Kz";
  window.GH = { WHATS, NOME, ICON, waLink, preco };

  // Função para verificar se a loja está aberta
  function verificarHorario() {
    const agora = new Date();
    const dia = agora.getDay(); // 0 = Domingo, 1 = Segunda ... 6 = Sábado
    const hora = agora.getHours();
    
    if (dia === 0 || hora < C.horaAbertura || hora >= C.horaFecho) {
      return `<span style="display:inline-block; background:#ffebee; color:#c62828; padding:0.3rem 0.8rem; border-radius:999px; font-size:0.8rem; font-weight:600; margin-top:0.5rem;">🔴 Loja fechada. Abre às 9h.</span>`;
    }
    return `<span style="display:inline-block; background:#e8f5e9; color:#2e7d32; padding:0.3rem 0.8rem; border-radius:999px; font-size:0.8rem; font-weight:600; margin-top:0.5rem;">🟢 Loja aberta agora</span>`;
  }

  const hidratarIcones = (root = document) => root.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = ICON[el.dataset.icon] || ""; });

  // Header e Footer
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
          <div class="socials" style="margin-top:1rem">
            <a href="${C.instagram}" target="_blank" rel="noopener" aria-label="Instagram da ${NOME}">${ICON.instagram}</a>
            <a href="#" target="_blank" rel="noopener" aria-label="Facebook da ${NOME}">${ICON.facebook}</a>
            <a href="${waLink("Olá! Gostaria de falar com a Lótus Boutique.")}" target="_blank" rel="noopener" aria-label="WhatsApp da ${NOME}">${ICON.whatsapp}</a>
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

  // Botões flutuantes
  const fab = document.createElement("div");
  fab.className = "fab-wrap";
  fab.innerHTML = `<button class="fab fab-top" aria-label="Voltar ao topo">${ICON.arrowUp}</button>
    <a class="fab fab-wa" href="${waLink("Olá! Gostaria de mais informações sobre a Lótus Boutique.")}" target="_blank" rel="noopener" aria-label="Falar connosco no WhatsApp">${ICON.whatsapp}</a>`;
  document.body.appendChild(fab);
  const topo = fab.querySelector(".fab-top");
  topo.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  const onScroll = () => topo.classList.toggle("show", window.scrollY > 400);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Menu mobile
  const toggle = document.querySelector(".menu-toggle"), menu = document.getElementById("menu");
  if (toggle && menu) {
    const set = (open) => { menu.classList.toggle("open", open); toggle.setAttribute("aria-expanded", open); toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); toggle.innerHTML = open ? ICON.close : ICON.menu; };
    toggle.addEventListener("click", () => set(!menu.classList.contains("open")));
    menu.addEventListener("click", (e) => e.target.closest("a") && set(false));
    document.addEventListener("keydown", (e) => e.key === "Escape" && set(false));
  }

  // Fallback do logo
  const logo = document.querySelector(".brand-img");
  const logoFalhou = () => { if (!logo) return; logo.hidden = true; logo.nextElementSibling.hidden = false; };
  if (logo) { logo.addEventListener("error", logoFalhou); if (logo.complete && logo.naturalWidth === 0) logoFalhou(); }

  // Fallback de imagens: placeholder SVG elegante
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
      
      // Validar os campos
      Object.keys(regras).forEach((c) => {
        const campo = form.elements[c];
        const r = regras[c](campo.value);
        form.querySelector(`[data-err="${c}"]`).textContent = r === true ? "" : r;
        campo.setAttribute("aria-invalid", r !== true);
        if (r !== true) ok = false;
      });
      
      if (!ok) return;
      
      // Preparar a mensagem
      const f = form.elements;
      const texto = `Olá! Sou ${f.nome.value.trim()} (${f.email.value.trim()}).\n\n${f.mensagem.value.trim()}`;
      const link = `https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`;
      
      // Abrir o WhatsApp usando a localização
      window.location.href = link;
      
      // Mostrar a mensagem de sucesso
      document.getElementById("form-ok").textContent = "Obrigado! Abrimos o WhatsApp para enviares a tua mensagem.";
      form.reset();
    });
  }

  // Por fim, hidratar todos os ícones (incluindo os que acabámos de injetar)
  hidratarIcones();
})();