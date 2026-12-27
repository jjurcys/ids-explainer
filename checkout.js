// Public live Payment Link for an optional one-time contribution, not a licence.
const paymentLink = "https://buy.stripe.com/bJe9AT02I0mv4i21KIdjO00";
if (/^https:\/\/buy\.stripe\.com\/(?!test_)[a-zA-Z0-9_-]+$/.test(paymentLink)) {
    document.getElementById("checkout").href = paymentLink;
    document.getElementById("support").hidden = false;
}
