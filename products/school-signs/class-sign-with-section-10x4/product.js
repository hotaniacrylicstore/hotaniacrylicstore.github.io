/* HOTANI ACRYLIC STORE — PRODUCT 3 */
(function () {
  const product = {
    id: "class-sign-with-section-10x4",
    name: "Class Sign with Section – 10 × 4 Inch",
    category: "school-signs",
    description: "A classroom sign showing both the class name and its section name. The separate section area helps students and visitors identify the correct class or group quickly. Size: 10 × 4 inches. Material: acrylic with embossed letters. Thickness: 3mm. Installation: double tape or screws. Available colours: Blue, Green, Red, Yellow, Black, Orange and White.",
    price: 600,
    offerPrice: 0,
    badge: "SCHOOL SIGNS",
    stock: 10,
    image: "products/school-signs/class-sign-with-section-10x4/images/3.jpg",
    images: ["products/school-signs/class-sign-with-section-10x4/images/3.jpg"],
    featured: false
  };

  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const index = window.HOTANI_PRODUCTS_DATA.products.findIndex(item => item.id === product.id);
  if (index >= 0) window.HOTANI_PRODUCTS_DATA.products[index] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
