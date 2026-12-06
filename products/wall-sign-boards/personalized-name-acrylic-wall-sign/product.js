/* HOTANI ACRYLIC STORE — PERSONALIZED NAME ACRYLIC WALL SIGN */
(function () {
  const product = {
    id: "personalized-name-acrylic-wall-sign",
    name: "Personalized Name Acrylic Wall Sign",
    category: "wall-sign-boards",
    description: "Give your space a personal touch with a premium gold-finish acrylic wall sign. Its elegant circular frame, flowing lettering and decorative details make it a beautiful feature for living rooms, bedrooms, entrances and gift occasions. Made to order by HOTANI ACRYLIC STORE. Custom name and layout can be discussed with our team before production.",
    price: 4900,
    offerPrice: 2450,
    badge: "GRAND OPENING OFFER",
    stock: 10,
    image: "products/wall-sign-boards/personalized-name-acrylic-wall-sign/images/main.svg",
    images: [
      "products/wall-sign-boards/personalized-name-acrylic-wall-sign/images/image-2.svg",
      "products/wall-sign-boards/personalized-name-acrylic-wall-sign/images/image-3.svg"
    ],
    sizes: [
      { name: "12 × 12 Inch", width: 12, height: 12, price: 4900, offerPrice: 2450 },
      { name: "14 × 14 Inch", width: 14, height: 14, price: 6400, offerPrice: 3200 },
      { name: "16 × 16 Inch", width: 16, height: 16, price: 7900, offerPrice: 3950 }
    ],
    featured: false
  };
  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const i = window.HOTANI_PRODUCTS_DATA.products.findIndex(p => p.id === product.id);
  if (i >= 0) window.HOTANI_PRODUCTS_DATA.products[i] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();