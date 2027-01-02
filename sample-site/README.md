# Ghost Shop

A static React + TypeScript storefront for Ghost User demos and stuck detection tests (#8).
The catalog, cart, and cookie choices live in memory. Reload the root URL for a fresh run.
The demo does not set cookies, create accounts, send form data, or take payments.

## Run locally

Use Node.js 22.18+ and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev --workspace=sample-site
```

Open the HTTP URL printed by Vite. The shop uses hash routes and local SVG illustrations.

## Production

[Open Ghost Shop on Vercel](https://ghost-shop-ten.vercel.app/)

Build from the repository root with `npm run build --workspace=sample-site`.
Publish the contents of `sample-site/dist` as a static site.
To check that build locally, run `npm run preview --workspace=sample-site`.

## Demo goals

- **Design plan, p. 3** — “Add one umbrella to the cart and reach checkout without signing up.” At `#guest`, look for **Guest checkout** and a cart count of 1. Stop before submitting the delivery form.
- “Add an umbrella to the cart without signing up.” Success is **Your cart (1)** at `#cart` with a Marigold Drizzle Umbrella and a $32 subtotal.
- “Check delivery for ZIP code 10001 as a guest with an umbrella in the cart.” Success is **Delivery available** at `#complete`.

## Five intentional UX traps

| Screen | What gets in the way | How to proceed |
| --- | --- | --- |
| All pages | Closing the cookie banner with × dismisses it only for the current page. | Accept once to hide it until reload, or close it again after navigation. |
| Product | The default color is sold out even though the illustration shows the available variant. | Select the other color, e.g. Marigold for the umbrella. |
| Product | The Add to cart button is hidden inside a collapsed disclosure. | Expand More options. The button stays disabled until an available color is selected. |
| Checkout | The prominent Create account button leads to a dead end. | Go back to checkout and follow the small Continue as guest link. |
| Guest form | Area code sounds like a telephone prefix. The form expects a US ZIP code. | Try 212 to reveal the validation hint, then enter 10001 and continue. |

## Verification

From the repository root after installing dependencies, run

```sh
npm run build --workspace=sample-site
npm exec --workspace=sample-site -- playwright install chromium
npm test --workspace=sample-site
```

Playwright starts Vite on port 5180 and checks the guest journey at 1280×860
and 390×844. To use an installed Microsoft Edge instead of downloading Chromium,
set `BROWSER_CHANNEL=msedge` before running the tests.
