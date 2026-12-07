/* SOAPHE 서브페이지 — 등장 애니메이션 + 카드 인터랙션 */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // 상품 목록(Object trays, Soaps): 카드가 줄마다 왼쪽부터 0.15초 간격으로 등장
  document.querySelectorAll("[data-stagger]").forEach(sec => {
    sec.querySelectorAll(".sb-item, .sb-more, .sb-desc").forEach(el => {
      el.classList.add("rise");
      const i = [...el.parentElement.children].indexOf(el);
      if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", (el.classList.contains("sb-item") ? i * .15 : .45) + "s");
    });
  });

  // 등장: 요소가 화면에 15% 들어오면 .in, 완전히 벗어나면 해제
  const items = document.querySelectorAll(".rise, .from-l, .from-r, .wipe");
  if (reduce) items.forEach(el => el.classList.add("in"));
  else {
    // .wipe는 clip-path로 완전히 가려져 있어 브라우저가 "안 보임"으로 판단하므로,
    // 가려지지 않은 부모(.sb-all)를 대신 지켜보고 결과를 .wipe에 적용
    const proxy = new Map();
    const io = new IntersectionObserver(es => es.forEach(e => {
      const el = proxy.get(e.target) || e.target;
      if (e.intersectionRatio >= .15) el.classList.add("in");
      else if (!e.isIntersecting) el.classList.remove("in");
    }), {threshold: [0, .15]});
    items.forEach(el => {
      const t = el.classList.contains("wipe") ? el.parentElement : el;
      if (t !== el) proxy.set(t, el);
      io.observe(t);
    });
  }

  // 상단바: 처음엔 페이드인, 아래로 스크롤하면 숨김 / 위로 올리면 표시
  const hdr = document.getElementById("hdr");
  requestAnimationFrame(() => hdr.classList.add("ready"));
  let lastY = scrollY;

  // 필터 탭: 클릭한 탭으로 밑줄 이동 (실제 상품 거르기 기능은 아직 없음)
  const tabs = document.getElementById("tabs"), line = tabs.querySelector(".sb-tab-line");
  const moveLine = b => { line.style.width = b.offsetWidth + "px"; line.style.transform = `translateX(${b.offsetLeft}px)`; };
  tabs.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    tabs.querySelectorAll("button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
    moveLine(b);
  });
  moveLine(tabs.querySelector("button.on"));
  document.fonts && document.fonts.ready.then(() => moveLine(tabs.querySelector("button.on")));

  // Sets: 카드에 마우스를 올리면 오른쪽 설명 줄 강조
  const legend = [...document.querySelectorAll("#legend li")];
  document.querySelectorAll(".sb-setcard").forEach(c => {
    const li = legend[+c.dataset.k];
    c.addEventListener("mouseenter", () => li.classList.add("lit"));
    c.addEventListener("mouseleave", () => li.classList.remove("lit"));
  });

  // 스크롤: 상단바 숨김/표시 + [7] 사진 줌아웃
  const zooms = [...document.querySelectorAll("[data-zoom]")];
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    if (Math.abs(y - lastY) > 4) { hdr.classList.toggle("hide", y > lastY && y > 200); lastY = y; }
    if (!reduce) zooms.forEach(el => {
      const r = el.getBoundingClientRect(), max = parseFloat(el.dataset.zoom) || 1.12;
      const p = clamp((vh - r.top) / (vh * .5 + r.height * .5), 0, 1);
      el.style.setProperty("--s", (max - (max - 1) * p).toFixed(4));
    });
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, {passive: true});
  update();
})();
