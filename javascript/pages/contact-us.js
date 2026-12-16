
//Form submission
const form = document.getElementById("contact-form");
const STORAGE_KEY = "megvica_contact_submissions";

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = {
        fullname: document.getElementById("fullname").value.trim(),
        email: document.getElementById("email").value.trim(),
        company: document.getElementById("company").value.trim(),
        number: document.getElementById("number").value.trim(),
        services: document.getElementById("services").value,
        industry: document.getElementById("industry").value,
        message: document.getElementById("message").value.trim(),
    };


    try {
        let submissions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        submissions.push(formData);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
        alert("Your enquiry has been submitted successfully!");
        form.reset();
    } 

    catch (error) {
        console.error("Error saving form data:", error);
        alert("Something went wrong. Please try again.");
    }
});