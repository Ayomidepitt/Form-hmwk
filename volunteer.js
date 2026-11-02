// Lab 4: Fix the Form!

// Your job is to make the volunteer interest form work.
console.log("Volunteer form JavaScript loaded.");

const nameInput = document.querySelector("#name");
const result = document.querySelector("#result");
const form = document.querySelector("#volunteerForm");
const emailInput = document.querySelector("#email");
const interestInput = document.querySelector("#interest");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const interest = interestInput.value;

    if (name === "") {
        result.textContent = "Please enter your full name.";
    } else if (email === "") {
        result.textContent = "Please enter your email address.";
    } else if (!emailInput.validity.valid) {
        result.textContent = "Please enter a valid email address.";
    } else if (interest === "") {
        result.textContent = "Please select an area of interest.";
    } else if (interest === "outreach") {
        result.textContent = "Thank you, " + name + "! We have community outreach opportunities to help local neighbors.";
    } else if (interest === "events") {
        result.textContent = "Thank you, " + name + "! You are welcome to help plan and support community events.";
    } else if (interest === "mentoring") {
        result.textContent = "Thank you, " + name + "! Youth mentoring opportunities can let you support and guide young people.";
    } else {
        result.textContent = "Please select a valid area of interest.";
    }
});


// TODO: Select the form, email input, and interest dropdown.

// TODO: Add a submit event listener to the form.

// TODO: Prevent the default form submission.

// TODO: Read the input values and check for missing information.

// TODO: Display helpful errors or an interest-specific response.
