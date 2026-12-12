
/* ==========================================
   HOTANI ACRYLIC STORE
   PRODUCT MANAGEMENT DATA
   CUSTOM LED FRAMES INTEGRATED
========================================== */

window.HOTANI_PRODUCTS_DATA = {

    currency: "PKR",

    /* ==========================================
       GRAND OPENING OFFER SETTINGS
    ========================================== */

    offer: {
        name: "GRAND OPENING OFFER",

        startDate: "2026-12-01T00:00:00+05:00",

        endDate: "2026-12-15T23:59:59+05:00"
    },

    /* ==========================================
       PRODUCT CATEGORIES
    ========================================== */

    categories: [

        {
            id: "islamic-calligraphy",
            name: "Islamic Calligraphy",
            slug: "islamic-calligraphy"
        },

        {
            id: "modern-wall-art",
            name: "Modern Wall Art",
            slug: "modern-wall-art"
        },

        {
            id: "acrylic-mirrors",
            name: "Acrylic Mirrors",
            slug: "acrylic-mirrors"
        },

        {
            id: "wall-clocks",
            name: "Wall Clocks",
            slug: "wall-clocks"
        },

        {
            id: "custom-plates",
            name: "Custom Name & Number Plates",
            slug: "custom-plates"
        },

        // CUSTOM LED FRAMES
        {
            id: "custom-led-frames",
            name: "Custom LED Frames",
            slug: "custom-led-frames"
        },

        {
            id: "accessories",
            name: "Acrylic Accessories",
            slug: "accessories"
        },

        {
            id: "wall-decor",
            name: "Wall Decor",
            slug: "wall-decor"
        },
        {
            id: "wall-sign-boards",
            name: "Wall Sign Boards",
            slug: "wall-sign-boards"
        },
        {
            id: "school-signs",
            name: "School Signs",
            slug: "school-signs"
        }

    ],

    /* ==========================================
       ALL PRODUCTS
    ========================================== */

    products: []

};

/* ==========================================
   FREQUENTLY BOUGHT TOGETHER
   Curated product pairings for each product.
   Keep each product's recommendations separate.
========================================== */

window.HOTANI_FREQUENTLY_BOUGHT_TOGETHER = {
    "fabi-ayyi-ala-i-rabbikuma-tukazziban": ["round-ayatul-kursi", "gold-acrylic-bismillah", "hasbunallahu-wa-nimal-wakeel"],
    "gold-acrylic-bismillah": ["horizontal-kalma-tayyiba", "round-ayatul-kursi", "mashaallah-gold-acrylic"],
    "hasbunallahu-wa-nimal-wakeel": ["mashaallah-la-quwwata", "round-kalma-tayyiba", "gold-acrylic-bismillah"],
    "horizontal-kalma-tayyiba": ["round-kalma-tayyiba", "gold-acrylic-bismillah", "islamic-3-frame-vertical-wall-art"],
    "islamic-3-frame-vertical-wall-art": ["round-ayatul-kursi", "horizontal-kalma-tayyiba", "mashaallah-islamic-wall-art"],
    "islamic-kitchen-bismillah-alhamdulillah": ["gold-acrylic-bismillah", "mashaallah-gold-acrylic", "round-kalma-tayyiba"],
    "mashaallah-gold-acrylic": ["mashaallah-islamic-wall-art", "gold-acrylic-bismillah", "round-ayatul-kursi"],
    "mashaallah-islamic-wall-art": ["mashaallah-gold-acrylic", "horizontal-kalma-tayyiba", "round-kalma-tayyiba"],
    "mashaallah-la-quwwata": ["hasbunallahu-wa-nimal-wakeel", "mashaallah-islamic-wall-art", "gold-acrylic-bismillah"],
    "round-ayatul-kursi": ["round-kalma-tayyiba", "gold-acrylic-bismillah", "fabi-ayyi-ala-i-rabbikuma-tukazziban"],
    "round-kalma-tayyiba": ["round-ayatul-kursi", "horizontal-kalma-tayyiba", "gold-acrylic-bismillah"],
    "luxury-gold-black-roman-numeral": ["gold-acrylic-flower-wall-decor", "acrylic-mirrors-wall-decor", "acrylic-big-circle-decor-mirrors-set"],
    "kashmiri-leaf-wall-decor": ["silver-gold-leaf-mirror-wall-decor", "gold-acrylic-flower-wall-decor", "acrylic-mirrors-wall-decor"],
    "silver-gold-leaf-mirror-wall-decor": ["kashmiri-leaf-wall-decor", "gold-acrylic-flower-wall-decor", "acrylic-mirrors-wall-decor"],
    "gold-acrylic-flower-wall-decor": ["silver-gold-leaf-mirror-wall-decor", "kashmiri-leaf-wall-decor", "luxury-gold-black-roman-numeral"],
    "acrylic-mirrors-wall-decor": ["acrylic-big-circle-decor-mirrors-set", "zz-mirrors-wall-decor", "self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror"],
    "zz-mirrors-wall-decor": ["acrylic-mirrors-wall-decor", "acrylic-big-circle-decor-mirrors-set", "self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror"],
    "acrylic-big-circle-decor-mirrors-set": ["zz-mirrors-wall-decor", "acrylic-mirrors-wall-decor", "self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror"],
    "self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror": ["acrylic-big-circle-decor-mirrors-set", "acrylic-mirrors-wall-decor", "zz-mirrors-wall-decor"],
    "black-white-acrylic-house-name-plate": ["custom-led-wall-frame", "luxury-gold-black-roman-numeral", "gold-acrylic-flower-wall-decor"],
    "3d-custom-acrylic-house-name-plate-black-yellow-premium-design": ["black-white-acrylic-house-name-plate", "custom-led-wall-frame", "luxury-gold-black-roman-numeral"],
    "custom-led-wall-frame": ["black-white-acrylic-house-name-plate", "gold-acrylic-bismillah", "luxury-gold-black-roman-numeral"]
};


/* ==========================================
   PRODUCT HELPER FUNCTIONS
========================================== */

window.HOTANI_GET_PRODUCTS = function () {
    return window.HOTANI_PRODUCTS_DATA.products;
};


window.HOTANI_GET_PRODUCT = function (productId) {
    return window.HOTANI_PRODUCTS_DATA.products.find(
        product => product.id === productId
    );
};


window.HOTANI_GET_PRODUCTS_BY_CATEGORY = function (categoryId) {
    return window.HOTANI_PRODUCTS_DATA.products.filter(
        product => product.category === categoryId
    );
};


window.HOTANI_GET_FEATURED_PRODUCTS = function () {
    return window.HOTANI_PRODUCTS_DATA.products.filter(
        product => product.featured === true
    );
};


/* ==========================================
   GRAND OPENING OFFER HELPER
========================================== */

window.HOTANI_GET_OFFER = function (product) {

    const offer = window.HOTANI_PRODUCTS_DATA.offer;

    const now = new Date().getTime();

    const start = new Date(offer.startDate).getTime();

    const end = new Date(offer.endDate).getTime();

    const active = now >= start && now <= end;

    const originalPrice = Number(product.price) || 0;

    const offerPrice = Number(product.offerPrice) || 0;

    return {

        active: active,

        name: offer.name,

        startDate: start,

        endDate: end,

        originalPrice: originalPrice,

        offerPrice: active && offerPrice > 0
            ? offerPrice
            : originalPrice,

        hasDiscount: active && offerPrice > 0

    };

};


/* Complete product descriptions and dimensions from the store catalogue. */
window.HOTANI_PRODUCT_DETAILS = {
"asma-ul-husna-99-names":{dimensions:"12 × 24 in; 18 × 36 in; 24 × 48 in. Custom dimensions: 12–60 inches per side, priced automatically by area. Inches and centimetres supported.",description:"Custom-made Asma Ul Husna wall art. Select individual names, number of names and acrylic finish: Gold Acrylic, Silver Acrylic or Black Painted. Standard and custom sizes are orderable; custom pricing is calculated automatically."},
"fabi-ayyi-ala-i-rabbikuma-tukazziban":{dimensions:"8 × 24 in; 9.5 × 32 in.",description:"Islamic calligraphy wall art featuring Fabi Ayyi Ala'i Rabbikuma Tukazziban."},
"gold-acrylic-bismillah":{dimensions:"6 × 24 in; 8 × 32 in. Custom size available.",description:"Gold acrylic Bismillah wall art with a refined finish for living rooms, entrances and prayer spaces. Custom sizing is available."},
"hasbunallahu-wa-nimal-wakeel":{dimensions:"24 × 8 in; 32 × 8 in. Finishes: Gold Mirror Acrylic or Black Matte Wooden.",description:"Islamic calligraphy featuring Hasbunallahu Wa Ni'mal Wakeel. Choose Gold Mirror Acrylic or Black Matte Wooden finish."},
"horizontal-kalma-tayyiba":{dimensions:"8 × 24 in; 9.5 × 32 in.",description:"Horizontal Kalma Tayyiba Islamic calligraphy wall art."},
"islamic-3-frame-vertical-wall-art":{dimensions:"12 × 16 in (listed size).",description:"A coordinated set of three vertical Islamic wall-art frames, designed to display together."},
"islamic-kitchen-bismillah-alhamdulillah":{dimensions:"24 × 16 in; 30 × 20 in.",description:"Islamic kitchen wall art featuring Bismillah and Alhamdulillah."},
"mashaallah-gold-acrylic":{dimensions:"12 × 12 in; 16 × 16 in. Custom size available.",description:"Gold acrylic MashaAllah wall art. Custom size available."},
"mashaallah-islamic-wall-art":{dimensions:"12 × 24 in; 14 × 36 in.",description:"MashaAllah Islamic wall art for your home or prayer area."},
"mashaallah-la-quwwata":{dimensions:"8 × 24 in; 9.5 × 32 in. Custom size available.",description:"Islamic calligraphy wall décor featuring MashaAllah La Quwwata. Custom size available."},
"round-ayatul-kursi":{dimensions:"20 × 20 in; 24 × 24 in. Custom size available.",description:"Round Ayatul Kursi Islamic wall art. Custom size available."},
"round-kalma-tayyiba":{dimensions:"12 × 12 in; 16 × 16 in.",description:"Round Kalma Tayyiba Islamic wall art."},
"gold-acrylic-flower-wall-decor":{dimensions:"16 × 16 in (listed size). Custom size available.",description:"Gold acrylic flower wall décor. Custom size available."},
"kashmiri-leaf-wall-decor":{dimensions:"6 × 6 in; 8 × 8 in. Piece options: 10 or 18; Rs. 150 per piece.",description:"Leaf-style wall décor with selectable piece quantities and custom size options."},
"silver-gold-leaf-mirror-wall-decor":{dimensions:"9 × 36 in; 12 × 42 in.",description:"Silver and gold leaf-style mirror wall décor."},
"acrylic-big-circle-decor-mirrors-set":{dimensions:"Quantity: 10–91 pieces. Default arrangement: 2 large, 3 medium and 5 small. Rs. 270 per piece.",description:"Decorative acrylic big-circle mirror set with configurable piece quantity and mixed-size arrangement."},
"acrylic-mirrors-wall-decor":{dimensions:"Minimum 10 pieces; Rs. 175 per piece.",description:"Acrylic mirror wall décor set. Minimum order is 10 pieces."},
"self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror":{dimensions:"Exact dimensions are not listed; confirm size before ordering.",description:"Imported oval-shaped, self-adhesive and unbreakable acrylic mirror. Confirm available dimensions before ordering."},
"zz-mirrors-wall-decor":{dimensions:"4, 8, 12 or 16 pieces; Rs. 287.25 per piece.",description:"ZZ mirror wall décor with selectable piece quantity options."},
"luxury-gold-black-roman-numeral":{dimensions:"12 × 12 in; 16 × 16 in. Custom size available.",description:"Luxury gold and black acrylic wall clock featuring Roman numerals. Custom size available."},
"3d-custom-acrylic-house-name-plate-black-yellow-premium-design":{dimensions:"10 × 10 in; 12 × 12 in; 14 × 14 in.",description:"Premium layered 3D acrylic house name plate in black and yellow. Personalise it with your house name and number."},
"black-white-acrylic-house-name-plate":{dimensions:"1 × 1 ft; 1 × 2 ft. Custom dimensions: Rs. 2,500 per sq. ft.",description:"Custom black and white acrylic house name plate. Share your required dimensions and wording for a personalised design."},
"premium-black-white-acrylic-3d-house-number-plate":{dimensions:"Minimum 18 × 9 in. Backing: 18 × 9 in; front panel: 16 × 7 in. Larger custom sizes available.",description:"Premium 4mm acrylic plate with glossy black front, white backing, raised 3D lettering and four mounting spacers. Personalise the house number and wording."},
"custom-led-wall-frame":{dimensions:"Small: 10 × 13 in; Medium: 18 × 12 in; Large: 22 × 18 in. Custom size minimum: 10 × 12 in.",description:"Personalised golden portrait frame with warm LED light. Add a name and optional message. Send your photo in WhatsApp after ordering."},
"acrylic-letter-stainless-steel-sign-board":{dimensions:"Custom dimensions. Examples: 1 × 1 ft; 2 × 1 ft; 2 × 2 ft. Rs. 2,650 per sq. ft.",description:"Made-to-order business signage with raised acrylic lettering and stainless-steel finish. Suitable for shops, offices, reception areas and commercial buildings. Share wording, logo and measurements for artwork confirmation."},
"personalized-name-acrylic-wall-sign":{dimensions:"12 × 12 in; 14 × 14 in; 16 × 16 in.",description:"Made-to-order circular gold-mirror acrylic wall sign with personalised lettering and decorative heart and curves. Confirm spelling and artwork before production."},
"simple-class-sign-10x4":{dimensions:"10 × 4 in. 3mm acrylic; embossed letters.",description:"Acrylic classroom sign displaying class name only. Colours: Blue, Green, Red, Yellow, Black, Orange and White. Installation by double tape or screws."},
"class-sign-with-logo-10x4":{dimensions:"10 × 4 in. 3mm acrylic; embossed letters.",description:"3mm acrylic classroom sign combining school logo and class name. Colours: Blue, Green, Red, Yellow, Black, Orange and White. Installation by double tape or screws."},
"class-sign-with-section-10x4":{dimensions:"10 × 4 in. 3mm acrylic; embossed letters.",description:"3mm acrylic classroom sign showing class name and section. Colours: Blue, Green, Red, Yellow, Black, Orange and White. Installation by double tape or screws."},
"large-simple-class-sign-12x4-5":{dimensions:"12 × 4.5 in. 3mm acrylic; embossed letters.",description:"Larger 3mm acrylic class-name sign. Colours: Blue, Green, Red, Yellow, Black, Orange and White. Installation by double tape, screws or spacers."},
"large-class-sign-with-logo-12x4-5":{dimensions:"12 × 4.5 in. 3mm acrylic; embossed letters.",description:"Larger 3mm acrylic classroom sign with school logo and class name. Colours: Blue, Green, Red, Yellow, Black, Orange and White."},
"logo-section-sign-12x4-5":{dimensions:"12 × 4.5 in. 3mm acrylic.",description:"3mm acrylic sign with school logo, class name and section in separate areas. Colours: Blue, Green, Red, Yellow, Black, Orange and White."},
"changeable-class-name-sign-12x4-5":{dimensions:"12 × 4.5 in. 3mm acrylic; embossed letters.",description:"Acrylic sign with a separate replaceable class-name panel. Colours: Blue, Green, Red, Yellow, Black, Orange and White."},
"double-sided-class-sign-13x4-5":{dimensions:"13 × 4.5 in. 3mm acrylic; double-sided.",description:"Suspended double-sided 3mm acrylic sign with embossed letters for visibility from both directions."},
"changeable-double-sided-sign-13x4-5":{dimensions:"13 × 4.5 in. 3mm acrylic; double-sided.",description:"Double-sided hanging acrylic sign with a replaceable class-name panel and embossed lettering."}
};
