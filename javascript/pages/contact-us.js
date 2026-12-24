// Contact form
const form = document.getElementById("contact-form");
const numberInput = document.getElementById("number");

const STORAGE_KEY = "megvica_contact_submissions";

// Initialize international phone input
const iti = window.intlTelInput(numberInput, {
    initialCountry: "in",
    separateDialCode: true,
    countrySearch: true,
    countrySelectorMode: "AUTO",
    loadUtils: () =>
        import("https://cdn.jsdelivr.net/npm/intl-tel-input@29.5/dist/js/utils.js")
});

const countryInput = document.getElementById("country");
function updateCountry() {
    if (!countryInput) return;

    const selectedCountry = iti.getSelectedCountryData();
    countryInput.value = selectedCountry.name || "";
}
if (countryInput) {
    numberInput.addEventListener("countrychange", updateCountry);
    updateCountry();
}

// Form submission
form.addEventListener("submit", async function (event) {
    event.preventDefault();

    try {
        // Wait for phone utilities to load
        await iti.promise;
        const phone = numberInput.value.trim();

        // Validate phone only if user entered a number
        if (phone && !iti.isValidNumber()) {
            alert("Please enter a valid phone number.");
            numberInput.focus();
            return;
        }

        const selectedCountry = iti.getSelectedCountryData();
        const formData = {
            fullname: document.getElementById("fullname").value.trim(),
            email: document.getElementById("email").value.trim(),
            company: document.getElementById("company").value.trim(),

            number: numberInput.value.trim(),
            country: selectedCountry.name || "",
            countryCode: selectedCountry.dialCode ? `+${selectedCountry.dialCode}`: "",
            countryIso2: selectedCountry.iso2 || "",

            services: document.getElementById("services").value,
            industry: document.getElementById("industry").value,
            message: document.getElementById("message").value.trim()
        };

        let submissions = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        submissions.push(formData);
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(submissions)
        );

        alert("Your enquiry has been submitted successfully!");
        form.reset();
        iti.setCountry("in");
        updateCountry();

    } catch (error) {
        console.error("Error saving form data:", error);
        alert("Something went wrong. Please try again.");
    }
});
