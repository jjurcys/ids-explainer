const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync(`${__dirname}/analytics.js`, "utf8");
const key = "facetline-analytics-choice";
const measurementId = "G-N7Z1E1MT4D";

function openPage(storage, pathname = "/") {
  const handlers = {};
  const error = { hidden: true };
  const accept = { addEventListener: (_, fn) => { handlers.accept = fn; }, focus() {} };
  const reject = { addEventListener: (_, fn) => { handlers.reject = fn; } };
  const panel = {
    hidden: true,
    querySelector: selector => ({
      ".analytics-error": error,
      "[data-analytics-accept]": accept,
      "[data-analytics-reject]": reject
    })[selector]
  };
  const scripts = [];
  const cookies = [];
  let reloads = 0;
  const location = { origin: "https://facetline.onrender.com", pathname, reload: () => { reloads++; } };
  const window = { addEventListener: (_, fn) => { handlers.storage = fn; } };
  const document = {
    referrer: "https://example.com/private?email=private@example.com",
    getElementById: () => panel,
    querySelector: () => ({ addEventListener: (_, fn) => { handlers.settings = fn; } }),
    createElement: () => ({}),
    head: { appendChild: script => scripts.push(script) },
    set cookie(value) { cookies.push(value); }
  };
  vm.runInNewContext(source, { window, document, localStorage: storage, location, URL, console });
  return { window, handlers, panel, error, scripts, cookies, reloads: () => reloads };
}

for (const file of ["index.html", "ids-ifc-troubleshooting.html", "why-ids-validators-disagree.html"]) {
  const html = fs.readFileSync(`${__dirname}/${file}`, "utf8");
  for (const marker of ["analytics.js", 'id="analytics-consent"', "data-analytics-settings", "data-analytics-accept", "data-analytics-reject"]) {
    assert.ok(html.includes(marker), `${file} lacks ${marker}`);
  }
}

const choices = new Map();
const storage = { getItem: key => choices.get(key), setItem: (key, value) => choices.set(key, value) };
let page = openPage(storage);
assert.equal(page.panel.hidden, false);
assert.equal(page.scripts.length, 0);
page.handlers.reject();
assert.equal(choices.get(key), "rejected");
assert.equal(page.panel.hidden, true);
assert.equal(page.scripts.length, 0);

page = openPage(storage, "/ids-ifc-troubleshooting.html");
assert.equal(page.panel.hidden, true);
assert.equal(page.scripts.length, 0);
page.handlers.settings();
assert.equal(page.panel.hidden, false);
page.handlers.accept();
assert.equal(choices.get(key), "accepted");
assert.equal(page.scripts.length, 1);
assert.equal(page.scripts[0].src, `https://www.googletagmanager.com/gtag/js?id=${measurementId}`);
assert.equal(page.scripts[0].referrerPolicy, "no-referrer");
const globalSettings = Array.from(page.window.dataLayer[0]);
assert.equal(globalSettings[1].send_page_view, false);
assert.equal(globalSettings[1].page_referrer, "https://example.com");
const config = Array.from(page.window.dataLayer[2]);
assert.equal(config[2].page_location, "https://facetline.onrender.com/ids-ifc-troubleshooting.html");
assert.equal(config[2].page_referrer, "https://example.com");
assert.equal(config[2].send_page_view, false);
assert.equal(config[2].allow_google_signals, false);
assert.equal(Array.from(page.window.dataLayer[3])[1], "page_view");
assert.equal(Array.from(page.window.dataLayer[3])[2].page_location, "https://facetline.onrender.com/ids-ifc-troubleshooting.html");
assert.equal(Array.from(page.window.dataLayer[3])[2].page_referrer, "https://example.com");

page = openPage(storage);
assert.equal(page.scripts.length, 1);
page.handlers.settings();
page.handlers.reject();
assert.equal(page.window[`ga-disable-${measurementId}`], true);
assert.equal(page.reloads(), 1);
assert.ok(page.cookies.some(cookie => cookie.startsWith("_ga=;")));
assert.ok(page.cookies.some(cookie => cookie.startsWith("_ga_N7Z1E1MT4D=;")));
assert.equal(openPage(storage).scripts.length, 0);

choices.set(key, "accepted");
page = openPage(storage);
page.handlers.storage({ key, newValue: "rejected" });
assert.equal(page.window[`ga-disable-${measurementId}`], true);
assert.equal(page.reloads(), 1);

const unavailable = { getItem() { throw new Error("storage blocked"); }, setItem() { throw new Error("storage blocked"); } };
page = openPage(unavailable);
assert.equal(page.panel.hidden, false);
assert.equal(page.error.hidden, false);
assert.equal(page.scripts.length, 0);
page.handlers.accept();
assert.equal(page.scripts.length, 0);
assert.equal(page.error.hidden, false);
console.log("Analytics consent and data minimization tests passed.");
