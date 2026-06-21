document.addEventListener("DOMContentLoaded", () => {

    const categories = document.querySelectorAll(".categories a");

    categories.forEach(category => {

        category.addEventListener("mouseenter", () => {
            category.style.transform = "scale(1.08)";
        });

        category.addEventListener("mouseleave", () => {
            category.style.transform = "scale(1)";
        });

    });

    console.log("🍳 Cocino Loaded Successfully!");
});