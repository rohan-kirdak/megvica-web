document.addEventListener("DOMContentLoaded", () => {
    const pracImage = document.querySelector(".prac-image");
    const image = pracImage?.querySelector("img");
    if (!pracImage || !image) return;
    // Disable mouse parallax for touch devices
    if (window.matchMedia("(hover: none)").matches) return;
    pracImage.addEventListener("mousemove", (event) => {
        const rect = pracImage.getBoundingClientRect();
        // Calculate mouse position
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        // Image movement
        const moveX = x * -18;
        const moveY = y * -18;
        image.style.transition = "transform 600ms ease-out";
        image.style.transform =
            `scale(1.08) translate(${moveX}px, ${moveY}px)`;

    });
    // Return image to original position
    pracImage.addEventListener("mouseleave", () => {
        image.style.transition = "transform 600ms ease-out";
        image.style.transform = "scale(1.08) translate(0, 0)";
    });
});
