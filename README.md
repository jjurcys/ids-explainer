# Facetline website

[Facetline](https://facetline.onrender.com/) helps investigate IDS failures in
exported IFC models. It uses IfcTester to produce local HTML and JSON reports
and compare compatible exports.

- [Explore Facetline](https://facetline.onrender.com/)
- [Download the free IDS Explainer package](https://github.com/jjurcys/ids-explainer/releases/tag/v0.1.0-beta)
- [Read the IDS/IFC troubleshooting guide](https://facetline.onrender.com/ids-ifc-troubleshooting.html)
- [Compare differing IDS validator results](https://facetline.onrender.com/why-ids-validators-disagree.html)
- [Share feedback](https://github.com/jjurcys/ids-explainer/issues)

The downloadable package retains its original name and includes setup
instructions. The Revit 2025 integration has **not been tested inside Revit**.
There are no automatic fixes or verified Revit parameter mappings, and the
checker is not certified. Use a disposable project and verify element IDs.

## Website maintenance

The site is static. The GitHub repository root is the Render publish directory.
After a push to `main`, Render deploys the latest version automatically.

## Stripe contribution

The download is free and does not have a paid licence. The contribution link
in `checkout.js` points to a live, optional **one-time** contribution checkout
where customers choose their amount (€1 minimum, €5 suggested). To change it,
replace `paymentLink` with the new public `https://buy.stripe.com/...` URL,
commit and push. Never put an API secret or restricted key in website files.
The contribution section is hidden if the link is empty, a test link, or not
an exact Stripe Payment Link URL. After deploying, open the link and verify
the Stripe checkout shows the correct amount and merchant. For sandbox tests,
use the test link directly; never publish it as the live checkout.

This is not a subscription or a product checkout and does not provide
licensing, tax handling decisions or automatic delivery. Do not use this link
to sell Pro; a separately tested checkout and entitlement flow is required.

## Preview

```sh
python3 -m http.server 8765
```

Open `http://localhost:8765/`. Links to the release and feedback open GitHub.
The Revit integration remains unverified inside Revit. Run `node test-checkout.cjs`
to verify checkout link validation.

## Traffic analytics

The Facetline Google Analytics 4 property uses web stream `G-N7Z1E1MT4D`.
Open Google Analytics, select **Facetline**, then use Realtime and Reports to
monitor visitors and traffic sources. Reports omit people who decline consent
or block analytics and may take time to populate.

All pages ask before loading Google's tag. Visitors can change their choice
using **Analytics choices** in the footer; the choice is stored in local
storage. On withdrawal, Facetline disables the tag, removes its analytics
cookies and reloads the page. Enhanced measurement and advertising signals
are disabled. Page URLs omit query strings and fragments, and referrers are
reduced to origins; campaign query parameters are therefore not recorded.
Google receives usage information, device information and IP addresses when
analytics is allowed. Do not send model or report data as analytics events.

Run `node test-analytics.cjs` and test each page in a browser: verify no
Google requests before consent or after rejection, allow analytics, navigate
between pages, then use the footer to reject and verify tracking stops.

## Search visibility

The canonical URL, social metadata, structured data, `robots.txt` and
`sitemap.xml` use `https://facetline.onrender.com/`. If the public domain
changes, update all of them together. Submit the sitemap in Google Search
Console after verifying ownership, and monitor indexing and search queries
there. A sitemap or structured data does not guarantee indexing or rankings.
Keep search descriptions consistent with the software's documented
capabilities and limitations.
