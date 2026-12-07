/*
  Shriyansh Online and Xerox Centre - Main JavaScript
  Covering Syllabus Module 6 (Logic/Functions) & Module 7 (DOM & Events)
*/

document.addEventListener("DOMContentLoaded", () => {
    
    /* 1. Mobile Menu Toggle (Module 7.3, 7.4) */
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
    }

    /* 2. Interactive Service Category Filter (Module 7.2, 7.3) */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const catalogCards = document.querySelectorAll(".catalog-card");

    if (filterButtons.length > 0 && catalogCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener("click", (e) => {
                filterButtons.forEach(btn => btn.classList.remove("active"));
                e.currentTarget.classList.add("active");

                const filterValue = e.currentTarget.getAttribute("data-filter");

                catalogCards.forEach(card => {
                    const cardCategory = card.getAttribute("data-category");
                    if (filterValue === "all" || cardCategory === filterValue) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }

    /* 3. Contact Form Validation & Submission Handling (Module 6.4, 7.4) */
    const inquiryForm = document.getElementById("inquiry-form");
    const formFeedback = document.getElementById("form-feedback");
    const resetBtn = document.getElementById("reset-btn");

    if (inquiryForm) {
        inquiryForm.addEventListener("submit", (e) => {
            const fullName = document.getElementById("fullname").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const message = document.getElementById("message").value.trim();

            if (fullName.length < 3) {
                e.preventDefault();
                showFeedback("Please enter a valid full name (at least 3 characters).", "error");
                return;
            }

            if (email === "" || !email.includes("@")) {
                e.preventDefault();
                showFeedback("Please enter a valid email address.", "error");
                return;
            }

            if (phone.length < 10) {
                e.preventDefault();
                showFeedback("Please enter a valid 10-digit phone number.", "error");
                return;
            }

            if (message.length < 5) {
                e.preventDefault();
                showFeedback("Please enter a more descriptive message (at least 5 characters).", "error");
                return;
            }

            showFeedback("Form validated successfully! Opening email client...", "success");
        });
    }

    if (resetBtn && inquiryForm) {
        resetBtn.addEventListener("click", () => {
            inquiryForm.reset();
            if (formFeedback) {
                formFeedback.textContent = "";
                formFeedback.className = "form-feedback";
            }
        });
    }

    function showFeedback(text, type) {
        if (formFeedback) {
            formFeedback.textContent = text;
            formFeedback.className = `form-feedback ${type}`;
        }
    }

});
