const acc = document.querySelectorAll(".accordion");

acc.forEach(button => {
  button.addEventListener("click", () => {
    const panel = button.nextElementSibling;
    const open = button.classList.toggle("active");
    panel.style.maxHeight = open ? panel.scrollHeight + "px" : null;
  });
});

window.addEventListener("resize", () => {
  document.querySelectorAll(".accordion.active").forEach(button => {
    const panel = button.nextElementSibling;
    panel.style.maxHeight = panel.scrollHeight + "px";
  });
});
