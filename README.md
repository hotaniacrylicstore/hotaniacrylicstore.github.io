# HOTANI ACRYLIC STORE
Static e-commerce site for GitHub Pages (no build step). Acrylic and wood wall art, clocks, mirrors, plates and signs.

## Structure
```
index.html          Home page
pages/              All other pages (shop, product, cart, checkout, policies)
assets/css/         style.css (base) + theme.css (professional theme layer)
assets/js/          storefront.js (store logic), enhance.js (animations), meta-events.js, script.js
data/               products.js (categories, offer settings), product-reviews.js
sections/           Reusable page sections (header, footer, hero, categories, cart ...)
products/<category>/<product>/   product.js + images/
images/             banners, logo, categories, icons (images/unused = files not used by the site)
```

## Add a product
1. Copy an existing folder in `products/<category>/`, rename it, replace `images/` and edit `product.js` (name, price, offerPrice, sizes, stock).
2. Commit and push; GitHub Pages updates in a minute.

## Change the look
Edit colours and spacing at the top of `assets/css/theme.css` (`:root` variables).

## Deploy
Upload the whole folder to a GitHub repo, then Settings > Pages > Deploy from branch (main, root).
