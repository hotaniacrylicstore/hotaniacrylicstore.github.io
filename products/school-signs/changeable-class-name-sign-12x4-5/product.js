/* HOTANI ACRYLIC STORE — PRODUCT 7 */
(function () {
  const product = {
    id: "changeable-class-name-sign-12x4-5",
    name: "Changeable Class Name Sign – 12 × 4.5 Inch",
    category: "school-signs",
    description: "A class sign with a separate replaceable name panel. The class label can be changed when classroom assignments or class details need updating, without replacing the complete sign. Size: 12 × 4.5 inches. Material: acrylic with embossed letters. Thickness: 3mm. Installation: double tape, screws or spacers. Available colours: Blue, Green, Red, Yellow, Black, Orange and White.",
    price: 950,
    offerPrice: 0,
    badge: "SCHOOL SIGNS",
    stock: 10,
    image: "products/school-signs/changeable-class-name-sign-12x4-5/images/7.jpg",
    images: ["products/school-signs/changeable-class-name-sign-12x4-5/images/7.jpg"],
    featured: false
  };

  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const index = window.HOTANI_PRODUCTS_DATA.products.findIndex(item => item.id === product.id);
  if (index >= 0) window.HOTANI_PRODUCTS_DATA.products[index] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
