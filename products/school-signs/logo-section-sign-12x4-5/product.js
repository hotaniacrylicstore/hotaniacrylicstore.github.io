/* HOTANI ACRYLIC STORE — PRODUCT 6 */
(function () {
  const product = {
    id: "logo-section-sign-12x4-5",
    name: "Logo + Section Sign – 12 × 4.5 Inch",
    category: "school-signs",
    description: "A combined school-identity and classroom sign featuring the school logo, class name and section name. The information is organised into distinct areas for quick identification. Size: 12 × 4.5 inches. Material: acrylic with embossed letters. Thickness: 3mm. Installation: double tape, screws or spacers. Available colours: Blue, Green, Red, Yellow, Black, Orange and White.",
    price: 850,
    offerPrice: 0,
    badge: "SCHOOL SIGNS",
    stock: 10,
    image: "products/school-signs/logo-section-sign-12x4-5/images/6.jpg",
    images: ["products/school-signs/logo-section-sign-12x4-5/images/6.jpg"],
    featured: false
  };

  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const index = window.HOTANI_PRODUCTS_DATA.products.findIndex(item => item.id === product.id);
  if (index >= 0) window.HOTANI_PRODUCTS_DATA.products[index] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
