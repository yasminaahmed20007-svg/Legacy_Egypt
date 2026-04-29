
document.addEventListener("DOMContentLoaded", () =>
    {
    const content = document.querySelector('.main-content');
    content.style.opacity = "0";
    content.style.transition = "opacity 2s ease-in-out, transform 1.5s ease-out";
    content.style.transform = "translateY(20px)"; 
    setTimeout(() => {
        content.style.opacity = "1";
        content.style.transform = "translateY(0)";
    }, 500);
});
