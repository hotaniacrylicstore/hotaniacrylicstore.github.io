/* HOTANI ACRYLIC STORE — PRODUCT 9 */
(function () {
  const product = {
    id: "changeable-double-sided-sign-13x4-5",
    name: "Changeable Double-Sided Sign – 13 × 4.5 Inch",
    category: "school-signs",
    description: "A double-sided hanging sign with a replaceable class-name panel. It combines two-way visibility with the flexibility to update the displayed class name when required. Size: 13 × 4.5 inches. Material: acrylic with embossed letters. Thickness: 3mm. Installation: screws / hanging bracket. Available colours: Blue, Green, Red, Yellow, Black, Orange and White.",
    price: 1200,
    offerPrice: 0,
    badge: "SCHOOL SIGNS",
    stock: 10,
    image: "products/school-signs/changeable-double-sided-sign-13x4-5/images/9.jpg",
    images: ["products/school-signs/changeable-double-sided-sign-13x4-5/images/9.jpg"],
    featured: false
  };

  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const index = window.HOTANI_PRODUCTS_DATA.products.findIndex(item => item.id === product.id);
  if (index >= 0) window.HOTANI_PRODUCTS_DATA.products[index] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
