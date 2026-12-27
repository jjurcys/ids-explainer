(() => {
  const measurementId = "G-N7Z1E1MT4D";
  const choiceKey = "facetline-analytics-choice";
  const panel = document.getElementById("analytics-consent");
  const error = panel.querySelector(".analytics-error");
  let started = false;

  function showStorageError() {
    console.error("Facetline could not access analytics preferences in local storage.");
    error.textContent = "Your choice could not be saved in this browser. Analytics is off; check your browser's storage settings.";
    error.hidden = false;
    panel.hidden = false;
  }

  function startAnalytics() {
    if (started) return;
    started = true;
    window[`ga-disable-${measurementId}`] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    const referrer = document.referrer ? new URL(document.referrer).origin : location.origin;
    const pageLocation = location.origin + location.pathname;
    gtag("set", { send_page_view: false, page_location: pageLocation, page_referrer: referrer });
    gtag("js", new Date());
    gtag("config", measurementId, {
      send_page_view: false,
      page_location: pageLocation,
      page_referrer: referrer,
      cookie_domain: "none",
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    gtag("event", "page_view", { page_location: pageLocation, page_referrer: referrer });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  }

  function stopAnalytics() {
    window[`ga-disable-${measurementId}`] = true;
    for (const name of ["_ga", `_ga_${measurementId.slice(2)}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    }
  }

  function saveChoice(choice) {
    if (choice === "rejected") stopAnalytics();
    try {
      localStorage.setItem(choiceKey, choice);
    } catch (storageError) {
      stopAnalytics();
      showStorageError();
      return;
    }
    panel.hidden = true;
    error.hidden = true;
    if (choice === "accepted") startAnalytics();
    else if (started) location.reload();
  }

  panel.querySelector("[data-analytics-accept]").addEventListener("click", () => saveChoice("accepted"));
  panel.querySelector("[data-analytics-reject]").addEventListener("click", () => saveChoice("rejected"));
  document.querySelector("[data-analytics-settings]").addEventListener("click", () => {
    panel.hidden = false;
    panel.querySelector("[data-analytics-accept]").focus();
  });
  window.addEventListener("storage", event => {
    if (event.key === choiceKey && event.newValue !== "accepted" && started) {
      stopAnalytics();
      location.reload();
    }
  });

  try {
    const choice = localStorage.getItem(choiceKey);
    if (choice === "accepted") startAnalytics();
    else if (choice !== "rejected") panel.hidden = false;
  } catch (storageError) {
    stopAnalytics();
    showStorageError();
  }
})();
