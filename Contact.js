function sendMessage(event) {
    event.preventDefault();

    // Get values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value.trim();

    // Name validation
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    // Email validation
    if (
        email === "" ||
        !email.includes("@")
    ) {
        alert("Please enter a valid email.");
        return;
    }

    // Phone validation
    if (
        phone === "" ||
        phone.length < 10
    ) {
        alert("Please enter a valid phone number.");
        return;
    }

    // Subject validation
    if (subject === "") {
        alert("Please select a subject.");
        return;
    }

    // Message validation
    if (message === "") {
        alert("Please enter your message.");
        return;
    }

    // Success message
    alert(
        "Thank you, " + name + "!\n\n" +
        "Your message has been received.\n" +
        "Our AUREX team will contact you soon."
    );

    // Clear form
    document.querySelector("form").reset();
}