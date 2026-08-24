//AUREX button
function showMessage() {
    alert(
        "Welcome to AUREX! " +
        "Explore our collection and find your perfect watch."
    );
}


// Animated statistics
function animateNumber(id, target) {
    let number = 0;
    let element = document.getElementById(id);
    let interval = setInterval(function () {
        number += Math.ceil(target / 50);
        if (number >= target) {
            number = target;
            clearInterval(interval);
        }
        element.textContent = number + "+";
    }, 30);
}


// Start statistics animation
window.addEventListener("load", function () {
    animateNumber("customers", 5000);
    animateNumber("watches", 50);
    animateNumber("years", 10);
    animateNumber("countries", 25);
});