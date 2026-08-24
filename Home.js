//OFFER
function showOffer() {
    alert(
        "🎉 AUREX Special Offer!\n\n" +
        "Get 15% OFF on selected watches.\n\n" +
        "Use code: AUREX15"
    );
}

// NEWSLETTER 
function subscribe() {
    let email = document.getElementById("email").value;
    if (email === "") {
        alert("Please enter your email address.");
        return;
    }
    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }
    alert(
        "Thank you for subscribing to AUREX! ⌚"
    );
    document.getElementById("email").value = "";
}

// WATCH CARD CLICK 
let watchCards =document.querySelectorAll(".watch-card");
watchCards.forEach(function(card) {
    card.addEventListener("click", function() {
        let watchName = card.querySelector("h3").textContent;
        console.log("Selected Watch: " + watchName);
    });
});