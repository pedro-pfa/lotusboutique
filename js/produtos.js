/* Lótus Boutique: catálogo, filtros e detalhes */
document.addEventListener("DOMContentLoaded", () => {
  const { ICON, waLink, preco } = window.GH;
  const $ = (s, r = document) => r.querySelector(s);
  const sem = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  
  // 1. Carregar os dados do ficheiro JS global
  const PRODUTOS = window.DADOS_PRODUTOS ? window.DADOS_PRODUTOS.produtos : [];
  
  if (!PRODUTOS.length) {
    console.error("Erro: Os produtos não foram carregados. Verifica se o data/produtos.js está a ser chamado no HTML.");
    return;
  }

  // Função auxiliar para gerar mensagem do WhatsApp baseada nas variantes
  const msgBase = (p) => {
    const cores = [...new Set(p.variantes.map(v => v.cor))].join(", ");
    const tamanhos = [...new Set(p.variantes.map(v => v.tamanho))].join(", ");
    return `Olá! Tenho interesse no produto: ${p.nome} (${preco(p.preco)}).\nOpções: ${cores} | ${tamanhos}\nAinda está disponível?`;
  };

    function cardHTML(p) {
    const url = `produto-detalhe.html?id=${p.id}`;
    
    const stockTotal = p.variantes.reduce((acc, v) => acc + v.stock, 0);
    
    // Selo de condição
    let badgeCondicao = "";
    if (p.condicao === "Novo") {
      badgeCondicao = `<span class="badge-condicao badge-novo">Novo</span>`;
    } else if (p.condicao === "Fardo") {
      badgeCondicao = `<span class="badge-condicao badge-fardo">Fardo</span>`;
    }
    
    // Selo de stock
    let badgeStock = "";
    if (stockTotal === 0) {
      badgeStock = `<span class="badge-stock badge-esgotado">Esgotado</span>`;
    } else if (stockTotal <= 3) {
      badgeStock = `<span class="badge-stock badge-ultimas">Últimas Unidades</span>`;
    }
    
    // Ícone de vídeo (Instagram ou Facebook) no cartão
    let videoIcon = "";
    if (p.video) {
      const isInsta = p.video.includes("instagram.com");
      const isFb = p.video.includes("facebook.com");
      if (isInsta) {
        videoIcon = `<a class="card-video-btn card-video-insta" href="${p.video}" target="_blank" rel="noopener" aria-label="Ver vídeo no Instagram" title="Ver no Instagram">${ICON.instagram}</a>`;
      } else if (isFb) {
        videoIcon = `<a class="card-video-btn card-video-fb" href="${p.video}" target="_blank" rel="noopener" aria-label="Ver vídeo no Facebook" title="Ver no Facebook">${ICON.facebook}</a>`;
      }
    }

    return `<article class="card">
      <a class="card-img" href="${url}" aria-label="Ver detalhes de ${p.nome}">
        ${badgeCondicao}
        ${badgeStock}
        <img src="${p.imagens[0]}" alt="${p.nome}" data-nome="${p.nome}" loading="lazy">
      </a>
      <div class="card-body">
        <p class="card-cat">${p.categoria}, ${p.genero}</p>
        <h3><a href="${url}">${p.nome}</a></h3>
        <p class="price">${preco(p.preco)}</p>
        <div class="card-actions">
          <a class="btn btn-wa btn-sm" href="${waLink(msgBase(p))}" target="_blank" rel="noopener" aria-label="Encomendar ${p.nome} pelo WhatsApp">
            ${ICON.whatsapp} Encomendar
          </a>
          ${videoIcon}
        </div>
      </div>
    </article>`;
  }
  // 2. Lógica do Slide da Home (Hero) — Imagens reais aleatórias
  const heroSlide = document.getElementById("hero-slide");
  if (heroSlide) {
    const todasImagens = PRODUTOS.filter(p => p.ativo && p.imagens && p.imagens.length).map(p => p.imagens[0]);
    const imagensSlide = [...todasImagens].sort(() => 0.5 - Math.random()).slice(0, 8);
    
    heroSlide.innerHTML = imagensSlide.map((src, i) => 
      `<img src="${src}" alt="Destaque Lótus Boutique" data-nome="Lótus Boutique" class="hero-slide-img ${i === 0 ? 'active' : ''}">`
    ).join("");
    
    const slides = heroSlide.querySelectorAll(".hero-slide-img");
    let indexSlide = 0;
    
    imagensSlide.forEach(src => { const img = new Image(); img.src = src; });
    
    setInterval(() => {
      slides[indexSlide].classList.remove("active");
      indexSlide = (indexSlide + 1) % slides.length;
      slides[indexSlide].classList.add("active");
    }, 3500);
  }

  // 3. Home: carrossel de destaques
  const track = $("#carrossel-track");
  if (track) {
    const destaques = PRODUTOS.filter(p => p.ativo).slice(0, 6);
    track.innerHTML = destaques.map(cardHTML).join("");
    const passo = () => track.clientWidth * 0.8;
    $("#car-prev").addEventListener("click", () => track.scrollBy({ left: -passo(), behavior: "smooth" }));
    $("#car-next").addEventListener("click", () => track.scrollBy({ left: passo(), behavior: "smooth" }));
  }

  // 4. Home: grelha de categorias (Dinâmica)
  const cats = $("#categorias-grid");
  if (cats) {
    const categoriasUnicas = [...new Set(PRODUTOS.filter(p => p.ativo).map(p => p.categoria))];
    
    cats.innerHTML = categoriasUnicas.map((c) => {
      const p = PRODUTOS.find((x) => x.categoria === c && x.ativo);
      if (!p) return "";
      
      return `<a class="cat-card" href="produtos.html?cat=${encodeURIComponent(c)}" aria-label="Ver ${c}">
        <img src="${p.imagens[0]}" alt="Categoria ${c}" data-nome="${c}" loading="lazy">
        <span>${c}</span>
      </a>`;
    }).join("");
  }

  // 5. Catálogo com pesquisa e filtros (Página Produtos)
  const grid = $("#grelha-produtos");
  if (grid) {
    const CATS = ["Todos", ...new Set(PRODUTOS.filter(p => p.ativo).map(p => p.categoria))]; 
    const GENS = ["Todas", ...new Set(PRODUTOS.filter(p => p.ativo).map(p => p.genero))];
    const CONDS = ["Todos", "Novo", "Fardo"];
    
    const params = new URLSearchParams(location.search);
    const inicial = params.get("cat");
    const queryInicial = params.get("q") || "";
    
    const estado = { 
      cat: CATS.includes(inicial) ? inicial : "Todos", 
      gen: "Todas", 
      cond: "Todos",
      q: sem(queryInicial) 
    };
    
    if (queryInicial && $("#busca")) {
      $("#busca").value = queryInicial;
    }

    const chips = (el, lista, chave) => {
      if(!el) return;
      el.innerHTML = lista.map((v) => `<button type="button" class="chip" aria-pressed="${estado[chave] === v}" data-v="${v}">${v}</button>`).join("");
      el.addEventListener("click", (e) => {
        const b = e.target.closest(".chip"); if (!b) return;
        estado[chave] = b.dataset.v;
        el.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
        render();
      });
    };
    
    chips($("#chips-cat"), CATS, "cat");
    chips($("#chips-gen"), GENS, "gen");
    chips($("#chips-cond"), CONDS, "cond");
    $("#busca").addEventListener("input", (e) => { estado.q = sem(e.target.value.trim()); render(); });

    function render() {
      const lista = PRODUTOS.filter((p) => 
        p.ativo && 
        (estado.cat === "Todos" || p.categoria === estado.cat) && 
        (estado.gen === "Todas" || p.genero === estado.gen) && 
        (estado.cond === "Todos" || p.condicao === estado.cond) &&
        sem(p.nome).includes(estado.q)
      );
      $("#contagem").textContent = `${lista.length} ${lista.length === 1 ? "produto encontrado" : "produtos encontrados"}`;
      grid.innerHTML = lista.length ? lista.map(cardHTML).join("") : `<p class="empty" style="grid-column: 1/-1;">Nenhum produto corresponde à tua pesquisa.</p>`;
    }
    render();
  }

  // 6. Página de Detalhe do Produto
  const det = $("#detalhe");
  if (det) {
    const id = Number(new URLSearchParams(location.search).get("id"));
    const p = PRODUTOS.find((x) => x.id === id);
    
    if (!p) {
      det.innerHTML = `<div class="empty"><h1>Produto não encontrado</h1><p>Este produto não existe ou foi removido.</p><a class="btn btn-gold" href="produtos.html">Ver todos os produtos</a></div>`;
    } else {
      document.title = `${p.nome} | Lótus Boutique`;
      const meta = $('meta[name="description"]'); if (meta) meta.content = p.descricao;
      
      const coresUnicas = [...new Set(p.variantes.map(v => v.cor))];
      const tamanhosUnicos = [...new Set(p.variantes.map(v => v.tamanho))];
      
      const sel = { img: 0, cor: coresUnicas[0], tam: tamanhosUnicos[0] };
      
      det.innerHTML = `
        <div class="gallery">
          <div class="gallery-main"><img id="gal-main" alt="${p.nome}" data-nome="${p.nome}"></div>
          <div class="gallery-thumbs" id="gal-thumbs"></div>
        </div>
        <div class="detail-info">
          <p class="card-cat">${p.categoria}, ${p.genero}</p>
          <h1>${p.nome}</h1>
          <p class="price">${preco(p.preco)}</p>
          <p>${p.descricao}</p>
          
          <fieldset class="opt">
            <legend>Cor: <span id="cor-sel"></span></legend>
            <div class="swatches" role="radiogroup" aria-label="Escolher cor">
              ${coresUnicas.map((c) => {
                const corHex = p.variantes.find(v => v.cor === c)?.corHex || "#D9C7A7";
                return `<button type="button" class="swatch" role="radio" data-v="${c}" aria-label="${c}" title="${c}" style="background:${corHex}"></button>`;
              }).join("")}
            </div>
          </fieldset>
          
          <fieldset class="opt">
            <legend>Tamanho: <span id="tam-sel"></span></legend>
            <div class="sizes" role="radiogroup" aria-label="Escolher tamanho">
              ${tamanhosUnicos.map((t) => `<button type="button" class="size" role="radio" data-v="${t}">${t}</button>`).join("")}
            </div>
          </fieldset>
          
          <p id="stock-info" style="margin: 0.5rem 0 1rem; font-size: 0.95rem;"></p>
          
          ${p.video ? `<a href="${p.video}" target="_blank" rel="noopener" class="btn btn-outline" style="margin-right: 0.6rem; margin-bottom: 0.8rem;">Ver como fica</a>` : ""}
          
          <a id="btn-enc" class="btn btn-wa" target="_blank" rel="noopener" aria-label="Encomendar ${p.nome} pelo WhatsApp">
            ${ICON.whatsapp} Encomendar pelo WhatsApp
          </a>
        </div>`;
        
      const thumbs = $("#gal-thumbs");
      const galeria = () => {
        $("#gal-main").src = p.imagens[sel.img];
        $("#gal-main").removeAttribute("data-fb");
        thumbs.innerHTML = p.imagens.map((src, i) => 
          i === sel.img ? "" : `<button type="button" class="thumb" data-i="${i}" aria-label="Ver imagem ${i + 1} de ${p.nome}"><img src="${src}" alt="${p.nome}, imagem ${i + 1}" data-nome="${p.nome}"></button>`
        ).join("");
      };
      
      const opcoes = () => {
        $("#cor-sel").textContent = sel.cor; 
        $("#tam-sel").textContent = sel.tam;
        
        det.querySelectorAll(".swatch").forEach((b) => b.setAttribute("aria-checked", b.dataset.v === sel.cor));
        det.querySelectorAll(".size").forEach((b) => b.setAttribute("aria-checked", b.dataset.v === sel.tam));
        
        const varianteAtual = p.variantes.find(v => v.cor === sel.cor && v.tamanho === sel.tam);
        const stockDisponivel = varianteAtual ? varianteAtual.stock : 0;
        
        const stockEl = document.getElementById("stock-info");
        if (stockEl) {
          if (stockDisponivel === 0) {
            stockEl.innerHTML = `<span style="color: #c62828; font-weight: 600;">🔴 Esgotado nesta opção</span>`;
          } else if (stockDisponivel <= 2) {
            stockEl.innerHTML = `<span style="color: #d32f2f; font-weight: 600;">🔴 Stock: ${stockDisponivel} ${stockDisponivel === 1 ? 'unidade' : 'unidades'} — Últimas!</span>`;
          } else if (stockDisponivel <= 4) {
            stockEl.innerHTML = `<span style="color: #ef6c00; font-weight: 600;">🟠 Stock: ${stockDisponivel} unidades — Stock baixo</span>`;
          } else {
            stockEl.innerHTML = `<span style="color: #2e7d32; font-weight: 600;">🟢 Stock: ${stockDisponivel} unidades disponíveis</span>`;
          }
        }
        
        const btnEnc = $("#btn-enc");
        if (stockDisponivel > 0) {
          btnEnc.href = waLink(`Olá! Tenho interesse no produto: ${p.nome} (${preco(p.preco)}). Cor: ${sel.cor}. Tamanho: ${sel.tam}. Ainda está disponível?`);
          btnEnc.style.opacity = "1";
          btnEnc.innerHTML = `${ICON.whatsapp} Encomendar pelo WhatsApp`;
        } else {
          btnEnc.removeAttribute("href");
          btnEnc.style.opacity = "0.5";
          btnEnc.innerHTML = `Esgotado nesta opção`;
        }
      };
      
      thumbs.addEventListener("click", (e) => { 
        const b = e.target.closest(".thumb"); 
        if (b) { sel.img = Number(b.dataset.i); galeria(); } 
      });
      
      det.addEventListener("click", (e) => {
        const c = e.target.closest(".swatch"), t = e.target.closest(".size");
        if (c) sel.cor = c.dataset.v; 
        if (t) sel.tam = t.dataset.v;
        if (c || t) opcoes();
      });
      
      galeria(); 
      opcoes();
    }
  }
});