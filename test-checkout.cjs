const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync(`${__dirname}/checkout.js`, "utf8");
const cases = [
  ["", false],
  ["https://buy.stripe.com/test_abc123", false],
  ["https://buy.stripe.com.example.org/abc123", false],
  ["https://buy.stripe.com/abc123?redirect=https://example.com", false],
  ["https://buy.stripe.com/abc123", true],
];
for (const [url, allowed] of cases) {
  const support = { hidden: true };
  const checkout = {};
  const script = source.replace(/const paymentLink = "[^"]*";/, `const paymentLink = ${JSON.stringify(url)};`);
  vm.runInNewContext(script, { document: { getElementById: id => ({ support, checkout })[id] } });
  assert.equal(!support.hidden, allowed, url);
  if (allowed) assert.equal(checkout.href, url);
}
console.log("Stripe checkout link validation passed.");
