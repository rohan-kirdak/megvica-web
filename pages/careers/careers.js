// Set draft:false only for roles HR has approved
const roles = [
  ["Frontend Developer", "Engineering", "0–1 year", "HTML, CSS, JavaScript"],
  ["Full Stack Developer", "Engineering", "1–2 years", "React, Node.js, MongoDB"],
  ["Software Intern", "Engineering", "Fresher", "Web basics, Git"],
  ["UI/UX Designer", "Design", "0–2 years", "Figma, wireframes, prototypes"],
  ["Business Development Executive", "Business", "0–2 years", "Communication, CRM"]
].map(([title, team, exp, skills]) => ({ title, team, exp, skills, draft: true }));

const local = ["localhost", "127.0.0.1", ""].includes(location.hostname);
const shown = roles.filter((r) => local || !r.draft);

const tabs = document.getElementById("tabs");
const list = document.getElementById("list");
const deptCards = document.querySelectorAll(".dept-card[data-team]");

function show(team) {
  if (tabs) {
    tabs.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.t === team));
    });
  }

  deptCards.forEach((card) => {
    card.classList.toggle("is-active", card.dataset.team === team);
  });

  if (list) {
    const found = shown.filter((r) => team === "All" || r.team === team);
    list.innerHTML =
      found
        .map(
          (r) =>
            `<details><summary>${r.title}<span>${r.exp}${r.draft ? ", sample role" : ""}</span></summary><p>Skills: ${r.skills}</p><a class="btn" href="mailto:info@megvica.com?subject=${encodeURIComponent("Application: " + r.title)}">Apply by email</a></details>`
        )
        .join("") || "<p>No openings right now.</p>";
  }
}

if (tabs) {
  ["All", "Engineering", "Design", "Business"].forEach((t) => {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.t = t;
    b.textContent = `${t} (${shown.filter((r) => t === "All" || r.team === t).length})`;
    b.addEventListener("click", () => show(t));
    tabs.appendChild(b);
  });
}

deptCards.forEach((card) => {
  const team = card.dataset.team;
  const countEl = card.querySelector(".dept-card__count");
  if (countEl) {
    const count = shown.filter((r) => r.team === team).length;
    countEl.textContent = `(${count})`;
  }
  card.addEventListener("click", () => {
    show(team);
    const openings = document.getElementById("openings");
    if (openings) openings.scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll(".seat.open").forEach((s) => {
  s.addEventListener("click", () => {
    show(s.dataset.team);
    const openings = document.getElementById("openings");
    if (openings) openings.scrollIntoView({ behavior: "smooth" });
  });
});

show("All");

// Scroll-triggered one-by-one reveal for "How hiring works"
const hireSection = document.querySelector(".hire");
if (hireSection) {
  const reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    hireSection.classList.add("is-anim-ready");
    const hireObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            hireSection.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    hireObserver.observe(hireSection);
  }
}

// Duplicate each moving photo wall row once so the loop has no gap
document.querySelectorAll(".mw-track").forEach((track) => {
  [...track.children].forEach((item) => {
    const copy = item.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    track.appendChild(copy);
  });
});
