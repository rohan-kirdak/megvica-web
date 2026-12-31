
const form = document.getElementById("contact-form");
const numberInput = document.getElementById("number");

const submitButton = document.getElementById("submit-button");
const submitButtonDefaultHTML = submitButton.innerHTML;

const industryInput = document.getElementById("industry");
const otherIndustryWrapper = document.getElementById(
    "other-industry-wrapper"
);
const otherIndustryInput = document.getElementById(
    "other-industry"
);

// Initialize intl-tel-input on the phone field
const iti =
    typeof window.intlTelInput === "function" && numberInput
        ? window.intlTelInput(numberInput, {
              initialCountry: "in",
              separateDialCode: true,
              loadUtils: () =>
                  import(
                      "https://cdn.jsdelivr.net/npm/intl-tel-input@29.5/dist/js/utils.js"
                  ),
          })
        : null;

// Worklane CRM API
const CRM_API_URL =
    "http://localhost:5000/api/public/enquiries";

// Show/hide Other industry field
industryInput.addEventListener("change", function () {

    const isOther = this.value === "Other";

    otherIndustryWrapper.hidden = !isOther;

    otherIndustryInput.required = isOther;

    if (!isOther) {
        otherIndustryInput.value = "";
    }

});

// Form submission
form.addEventListener("submit", async function (event) {

    event.preventDefault();

    try {

        // Wait for phone utilities if intl-tel-input is loaded
        if (iti && iti.promise) {
            await iti.promise;
        }

        const fullname = document
            .getElementById("fullname")
            .value.trim();

        const email = document
            .getElementById("email")
            .value.trim();

        const company = document
            .getElementById("company")
            .value.trim();

        const phone = numberInput.value.trim();

        const service = document
            .getElementById("services")
            .value;

        const industry = industryInput.value;

        const message = document
            .getElementById("message")
            .value.trim();

        // Validate phone if entered
        if (phone && iti && iti.isValidNumber() === false) {

            alert("Please enter a valid phone number.");

            numberInput.focus();

            return;
        }

        // Validate Other industry
        if (
            industry === "Other" &&
            !otherIndustryInput.value.trim()
        ) {

            alert("Please specify your industry.");

            otherIndustryInput.focus();

            return;
        }

        // Final industry value
        const finalIndustry =
            industry === "Other"
                ? otherIndustryInput.value.trim()
                : industry;

        // Prepare CRM payload
        const enquiryData = {

            customer_name: fullname,

            email: email,

            company: company || null,

            phone: phone
                ? (iti ? iti.getNumber() || phone : phone)
                : null,

            service: service,

            industry: finalIndustry,

            requirement: message

        };

        // Disable button during submission
        submitButton.disabled = true;

        submitButton.textContent = "Submitting...";

        // Send enquiry to Worklane CRM
        const response = await fetch(CRM_API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(enquiryData)

        });

        const result = await response.json();

        if (!response.ok) {

            throw new Error(
                result.error?.message ||
                result.message ||
                "Unable to submit your enquiry."
            );

        }

        // Success
        alert(
            "Thank you! Your enquiry has been submitted successfully."
        );

        form.reset();

        if (iti) {
            iti.setCountry("in");
        }

        otherIndustryWrapper.hidden = true;

        otherIndustryInput.required = false;

    } catch (error) {

        console.error(
            "Contact form submission error:",
            error
        );

        alert(
            error.message ||
            "Something went wrong. Please try again."
        );

    } finally {

        submitButton.disabled = false;

        submitButton.innerHTML = submitButtonDefaultHTML;

    }

});
