/* 브랜드 소개·서브페이지 공통: 1920px 디자인을 화면 너비에 맞춰 축소 (메인의 main.js와 같은 방식) */
(() => {
  const page = document.getElementById("page");
  const fit = () => page.style.setProperty("--z", Math.min(1, document.documentElement.clientWidth / 1920));
  const ro = new ResizeObserver(fit); ro.observe(document.documentElement); fit();
})();
