/* HOTANI ACRYLIC STORE — WALL SIGN BOARDS COLLECTION */
(function () {
    "use strict";
    const section = document.getElementById("wall-sign-boards-collection");
    if (!section) return;

    section.innerHTML = `
        <div class="section-container">
            <div class="section-heading">
                <span class="section-subtitle">Custom Business Signage</span>
                <h2>Acrylic & Stainless Steel Sign Boards</h2>
                <p>Premium raised-letter signage for shops, offices, showrooms and business spaces.</p>
            </div>
            <div class="product-grid" id="wall-sign-boards-products">
                <p class="collection-loading">Products are loading...</p>
            </div>
            <div class="collection-view-all">
                <a href="pages/collections.html?category=wall-sign-boards" class="view-all-button">
                    View All Sign Boards →
                </a>
            </div>
        </div>
    `;
})();
