/* HOTANI ACRYLIC STORE — ACRYLIC LETTER STAINLESS STEEL SIGN BOARD */
(function () {
  const product = {
    id: "acrylic-letter-stainless-steel-sign-board",
    name: "Acrylic Letter Stainless Steel Sign Board",
    category: "wall-sign-boards",
    description: "Give your business a premium, professional identity with the Acrylic Letter Stainless Steel Sign Board by HOTANI ACRYLIC STORE. This made-to-order signage combines raised acrylic lettering with a durable stainless-steel finish to create a clean, dimensional look that stands out on shop fronts, offices, reception areas, showrooms and commercial buildings. The polished letter faces offer an elegant appearance, while the raised construction creates natural depth and defined shadows. Suitable for business names, logos and custom wording, with layout and finish prepared to suit your space. Pricing is calculated by total sign area at Rs. 2,650 per square foot. Share your required text, logo and installation measurements with our team so the final artwork, material finish and dimensions can be confirmed before production.",
    price: 2650,
    offerPrice: 2650,
    badge: "CUSTOM MADE",
    stock: 10,
    image: "products/Wall Sign Board/Acrylic Letter Stainless Steel Sign Board/images/main.jpg",
    images: [
      "products/Wall Sign Board/Acrylic Letter Stainless Steel Sign Board/images/image-2.jpg",
      "products/Wall Sign Board/Acrylic Letter Stainless Steel Sign Board/images/image-3.jpg"
    ],
    customSize: true,
    customSizeSettings: {
      enabled: true,
      unit: "feet",
      minimumWidth: 1,
      minimumHeight: 1,
      pricePerSquareFoot: 2650
    },
    sizes: [
      { name: "1 × 1 Feet", width: 1, height: 1, unit: "feet", price: 2650, offerPrice: 2650 },
      { name: "2 × 1 Feet", width: 2, height: 1, unit: "feet", price: 5300, offerPrice: 5300 },
      { name: "2 × 2 Feet", width: 2, height: 2, unit: "feet", price: 10600, offerPrice: 10600 }
    ],
    featured: true
  };
  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const i = window.HOTANI_PRODUCTS_DATA.products.findIndex(p => p.id === product.id);
  if (i >= 0) window.HOTANI_PRODUCTS_DATA.products[i] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
