/* HOTANI ACRYLIC STORE — HOMEPAGE CUSTOMER FEEDBACK FORM
   Submissions are emailed for manual verification; approved reviews are
   added to data/product-reviews.js and then displayed on the website.
*/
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
        "#customer-reviews .feedback-button:disabled{opacity:.65;cursor:wait}",
        "#customer-reviews .feedback-note{color:#80633a;font-size:11px;line-height:1.6;text-align:center}",
        "#customer-reviews .feedback-status{display:block;min-height:18px;color:#286b43;font-size:12px;line-height:1.5;text-align:center}"
    ].join("\n");
    document.head.appendChild(style);

    section.innerHTML = `
        <div class="section-container">
            <div class="section-heading">
                <span class="section-subtitle">Your Feedback Matters</span>
                <h2>Share Your HOTANI Experience</h2>
                <p>Purchased from us? Share your feedback and order reference for verification.</p>
            </div>
            <div class="feedback-invitation">
                <span class="feedback-mark" aria-hidden="true">“</span>
                <h3>Your review helps us serve you better.</h3>
                <p>Tell us about your product, delivery and shopping experience.</p>
                <form class="homepage-feedback-form" id="hotani-home-feedback">
                    <label>Your Name<input name="customerName" maxlength="60" required autocomplete="name" placeholder="Enter your name"></label>
                    <label>Email (optional)<input name="customerEmail" type="email" maxlength="120" autocomplete="email" placeholder="Your email address"></label>
                    <label>Order Reference<input name="orderReference" maxlength="50" required placeholder="Your order reference"></label>
                    <label>Product Name<input name="productName" maxlength="100" required placeholder="Which product did you buy?"></label>
                    <label>Rating<select name="rating" required><option value="">Select a rating</option><option value="5">★★★★★ — Excellent</option><option value="4">★★★★ — Very good</option><option value="3">★★★ — Good</option><option value="2">★★ — Fair</option><option value="1">★ — Poor</option></select></label>
                    <label>Your Feedback<textarea name="reviewText" maxlength="700" required placeholder="Write your honest feedback"></textarea></label>
                    <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
                    <button class="feedback-button" type="submit">Submit Customer Feedback</button>
                    <span class="feedback-note">Your feedback is sent to our store email for verification. It will appear publicly only after approval.</span>
                    <span class="feedback-status" role="status" aria-live="polite"></span>
                </form>
            </div>
        </div>
    `;

    var form = section.querySelector("#hotani-home-feedback");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var fields = new FormData(form);
        var name = String(fields.get("customerName") || "").trim();
        var customerEmail = String(fields.get("customerEmail") || "").trim();
        var order = String(fields.get("orderReference") || "").trim();
        var product = String(fields.get("productName") || "").trim();
        var rating = String(fields.get("rating") || "").trim();
        var review = String(fields.get("reviewText") || "").trim();
        var honey = String(fields.get("_honey") || "").trim();
        if (!name || !order || !product || !rating || !review || honey) return;

        var button = form.querySelector("button[type=submit]");
        var status = form.querySelector(".feedback-status");
        button.disabled = true;
        status.textContent = "Submitting your feedback…";

        fetch("https://formsubmit.co/ajax/hotaniacrylic@gmail.com", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
                _subject: "New HOTANI customer feedback — " + product,
                _template: "table",
                _captcha: "true",
                name: name,
                email: customerEmail,
                order_reference: order,
                product_name: product,
                rating: rating + "/5",
                feedback: review,
                source: "Homepage customer feedback",
                page_url: window.location.href,
                _honey: ""
            })
        }).then(function (response) {
            if (!response.ok) throw new Error("Submission service returned an error");
            return response.json();
        }).then(function (result) {
            if (result && result.success === "false") throw new Error("Submission was not accepted");
            form.reset();
            status.textContent = "Thank you! Your feedback has been sent for verification.";
        }).catch(function () {
            status.textContent = "We could not submit your feedback right now. Please try again later.";
        }).finally(function () {
            button.disabled = false;
        });
    });
})();
