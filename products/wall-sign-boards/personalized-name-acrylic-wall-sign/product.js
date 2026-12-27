/* HOTANI ACRYLIC STORE — PERSONALIZED NAME ACRYLIC WALL SIGN */
(function () {
  const product = {
    id: "personalized-name-acrylic-wall-sign",
    name: "Personalized Name Acrylic Wall Sign",
    category: "wall-sign-boards",
    description: "Create a striking first impression with the Personalized Name Acrylic Wall Sign by HOTANI ACRYLIC STORE. This premium circular wall sign features a polished gold-mirror acrylic finish, elegant custom-style lettering and a decorative heart with flowing curves. Designed to add a personal touch to living rooms, bedrooms, entrances, offices, salons, studios and reception spaces. Its reflective finish catches the light beautifully, while the raised acrylic lettering gives the sign a refined, dimensional look. Ideal for home décor, business branding, housewarming gifts and special occasions. Made to order; contact our team to discuss the name and layout before production. Please confirm spelling and final artwork with our team before manufacturing.",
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
    featured: true
  };
  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const i = window.HOTANI_PRODUCTS_DATA.products.findIndex(p => p.id === product.id);
  if (i >= 0) window.HOTANI_PRODUCTS_DATA.products[i] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();