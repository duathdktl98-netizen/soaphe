(() => {
  const arrow = (c,d,lbl) => `<button type="button" class="arrbtn" data-dir="${d}" aria-label="${lbl}"><svg class="arr ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.23 20.23 8 22l10-10L8 2 6.23 3.77 14.46 12z"/></svg></button>`;
  const soaps = [
    {bg:"soap-bg-1",img:"soap-hinoki",name:"Hinoki",notes:"Hinoki Leaf · Wild Pine Needles · Damp Moss · Cedarwood",gap:200},
    {bg:"soap-bg-2",img:"soap-pure",name:"Pure",notes:"100% Plant-Based Glycerin · Extra Virgin Olive Oil",gap:200},
    {bg:"soap-bg-2",img:"soap-yuja",name:"Fresh Yuja",notes:"Yuja Peel · Bergamot · Lemongrass · White Musk",gap:200},
    {bg:"soap-bg-2",img:"soap-charcoal",name:"Charchoal",notes:"Bamboo Charcoal Powder · Sinan Sea Salt · Unscented Base",gap:200},
    {bg:"soap-bg-2",img:"soap-amber",name:"Warm Amber",notes:"Sweet Orange · Amber Resin · Cedarwood · Tonka Bean",gap:200},
  ];
  document.getElementById("soaps").innerHTML = soaps.map((s,i) => `
  <section class="soap slide"${i?" hidden":""}>
    <img class="cover" src="assets/${s.bg}.jpg" alt="">
    <div class="abs soap-in">
      <p class="lbl">Soap &amp; Scent</p>
      <div class="soap-row" style="margin-top:${s.gap}px">
        ${arrow("l",-1,"이전 비누")}
        <div class="soap-info nw"><span class="nm">${s.name}</span><span class="notes rb">${s.notes}</span></div>
        <div class="soap-ph"><img class="cover" src="assets/${s.img}.jpg" alt=""></div>
        <span class="cart u nw">add to cart</span>
        ${arrow("",1,"다음 비누")}
      </div>
    </div>
  </section>`).join("");

  const spaces = [
    {img:"space-1",tag:"[Bright & Minimal]",list:["white tiles","stone-pattern tiles","bright lighting","chrome fixtures","large window"]},
    {img:"space-2",tag:"[Warm Beige]",list:["beige tiles","warm lighting","chrome fixtures","wood vanity cabinet","light stone countertop","wood-framed"]},
    {img:"space-3",tag:"[Dark & Moody]",list:["Dark Wall Tiles","Gray Stone-Pattern Tiles","Matte Black Fixtures","Dark Wood","Black-Framed"]},
    {img:"space-4",tag:"[colorful]",list:["Colorful Tiles","Tonal Contrast","Terrazzo Patterns","Glossy Ceramics","Fresh & Vibrant"]},
  ];
  const esc = t => t.replace(/&/g,"&amp;");
  document.getElementById("spaces").innerHTML = spaces.map((s,i) => `
  <section class="space slide"${i?" hidden":""}>
    <p class="abs nw sp-title" style="left:142px">SOAPHE</p>
    <div class="abs sp-line" style="left:317px;top:217px;width:263px;height:1px;background:#22201d"></div>
    <p class="abs nw sp-title" style="left:611px">In Your Space</p>
    <div class="abs sp-line" style="--d:.35s;left:893px;top:215px;width:1027px;height:1px;background:#666"></div>
    <div class="abs sp-row">
      <div class="sp-idx nw">${[1,2,3,4].map(n=>`<button type="button" data-go="${n-1}" class="${n===i+1?"on":""}" aria-label="${n}번 공간 보기"${n===i+1?' aria-current="true"':""}>[${n}]</button>`).join("")}</div>
      <div style="display:flex;align-items:center">
        <div class="sp-img"><img class="cover cur" src="assets/${s.img}.jpg" alt=""></div>
        <div class="sp-side nw">
          <p class="ix">Index</p>
          <div><p class="tag" data-ln style="--d:.3s">${esc(s.tag)}</p><ul>${s.list.map((l,j)=>`<li data-ln style="--d:${(.45+j*.08).toFixed(2)}s">${esc(l)}</li>`).join("")}</ul></div>
        </div>
      </div>
    </div>
  </section>`).join("");

  const show = (wrap, idx) => wrap.querySelectorAll(".slide").forEach((el,k)=>el.hidden = k!==idx);
  const soapWrap = document.getElementById("soaps"); let soapIdx = 0;
  soapWrap.addEventListener("click", e => {
    const b = e.target.closest("[data-dir]"); if (!b) return;
    soapIdx = (soapIdx + Number(b.dataset.dir) + soaps.length) % soaps.length;
    show(soapWrap, soapIdx);
    soapWrap.querySelectorAll(".slide")[soapIdx].querySelector(`[data-dir="${b.dataset.dir}"]`).focus();
  });
  const spaceWrap = document.getElementById("spaces");
  spaceWrap.addEventListener("click", e => {
    const b = e.target.closest("[data-go]"); if (!b) return;
    const n = Number(b.dataset.go);
    const slides = [...spaceWrap.querySelectorAll(".slide")];
    const prev = slides.find(x => !x.hidden), next = slides[n];
    if (prev === next) return;
    // 이전 사진을 밑에 깔고 새 사진을 겹쳐 서서히 보이게 (크로스페이드)
    next.querySelectorAll(".under").forEach(u => u.remove());
    const under = prev.querySelector(".sp-img .cur").cloneNode();
    under.className = "under"; next.querySelector(".sp-img").prepend(under);
    next.classList.remove("play"); show(spaceWrap, n); prev.classList.remove("play");
    next.offsetWidth; next.classList.add("play");
    setTimeout(() => under.remove(), 1300);
    next.querySelector(`[data-go="${n}"]`).focus();
  });
  const page = document.getElementById("page");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 화면에 20% 이상 들어오면 재생, 화면 밖으로 완전히 나가면 초기화 → 다시 스크롤하면 또 재생
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.intersectionRatio >= .2) e.target.classList.add("in");
    else if (!e.isIntersecting) e.target.classList.remove("in");
  }), {threshold: [0, .2]});
  document.querySelectorAll("[data-rv]:not([data-set]):not([data-use])").forEach(el => reduce ? el.classList.add("in") : io.observe(el));

  // SET: 카드 사진이 2/3쯤 보일 때 시작
  const setCards = [...document.querySelectorAll("[data-set]")];
  const setIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) setCards.forEach(c => c.classList.add("in"));
  }), {rootMargin: "0px 0px -39% 0px"});
  const setOut = new IntersectionObserver(([e]) => { if (!e.isIntersecting) setCards.forEach(c => c.classList.remove("in")); });
  const setTrigger = document.querySelector(".cards");
  if (reduce) setCards.forEach(c => c.classList.add("in")); else { setIO.observe(setTrigger); setOut.observe(document.querySelector(".cards")); }

  // Beyond Its Purpose: 섹션이 2/3쯤 보이면 시작, 들어올 때마다 사진 순서를 무작위로
  // In Your Space: 들어올 때 선 그리기 + 사진·목록 등장
  const spaceIO = new IntersectionObserver(([e]) => {
    const cur = [...spaceWrap.querySelectorAll(".slide")].find(x => !x.hidden);
    if (e.intersectionRatio >= .2) { spaceWrap.classList.add("in"); cur.classList.add("play"); }
    else if (!e.isIntersecting) { spaceWrap.classList.remove("in"); cur.classList.remove("play"); }
  }, {threshold: [0, .2]});
  if (reduce) { spaceWrap.classList.add("in"); spaceWrap.querySelectorAll(".slide").forEach(x => x.classList.add("play")); } else spaceIO.observe(spaceWrap);

  // Gift: 카드 내려놓기 → 제목 → 선 → 본문 → 링크
  const gift = document.querySelector(".gift");
  const giftIO = new IntersectionObserver(([e]) => {
    if (e.intersectionRatio >= .3) gift.classList.add("in");
    else if (!e.isIntersecting) gift.classList.remove("in");
  }, {threshold: [0, .3]});
  reduce ? gift.classList.add("in") : giftIO.observe(gift);

  // Soap & Scent: 섹션이 2/3쯤 보이면 오른쪽으로 살짝 이동 후 복귀 (벗어났다 돌아오면 다시)
  const soapIO = new IntersectionObserver(([e]) => {
    if (e.intersectionRatio >= .66) { if (!soapWrap.classList.contains("nudged")) soapWrap.classList.add("nudge"); }
    else if (!e.isIntersecting) soapWrap.classList.remove("nudge", "nudged");
  }, {threshold: [0, .66]});
  if (!reduce) soapIO.observe(soapWrap.querySelector(".soap"));
  // 한 번 재생이 끝나면 멈춤 (화살표로 넘길 때는 재생 안 함)
  soapWrap.addEventListener("animationend", e => {
    if (e.animationName === "soapNudge") soapWrap.classList.replace("nudge", "nudged");
  });
  soapWrap.addEventListener("click", e => {
    if (e.target.closest("[data-dir]")) soapIO.disconnect(), soapIO.observe(soapWrap.querySelector(".soap:not([hidden])"));
  });

  const usesSec = document.querySelector(".uses");
  const usePics = [...usesSec.querySelectorAll(".ph[data-use]")];
  const useCaps = [...usesSec.querySelectorAll(".cap[data-use]")];
  const playUses = () => {
    const order = usePics.map((_, i) => i).sort(() => Math.random() - .5);
    order.forEach((idx, step) => usePics[idx].style.setProperty("--d", (step * .18) + "s"));
    useCaps.forEach(c => {
      const pic = usesSec.querySelector(`.ph[data-k="${c.dataset.for}"]`);
      c.style.setProperty("--d", (parseFloat(pic.style.getPropertyValue("--d")) + .12) + "s");
    });
    [...usePics, ...useCaps].forEach(el => el.classList.add("in"));
  };
  const usesIO = new IntersectionObserver(([e]) => {
    if (e.intersectionRatio >= .66) { if (!usePics[0].classList.contains("in")) playUses(); }
    else if (!e.isIntersecting) [...usePics, ...useCaps].forEach(el => el.classList.remove("in"));
  }, {threshold: [0, .66]});
  if (reduce) [...usePics, ...useCaps].forEach(el => el.classList.add("in")); else usesIO.observe(usesSec);
  const hero = document.querySelector(".hero");
  const heroIO = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) hero.classList.add("play");
    else hero.classList.remove("play");
  });
  reduce ? hero.classList.add("play") : heroIO.observe(hero);
  const zooms = [...document.querySelectorAll(".zoom")];
  let ticking = false;
  const zoomUpdate = () => {
    ticking = false;
    const vh = innerHeight;
    zooms.forEach(z => {
      const r = z.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * .5 + r.height * .5)));
      z.style.setProperty("--s", (1.18 - .18 * p).toFixed(4));
    });
  };
  if (!reduce) { addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(zoomUpdate); } }, {passive: true}); addEventListener("resize", zoomUpdate); zoomUpdate(); }
  const fit = () => page.style.setProperty("--z", Math.min(1, document.documentElement.clientWidth / 1920));
  const ro = new ResizeObserver(fit); ro.observe(document.documentElement); fit();
})();
