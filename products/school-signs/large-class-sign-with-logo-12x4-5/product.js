/* HOTANI ACRYLIC STORE — PRODUCT 5 */
(function () {
  const product = {
    id: "large-class-sign-with-logo-12x4-5",
    name: "Large Class Sign with School Logo – 12 × 4.5 Inch",
    category: "school-signs",
    description: "A larger acrylic classroom sign featuring the school logo alongside the class name. It provides additional space for school branding while keeping the classroom label prominent. Size: 12 × 4.5 inches. Material: acrylic with embossed letters. Thickness: 3mm. Installation: double tape, screws or spacers. Available colours: Blue, Green, Red, Yellow, Black, Orange and White.",
    price: 750,
    offerPrice: 0,
    badge: "SCHOOL SIGNS",
    stock: 10,
    image: "products/school-signs/large-class-sign-with-logo-12x4-5/images/5.jpg",
    images: ["products/school-signs/large-class-sign-with-logo-12x4-5/images/5.jpg"],
    featured: false
  };

  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const index = window.HOTANI_PRODUCTS_DATA.products.findIndex(item => item.id === product.id);
  if (index >= 0) window.HOTANI_PRODUCTS_DATA.products[index] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
