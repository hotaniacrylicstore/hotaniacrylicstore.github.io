/* HOTANI — Asma Ul Husna product customizer.
   Layout is deliberately self-contained so its arrangement can be refined
   against the customer's reference screenshot without changing shared pages. */
(function () {
    "use strict";
    const params = new URLSearchParams(window.location.search);
    if (params.get("id") !== "asma-ul-husna-99-names") return;

    const product = window.HOTANI_GET_PRODUCT("asma-ul-husna-99-names");
    const config = window.HOTANI_ASMA_UL_HUSNA_CONFIG;
    const names = window.HOTANI_ASMA_UL_HUSNA_NAMES || [];
    const root = document.getElementById("product-details");
    if (!product || !config || !root || names.length !== 99) return;

    const style = document.createElement("style");
    style.textContent = [
        ".asma-customizer{margin-top:18px;color:#292929}",
        ".asma-field{margin:19px 0}.asma-field-title{display:block;font-size:14px;font-weight:700;margin:0 0 10px}",
        ".asma-options{display:flex;flex-wrap:wrap;gap:9px}",
        ".asma-choice{border:1px solid #d7d1c7;background:#fff;border-radius:5px;padding:10px 16px;cursor:pointer;font:inherit;font-size:13px}",
        ".asma-choice.is-active{border:2px solid #b38b59;background:#fbf8f3;font-weight:700;padding:9px 15px}",
        ".asma-colour-dot{display:inline-block;width:13px;height:13px;border-radius:50%;vertical-align:-2px;margin-right:7px;border:1px solid #aaa}",
        ".asma-piece-select,.asma-search{width:100%;max-width:100%;padding:12px;border:1px solid #d8d8d8;border-radius:5px;background:#fff;font:inherit}",
        ".asma-name-panel{border:1px solid #e5e0d8;border-radius:7px;padding:13px;background:#fff}",
        ".asma-name-summary{font-size:12px;color:#666;margin:0 0 10px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}",
        ".asma-name-list{max-height:330px;overflow:auto;margin-top:10px;border-top:1px solid #eee}",
        ".asma-name-row{display:grid;grid-template-columns:28px 42px minmax(0,1fr) minmax(0,1fr);align-items:center;gap:8px;padding:9px 4px;border-bottom:1px solid #f0eeeb;font-size:13px}",
        ".asma-name-row input{width:17px;height:17px;accent-color:#b38b59}",
        ".asma-name-number{color:#888;font-size:12px}.asma-name-ar{font-size:19px;text-align:right;direction:rtl;line-height:1.7}",
        ".asma-name-en{font-size:12px;color:#555}.asma-price-box{border:1px solid #e8e1d7;background:#fbf9f6;padding:14px;border-radius:6px;margin:18px 0}",
        ".asma-price-value{font-size:23px;font-weight:700;color:#b38b59}.asma-price-note{font-size:12px;color:#777;margin-top:5px}",
        ".asma-match{font-size:12px;margin-top:8px;color:#8a5b22}.asma-match.is-valid{color:#277447}",
        ".asma-selected-preview{font-size:12px;line-height:1.7;color:#5f513f;margin-top:8px;padding:8px;background:#fbf8f3;border-radius:4px;white-space:pre-line}",
        ".asma-clear{border:0;background:none;color:#8b673b;text-decoration:underline;cursor:pointer;padding:0;font:inherit;font-size:12px}",
        ".asma-order-disabled{opacity:.5;cursor:not-allowed!important}",
        ".asma-gallery-main{cursor:zoom-in}.asma-lightbox{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.92);display:none;align-items:center;justify-content:center;padding:20px}",
        ".asma-lightbox.is-open{display:flex}.asma-lightbox img{max-width:95vw;max-height:90vh;object-fit:contain}.asma-lightbox button{position:absolute;top:16px;right:20px;background:#fff;border:0;border-radius:50%;width:42px;height:42px;font-size:25px;cursor:pointer}",
        "@media(max-width:700px){.asma-name-row{grid-template-columns:24px 28px minmax(0,1fr) minmax(0,1fr);gap:5px;padding:8px 1px}.asma-name-ar{font-size:17px}.asma-name-en{font-size:11px}.asma-name-list{max-height:290px}.asma-field{margin:16px 0}}"
    ].join("");
    document.head.appendChild(style);

    const gallery = root.querySelector(".gallery-main");
    const info = root.querySelector(".product-info");
    if (!gallery || !info) return;

    const imagePaths = [product.image].concat(product.images || []);
    const mainImage = gallery.querySelector("#main-product-image");
    if (mainImage) {
        mainImage.src = "../" + imagePaths[0];
        mainImage.alt = product.name;
        mainImage.classList.add("asma-gallery-main");
    }
    const thumbBox = root.querySelector("#thumbnails");
    if (thumbBox) {
        thumbBox.innerHTML = "";
        imagePaths.forEach(function (path, index) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "thumb" + (index === 0 ? " active" : "");
            button.setAttribute("aria-label", "Show product image " + (index + 1));
            const image = document.createElement("img");
            image.src = "../" + path;
            image.alt = product.name + " — image " + (index + 1);
            button.appendChild(image);
            button.addEventListener("click", function () {
                if (mainImage) mainImage.src = image.src;
                thumbBox.querySelectorAll(".thumb").forEach(function (item) {
                    item.classList.toggle("active", item === button);
                });
            });
            thumbBox.appendChild(button);
        });
    }

    const lightbox = document.createElement("div");
    lightbox.className = "asma-lightbox";
    lightbox.innerHTML = '<button type="button" aria-label="Close image">×</button><img alt="Product image enlarged">';
    document.body.appendChild(lightbox);
    const lightboxImage = lightbox.querySelector("img");
    function closeLightbox() { lightbox.classList.remove("is-open"); }
    lightbox.querySelector("button").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });
    if (mainImage) {
        mainImage.addEventListener("click", function () {
            lightboxImage.src = mainImage.src;
            lightbox.classList.add("is-open");
        });
        let touchStartX = 0;
        mainImage.addEventListener("touchstart", function (event) {
            touchStartX = event.changedTouches[0].clientX;
        }, { passive: true });
        mainImage.addEventListener("touchend", function (event) {
            const delta = event.changedTouches[0].clientX - touchStartX;
            if (Math.abs(delta) < 45) return;
            const active = Array.from(thumbBox.children).findIndex(function (button) {
                return button.classList.contains("active");
            });
            const next = (active + (delta < 0 ? 1 : -1) + imagePaths.length) % imagePaths.length;
            thumbBox.children[next].click();
        }, { passive: true });
    }

    info.innerHTML = [
        '<div class="rating"><span class="stars">★★★★★</span>&nbsp; HOTANI ACRYLIC STORE</div>',
        '<h1>' + product.name + '</h1>',
        '<p class="description">' + product.description + '</p>',
        '<div class="stock"><span class="stock-dot"></span><strong>Made to order</strong></div>',
        '<div class="asma-customizer">',
        '<div class="asma-field"><span class="asma-field-title">Select Size</span><div class="asma-options" id="asma-sizes"></div></div>',
        '<div class="asma-field"><span class="asma-field-title">Select Acrylic Colour</span><div class="asma-options" id="asma-colours"></div></div>',
        '<div class="asma-field"><label class="asma-field-title" for="asma-pieces">Number of Pieces</label><select id="asma-pieces" class="asma-piece-select"></select></div>',
        '<div class="asma-field"><span class="asma-field-title">Choose the 99 Names of Allah</span>',
        '<div class="asma-name-panel"><div class="asma-name-summary"><span id="asma-selected-count">0 selected</span><button class="asma-clear" id="asma-clear" type="button">Clear selection</button></div>',
        '<input class="asma-search" id="asma-search" type="search" placeholder="Search Arabic name or English transliteration…" aria-label="Search the 99 Names of Allah">',
        '<div class="asma-match" id="asma-match" aria-live="polite">Select the same number of names as pieces.</div><div class="asma-selected-preview" id="asma-selected-preview">Your selected names will appear here.</div>',
        '<div class="asma-name-list" id="asma-name-list"></div></div></div>',
        '<div class="asma-price-box"><div class="asma-price-value" id="asma-price">Price to be confirmed</div><div class="asma-price-note" id="asma-price-note">Pricing is not set yet. Please contact HOTANI to confirm this option.</div></div>',
        '<button class="action-button add-button asma-order-disabled" id="asma-add-cart" type="button" disabled>ADD TO CART</button>',
        '<button class="action-button buy-button asma-order-disabled" id="asma-buy-now" type="button" disabled>BUY IT NOW — ORDER ON WHATSAPP</button>',
        '</div>'
    ].join("");

    let selectedSize = config.sizes[0];
    let selectedColour = config.colors[0];
    let selectedNames = new Set();
    let currentPrice = null;
    const sizeBox = document.getElementById("asma-sizes");
    const colourBox = document.getElementById("asma-colours");
    const pieceSelect = document.getElementById("asma-pieces");
    const nameList = document.getElementById("asma-name-list");
    const searchInput = document.getElementById("asma-search");
    const countText = document.getElementById("asma-selected-count");
    const matchText = document.getElementById("asma-match");
    const selectedPreview = document.getElementById("asma-selected-preview");
    const priceText = document.getElementById("asma-price");
    const priceNote = document.getElementById("asma-price-note");
    const addButton = document.getElementById("asma-add-cart");
    const buyButton = document.getElementById("asma-buy-now");

    config.sizes.forEach(function (size) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "asma-choice";
        button.textContent = size + " inches";
        button.addEventListener("click", function () {
            selectedSize = size;
            sizeBox.querySelectorAll("button").forEach(function (item) {
                item.classList.toggle("is-active", item === button);
            });
            updatePriceAndValidity();
        });
        sizeBox.appendChild(button);
    });
    config.colors.forEach(function (colour) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "asma-choice";
        button.innerHTML = '<span class="asma-colour-dot" style="background:' + colour.hex + '"></span>' + colour.label;
        button.addEventListener("click", function () {
            selectedColour = colour;
            colourBox.querySelectorAll("button").forEach(function (item) {
                item.classList.toggle("is-active", item === button);
            });
        });
        colourBox.appendChild(button);
    });
    sizeBox.children[0].classList.add("is-active");
    colourBox.children[0].classList.add("is-active");

    for (let count = config.minimumPieces; count <= config.maximumPieces; count += 1) {
        const option = document.createElement("option");
        option.value = String(count);
        option.textContent = count + (count === 1 ? " Piece" : " Pieces");
        pieceSelect.appendChild(option);
    }

    function renderNames() {
        const query = searchInput.value.trim().toLocaleLowerCase();
        nameList.innerHTML = "";
        names.forEach(function (item) {
            const searchable = (item.number + " " + item.arabic + " " + item.transliteration).toLocaleLowerCase();
            if (query && !searchable.includes(query)) return;
            const row = document.createElement("label");
            row.className = "asma-name-row";
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = selectedNames.has(item.number);
            checkbox.addEventListener("change", function () {
                if (checkbox.checked && selectedNames.size >= Number(pieceSelect.value)) {
                    checkbox.checked = false;
                    matchText.textContent = "You can select only " + pieceSelect.value + " name(s) for this order.";
                    return;
                }
                if (checkbox.checked) selectedNames.add(item.number);
                else selectedNames.delete(item.number);
                updateSelection();
                renderNames();
            });
            const number = document.createElement("span");
            number.className = "asma-name-number";
            number.textContent = String(item.number).padStart(2, "0");
            const arabic = document.createElement("span");
            arabic.className = "asma-name-ar";
            arabic.lang = "ar";
            arabic.textContent = item.arabic;
            const english = document.createElement("span");
            english.className = "asma-name-en";
            english.textContent = item.transliteration;
            row.append(checkbox, number, arabic, english);
            nameList.appendChild(row);
        });
        if (!nameList.children.length) {
            const empty = document.createElement("p");
            empty.textContent = "No matching name found.";
            empty.className = "asma-price-note";
            nameList.appendChild(empty);
        }
    }

    function getPrice() {
        const row = config.pricing[selectedSize] && config.pricing[selectedSize][pieceSelect.value];
        if (!row) return null;
        const original = Number(row.originalPrice);
        const sale = Number(row.salePrice);
        if (Number.isFinite(sale) && sale > 0) {
            return { current: sale, original: Number.isFinite(original) && original > 0 ? original : null };
        }
        if (Number.isFinite(original) && original > 0) return { current: original, original: null };
        return null;
    }
    function formatMoney(value) {
        return "Rs. " + Number(value).toLocaleString("en-PK");
    }
    function selectedNameLines() {
        return names.filter(function (item) { return selectedNames.has(item.number); })
            .map(function (item) { return item.number + ". " + item.arabic + " (" + item.transliteration + ")"; });
    }
    function updateSelection() {
        const count = selectedNames.size;
        const required = Number(pieceSelect.value);
        countText.textContent = count + " of " + required + " names selected";
        const matches = count === required;
        matchText.textContent = matches
            ? "Selection complete — " + count + " names for " + required + " pieces."
            : "Select exactly " + required + " names. " + Math.max(0, required - count) + " more needed.";
        matchText.classList.toggle("is-valid", matches);
        if (selectedPreview) {
            const selected = names.filter(function (item) { return selectedNames.has(item.number); });
            selectedPreview.textContent = selected.length
                ? selected.map(function (item) { return item.number + ". " + item.arabic + " — " + item.transliteration; }).join("\n")
                : "Your selected names will appear here.";
        }
        updatePriceAndValidity();
    }
    function updatePriceAndValidity() {
        const match = selectedNames.size === Number(pieceSelect.value);
        const price = getPrice();
        currentPrice = price ? price.current : null;
        if (price) {
            priceText.textContent = formatMoney(price.current);
            priceNote.textContent = price.original
                ? "Original price: " + formatMoney(price.original) + " • Sale price: " + formatMoney(price.current)
                : "Configured price for " + selectedSize + " inches and " + pieceSelect.value + " piece(s).";
        } else {
            priceText.textContent = "Price to be confirmed";
            priceNote.textContent = "No price is configured for this size and quantity yet. Set it in the product.js pricing table before accepting orders.";
        }
        const enabled = match && !!price;
        [addButton, buyButton].forEach(function (button) {
            button.disabled = !enabled;
            button.classList.toggle("asma-order-disabled", !enabled);
        });
    }

    searchInput.addEventListener("input", renderNames);
    pieceSelect.addEventListener("change", function () {
        updateSelection();
    });
    document.getElementById("asma-clear").addEventListener("click", function () {
        selectedNames.clear();
        updateSelection();
        renderNames();
    });
    renderNames();
    updateSelection();

    function orderDetails() {
        return {
            productId: product.id,
            productName: product.name,
            sku: product.sku,
            size: selectedSize + " inches",
            colour: selectedColour.label,
            pieces: Number(pieceSelect.value),
            selectedNames: selectedNameLines(),
            originalPrice: getPrice().original,
            salePrice: currentPrice,
            totalPrice: currentPrice
        };
    }
    function addToCart() {
        const details = orderDetails();
        const nameText = details.selectedNames.join("\n");
        window.HOTANI_ADD_TO_CART({
            id: product.id + "-" + Date.now(),
            productId: product.id,
            name: product.name,
            price: currentPrice,
            image: product.image,
            quantity: 1,
            customSize: details.size + " • " + details.pieces + " pieces • " + details.colour,
            productUrl: window.location.origin + "/pages/product-details.html?id=" + encodeURIComponent(product.id),
            customDetails: null,
            customOptions: details
        });
    }
    function buyOnWhatsApp() {
        const details = orderDetails();
        let message = "Assalam-o-Alaikum HOTANI ACRYLIC STORE!\n\nI would like to order:\n";
        message += "Product: " + product.name + "\nSKU: " + product.sku + "\n";
        message += "Size: " + details.size + "\nColour: " + details.colour + "\nPieces: " + details.pieces + "\n";
        message += "Selected Names of Allah (" + details.selectedNames.length + "):\n" + details.selectedNames.join("\n") + "\n";
        message += "Total: " + formatMoney(currentPrice) + "\n";
        message += "Product Link: " + window.location.href + "\n\nPlease confirm my order. JazakAllah.";
        window.open("https://wa.me/923336461771?text=" + encodeURIComponent(message), "_blank");
    }
    addButton.addEventListener("click", addToCart);
    buyButton.addEventListener("click", buyOnWhatsApp);
})();