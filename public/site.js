const STORAGE_KEY = "indonesianherbal_market";
const MARKETS = ["en", "ru", "ar"];
const MARKET_PATHS = {
  en: "/en/",
  ru: "/ru/",
  ar: "/ar/",
};

function storedMarket() {
  try {
    const market = localStorage.getItem(STORAGE_KEY);
    return MARKETS.includes(market) ? market : "";
  } catch {
    return "";
  }
}

function setMarket(market) {
  try {
    localStorage.setItem(STORAGE_KEY, market);
  } catch {
    // Storage can be unavailable in private browsing; keep the in-page state.
  }
  document.documentElement.dataset.market = market;
}

function setSelectedMarket(market) {
  document.querySelectorAll("[data-market-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.marketChoice === market));
  });
}

function setContinueEnabled(button, enabled) {
  if (!button) return;
  button.disabled = !enabled;
  button.setAttribute("aria-disabled", String(!enabled));
}

function openMarketGate(panel) {
  panel.setAttribute("data-gate-state", "open");
  panel.removeAttribute("data-collapsed");
  document.documentElement.dataset.marketGate = "open";
  window.setTimeout(() => {
    const firstChoice = panel.querySelector("[data-market-choice]");
    if (firstChoice) firstChoice.focus({ preventScroll: true });
  }, 0);
}

function closeMarketGate(panel) {
  panel.setAttribute("data-collapsed", "true");
  panel.setAttribute("data-gate-state", "closed");
  delete document.documentElement.dataset.marketGate;
}

document.addEventListener("DOMContentLoaded", () => {
  const panel = document.querySelector("[data-market-selector]");
  const continueButton = document.querySelector("[data-dismiss-selector]");
  const savedMarket = storedMarket();
  let pendingMarket = savedMarket;

  if (!panel) return;

  if (savedMarket) {
    setMarket(savedMarket);
    setSelectedMarket(savedMarket);
    setContinueEnabled(continueButton, true);
    closeMarketGate(panel);
  } else {
    setSelectedMarket("");
    setContinueEnabled(continueButton, false);
    openMarketGate(panel);
  }

  document.querySelectorAll("[data-market-choice]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      pendingMarket = button.dataset.marketChoice;
      setSelectedMarket(pendingMarket);
      setContinueEnabled(continueButton, true);
    });
  });

  if (continueButton) {
    continueButton.addEventListener("click", () => {
      if (!pendingMarket) return;

      setMarket(pendingMarket);
      closeMarketGate(panel);

      const targetPath = MARKET_PATHS[pendingMarket];
      const currentPath = window.location.pathname.endsWith("/") ? window.location.pathname : `${window.location.pathname}/`;

      if (targetPath && currentPath !== targetPath) {
        window.location.assign(targetPath);
      }
    });
  }
});
