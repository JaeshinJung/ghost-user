# Ghost Shop

A static React + TypeScript storefront for Ghost User demos and stuck detection tests (#8).
The catalog, cart, and cookie choices live in memory. Reload the root URL for a fresh run.
The demo does not set cookies, create accounts, send form data, or take payments.

## Run locally

For an offline preview, double-click `sample-site/index.html` after building once.
It opens `dist/index.html` without a server. Keep the `dist/assets` folder alongside
the built HTML. Run `pnpm build` again after source changes to update the preview.

Use Node.js 24 and pnpm 11. From the repository root, run

```sh
cd sample-site
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite. The site uses hash routes and local SVG illustrations.
For Vercel, use `sample-site` as the root directory, `pnpm build` as the build command,
and `dist` as the output directory.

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

From `sample-site`, run

```sh
pnpm build
pnpm exec playwright install chromium
pnpm test
```

Playwright starts Vite on port 5180 and checks the guest journey at 1280×860
and 390×844. To use an installed Microsoft Edge instead of downloading Chromium,
set `BROWSER_CHANNEL=msedge` before running the tests.
