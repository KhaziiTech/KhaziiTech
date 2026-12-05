/* =========================================
   KHAZIITECH NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    function closeMobileMenu() {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    }

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });

}


/* =========================================
   KHAZIITECH EMAILJS INITIALIZATION
========================================= */

const EMAILJS_PUBLIC_KEY = "edlb44s9vOKnb_Hcj";

if (window.emailjs) {
    window.emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });
}


/* =========================================
   KHAZIITECH CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (!window.emailjs) {
            formStatus.textContent =
                "The contact service is unavailable. Please try again later.";
            formStatus.style.color = "#D93025";
            return;
        }

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        formStatus.textContent = "Sending your message...";
        formStatus.style.color = "#06172D";

        try {

            await window.emailjs.sendForm(
                "service_lo34nkg",
                "template_xpcqjld",
                contactForm
            );

            formStatus.textContent =
                "Message sent successfully! Thank you for contacting KhaziiTech.";

            formStatus.style.color = "#008B70";
            contactForm.reset();

        } catch (error) {

            console.error("EmailJS error:", error);

            formStatus.textContent =
                "Message could not be sent. Please try again.";

            formStatus.style.color = "#D93025";

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Send Message →";
            }

        }

    });

}
