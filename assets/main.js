// 역할 문구 타이핑 교체 효과
const roleEl = document.querySelector('.role__word');
const roles = ['AI AGENT TOOLMAKER', 'HARNESS ENGINEER', 'SPEC-FIRST DEVELOPER', 'SYSTEM DESIGNER'];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (roleEl && !reduce) {
  let i = 0, n = roles[0].length, deleting = true;
  const tick = () => {
    const word = roles[i];
    n += deleting ? -1 : 1;
    roleEl.textContent = word.slice(0, n);
    let wait = deleting ? 40 : 80;
    if (!deleting && n === word.length) { deleting = true; wait = 2200; }
    else if (deleting && n === 0) { deleting = false; i = (i + 1) % roles.length; wait = 300; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 2600);
}

// 스크롤 시 등장 애니메이션
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  io.observe(el);
});
