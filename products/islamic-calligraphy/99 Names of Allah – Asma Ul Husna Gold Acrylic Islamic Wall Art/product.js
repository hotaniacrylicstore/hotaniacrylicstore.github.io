/* HOTANI ACRYLIC STORE — ASMA UL HUSNA PRODUCT CONFIGURATION
   Edit this file to manage sizes, colours and prices.
   Leave a price as null until it has been confirmed; the product cannot be ordered
   while the selected size/quantity has no configured price.
*/
(function () {
    "use strict";

    const sizes = ["12", "18", "30"];
    const quantities = Array.from({ length: 15 }, (_, index) => String(index + 1));
    const basePrices = {
        "12": { originalPrice: 2000, salePrice: 1500 },
        "18": { originalPrice: 4500, salePrice: 3375 },
        "30": { originalPrice: 12500, salePrice: 9375 }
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
        description: "Personalize your Asma Ul Husna wall art by choosing the size, acrylic colour, number of pieces and the 99 Names of Allah.",
        price: 0,
        offerPrice: 0,
        badge: "",
        image: "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/main.jpg",
        images: [
            "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/image1.jpg",
            "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/image2.jpg",
            "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/image3.jpg",
            "products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/images/99 Name of Allah.jpg"
        ],
        sizes: ["12 Inch", "18 Inch", "30 Inch"],
        stock: "Made to order",
        asmaUlHusnaCustomizer: {
            enabled: true,
            sizes: sizes,
            colors: [
                { id: "gold", label: "Gold", hex: "#c49a45" },
                { id: "silver", label: "Silver", hex: "#bfc3c7" },
                { id: "black", label: "Black", hex: "#222222" }
            ],
            minimumPieces: 1,
            maximumPieces: 15,
            customSize: { enabled: true, minimumInches: 6, maximumInches: 60, quoteOnly: true },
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