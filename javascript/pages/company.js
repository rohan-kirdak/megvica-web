const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Smooth page scrolling */
if (window.Lenis && !still) {
  const lenis = new Lenis();
  const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

/* Headings: split into letters for the hover wave (not in About) */
document.querySelectorAll('.mg-headline:not(#mgHeadline)').forEach(h => {
  const text = h.textContent.trim();
  let n = 0;
  h.setAttribute('aria-label', text);
  h.innerHTML = text.split(/\s+/).map(word =>
    `<span class="w" aria-hidden="true">${[...word].map(ch => `<span class="c" style="--n:${n++}">${ch}</span>`).join('')}</span>`
  ).join(' ');
});

/* About: paragraphs slide in one after another */
if (!still) {
  const io = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('in');
    io.unobserve(target);
  }), { threshold: 0.2 });
  document.querySelectorAll('.mg-copy > p').forEach((p, i) => {
    p.classList.add('reveal');
    p.style.transitionDelay = `${i * 70}ms`;
    io.observe(p);
  });
}

/* Principles: 3D ring */
(() => {
  const ring = document.querySelector('.pv-ring');
  if (!ring) return;
  const stage = ring.querySelector('.pv-stage');
  const cards = [...ring.querySelectorAll('.pv-card')];
  const controls = ring.closest('.pv-section').querySelector('.pv-controls');
  const total = cards.length;
  const DELAY = 8000; // time each card stays, in ms
  let pos = 0, held = false, timer, startX = 0;
  const wrap = n => ((n % total) + total) % total;

  const draw = () => {
    const front = wrap(pos);
    cards.forEach((card, i) => {
      const a = ((i - pos) / total) * Math.PI * 2;
      const depth = (1 - Math.cos(a)) / 2;
      const x = Math.sin(a) * Math.min(520, innerWidth * 0.4);
      card.style.transform = `translateX(${x}px) translateZ(${-600 * depth}px) rotateY(${-38 * Math.sin(a)}deg)`;
      card.style.opacity = 1 - depth * 0.75;
      card.style.filter = `blur(${depth * 4}px)`;
      card.style.zIndex = Math.round((1 - depth) * 10);
      card.classList.toggle('is-front', i === front);
      card.setAttribute('aria-hidden', i !== front);
    });
  };
  const play = () => {
    clearInterval(timer);
    if (!still) timer = setInterval(() => {
      const busy = held || ring.contains(document.activeElement) || controls.querySelector(':focus-visible');
      if (!busy) { pos++; draw(); }
    }, DELAY);
  };
  const go = step => { pos += step; draw(); play(); };

  controls.querySelector('.pv-prev').addEventListener('click', () => go(-1));
  controls.querySelector('.pv-next').addEventListener('click', () => go(1));

  cards.forEach((card, i) => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
    card.addEventListener('pointerenter', () => { held = true; });
    card.addEventListener('pointerleave', () => { held = false; play(); });
    card.addEventListener('click', () => {
      let step = wrap(i - pos);
      if (step > total / 2) step -= total;
      if (step) go(step);
    });
  });

  ring.addEventListener('keydown', e => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (step) { e.preventDefault(); go(step); }
  });
  stage.addEventListener('touchstart', e => { startX = e.touches[0].clientX; held = true; }, { passive: true });
  stage.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    held = false;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  });

  addEventListener('resize', draw);
  draw();
  play();
})();

/* Journey: blocks are built from the milestone cards */
(() => {
  const section = document.querySelector('.jn');
  if (!section) return;
  const svg = section.querySelector('.jn-tower');
  const cards = [...section.querySelectorAll('.jn-card')];
  const total = cards.length;
  const height = total * 70 + 70;
  svg.setAttribute('viewBox', `0 0 300 ${height}`);

  const defs = '<defs><linearGradient id="jnFront" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f8cff"/><stop offset="1" stop-color="#1746ad"/></linearGradient></defs>';
  svg.innerHTML = defs + cards.map((card, i) => {
    const y = height - 90 - i * 70;
    return `<g class="jn-bk">
      <path class="jn-wire" d="M50 ${y}l28-20h160v58l-28 20H50zM50 ${y}h160v58M210 ${y}l28-20"/>
      <g class="jn-solid"><rect x="50" y="${y}" width="160" height="58" rx="4" fill="url(#jnFront)"/>
      <path d="M50 ${y}l28-20h160l-28 20z" fill="#9fdcff"/><path d="M210 ${y}l28-20v58l-28 20z" fill="#0f2f7a"/></g>
      <text x="130" y="${y + 37}" text-anchor="middle">${card.querySelector('.jn-year').textContent}</text></g>`;
  }).join('');
  const blocks = [...svg.querySelectorAll('.jn-bk')];

  let now = 0, held = false, timer;
  const show = i => {
    now = i;
    blocks.forEach((b, j) => { b.classList.toggle('on', j <= i); b.classList.toggle('now', j === i); });
    cards.forEach((card, j) => {
      const o = j - i, a = Math.abs(o);
      card.style.transform = `translateY(${-o * 175}px) translateZ(${-a * 160}px) rotateX(${o * 26}deg)`;
      card.style.opacity = a > 1 ? 0.12 : a ? 0.55 : 1;
      card.style.filter = `blur(${a * 2.5}px)`;
      card.style.zIndex = total - a;
      card.classList.toggle('now', !a);
    });
  };
  const run = () => {
    clearInterval(timer);
    if (!still) timer = setInterval(() => { if (!held) show((now + 1) % total); }, 3000);
  };

  [cards, blocks].forEach(list => list.forEach((el, i) => {
    el.addEventListener('click', () => { show(i); run(); });
    el.addEventListener('pointerenter', () => { held = true; });
    el.addEventListener('pointerleave', () => { held = false; });
  }));
  cards.forEach((card, i) => card.addEventListener('focus', () => { show(i); run(); }));

  show(0);
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) run(); else clearInterval(timer);
  }, { threshold: 0.3 }).observe(section);
})();

/* Numbers: overlay position, tilt and count-up */
document.querySelectorAll('.pd-card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--x', `${x * 100}%`);
    card.style.setProperty('--y', `${y * 100}%`);
    if (!still) card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 8}deg)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});

if (!still) {
  const counter = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    counter.unobserve(target);
    let start;
    const step = time => {
      start ??= time;
      const p = Math.min(1, (time - start) / 900);
      target.textContent = Math.round(target.dataset.to * p) + target.dataset.after;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  document.querySelectorAll('.pd-num').forEach(num => counter.observe(num));
}

/* Blur to sharp when each heading scrolls into view */
(() => {
  if (still) return;

  const blurObserver = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('sharp');
    blurObserver.unobserve(target);
  }), { threshold: 0.6 });

  document.querySelectorAll('#mgHeadline, #pvTitle, #jnTitle, #pdTitle').forEach(heading => {
    // The About heading isn't split into words yet, so split it here
    if (!heading.querySelector('.w')) {
      const text = heading.textContent.trim();
      heading.setAttribute('aria-label', text);
      heading.innerHTML = text.split(/\s+/)
        .map(word => `<span class="w" aria-hidden="true">${word}</span>`)
        .join(' ');
    }

    heading.querySelectorAll('.w').forEach((word, i) => {
      word.classList.add('b-word');
      word.style.setProperty('--i', i);
    });
    heading.classList.add('blur-ready');
    blurObserver.observe(heading);
  });
})();