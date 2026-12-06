/* HOTANI ACRYLIC STORE — PRODUCT REVIEWS, VOTES & VISITOR COUNTER
   Shared public counters: CounterAPI. Reviews are submitted to WhatsApp
   for manual order verification; only manually approved entries are displayed.
*/
(function () {
    "use strict";
    if (window.__HOTANI_STORE_ENGAGEMENT__) return;
    window.__HOTANI_STORE_ENGAGEMENT__ = true;

    var namespace = "hotaniacrylicstore.github.io";
    var apiBase = "https://counterapi.com/api/" + namespace + "/";

    function safeText(value) {
        return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char];
        });
    }

    function requestCounter(action, key, readOnly, extra) {
        var url = apiBase + encodeURIComponent(action) + "/" + encodeURIComponent(key);
        var params = [];
        if (readOnly) params.push("readOnly=true");
        if (extra) params.push(extra);
        if (params.length) url += "?" + params.join("&");
        return fetch(url, { method: "GET", mode: "cors", cache: "no-store" }).then(function (response) {
            if (!response.ok) throw new Error("Counter service unavailable");
            return response.json();
        });
    }

    function addVisitorCounter() {
        var footer = document.querySelector("#site-footer .footer-bottom") ||
                     document.querySelector(".product-footer") ||
                     document.querySelector("footer");
        var widget = document.getElementById("hotani-visitor-counter");

        if (footer && !widget) {
            widget = document.createElement("div");
            widget.id = "hotani-visitor-counter";
            widget.innerHTML = '<span aria-hidden="true">👥</span><span>Store visitors</span><strong>—</strong><a href="https://counterapi.com/" target="_blank" rel="noopener noreferrer" style="color:#e7c985;font-size:10px;text-decoration:underline">Counter</a>';
            footer.appendChild(widget);
        }

        // Track page visits even on utility pages that do not have a footer.
        var pageKey = "page-" + (window.location.pathname || "/").toLowerCase().replace(/[^a-z0-9]+/g, "-");
        requestCounter("view", pageKey, false).catch(function () {
            return null;
        }).then(function () {
            return requestCounter("view", "any", true, "unique=true");
        }).then(function (data) {
            var value = widget && widget.querySelector("strong");
            if (value && Number.isFinite(Number(data.value))) {
                value.textContent = Number(data.value).toLocaleString();
            }
        }).catch(function () {
            var value = widget && widget.querySelector("strong");
            if (value) value.textContent = "Unavailable";
        });
    }

    function renderVotes(product) {
        var host = document.getElementById("hotani-product-votes");
        if (!host || !product) return;

        var productKey = String(product.id || "").replace(/[^a-z0-9_-]/gi, "-");
        var storageKey = "hotani-product-vote:" + productKey;
        var savedVote = "";
        try { savedVote = localStorage.getItem(storageKey) || ""; } catch (error) {}

        host.innerHTML =
            '<div class="hotani-vote-card">' +
                '<h2 class="hotani-engagement-heading">Your Opinion Matters</h2>' +
                '<p class="hotani-engagement-subtitle">Would you recommend this product? Cast one vote for this product.</p>' +
                '<div class="hotani-vote-actions">' +
                    '<button type="button" class="hotani-vote-button" data-vote="like" aria-pressed="false">👍 Like <strong data-count="like">0</strong></button>' +
                    '<button type="button" class="hotani-vote-button" data-vote="dislike" aria-pressed="false">👎 Dislike <strong data-count="dislike">0</strong></button>' +
                '</div>' +
                '<p class="hotani-vote-status" aria-live="polite">' + (savedVote ? "Your vote has already been recorded on this browser." : "One vote per product on this browser.") + '</p>' +
            '</div>';

        function updateButtonState() {
            host.querySelectorAll("[data-vote]").forEach(function (button) {
                var selected = button.dataset.vote === savedVote;
                button.classList.toggle("is-selected", selected);
                button.disabled = Boolean(savedVote);
                button.setAttribute("aria-pressed", selected ? "true" : "false");
            });
        }

        function loadCount(action) {
            requestCounter(action, productKey, true).then(function (data) {
                var target = host.querySelector('[data-count="' + action + '"]');
                if (target && Number.isFinite(Number(data.value))) target.textContent = Number(data.value).toLocaleString();
            }).catch(function () {
                var target = host.querySelector('[data-count="' + action + '"]');
                if (target) target.textContent = "0";
            });
        }

        loadCount("like");
        loadCount("dislike");
        updateButtonState();

        host.querySelectorAll("[data-vote]").forEach(function (button) {
            button.addEventListener("click", function () {
                if (savedVote) return;
                var action = button.dataset.vote;
                button.disabled = true;
                host.querySelector(".hotani-vote-status").textContent = "Saving your vote…";
                requestCounter(action, productKey, false).then(function (data) {
                    savedVote = action;
                    try { localStorage.setItem(storageKey, action); } catch (error) {}
                    updateButtonState();
                    var target = host.querySelector('[data-count="' + action + '"]');
                    if (target && Number.isFinite(Number(data.value))) target.textContent = Number(data.value).toLocaleString();
                    host.querySelector(".hotani-vote-status").textContent = "Thank you! Your vote has been recorded on this browser.";
                }).catch(function () {
                    button.disabled = false;
                    host.querySelector(".hotani-vote-status").textContent = "Your vote could not be saved. Please try again.";
                });
            });
        });
    }

    function renderReviews(product) {
        var host = document.getElementById("hotani-product-reviews");
        if (!host || !product) return;

        var approvedMap = window.HOTANI_APPROVED_PRODUCT_REVIEWS || {};
        var reviews = Array.isArray(approvedMap[product.id]) ? approvedMap[product.id].filter(function (review) {
            return review && review.verified === true && Number(review.rating) >= 1 && Number(review.rating) <= 5;
        }) : [];

        var reviewMarkup = reviews.length ? reviews.map(function (review) {
            var rating = Math.max(1, Math.min(5, Math.round(Number(review.rating))));
            var stars = "★★★★★".slice(0, rating) + "☆☆☆☆☆".slice(0, 5 - rating);
            return '<article class="hotani-review-item">' +
                '<div class="hotani-review-stars" aria-label="' + rating + ' out of 5 stars">' + stars + '</div>' +
                '<div class="hotani-review-meta"><strong>' + safeText(review.name || "Verified customer") + '</strong><span>•</span><span>' + safeText(review.date || "") + '</span><span class="hotani-review-verified">✓ Verified purchase</span></div>' +
                '<p class="hotani-review-text">' + safeText(review.text || "") + '</p>' +
            '</article>';
        }).join("") : '<div class="hotani-review-empty">No verified reviews have been published for this product yet. Purchased this item? Share your feedback for verification.</div>';

        var average = reviews.length ? (reviews.reduce(function (sum, review) { return sum + Number(review.rating); }, 0) / reviews.length).toFixed(1) : "—";
        host.innerHTML =
            '<div class="hotani-review-card">' +
                '<h2 class="hotani-engagement-heading">Customer Reviews</h2>' +
                '<p class="hotani-engagement-subtitle">' + (reviews.length ? average + ' / 5 average rating · ' + reviews.length + ' verified review(s)' : 'Honest feedback from verified buyers only.') + '</p>' +
                '<div class="hotani-review-list">' + reviewMarkup + '</div>' +
                '<h3 class="hotani-engagement-heading" style="font-size:16px;margin-top:18px">Share Your Review</h3>' +
                '<p class="hotani-engagement-subtitle">Submit your review here. Our store team will check the order before publishing it.</p>' +
                '<form class="hotani-review-form" id="hotani-review-form">' +
                    '<label>Your Name<input name="customerName" maxlength="60" required autocomplete="name" placeholder="Enter your name"></label>' +
                    '<label>Email (optional)<input name="customerEmail" type="email" maxlength="120" autocomplete="email" placeholder="Your email address"></label>' +
                    '<label>Order Reference<input name="orderReference" maxlength="50" required placeholder="Your order reference"></label>' +
                    '<label>Rating<select name="rating" required><option value="">Select a rating</option><option value="5">★★★★★ — Excellent</option><option value="4">★★★★ — Very good</option><option value="3">★★★ — Good</option><option value="2">★★ — Fair</option><option value="1">★ — Poor</option></select></label>' +
                    '<label>Your Review<textarea name="reviewText" maxlength="700" required placeholder="Share your experience with this product"></textarea></label>' +
                    '<input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">' +
                    '<button class="hotani-review-submit" type="submit">Submit Review</button>' +
                    '<span class="hotani-review-privacy">Your review will be sent to our store email for order verification. It will appear publicly only after approval.</span>' +
                    '<span class="hotani-review-status" role="status" aria-live="polite"></span>' +
                '</form>' +
            '</div>';

        var form = host.querySelector("#hotani-review-form");
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var fields = new FormData(form);
            var name = String(fields.get("customerName") || "").trim();
            var customerEmail = String(fields.get("customerEmail") || "").trim();
            var order = String(fields.get("orderReference") || "").trim();
            var rating = String(fields.get("rating") || "").trim();
            var reviewText = String(fields.get("reviewText") || "").trim();
            var honey = String(fields.get("_honey") || "").trim();
            if (!name || !order || !rating || !reviewText || honey) return;

            var submit = form.querySelector("button[type=submit]");
            var status = form.querySelector(".hotani-review-status");
            submit.disabled = true;
            status.textContent = "Submitting your review…";

            var payload = {
                _subject: "New product review — " + product.name,
                _template: "table",
                _captcha: "true",
                name: name,
                email: customerEmail,
                order_reference: order,
                product_name: product.name,
                product_id: product.id,
                product_url: window.location.href,
                rating: rating + "/5",
                review: reviewText,
                _honey: ""
            };

            fetch("https://formsubmit.co/ajax/hotaniacrylic@gmail.com", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify(payload)
            }).then(function (response) {
                if (!response.ok) throw new Error("Submission service returned an error");
                return response.json();
            }).then(function (result) {
                if (result && result.success === "false") throw new Error("Submission was not accepted");
                form.reset();
                status.textContent = "Thank you! Your review has been sent for verification. It will appear after approval.";
            }).catch(function () {
                status.textContent = "We could not submit your review right now. Please try again later.";
            }).finally(function () {
                submit.disabled = false;
            });
        });
    }

    function renderProductEngagement() {
        var params = new URLSearchParams(window.location.search);
        var productId = params.get("id");
        if (!productId || typeof window.HOTANI_GET_PRODUCT !== "function") return;
        var product = window.HOTANI_GET_PRODUCT(productId);
        if (!product) return;

        var anchor = document.getElementById("hotani-product-engagement");
        if (!anchor) return;
        renderVotes(product);
        renderReviews(product);
    }

    function ensureVisitorCounter() {
        var footer = document.querySelector("#site-footer .footer-bottom") ||
                     document.querySelector(".product-footer") ||
                     document.querySelector("footer");
        var widget = document.getElementById("hotani-visitor-counter");

        if (!widget && footer) {
            widget = document.createElement("div");
            widget.id = "hotani-visitor-counter";
            widget.innerHTML = '<span aria-hidden="true">👥</span><span>Store visitors</span><strong>—</strong><a href="https://counterapi.com/" target="_blank" rel="noopener noreferrer" style="color:#e7c985;font-size:10px;text-decoration:underline">Counter</a>';
            footer.appendChild(widget);
        }

        if (!window.__HOTANI_VISITOR_TRACKED__) {
            window.__HOTANI_VISITOR_TRACKED__ = true;
            var pageKey = "page-" + (window.location.pathname || "/").toLowerCase().replace(/[^a-z0-9]+/g, "-");
            requestCounter("view", pageKey, false).catch(function () { return null; }).then(function () {
                return requestCounter("view", "any", true, "unique=true");
            }).then(function (data) {
                var value = widget && widget.querySelector("strong");
                if (value && Number.isFinite(Number(data.value))) {
                    value.textContent = Number(data.value).toLocaleString();
                }
            }).catch(function () {
                var value = widget && widget.querySelector("strong");
                if (value) value.textContent = "Unavailable";
            });
        }
        return Boolean(widget);
    }

    function renderProductEngagementWithRetry(attempt) {
        var params = new URLSearchParams(window.location.search);
        var productId = params.get("id");
        var product = productId && typeof window.HOTANI_GET_PRODUCT === "function"
            ? window.HOTANI_GET_PRODUCT(productId)
            : null;
        var anchor = document.getElementById("hotani-product-engagement");

        if (product && !anchor) {
            var productContainer = document.getElementById("product-details");
            if (productContainer) {
                anchor = document.createElement("section");
                anchor.className = "hotani-product-engagement";
                anchor.id = "hotani-product-engagement";
                anchor.setAttribute("aria-label", "Product feedback");
                anchor.innerHTML = '<div id="hotani-product-votes"></div><div id="hotani-product-reviews"></div>';
                productContainer.appendChild(anchor);
            }
        }

        if (product && anchor) {
            renderVotes(product);
            renderReviews(product);
            return;
        }

        if (attempt < 40) {
            window.setTimeout(function () {
                renderProductEngagementWithRetry(attempt + 1);
            }, 250);
        }
    }

    function init() {
        ensureVisitorCounter();
        renderProductEngagementWithRetry(0);
    }

    function startWhenReady() {
        var isHome = window.location.pathname === "/" || window.location.pathname.endsWith("/index.html");
        if (isHome) {
            window.addEventListener("hotani:site-ready", init, { once: true });
            if (document.documentElement.classList.contains("hotani-site-loaded")) init();
            window.setTimeout(init, 2200);
        } else if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", init, { once: true });
        } else {
            init();
        }
    }

    startWhenReady();
})();
