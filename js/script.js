const menuBtn = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

if (menuBtn && menu) {

    menuBtn.addEventListener("click", function () {

        menu.classList.toggle("active");

    });

}



// ================================
// GALLERY FILTER
// ================================

function filterGallery(category) {

    const galleryItems = document.querySelectorAll(".gallery-card");

    galleryItems.forEach(function (item) {

        if (category === "all") {
            item.style.display = "block";
        } 
        else if (item.classList.contains(category)) {
            item.style.display = "block";
        } 
        else {
            item.style.display = "none";
        }

    });

}