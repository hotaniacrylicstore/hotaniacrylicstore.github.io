/* HOTANI ACRYLIC STORE — ASMA UL HUSNA PRODUCT CONFIGURATION
   Edit this file to manage sizes, colours and prices.
   Leave a price as null until it has been confirmed; the product cannot be ordered
   while the selected size/quantity has no configured price.
*/
(function () {
    "use strict";

    const sizes = ["12x24", "18x36", "24x48"];
    const quantities = Array.from({ length: 15 }, (_, index) => String(index + 1));
    const basePrices = {
        "12x24": { originalPrice: 4000, salePrice: 3000 },
        "18x36": { originalPrice: 9000, salePrice: 6750 },
        "24x48": { originalPrice: 16000, salePrice: 12000 }
    };
    const pricing = {};

    sizes.forEach(function (size) {
        pricing[size] = {};
        quantities.forEach(function (quantity) {
            pricing[size][quantity] = {
                originalPrice: basePrices[size].originalPrice * Number(quantity),
                salePrice: basePrices[size].salePrice * Number(quantity)
            };
        });
    });

    const product = {
        id: "asma-ul-husna-99-names",
        sku: "HOTANI-IC-AN001",
        name: "99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art",
        category: "islamic-calligraphy",
        description: "A premium Asma Ul Husna wall art set, made to order in your selected acrylic finish. Choose the number of names, select individual names, and pick a standard or custom dimension.",
        price: 0,
        offerPrice: 0,
        badge: "",
        image: "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/main.jpg",
        images: [
            "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/image1.jpg",
            "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/image2.jpg"
        ],
        sizes: ["12 × 24 Inch", "18 × 36 Inch", "24 × 48 Inch"],
        stock: "Made to order",
        asmaUlHusnaCustomizer: {
            enabled: true,
            sizes: sizes,
            colors: [
                { id: "gold", label: "Gold Acrylic", hex: "#c49a45" },
                { id: "silver", label: "Silver Acrylic", hex: "#bfc3c7" },
                { id: "black", label: "Black Painted", hex: "#222222" }
            ],
            minimumPieces: 1,
            maximumPieces: 15,
            orderQuantity: { minimum: 1, maximum: 10 },
            customSize: { enabled: true, minimumInches: 12, maximumInches: 60, quoteOnly: false, saleRatePerSquareInch: 125 / 12, originalRatePerSquareInch: 125 / 9, units: ["inches", "cm"] },
            pricing: pricing
        }
    };

    const existingIndex = window.HOTANI_PRODUCTS_DATA.products.findIndex(function (item) {
        return item.id === product.id;
    });
    if (existingIndex >= 0) {
        window.HOTANI_PRODUCTS_DATA.products[existingIndex] = product;
    } else {
        window.HOTANI_PRODUCTS_DATA.products.push(product);
    }
    window.HOTANI_ASMA_UL_HUSNA_CONFIG = product.asmaUlHusnaCustomizer;
})();