
// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// MEMBERSHIP PLAN SELECTION

const planButtons = document.querySelectorAll(".plan-btn");
const planSelect = document.getElementById("plan");

planButtons.forEach(button => {
    button.addEventListener("click", () => {

        const selectedPlan = button.dataset.plan;

        planSelect.value = selectedPlan;

        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });

    });
});


// ENQUIRY FORM - TEMPORARY FRONTEND VERSION

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const plan = document.getElementById("plan").value;
    const message = document.getElementById("message").value;

    const formMessage = document.getElementById("formMessage");

    const enquiryData = {
        name,
        email,
        phone,
        plan,
        message
    };

    try {

        const response = await fetch("http://localhost:3000/api/enquiries", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(enquiryData)
        });

        const result = await response.json();

        if (response.ok) {

            formMessage.textContent = "Enquiry submitted successfully!";
            formMessage.style.color = "#c8f000";

            enquiryForm.reset();

        } else {

            formMessage.textContent = result.message || "Something went wrong!";
            formMessage.style.color = "red";

        }

    } catch (error) {

        console.log("Error:", error);

        formMessage.textContent = "Unable to connect to server!";
        formMessage.style.color = "red";

    }

});



// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".about-box, .plans-box, .program-card, " +
    ".facility-card, .trainer-card, " +
    ".schedule-section, .testimonial, .cta, " +
    ".contact-section"
);

// Add animation classes
revealElements.forEach((element, index) => {

    element.classList.add("reveal");

    // Small stagger between cards
    if (
        element.classList.contains("program-card") ||
        element.classList.contains("trainer-card")
    ) {
        element.style.transitionDelay =
            `${(index % 4) * 100}ms`;
    }

});


// Detect when elements enter the screen

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            // Stop observing after animation
            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


// Start observing elements

revealElements.forEach(element => {
    observer.observe(element);
});
