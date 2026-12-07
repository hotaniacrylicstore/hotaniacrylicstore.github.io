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
                <a href="pages/collections.html?category=school-signs" class="view-all-button">
                    View All School Signs →
                </a>
            </div>
        </div>
    `;
})();
