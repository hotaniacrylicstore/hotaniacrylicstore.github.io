/* HOTANI ACRYLIC STORE — ASMA UL HUSNA PRODUCT CONFIGURATION
   Edit this file to manage sizes, colours and prices.
   Leave a price as null until it has been confirmed; the product cannot be ordered
   while the selected size/quantity has no configured price.
*/
(function () {
    "use strict";

    const sizes = ["12", "18", "30"];
    const quantities = Array.from({ length: 15 }, (_, index) => String(index + 1));
    // Prices remain unset until the store owner confirms production rates.
    const basePrices = {
        "12": { originalPrice: null, salePrice: null },
        "18": { originalPrice: null, salePrice: null },
        "30": { originalPrice: null, salePrice: null }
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
        image: "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/99 Name of Allah.jpg",
        images: [
            "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/Elegant Beige Living Room Mockup.png",
            "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/HOTANI-Allah-gold-transparent.png",
            "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/HOTANI-Allah-silver-transparent.png",
            "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/HOTANI-Allah-black-transparent.png"
        ],
        sizes: ["12 Inch", "18 Inch", "30 Inch"],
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
            customSize: { enabled: true, minimumInches: 6, maximumInches: 60, quoteOnly: true, units: ["inches", "cm"] },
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