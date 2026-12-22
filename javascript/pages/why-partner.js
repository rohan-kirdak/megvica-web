(function () {
  const section = document.querySelector(".whypartner-section");
  const tabs = Array.from(document.querySelectorAll(".whypartner-tab"));
  const inner = document.getElementById("wp-stage-inner");
  const watermark = document.getElementById("wp-watermark");
  const tagEl = document.getElementById("wp-tag");
  const counterEl = document.getElementById("wp-counter");
  const titleEl = document.getElementById("wp-title");
  const descEl = document.getElementById("wp-desc");
  const pointsEl = document.getElementById("wp-points");
  const progressEl = document.getElementById("wp-progress");

  if (!tabs.length || !inner) return;

  let activeIndex = 0;
  let timer = null;
  let isPaused = false;

  const renderTab = (index) => {
    const tab = tabs[index];
    if (!tab) return;

    tabs.forEach((t, i) => {
      const selected = i === index;
      t.classList.toggle("is-active", selected);
      t.setAttribute("aria-selected", selected ? "true" : "false");
    });

    inner.classList.add("is-switching");

    setTimeout(() => {
      const num = tab.dataset.num;
      watermark.textContent = num;
      tagEl.textContent = tab.dataset.tag;
      counterEl.textContent = `${num} / 06`;
      titleEl.textContent = tab.dataset.title;
      descEl.textContent = tab.dataset.desc;

      const items = (tab.dataset.points || "").split("|").filter(Boolean);
      pointsEl.innerHTML = items
        .map((item) => `<span class="whypartner-point">${item}</span>`)
        .join("");

      progressEl.style.width = `${((index + 1) / tabs.length) * 100}%`;
      inner.classList.remove("is-switching");
    }, 180);

    activeIndex = index;
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => renderTab(index));
    tab.addEventListener("mouseenter", () => {
      isPaused = true;
      renderTab(index);
    });
  });

  if (section) {
    section.addEventListener("mouseenter", () => (isPaused = true));
    section.addEventListener("mouseleave", () => (isPaused = false));
  }

  timer = setInterval(() => {
    if (!isPaused) {
      const next = (activeIndex + 1) % tabs.length;
      renderTab(next);
    }
  }, 4500);
})();
