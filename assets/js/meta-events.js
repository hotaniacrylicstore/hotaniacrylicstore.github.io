/* HOTANI ACRYLIC STORE — Meta Pixel event tracking
   Pixel base code and PageView are already installed in each HTML page.
   This file adds events only for real customer actions supported by the store.
*/
(function () {
    "use strict";

    const CURRENCY = "PKR";
    const CART_KEY = "hotani_cart";
    const pixelReady = () => typeof window.fbq === "function";

    function track(eventName, params) {
        if (!pixelReady()) return;
        try {
            window.fbq("track", eventName, params || {});
        } catch (error) {
            console.warn("HOTANI Meta Pixel event failed:", eventName, error);
        }
    }

    function readCart() {
        try {
            const value = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
            return Array.isArray(value) ? value : [];
        } catch (error) {
            return [];
        }
    }

    function cartCount(cart) {
        return cart.reduce((sum, item) => sum + Math.max(1, Number(item.quantity) || 1), 0);
    }

    function cartValue(cart) {
        return cart.reduce((sum, item) =>
            sum + (Number(item.price) || 0) * Math.max(1, Number(item.quantity) || 1), 0);
    }

    function getProduct(productId) {
        if (!productId || typeof window.HOTANI_GET_PRODUCT !== "function") return null;
        try {
            return window.HOTANI_GET_PRODUCT(productId) || null;
        } catch (error) {
            return null;
        }
    }

    // ViewContent: only on a product detail URL with a valid product.
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");
    const isProductPage = /\/pages\/(product-details|product)\.html$/.test(window.location.pathname);
    if (isProductPage && productId) {
        const product = getProduct(productId);
        const productName = product?.name ||
            document.querySelector("h1")?.textContent?.trim() ||
            document.title;
        const productPrice = Number(product?.offerPrice) > 0
            ? Number(product.offerPrice)
            : Number(product?.price) > 0
                ? Number(product.price)
                : Number(product?.asmaUlHusnaCustomizer?.pricing?.["12x24"]?.["1"]?.salePrice) || 0;

        track("ViewContent", {
            content_type: "product",
            content_ids: [String(productId)],
            content_name: productName,
            currency: CURRENCY,
            value: productPrice
        });
    }

    // Search: send once when the visitor submits a non-empty store search.
    function sendSearch() {
        const input = document.getElementById("store-search");
        const query = input?.value?.trim();
        if (!query) return;
        track("Search", { search_string: query });
    }
    document.addEventListener("click", function (event) {
        if (event.target.closest("#search-button, .search-result-item")) sendSearch();
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Enter" && event.target.matches("#store-search")) sendSearch();
    });

    // AddToCart: compare cart contents before/after genuine add buttons are used.
    document.addEventListener("click", function (event) {
        const button = event.target.closest(
            ".add-to-cart-btn, [data-add], #add-cart, #asma-add-cart, #detail-add-to-cart, #fbt-add-selected"
        );
        if (!button) return;

        const before = readCart();
        const beforeQuantities = new Map();
        before.forEach(item => {
            const id = String(item.productId || item.id || "");
            beforeQuantities.set(id, (beforeQuantities.get(id) || 0) +
                Math.max(1, Number(item.quantity) || 1));
        });

        window.setTimeout(function () {
            const after = readCart();
            const added = [];
            after.forEach(item => {
                const id = String(item.productId || item.id || "");
                const quantity = Math.max(1, Number(item.quantity) || 1);
                const previous = beforeQuantities.get(id) || 0;
                if (quantity > previous) {
                    const product = getProduct(id);
                    added.push({
                        id: id,
                        quantity: quantity - previous,
                        item_price: Number(item.price) || Number(product?.price) || 0,
                        title: item.name || product?.name || id
                    });
                    beforeQuantities.set(id, quantity);
                }
            });

            if (!added.length) return;
            const value = added.reduce((sum, item) =>
                sum + item.item_price * item.quantity, 0);
            track("AddToCart", {
                content_type: "product",
                content_ids: added.map(item => item.id),
                contents: added.map(item => ({
                    id: item.id,
                    quantity: item.quantity,
                    item_price: item.item_price
                })),
                content_name: added.map(item => item.title).join(", "),
                currency: CURRENCY,
                value: value
            });
        }, 120);
    }, true);

    // InitiateCheckout: cart must contain at least one item.
    document.addEventListener("click", function (event) {
        const button = event.target.closest("#checkout-button, #whatsapp-checkout, .checkout-btn, #buy-now, #asma-buy-now");
        if (!button) return;
        const cart = readCart();

        if (button.id === "buy-now" || button.id === "asma-buy-now") {
            const productId = new URLSearchParams(window.location.search).get("id");
            const productName = document.querySelector("h1")?.textContent?.trim() || document.title;
            const isAsmaButton = button.id === "asma-buy-now";
            const priceText = isAsmaButton
                ? (document.querySelector("#asma-price .asma-price-sale")?.textContent ||
                    document.querySelector("#asma-top-price .asma-top-sale")?.textContent || "")
                : (document.querySelector(".sale-price")?.textContent || "");
            const price = Number(priceText.replace(/[^0-9.]/g, "")) || 0;
            const quantity = isAsmaButton
                ? Math.max(1, Number(document.getElementById("asma-order-quantity")?.value) || 1)
                : 1;
            track("InitiateCheckout", {
                content_type: "product",
                content_ids: productId ? [String(productId)] : [],
                content_name: productName,
                num_items: quantity,
                currency: CURRENCY,
                value: price * quantity
            });
            return;
        }

        if (!cart.length) return;
        track("InitiateCheckout", {
            content_type: "product",
            content_ids: cart.map(item => String(item.productId || item.id || "")),
            num_items: cartCount(cart),
            currency: CURRENCY,
            value: cartValue(cart)
        });
    }, true);

    // Contact: record an intentional WhatsApp hand-off.
    document.addEventListener("click", function (event) {
        const link = event.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
        const directWhatsAppButton = event.target.closest("#buy-now, #asma-buy-now, #checkout-button, #whatsapp-checkout, .checkout-btn");
        if (!link && !directWhatsAppButton) return;
        track("Contact", { contact_method: "WhatsApp" });
    }, true);

    // Lead: the checkout form collects customer details before opening WhatsApp.
    // This is an order inquiry, not a confirmed Purchase.
    document.addEventListener("submit", function (event) {
        if (!event.target.matches("#checkout-form")) return;
        const cart = readCart();
        if (!cart.length) return;

        track("InitiateCheckout", {
            content_type: "product",
            content_ids: cart.map(item => String(item.productId || item.id || "")),
            num_items: cartCount(cart),
            currency: CURRENCY,
            value: cartValue(cart)
        });
        track("Lead", {
            content_type: "product",
            content_ids: cart.map(item => String(item.productId || item.id || "")),
            num_items: cartCount(cart),
            currency: CURRENCY,
            value: cartValue(cart),
            contact_method: "WhatsApp"
        });
        track("Contact", { contact_method: "WhatsApp", content_name: "Checkout order inquiry" });
    }, true);

    console.info("HOTANI Meta Pixel event tracking loaded.");
})();
