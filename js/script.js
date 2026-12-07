/**
 * CONTROLADOR PRINCIPAL DA INTERFACE
 * Reúne navegação, tema, animações, filtros, modal, FAQ, formulário e rolagem.
 *
 * Índice:
 * 01. Seletores e referências do DOM
 * 02. Menu responsivo
 * 03. Tema visual
 * 04. Animações de entrada
 * 05. Indicadores animados
 * 06. Busca e filtros de projetos
 * 07. Modal de projetos
 * 08. Perguntas frequentes
 * 09. Formulário de contato
 * 10. Eventos de rolagem e navegação ativa
 * 11. Efeito de brilho do cursor
 * 12. Atalho global de teclado
 */

/* -------------------------------------------------------------------------
   1. ATALHOS & SELEÇÃO DE ELEMENTOS
   ------------------------------------------------------------------------- */
/** Atalho para document.querySelector. */
const $ = (selector, scope = document) => scope.querySelector(selector);
/** Atalho para document.querySelectorAll (já convertido em array). */
const $$ = (selector, scope = document) => [
  ...scope.querySelectorAll(selector),
];
const backTop = $("#backTop");
const contactForm = $("#contactForm");
const cursorGlow = $(".cursor-glow");
const header = $("#header");
const menuToggle = $("#menuToggle");
const modal = $("#projectModal");
const modalTitle = $("#modalTitle");
const navMenu = $("#navMenu");
const themeToggle = $("#themeToggle");
const toast = $("#toast");
// Elemento que leva o visitante à seção Sobre.
const scrollDown = $(".scroll-down");
const aboutSection = $("#sobre");
/* -------------------------------------------------------------------------
   2. MENU MOBILE (TOGGLE)
   Abre/fecha o painel de navegação, anima o ícone (hambúrguer -> X),
   bloqueia o scroll do body e fecha ao clicar fora, no link ou com Esc.
   ------------------------------------------------------------------------- */
/**
 * Define o estado do menu mobile.
 * @param {boolean} open true para abrir, false para fechar.
 */
function setMenu(open) {
  if (!navMenu || !menuToggle) return;
  navMenu.classList.toggle("open", open);
  menuToggle.classList.toggle("active", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  document.body.classList.toggle("menu-open", open);
}
/** Verifica se o menu está aberto. */
const isMenuOpen = () => Boolean(navMenu?.classList.contains("open"));
menuToggle?.addEventListener("click", (event) => {
  event.stopPropagation();
  setMenu(!isMenuOpen());
});
// Fecha o menu após a seleção de uma seção.
$$(".nav-link").forEach((link) =>
  link.addEventListener("click", () => setMenu(false)),
);
// Fecha o menu quando o usuário clica fora dele.
document.addEventListener("click", (event) => {
  if (
    isMenuOpen() &&
    !navMenu.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    setMenu(false);
  }
});
// Garante que o menu mobile seja fechado ao voltar ao desktop.
window.addEventListener("resize", () => {
  if (window.innerWidth > 1024) setMenu(false);
});
/* -------------------------------------------------------------------------
   3. TEMA CLARO / ESCURO
   O tema escolhido fica salvo no localStorage.
   ------------------------------------------------------------------------- */
/**
 * Aplica o tema na página e atualiza o ícone do botão.
 * @param {"light"|"dark"} theme
 */
function applyTheme(theme) {
  const light = theme === "light";
  document.body.classList.toggle("light", light);
  if (themeToggle) {
    themeToggle.innerHTML = light
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  }
}
// O acesso ao armazenamento pode falhar em alguns modos de navegação
// (por exemplo, políticas restritivas para arquivos locais).
let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("theme") === "light" ? "light" : "dark";
} catch (error) {
  // Mantém o tema padrão sem interromper o restante da página.
}
applyTheme(savedTheme);
themeToggle?.addEventListener("click", () => {
  const theme = document.body.classList.contains("light") ? "dark" : "light";
  applyTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    // A alternância visual continua funcionando mesmo sem persistência.
  }
});
/* -------------------------------------------------------------------------
   4. ANIMAÇÕES DE ENTRADA (REVEAL)
   Adiciona a classe .show quando o elemento entra na viewport.
   ------------------------------------------------------------------------- */
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  $$(".reveal").forEach((element) => revealObserver.observe(element));
  // Só esconde elementos depois de confirmar que a animação está pronta.
  document.body.classList.add("reveal-ready");
} else {
  // Navegadores sem IntersectionObserver exibem todo o conteúdo normalmente.
  $$(".reveal").forEach((element) => element.classList.add("show"));
}
/* -------------------------------------------------------------------------
   5. CONTADORES DAS ESTATÍSTICAS
   Anima os números de 0 até o valor de data-count (uma única vez).
   ------------------------------------------------------------------------- */
const counters = $$(".stat strong");
let countersStarted = false;
/**
 * Anima um contador até o valor final.
 * @param {HTMLElement} counter
 */
function animateCounter(counter) {
  const target = Number(counter.dataset.count);
  const step = Math.ceil(target / 60);
  let value = 0;
  // update: atualiza a interface.
  const update = () => {
    value += step;
    if (value >= target) {
      counter.textContent = `${target}+`;
      return;
    }
    counter.textContent = value;
    requestAnimationFrame(update);
  };
  update();
}
if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      if (countersStarted || !entries.some((entry) => entry.isIntersecting))
        return;
      countersStarted = true;
      counters.forEach(animateCounter);
    },
    { threshold: 0.5 },
  );
  counters.forEach((counter) => counterObserver.observe(counter));
} else {
  counters.forEach((counter) => {
    counter.textContent = `${Number(counter.dataset.count) || 0}+`;
  });
}
/* -------------------------------------------------------------------------
   6. FILTRO DE PROJETOS
   ------------------------------------------------------------------------- */
const filterButtons = $$(".filters button");
const projectSearch = document.querySelector("#projectSearch");
let projects = $$(".projects-grid .project");
const projectsPagination = $("#projectsPagination");
const projectsPageCount = $("#projectsPageCount");
const projectsPrev = $("#projectsPrev");
const projectsNext = $("#projectsNext");
const PROJECTS_PER_PAGE = 4;
let activeProjectFilter = "all";
let currentProjectsPage = 0;

/** Filtra os projetos e pagina os resultados em grupos de quatro. */
const filterProjects = () => {
  projects = $$(".projects-grid .project");
  const query = projectSearch?.value.trim().toLocaleLowerCase("pt-BR") || "";
  const matchingProjects = projects.filter((project) => {
    const matchesCategory = activeProjectFilter === "all" || project.dataset.category === activeProjectFilter;
    const matchesSearch = !query || project.textContent.toLocaleLowerCase("pt-BR").includes(query);
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(matchingProjects.length / PROJECTS_PER_PAGE));
  currentProjectsPage = Math.min(currentProjectsPage, totalPages - 1);
  const start = currentProjectsPage * PROJECTS_PER_PAGE;
  const end = Math.min(start + PROJECTS_PER_PAGE, matchingProjects.length);
  const visibleProjects = new Set(matchingProjects.slice(start, end));

  projects.forEach((project) => {
    const visible = visibleProjects.has(project);
    project.hidden = !visible;
    if (visible) project.classList.add("show");
  });

  if (projectsPagination) {
    projectsPagination.hidden = matchingProjects.length <= PROJECTS_PER_PAGE;
    if (matchingProjects.length > PROJECTS_PER_PAGE) projectsPagination.classList.add("show");
  }

  if (projectsPageCount) {
    projectsPageCount.textContent = matchingProjects.length
      ? `${String(start + 1).padStart(2, "0")}–${String(end).padStart(2, "0")} de ${String(matchingProjects.length).padStart(2, "0")}`
      : "00 projetos";
  }

  if (projectsPrev) projectsPrev.disabled = currentProjectsPage === 0;
  if (projectsNext) projectsNext.disabled = currentProjectsPage >= totalPages - 1;
};

const changeProjectsPage = (direction) => {
  currentProjectsPage += direction;
  filterProjects();
};

projectsPrev?.addEventListener("click", () => changeProjectsPage(-1));
projectsNext?.addEventListener("click", () => changeProjectsPage(1));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeProjectFilter = button.dataset.filter;
    currentProjectsPage = 0;
    filterProjects();
  });
});

projectSearch?.addEventListener("input", () => {
  currentProjectsPage = 0;
  filterProjects();
});

// Estado inicial: quatro projetos por página.
filterProjects();
/* -------------------------------------------------------------------------
   7. MODAL DE PROJETO
   O conteúdo do modal é preenchido em js/modal.js.
   ------------------------------------------------------------------------- */
/** Fecha o modal de projeto. */
const closeModal = () => modal?.classList.remove("active");
document.addEventListener("click", (event) => {
  const button = event.target.closest(".view-project");
  if (!button) return;
  if (modalTitle) modalTitle.textContent = button.dataset.title || "Projeto";
  const description = $("#modalDescription");
  if (description) description.textContent = button.dataset.description || "";
  const tags = $(".modal-tags");
  if (tags) tags.innerHTML = (button.dataset.technologies || "").split(",").filter(Boolean).map(t => `<em>${t.replace(/[&<>"']/g, "")}</em>`).join("");
  modal?.classList.add("active");
});
document.addEventListener("portfolio:projects-rendered", () => {
  currentProjectsPage = 0;
  filterProjects();
});
$(".modal-close")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
/* -------------------------------------------------------------------------
   8. FAQ (ACCORDION)
   ------------------------------------------------------------------------- */
$$(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    $$(".faq-item").forEach((faq) => {
      if (faq !== item) faq.classList.remove("open");
    });
    item.classList.toggle("open");
  });
});
/* -------------------------------------------------------------------------
   9. FORMULÁRIO DE CONTATO — SUPABASE
   Insere as mensagens em public.portfolio_messages usando a chave pública
   configurada em admin/config.js. A política RLS permite INSERT anônimo.
   ------------------------------------------------------------------------- */
let contactToastTimeout;
let contactSupabaseClient = null;

/** Exibe feedback acessível sem alterar a estrutura visual do formulário. */
function showContactFeedback(message, type = "success") {
  if (!toast) return;

  window.clearTimeout(contactToastTimeout);
  toast.textContent = message;
  toast.classList.remove("success", "error");
  toast.classList.add(type, "active");
  contactToastTimeout = window.setTimeout(() => {
    toast.classList.remove("active", "success", "error");
  }, 4500);
}

/** Inicializa o cliente com a mesma configuração utilizada pelo painel admin. */
function getSupabaseClient() {
  const config = window.SUPABASE_CONFIG;

  if (!window.supabase?.createClient) {
    throw new Error("A biblioteca do Supabase não foi carregada.");
  }

  if (!config?.url || !config?.anonKey) {
    throw new Error("A configuração do Supabase está incompleta.");
  }

  if (!contactSupabaseClient) {
    contactSupabaseClient = window.supabase.createClient(config.url, config.anonKey);
  }

  return contactSupabaseClient;
}

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const button = contactForm.querySelector('button[type="submit"]');
  if (!button || button.disabled) return;

  const originalButtonHTML = button.innerHTML;
  const formData = new FormData(contactForm);
  const payload = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    subject: String(formData.get("subject") || "").trim(),
    message: String(formData.get("message") || "").trim(),
  };

  if (!payload.name || !payload.email || !payload.subject || !payload.message) {
    showContactFeedback("Preencha todos os campos antes de enviar.", "error");
    return;
  }

  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  button.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Enviando...';

  try {
    const supabaseClient = getSupabaseClient();
    const { error } = await supabaseClient
      .from("portfolio_messages")
      .insert(payload);

    if (error) throw error;

    contactForm.reset();
    showContactFeedback("Mensagem enviada com sucesso! Em breve entrarei em contato.", "success");
  } catch (error) {
    console.error("Erro ao salvar mensagem no Supabase:", error);
    showContactFeedback(
      "Não foi possível enviar sua mensagem agora. Tente novamente em instantes.",
      "error",
    );
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
    button.innerHTML = originalButtonHTML;
  }
});
/* -------------------------------------------------------------------------
   10. SCROLL: HEADER, BOTÃO VOLTAR AO TOPO, LINK ATIVO E SCROLL DOWN
   ------------------------------------------------------------------------- */
const sections = $$("section[id]");
window.addEventListener("scroll", () => {
  const position = window.scrollY; // Exibe o controle de retorno ao topo após a rolagem.
  backTop?.classList.toggle("show", position > 500); // Exibe o controle de retorno ao topo.
  // Reduz a logo ao descer e restaura o tamanho original ao voltar ao topo.
  header?.classList.toggle("scrolled", position > 40);
  if (header) {
    header.style.borderBottomColor =
      position > 20 ? "var(--border)" : "transparent";
  }
  // Mantém o link da navegação sincronizado com a seção visível.
  let current = "";
  sections.forEach((section) => {
    if (position >= section.offsetTop - 150) {
      current = section.id;
    }
  });
  $$(".nav-link").forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`,
    );
  });
});
// Scroll suave até a seção "Sobre mim", compensando o header fixo.
scrollDown?.addEventListener("click", (event) => {
  if (!aboutSection) return;
  event.preventDefault();
  const headerHeight = header?.offsetHeight ?? 0;
  const targetPosition =
    aboutSection.getBoundingClientRect().top +
    window.scrollY -
    headerHeight -
    20;
  window.scrollTo({
    top: Math.max(0, targetPosition),
    behavior: "smooth",
  });
});
// Exibe o controle de retorno ao topo após a rolagem.
backTop?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
/* -------------------------------------------------------------------------
   11. BRILHO QUE ACOMPANHA O CURSOR
   ------------------------------------------------------------------------- */
window.addEventListener("mousemove", (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});
/* -------------------------------------------------------------------------
   ATALHO GLOBAL: ESC FECHA MENU E MODAL
   ------------------------------------------------------------------------- */
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeModal();
  setMenu(false);
});
