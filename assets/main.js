// 눈동자가 마우스를 따라가는 인터랙션
const eyes = document.querySelectorAll('.hero__svg .eye');
const MAX = 24; // 눈동자 이동 반경
function look(x, y) {
  eyes.forEach((eye) => {
    const r = eye.getBoundingClientRect();
    const dx = x - (r.left + r.width / 2);
    const dy = y - (r.top + r.height / 2);
    const a = Math.atan2(dy, dx);
    const d = Math.min(MAX, Math.hypot(dx, dy) / 10);
    eye.querySelector('.pupil').setAttribute('transform', `translate(${Math.cos(a) * d} ${Math.sin(a) * d})`);
  });
}
window.addEventListener('pointermove', (e) => look(e.clientX, e.clientY));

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
