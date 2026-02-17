const buttons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".gallery-item");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        // Remove active class from previous
        document.querySelector(".filter-btn.active").classList.remove("active");
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        items.forEach(item => {

            // Always reset first
            item.classList.remove("hide");
            item.classList.remove("show");

            if (filter === "all" || item.classList.contains(filter)) {
                item.classList.add("show");
            } else {
                item.classList.add("hide");
            }

        });

    });
});
