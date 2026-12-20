let acc = document.getElementsByClassName("accordion");
for (let i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("panel-active");
    const panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  }); 
}

(function () {
  if (window.__megvicaAnimationsLoaded) return;
  window.__megvicaAnimationsLoaded = true;
  const animScript = document.createElement("script");
  animScript.src = "/javascript/components/animations.js";
  animScript.defer = true;
  document.head.appendChild(animScript);
})();