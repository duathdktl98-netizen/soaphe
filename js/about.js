/* SOAPHE 브랜드 소개 페이지 — 전체화면 섹션 + 겹쳐 쌓이기 + 등장 애니메이션 */
(() => {
  const page = document.getElementById("page");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // 화면 높이를 디자인 px로 환산해 --H(섹션 높이), --vs(쇼룸 축소 비율)로 넘김
  const size = () => {
    const z = Math.min(1, document.documentElement.clientWidth / 1920);
    const H = innerHeight / z;
    page.style.setProperty("--H", H.toFixed(1) + "px");
    page.style.setProperty("--vs", Math.min(1, H / 1452).toFixed(4));
  };
  size();

  // 10 Visit: 영문·국문 두 섹션을 하나로 합쳐 고정 (동작 줄이기면 두 섹션 그대로)
  const visits = [...document.querySelectorAll(".ab-visit")];
  let pin = null, visit = null;
  if (!reduce && visits.length === 2) {
    visit = visits[0];
    visit.querySelector(".stage-v").appendChild(visits[1].querySelector(".ko"));
    visits[1].remove();
    pin = document.createElement("div");
    pin.className = "ab-visit-pin";
    visit.before(pin); pin.appendChild(visit);
  }

  const secs = [...document.querySelectorAll("[data-sec]")];
  if (reduce) {
    secs.forEach(s => s.classList.add("in", "img-in"));
    addEventListener("resize", size);
    return;
  }

  const stacks = [...document.querySelectorAll(".stk")];
  const zooms = [...document.querySelectorAll("[data-zoom]")];
  const pars = [...document.querySelectorAll("[data-px]")];
  let ticking = false;

  const update = () => {
    ticking = false;
    const vh = innerHeight;

    // 겹쳐 쌓이기: 다음 섹션이 이 섹션을 얼마나 덮었는지(0~1)
    // (띠처럼 화면보다 낮은 섹션도 화면에 멈춘 뒤부터 덮이기 시작하도록 섹션 자체 높이 기준)
    const cov = new Map();
    stacks.forEach(s => {
      const next = s.nextElementSibling;
      const r = s.getBoundingClientRect();
      const scale = 1 - (parseFloat(s.style.getPropertyValue("--cov")) || 0) * .05;
      const h = r.height / scale;                       // 축소 전 실제 높이
      const c = next ? clamp((r.top + h - next.getBoundingClientRect().top) / h, 0, 1) : 0;
      cov.set(s, c);
      s.style.setProperty("--cov", c.toFixed(3));
    });

    // 등장: 화면에 들어오면 .in / 완전히 덮이거나 화면 아래로 벗어나면 해제 → 다시 보이면 재생
    secs.forEach(s => {
      const r = s.getBoundingClientRect(), c = cov.get(s) || 0;
      if (r.top >= vh || c >= .98) s.classList.remove("in", "img-in");
      else {
        if (r.top < vh * .95) s.classList.add("in");      // 글자: 섹션이 화면에 들어오자마자
        if (r.top < vh * .5) s.classList.add("img-in");   // 사진: 섹션이 화면 절반쯤 올라왔을 때
      }
    });

    // 사진 줌아웃 (화면 아래에서 올라와 자리 잡을 때까지)
    zooms.forEach(el => {
      const r = el.getBoundingClientRect(), max = parseFloat(el.dataset.zoom) || 1.12;
      const p = clamp((vh - r.top) / vh, 0, 1);
      el.style.setProperty("--s", (max - (max - 1) * p).toFixed(4));
    });

    // 챕터 띠 패럴랙스
    pars.forEach(el => {
      const r = el.getBoundingClientRect();
      const c = clamp((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2), -1, 1);
      el.style.setProperty("--py", (c * 40).toFixed(1) + "px");
    });

    // 쇼룸: 고정 구간의 45%를 지나면 국문으로
    if (pin) {
      const pr = pin.getBoundingClientRect(), vr = visit.getBoundingClientRect();
      const travel = pr.height - vr.height, done = vr.top - pr.top;
      visit.classList.toggle("ko-on", travel > 0 && done / travel > .45);
    }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, {passive: true});
  addEventListener("resize", () => { size(); update(); });
  new ResizeObserver(() => { size(); update(); }).observe(document.documentElement);
  update();
})();
