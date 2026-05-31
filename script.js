const accordions = document.querySelectorAll(".accordion");

accordions.forEach(item => {
    item.addEventListener("click", () => {
        const panel = item.nextElementSibling;

        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }
    });
});