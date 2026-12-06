/* HOTANI ACRYLIC STORE — HOMEPAGE CUSTOMER FEEDBACK FORM */
(function () {
    "use strict";
    var section = document.getElementById("customer-reviews");
    if (!section) return;

    var style = document.createElement("style");
    style.textContent = [
        "#customer-reviews .section-container{max-width:900px;margin:0 auto}",
        "#customer-reviews .section-heading{text-align:center;margin-bottom:22px}",
        "#customer-reviews .feedback-invitation{max-width:680px;margin:0 auto;padding:24px;background:#fffaf0;border:1px solid #e4c98f;border-radius:14px;box-shadow:0 8px 26px rgba(70,48,18,.07)}",
        "#customer-reviews .feedback-mark{display:block;text-align:center;font-size:38px;color:#c18a2c;line-height:1}",
        "#customer-reviews .feedback-invitation h3{text-align:center;color:#39250e;margin:8px 0}",
        "#customer-reviews .feedback-invitation>p{text-align:center;color:#72542b;font-size:13px;line-height:1.7}",
        "#customer-reviews .homepage-feedback-form{display:grid;gap:12px;margin-top:18px}",
        "#customer-reviews .homepage-feedback-form label{display:grid;gap:6px;color:#4a3218;font-size:13px;font-weight:700}",
        "#customer-reviews .homepage-feedback-form input,#customer-reviews .homepage-feedback-form select,#customer-reviews .homepage-feedback-form textarea{width:100%;box-sizing:border-box;padding:12px;border:1px solid #d7bd8d;border-radius:8px;background:#fff;color:#30200f;font:14px Arial,sans-serif}",
        "#customer-reviews .homepage-feedback-form textarea{min-height:100px;resize:vertical}",
        "#customer-reviews .feedback-button{display:inline-flex;justify-content:center;align-items:center;padding:13px 18px;border:0;border-radius:8px;background:#68420f;color:#fff9e9;font-weight:800;cursor:pointer}",
        "#customer-reviews .feedback-note{color:#80633a;font-size:11px;line-height:1.6;text-align:center}"
    ].join("\n");
    document.head.appendChild(style);

    section.innerHTML = `
        <div class="section-container">
            <div class="section-heading">
                <span class="section-subtitle">Your Feedback Matters</span>
                <h2>Share Your HOTANI Experience</h2>
                <p>Purchased from us? Send your feedback and order reference for verification.</p>
            </div>
            <div class="feedback-invitation">
                <span class="feedback-mark" aria-hidden="true">“</span>
                <h3>Your review helps us serve you better.</h3>
                <p>Tell us about your product, delivery and shopping experience.</p>
                <form class="homepage-feedback-form" id="hotani-home-feedback">
                    <label>Your Name<input name="customerName" maxlength="60" required autocomplete="name" placeholder="Enter your name"></label>
                    <label>Order Reference<input name="orderReference" maxlength="50" required placeholder="Your WhatsApp order reference"></label>
                    <label>Product Name<input name="productName" maxlength="100" required placeholder="Which product did you buy?"></label>
                    <label>Rating<select name="rating" required><option value="">Select a rating</option><option value="5">★★★★★ — Excellent</option><option value="4">★★★★ — Very good</option><option value="3">★★★ — Good</option><option value="2">★★ — Fair</option><option value="1">★ — Poor</option></select></label>
                    <label>Your Feedback<textarea name="reviewText" maxlength="700" required placeholder="Write your honest feedback"></textarea></label>
                    <button class="feedback-button" type="submit">Submit Customer Feedback on WhatsApp</button>
                    <span class="feedback-note">We verify the order before publishing any customer review. No unverified reviews or ratings are displayed.</span>
                </form>
            </div>
        </div>
    `;

    var form = section.querySelector("#hotani-home-feedback");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var fields = new FormData(form);
        var name = String(fields.get("customerName") || "").trim();
        var order = String(fields.get("orderReference") || "").trim();
        var product = String(fields.get("productName") || "").trim();
        var rating = String(fields.get("rating") || "").trim();
        var review = String(fields.get("reviewText") || "").trim();
        if (!name || !order || !product || !rating || !review) return;

        var message = [
            "Assalam o Alaikum! I would like to submit customer feedback for verification.",
            "",
            "Customer Name: " + name,
            "Order Reference: " + order,
            "Product: " + product,
            "Rating: " + rating + "/5",
            "Feedback: " + review,
            "",
            "Please verify my order before publishing this feedback."
        ].join("\n");
        window.open("https://wa.me/923336461771?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    });
})();
