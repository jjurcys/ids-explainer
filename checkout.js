// Use only a public, one-time Stripe Payment Link, never a secret key.
const paymentLink = "";
if (/^https:\/\/buy\.stripe\.com\/[a-zA-Z0-9_-]+$/.test(paymentLink)) {
    document.getElementById("checkout").href = paymentLink;
    document.getElementById("support").hidden = false;
}
