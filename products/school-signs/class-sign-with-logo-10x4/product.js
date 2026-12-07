/* HOTANI ACRYLIC STORE — PRODUCT 2 */
(function () {
  const product = {
    id: "class-sign-with-logo-10x4",
    name: "Class Sign with School Logo – 10 × 4 Inch",
    category: "school-signs",
    description: "A branded classroom sign combining the school logo with the class name. The logo area and class wording are arranged together on one 3mm acrylic sign for a coordinated school identity. Size: 10 × 4 inches. Material: acrylic with embossed letters. Thickness: 3mm. Installation: double tape or screws. Available colours: Blue, Green, Red, Yellow, Black, Orange and White.",
    price: 550,
    offerPrice: 0,
    badge: "SCHOOL SIGNS",
    stock: 10,
    image: "products/school-signs/class-sign-with-logo-10x4/images/2.jpg",
    images: ["products/school-signs/class-sign-with-logo-10x4/images/2.jpg"],
    featured: false
  };

  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const index = window.HOTANI_PRODUCTS_DATA.products.findIndex(item => item.id === product.id);
  if (index >= 0) window.HOTANI_PRODUCTS_DATA.products[index] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
