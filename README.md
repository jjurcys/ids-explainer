# Facetline website

Facetline is the website for the free IDS Explainer beta. The downloadable
package retains its original name and includes its setup instructions.

The site is static. The GitHub repository root is the Render publish directory.
After a push to `main`, Render deploys the latest version automatically.

## Optional Stripe contribution

The beta is free and does not have a paid licence. To offer a voluntary
**one-time contribution**, create a Stripe Payment Link for that purpose. Set
`paymentLink` in `checkout.js` to its public `https://buy.stripe.com/...` URL,
commit and push. Never put an API secret or restricted key in website files.
The contribution section is hidden if the link is empty or not an exact Stripe
Payment Link URL. After deploying, open the link and verify the Stripe checkout
shows the correct amount and merchant before announcing it.

This is not a subscription or a product checkout and does not provide
licensing, tax handling decisions or automatic delivery. Do not use this link
to sell Pro; a separately tested checkout and entitlement flow is required.

## Preview

```sh
python3 -m http.server 8765
```

Open `http://localhost:8765/`. Links to the release and feedback open GitHub.
The beta's Revit integration remains unverified inside Revit.
