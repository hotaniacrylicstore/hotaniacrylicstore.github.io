/* HOTANI ACRYLIC STORE - CUSTOMER FEEDBACK INVITATION
   Do not display invented testimonials or ratings.
*/
(function () {
    const section = document.getElementById("customer-reviews");
    if (!section) return;
    section.innerHTML = `
        <div class="section-container">
            <div class="section-heading">
                <span class="section-subtitle">Your Feedback Matters</span>
                <h2>Share Your HOTANI Experience</h2>
                <p>Purchased from us? Share your honest product and delivery experience. We verify each order before publishing a review.</p>
            </div>
            <div class="feedback-invitation">
                <span class="feedback-mark" aria-hidden="true">“</span>
                <h3>Your review helps us serve you better.</h3>
                <p>Tell us about your product, delivery and shopping experience.</p>
                <a class="feedback-button" href="https://wa.me/923336461771?text=Assalam%20o%20Alaikum%2C%20I%20would%20like%20to%20submit%20a%20verified%20product%20review.%20I%20will%20share%20my%20order%20reference%20for%20verification." target="_blank" rel="noopener noreferrer">Submit Verified Review on WhatsApp</a>
            </div>
        </div>
    `;
})();