
// ==========================================
// VOX POPULIS — CONFIGURAÇÕES DO SITE
// ==========================================

const LINKS = {
  discord: "https://discord.gg/r38MKpEkjY",
  tiktok: "https://www.tiktok.com/@voxpopuliss",

  // Adicionaremos estes endereços posteriormente.
  support: "",
  lenoraFM: "",
  lenoraJazz: ""
};


// ==========================================
// CONFIGURAÇÃO DOS LINKS EXTERNOS
// ==========================================

function setExternalLink(id, url) {
  const element = document.getElementById(id);

  if (!element) return;

  if (url && url.trim() !== "") {
    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    element.classList.remove("disabled-link");
  } else {
    element.removeAttribute("href");
    element.classList.add("disabled-link");
  }
}

function configureLinks() {
  setExternalLink("discordLink", LINKS.discord);
  setExternalLink("headerDiscordLink", LINKS.discord);
  setExternalLink("tiktokLink", LINKS.tiktok);
  setExternalLink("supportLink", LINKS.support);
  setExternalLink("fmLink", LINKS.lenoraFM);
  setExternalLink("jazzLink", LINKS.lenoraJazz);
}


// ==========================================
// ANO AUTOMÁTICO NO RODAPÉ
// ==========================================

function updateYear() {
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}


// ==========================================
// MENU DE NAVEGAÇÃO
// ==========================================

function configureMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (!menuToggle || !mainNav) return;

  function closeMenu() {
    menuToggle.classList.remove("active");
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function toggleMenu() {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  menuToggle.addEventListener("click", toggleMenu);

  // Fecha o menu ao selecionar uma seção.
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Fecha o menu ao clicar fora dele.
  document.addEventListener("click", event => {
    if (
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // Fecha o menu ao voltar para a versão desktop.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
      closeMenu();
    }
  });
}


// ==========================================
// ANIMAÇÕES DE ENTRADA DAS SEÇÕES
// ==========================================

function configureRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => {
      element.classList.add("visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  elements.forEach(element => {
    observer.observe(element);
  });
}


// ==========================================
// INICIALIZAÇÃO DO SITE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  configureLinks();
  updateYear();
  configureMenu();
  configureRevealAnimations();
});
