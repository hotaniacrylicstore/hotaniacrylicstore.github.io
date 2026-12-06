/* HOTANI ACRYLIC STORE — CONFETTI INSIDE GRAND OPENING OFFER BOXES */
(function () {
    "use strict";
    if (window.__HOTANI_OFFER_CONFETTI__) return;
    window.__HOTANI_OFFER_CONFETTI__ = true;

    var colors = ["#f6d77a", "#fff4d6", "#d7a64a", "#ffffff", "#b9822d"];
    var style = document.createElement("style");
    style.textContent = [
        ".hotani-offer-confetti{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;border-radius:inherit}",
        ".hotani-offer-confetti-piece{position:absolute;top:-14px;display:block;width:6px;height:10px;border-radius:2px;opacity:.8;animation:hotani-offer-fall var(--fall-time) linear var(--fall-delay) infinite}",
        ".hotani-offer-confetti-piece.circle{width:5px;height:5px;border-radius:50%}",
        "@keyframes hotani-offer-fall{0%{top:-14px;transform:translateX(0) rotate(0);opacity:0}8%{opacity:.85}88%{opacity:.75}100%{top:calc(100% + 14px);transform:translateX(var(--drift)) rotate(620deg);opacity:0}}",
        ".hotani-offer-burst-piece{position:absolute;top:12%;width:6px;height:10px;pointer-events:none;z-index:2;animation:hotani-offer-burst 2.2s ease-out forwards}",
        "@keyframes hotani-offer-burst{0%{opacity:0;transform:translateY(-8px) rotate(0)}15%{opacity:.9}100%{opacity:0;transform:translate(var(--burst-x),180px) rotate(600deg)}}",
        "#hotani-visitor-counter{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:12px auto 4px;padding:10px 14px;max-width:260px;border:1px solid rgba(224,190,125,.55);border-radius:9px;background:rgba(255,249,233,.10);color:#f8e8c5;font:600 13px/1.4 Arial,sans-serif;text-align:center}",
        "#hotani-visitor-counter strong{color:#ffe09a;font-size:16px;font-weight:800}",
        ".product-footer #hotani-visitor-counter{color:#f8e8c5}",
        ".hotani-product-engagement{max-width:1000px;margin:34px auto 48px;padding:0 16px;color:#3b2a16}",
        ".hotani-vote-card,.hotani-review-card{background:#fff9e9;border:1px solid #e3c98e;border-radius:12px;padding:20px;margin:0 0 18px;box-shadow:0 4px 16px rgba(91,62,22,.06)}",
        ".hotani-engagement-heading{margin:0 0 7px;color:#39250e;font-size:20px;font-weight:800}",
        ".hotani-engagement-subtitle{margin:0 0 15px;color:#72542b;font-size:13px;line-height:1.7}",
        ".hotani-vote-actions{display:flex;gap:12px;flex-wrap:wrap}",
        ".hotani-vote-button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:130px;padding:11px 16px;border:1px solid #cba75f;border-radius:8px;background:#fffdf7;color:#513716;font-weight:800;cursor:pointer}",
        ".hotani-vote-button:hover,.hotani-vote-button.is-selected{background:#68420f;color:#fff9e9;border-color:#68420f}",
        ".hotani-vote-button:disabled{cursor:default;opacity:.85}",
        ".hotani-vote-status{margin:11px 0 0;color:#72542b;font-size:12px}",
        ".hotani-review-list{display:grid;gap:12px;margin:15px 0}",
        ".hotani-review-item{padding:14px;border:1px solid #ead8b6;border-radius:8px;background:#fffdf7}",
        ".hotani-review-stars{color:#a66c16;letter-spacing:2px;font-size:16px}",
        ".hotani-review-meta{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:4px 0;color:#72542b;font-size:12px}",
        ".hotani-review-verified{color:#286b43;font-weight:800}",
        ".hotani-review-text{margin:7px 0 0;color:#59401f;font-size:13px;line-height:1.7}",
        ".hotani-review-empty{padding:14px;border:1px dashed #d9bd84;border-radius:8px;color:#72542b;background:rgba(255,255,255,.4);font-size:13px}",
        ".hotani-review-form{display:grid;gap:12px;margin-top:17px}",
        ".hotani-review-form label{display:grid;gap:6px;color:#4a3218;font-size:13px;font-weight:800}",
        ".hotani-review-form input,.hotani-review-form select,.hotani-review-form textarea{width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid #c9aa70;border-radius:7px;background:#fff;color:#30200f;font:500 14px Arial,sans-serif}",
        ".hotani-review-form textarea{min-height:95px;resize:vertical}",
        ".hotani-review-submit{justify-self:start;border:0;border-radius:8px;padding:12px 18px;background:#68420f;color:#fff9e9;font-weight:800;cursor:pointer}",
        ".hotani-review-submit:hover{background:#4f3008}",
        ".hotani-review-privacy{color:#80633a;font-size:11px;line-height:1.6}",
        "@media(max-width:600px){.hotani-vote-card,.hotani-review-card{padding:15px}.hotani-vote-button{flex:1;min-width:0}.hotani-engagement-heading{font-size:18px}}",
        "@media(prefers-reduced-motion:reduce){.hotani-offer-confetti-piece,.hotani-offer-burst-piece{animation:none;display:none}}"
    ].join("\n");
    document.head.appendChild(style);

    function decorateOfferBox(box) {
        if (!box || box.querySelector(".hotani-offer-confetti")) return;
        box.style.position = "relative";
        box.style.overflow = "hidden";
        box.style.isolation = "isolate";
        Array.prototype.forEach.call(box.children, function (child) {
            if (!child.classList.contains("hotani-offer-confetti")) {
                child.style.position = "relative";
                child.style.zIndex = "1";
            }
        });
        var layer = document.createElement("div");
        layer.className = "hotani-offer-confetti";
        layer.setAttribute("aria-hidden", "true");
        for (var i = 0; i < 11; i++) {
            var piece = document.createElement("span");
            piece.className = "hotani-offer-confetti-piece" + (i % 4 === 0 ? " circle" : "");
            piece.style.left = (4 + Math.random() * 92) + "%";
            piece.style.background = colors[i % colors.length];
            piece.style.setProperty("--fall-time", (3.8 + Math.random() * 4.2) + "s");
            piece.style.setProperty("--fall-delay", (-Math.random() * 7) + "s");
            piece.style.setProperty("--drift", ((Math.random() * 46) - 23) + "px");
            layer.appendChild(piece);
        }
        box.insertBefore(layer, box.firstChild);
    }

    function scanOfferBoxes() {
        document.querySelectorAll("#hotani-grand-opening, .grand-opening-offer").forEach(decorateOfferBox);
    }

    function launchBoxBurst() {
        document.querySelectorAll("#hotani-grand-opening, .grand-opening-offer").forEach(function (box) {
            decorateOfferBox(box);
            var layer = box.querySelector(".hotani-offer-confetti");
            if (!layer) return;
            for (var i = 0; i < 14; i++) {
                var piece = document.createElement("span");
                piece.className = "hotani-offer-burst-piece";
                piece.style.left = (4 + Math.random() * 92) + "%";
                piece.style.background = colors[Math.floor(Math.random() * colors.length)];
                piece.style.setProperty("--burst-x", ((Math.random() * 80) - 40) + "px");
                layer.appendChild(piece);
                window.setTimeout(function (node) { node.remove(); }, 2400, piece);
            }
        });
    }

    function start() {
        scanOfferBoxes();
        var observer = new MutationObserver(scanOfferBoxes);
        observer.observe(document.body, { childList: true, subtree: true });
        window.addEventListener("hotani:celebration-burst", launchBoxBurst);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }
})();
