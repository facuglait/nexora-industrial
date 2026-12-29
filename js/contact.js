// Contact form: checks the fields in the browser and shows the result.
// Nothing is sent or stored, because the website has no backend.

const form = document.getElementById("contact-form");
const success = document.getElementById("contact-success");
const successName = document.getElementById("success-name");
const newMessage = document.getElementById("new-message");

// One rule per required field: it returns an error text, or "" if it is valid.
const rules = {
    name: (field) =>
        field.value.trim().length >= 2 ? "" : "Please enter your full name.",

    email: (field) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())
            ? ""
            : "Please enter a valid email, such as name@company.com.",

    enquiry: (field) =>
        field.value ? "" : "Please select a type of enquiry.",

    message: (field) =>
        field.value.trim().length >= 10
            ? ""
            : "Please write a message of at least 10 characters.",

    privacy: (field) =>
        field.checked ? "" : "Please accept the privacy policy."
};

// Checks one field, shows or clears its error, and returns true if it is valid.
function validateField(id) {
    const field = document.getElementById(id);
    const error = rules[id](field);

    document.getElementById(id + "-error").textContent = error;
    field.setAttribute("aria-invalid", error !== "");

    return error === "";
}

// Use our own messages instead of the browser's default ones.
form.noValidate = true;

form.addEventListener("submit", (event) => {
    event.preventDefault(); // Do not reload the page.

    const invalid = Object.keys(rules).filter((id) => !validateField(id));

    if (invalid.length > 0) {
        document.getElementById(invalid[0]).focus();
        return;
    }

    // textContent shows the name as plain text, never as HTML.
    successName.textContent = form.elements.name.value.trim();
    form.hidden = true;
    success.hidden = false;
    success.focus();
});

// After a first error, check the field again while the user corrects it.
form.addEventListener("input", (event) => {
    if (event.target.getAttribute("aria-invalid") === "true") {
        validateField(event.target.id);
    }
});

newMessage.addEventListener("click", () => {
    form.reset();
    success.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
});
