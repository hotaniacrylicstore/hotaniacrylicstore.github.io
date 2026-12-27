/* HOTANI ACRYLIC STORE — SCHOOL SIGNS COLLECTION */
(function () {
    "use strict";
    const section = document.getElementById("school-signs-collection");
    if (!section) return;
    section.innerHTML = `
        <div class="section-container">
            <div class="section-heading">
                <span class="section-subtitle">For Schools & Educational Institutes</span>
                <h2>School Signs</h2>
                <p>Custom 3mm acrylic classroom, room and section signs with embossed lettering.</p>
            </div>
            <div class="product-grid" id="school-signs-products">
                <p class="collection-loading">Products are loading...</p>
            </div>
            <div class="collection-view-all">
                <a href="pages/collections.html?category=school-signs" class="view-all-button">View All School Signs →</a>
            </div>
        </div>`;
    const base = "products/school-signs/";
    const items = [
        ["simple-class-sign-10x4","Simple Class Sign – 10 × 4 Inch","A clean 10 × 4 inch acrylic classroom sign displaying the class name only. Made from 3mm acrylic with embossed lettering. Installation by double tape or screws. Available in Blue, Green, Red, Yellow, Black, Orange and White.",500,"1.jpg"],
        ["class-sign-with-logo-10x4","Class Sign with School Logo – 10 × 4 Inch","A 10 × 4 inch classroom sign combining the school logo with the class name. Made from 3mm acrylic with embossed lettering. Installation by double tape or screws. Available in Blue, Green, Red, Yellow, Black, Orange and White.",550,"2.jpg"],
        ["class-sign-with-section-10x4","Class Sign with Section – 10 × 4 Inch","A 10 × 4 inch class sign displaying both class name and section. Made from 3mm acrylic with embossed lettering. Installation by double tape or screws. Available in Blue, Green, Red, Yellow, Black, Orange and White.",600,"3.jpg"],
        ["large-simple-class-sign-12x4-5","Large Simple Class Sign – 12 × 4.5 Inch","A larger 12 × 4.5 inch acrylic class sign with a simple class-name layout and embossed lettering. Made from 3mm acrylic. Installation by double tape, screws or spacers. Available in Blue, Green, Red, Yellow, Black, Orange and White.",650,"4.jpg"],
        ["large-class-sign-with-logo-12x4-5","Large Class Sign with School Logo – 12 × 4.5 Inch","A 12 × 4.5 inch acrylic classroom sign featuring the school logo alongside the class name. Made from 3mm acrylic with embossed lettering. Installation by double tape, screws or spacers. Available in Blue, Green, Red, Yellow, Black, Orange and White.",750,"5.jpg"],
        ["logo-section-sign-12x4-5","Logo + Section Sign – 12 × 4.5 Inch","A 12 × 4.5 inch sign featuring school logo, class name and section. Made from 3mm acrylic with embossed lettering. Installation by double tape, screws or spacers. Available in Blue, Green, Red, Yellow, Black, Orange and White.",850,"6.jpg"],
        ["changeable-class-name-sign-12x4-5","Changeable Class Name Sign – 12 × 4.5 Inch","A 12 × 4.5 inch class sign with a replaceable class-name panel. Made from 3mm acrylic with embossed lettering. Installation by double tape, screws or spacers. Available in Blue, Green, Red, Yellow, Black, Orange and White.",950,"7.jpg"],
        ["double-sided-class-sign-13x4-5","Double-Sided Class Sign – 13 × 4.5 Inch","A 13 × 4.5 inch suspended double-sided acrylic sign designed to display classroom information from both directions. Made from 3mm acrylic with embossed lettering. Installation by screws or hanging bracket. Available in Blue, Green, Red, Yellow, Black, Orange and White.",1100,"8.jpg"],
        ["changeable-double-sided-sign-13x4-5","Changeable Double-Sided Sign – 13 × 4.5 Inch","A 13 × 4.5 inch double-sided hanging sign with a replaceable class-name panel. Made from 3mm acrylic with embossed lettering. Installation by screws or hanging bracket. Available in Blue, Green, Red, Yellow, Black, Orange and White.",1200,"9.jpg"]
    ];
    const data = window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
    data.products = data.products || [];
    items.forEach(([id,name,description,price,file],index) => {
        const image = base + id + "/images/" + file;
        const product = { id,name,category:"school-signs",description,price,offerPrice:0,badge:"SCHOOL SIGNS",stock:10,image,images:[image],featured:false };
        const at = data.products.findIndex(p => p.id === id);
        if (at >= 0) data.products[at] = product;
        else data.products.push(product);
    });
})();