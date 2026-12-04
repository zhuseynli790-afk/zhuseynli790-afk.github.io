const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

if (menuToggle && primaryNavigation) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNavigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    primaryNavigation.classList.toggle("is-open", !isExpanded);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

document.querySelectorAll(".current-year").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

const rpgStats = Array.from(document.querySelectorAll(".rpg-stat"));
const rpgDetail = document.querySelector("#rpg-detail");
const rpgAvatar = document.querySelector(".rpg-avatar");

const rpgMessages = {
  creativity: "Creativity is listed as a personal interest. No performance score is claimed.",
  "problem-solving": "Problem-solving is reflected in the line-following robotics project.",
  teamwork: "Teamwork has not been described or scored in the provided personal information.",
  curiosity: "Curiosity is a stated personal strength: Zahra says she is curious about new things."
};

if (rpgStats.length > 0 && rpgDetail) {
  rpgStats.forEach((stat) => {
    stat.addEventListener("click", () => {
      rpgStats.forEach((candidate) => {
        const active = candidate === stat;
        candidate.classList.toggle("is-active", active);
        candidate.setAttribute("aria-pressed", String(active));
      });

      const statName = stat.dataset.stat;
      rpgDetail.textContent = rpgMessages[statName] || "No additional information is currently provided.";

      if (rpgAvatar) {
        rpgAvatar.classList.remove("is-scanning");
        void rpgAvatar.offsetWidth;
        rpgAvatar.classList.add("is-scanning");
      }
    });
  });
}

const brawlPickerButtons = Array.from(document.querySelectorAll("[data-brawl-select]"));
const brawlPreviewName = document.querySelector("#brawl-preview-name");
const brawlPreviewDescription = document.querySelector("#brawl-preview-description");
const brawlPreviewArt = document.querySelector("#brawl-preview-art");
const brawlSelectionStatus = document.querySelector("#brawl-selection-status");

if (brawlPickerButtons.length > 0 && brawlPreviewName && brawlPreviewDescription && brawlPreviewArt && brawlSelectionStatus) {
  brawlPickerButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".brawl-favourite-card");
      const name = card ? card.querySelector("h3") : null;
      const description = card ? card.querySelector(".brawl-favourite-copy > p:not(.brawl-card-label)") : null;
      const artwork = card ? card.querySelector(".brawl-favourite-art") : null;

      if (!name || !description || !artwork) {
        throw new Error("Brawler selection card is missing its name, description, or image placeholder.");
      }

      brawlPreviewName.textContent = name.textContent;
      brawlPreviewDescription.textContent = description.textContent;
      brawlPreviewArt.setAttribute("aria-label", artwork.getAttribute("aria-label") || "Brawler image placeholder");

      brawlPickerButtons.forEach((candidate) => {
        const selected = candidate === button;
        candidate.setAttribute("aria-pressed", String(selected));
      });

      brawlSelectionStatus.textContent = `${button.textContent} selected.`;
    });
  });
}