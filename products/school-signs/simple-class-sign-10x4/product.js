/* HOTANI ACRYLIC STORE — PRODUCT 1 */
(function () {
  const product = {
    id: "simple-class-sign-10x4",
    name: "Simple Class Sign – 10 × 4 Inch",
    category: "school-signs",
    description: "A clean acrylic classroom sign displaying the class name only. Its simple layout keeps the wording clear and easy to read at classroom entrances and along school corridors. Size: 10 × 4 inches. Material: acrylic with embossed letters. Thickness: 3mm. Installation: double tape or screws. Available colours: Blue, Green, Red, Yellow, Black, Orange and White.",
    price: 500,
    offerPrice: 0,
    badge: "SCHOOL SIGNS",
    stock: 10,
    image: "products/school-signs/simple-class-sign-10x4/images/1.jpg",
    images: ["products/school-signs/simple-class-sign-10x4/images/1.jpg"],
    featured: false
  };

  window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
  window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
  const index = window.HOTANI_PRODUCTS_DATA.products.findIndex(item => item.id === product.id);
  if (index >= 0) window.HOTANI_PRODUCTS_DATA.products[index] = product;
  else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
