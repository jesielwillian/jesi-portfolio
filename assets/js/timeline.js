/**
 * INTERAÇÃO DA LINHA DO TEMPO
 * Cada experiência abre uma janela de detalhes; não há links externos.
 */
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("experienceModal");
  if (!modal) return;

  const experiences = [
    {
      index: "EXPERIÊNCIA 01",
      period: "2026 — ATUAL",
      eyebrow: "EXPERIÊNCIA ATUAL · INTERFACES E EXPERIÊNCIAS DIGITAIS",
      title: "Desenvolvedor Front-end",
      company: "Projetos independentes",
      description:
        "Atuação no desenvolvimento de interfaces modernas e responsivas, transformando conceitos e necessidades em experiências digitais funcionais. O trabalho envolve implementação de layouts, interações e componentes, com foco em usabilidade, acessibilidade e performance.",
      focus: [
        "Desenvolvimento de interfaces e páginas responsivas",
        "Criação de sites institucionais e landing pages",
        "Implementação de interações e componentes reutilizáveis",
        "Otimização de performance e experiência do usuário",
      ],
      skills: ["HTML5", "CSS3", "JavaScript", "UI Design", "Responsividade"],
    },
    {
      index: "EXPERIÊNCIA 02",
      period: "2024 — 2025",
      eyebrow: "EVOLUÇÃO TÉCNICA · LÓGICA E SISTEMAS WEB",
      title: "Desenvolvedor Back-end",
      company: "Projetos para Web",
      description:
        "Etapa dedicada ao desenvolvimento da estrutura interna de aplicações web, trabalhando com lógica de programação, processamento de dados e comunicação entre sistemas. O foco esteve na construção de funcionalidades, integração de APIs e gerenciamento de informações no servidor.",
      focus: [
        "Desenvolvimento da lógica e funcionalidades de aplicações",
        "Criação e integração de APIs e serviços web",
        "Gerenciamento e manipulação de dados",
        "Implementação de autenticação e regras de negócio",
      ],
      skills: ["Back-end", "PHP", "JavaScript", "APIs REST", "Banco de dados"],
    },
    {
      index: "EXPERIÊNCIA 03",
      period: "2023 — 2024",
      eyebrow: "PRIMEIROS PASSOS · DESENVOLVIMENTO WORDPRESS",
      title: "Desenvolvedor WordPress",
      company: "Freelancer",
      description:
        "Início da jornada profissional com criação e desenvolvimento de websites utilizando WordPress. Uma fase dedicada à construção de páginas, personalização de temas, configuração de plugins e adaptação de layouts para diferentes segmentos e necessidades.",
      focus: [
        "Criação de websites institucionais e comerciais",
        "Personalização de temas e plugins WordPress",
        "Desenvolvimento e configuração de páginas",
        "Adaptação de layouts para dispositivos móveis",
      ],
      skills: ["WordPress", "PHP", "Elementor", "HTML", "CSS"],
    },
  ];

  const fields = {
    index: document.getElementById("experienceModalIndex"),
    period: document.getElementById("experienceModalPeriod"),
    eyebrow: document.getElementById("experienceModalEyebrow"),
    title: document.getElementById("experienceModalTitle"),
    company: document.getElementById("experienceModalCompany"),
    description: document.getElementById("experienceModalDescription"),
    focus: document.getElementById("experienceModalFocus"),
    skills: document.getElementById("experienceModalSkills"),
    count: document.getElementById("experienceModalCount"),
  };

  let previousFocus = null;

  function openExperience(index, trigger) {
    const item = experiences[index];
    if (!item) return;
    previousFocus = trigger;
    fields.index.textContent = item.index;
    fields.period.textContent = item.period;
    fields.eyebrow.textContent = item.eyebrow;
    fields.title.textContent = item.title;
    fields.company.textContent = item.company;
    fields.description.textContent = item.description;
    fields.count.textContent = String(index + 1).padStart(2, "0") + " / 03";
    fields.focus.replaceChildren(
      ...item.focus.map((value) => {
        const li = document.createElement("li");
        li.textContent = value;
        return li;
      }),
    );
    fields.skills.replaceChildren(
      ...item.skills.map((value) => {
        const span = document.createElement("span");
        span.textContent = value;
        return span;
      }),
    );
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("experience-modal-active");
    modal.querySelector(".experience-modal-close").focus();
  }

  function closeExperience() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("experience-modal-active");
    if (previousFocus) previousFocus.focus();
  }

  document.querySelectorAll(".timeline-card").forEach((card, index) => {
    card
      .querySelectorAll(".timeline-arrow, .timeline-open")
      .forEach((button) => {
        button.addEventListener("click", () => openExperience(index, button));
      });
  });

  modal.querySelectorAll("[data-close-experience]").forEach((element) => {
    element.addEventListener("click", closeExperience);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open"))
      closeExperience();
  });
});
