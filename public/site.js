const STORAGE_KEY = "indonesianherbal_market";

function suggestedMarket() {
  const language = (navigator.language || "").toLowerCase();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";

  if (language.startsWith("ru") || ["Asia/Almaty", "Asia/Bishkek", "Asia/Tashkent"].includes(timeZone)) {
    return "ru";
  }

  if (language.startsWith("ar") || ["Asia/Riyadh", "Asia/Dubai", "Asia/Qatar", "Asia/Kuwait"].includes(timeZone)) {
    return "ar";
  }

  return "en";
}

function setMarket(market) {
  localStorage.setItem(STORAGE_KEY, market);
  document.documentElement.dataset.market = market;
  document.querySelectorAll("[data-market-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.marketChoice === market));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const preferred = localStorage.getItem(STORAGE_KEY) || suggestedMarket();
  setMarket(preferred);

  document.querySelectorAll("[data-market-choice]").forEach((button) => {
    button.addEventListener("click", () => setMarket(button.dataset.marketChoice));
  });

  document.querySelectorAll("[data-dismiss-selector]").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.querySelector("[data-market-selector]");
      if (panel) panel.setAttribute("data-collapsed", "true");
    });
  });
});
