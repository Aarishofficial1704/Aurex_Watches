// Filter watches
function filterWatch(category) {
    let watches = document.querySelectorAll(".watch-card");
    watches.forEach(function(watch) {
        if (category === "all" || watch.dataset.category === category) {
            watch.style.display = "block";
        } else {
            watch.style.display = "none";
        }
    });
}


// Search watches
function searchWatch() {
    let search = document.getElementById("searchInput").value.toLowerCase();
    let watches =document.querySelectorAll(".watch-card");

    watches.forEach(function(watch) {
        let name = watch.querySelector("h2").textContent.toLowerCase();
        if (name.includes(search)) {
            watch.style.display = "block";
        } else {
            watch.style.display = "none";
        }
    });
}


// Buy button
function buyWatch(watchName) {
    alert(
        watchName + "added to your shopping cart!"
    );
}