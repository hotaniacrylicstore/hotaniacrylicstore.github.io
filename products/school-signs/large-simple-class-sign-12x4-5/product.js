/* HOTANI ACRYLIC STORE — PRODUCT 4 */
(function () {
  const product = {
    id: "large-simple-class-sign-12x4-5",
    name: "Large Simple Class Sign – 12 × 4.5 Inch",
    category: "school-signs",
    description: "A larger-format class sign with a simple class-name-only layout. The wider display area provides a clear, easy-to-read classroom identifier. Size: 12 × 4.5 inches. Material: acrylic with embossed letters. Thickness: 3mm. Installation: double tape, screws or spacers. Available colours: Blue, Green, Red, Yellow, Black, Orange and White.",
    price: 650,
    offerPrice: 0,
    badge: "SCHOOL SIGNS",
    stock: 10,
    image: "products/school-signs/large-simple-class-sign-12x4-5/images/4.jpg",
    images: ["products/school-signs/large-simple-class-sign-12x4-5/images/4.jpg"],
    featured: false
  };

  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const index = window.HOTANI_PRODUCTS_DATA.products.findIndex(item => item.id === product.id);
  if (index >= 0) window.HOTANI_PRODUCTS_DATA.products[index] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
