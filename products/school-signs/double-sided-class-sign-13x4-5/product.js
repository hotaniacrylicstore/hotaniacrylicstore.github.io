/* HOTANI ACRYLIC STORE — PRODUCT 8 */
(function () {
  const product = {
    id: "double-sided-class-sign-13x4-5",
    name: "Double-Sided Class Sign – 13 × 4.5 Inch",
    category: "school-signs",
    description: "A suspended double-sided acrylic sign designed to display classroom information from both directions. It is suitable for corridor or doorway locations where visibility from either side is useful. Size: 13 × 4.5 inches. Material: acrylic with embossed letters. Thickness: 3mm. Installation: screws / hanging bracket. Available colours: Blue, Green, Red, Yellow, Black, Orange and White.",
    price: 1100,
    offerPrice: 0,
    badge: "SCHOOL SIGNS",
    stock: 10,
    image: "products/school-signs/double-sided-class-sign-13x4-5/images/8.jpg",
    images: ["products/school-signs/double-sided-class-sign-13x4-5/images/8.jpg"],
    featured: false
  };

  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const index = window.HOTANI_PRODUCTS_DATA.products.findIndex(item => item.id === product.id);
  if (index >= 0) window.HOTANI_PRODUCTS_DATA.products[index] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
