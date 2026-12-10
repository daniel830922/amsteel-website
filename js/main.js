// 공통 UI — 스무스 스크롤, 네비 활성화, 햄버거 메뉴, 맨 위로 버튼

// ── 스무스 스크롤 ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({behavior:'smooth'});
  });
});

// ── 네비 활성화 ──
const secs = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => { if (window.scrollY >= s.offsetTop - 90) cur = s.id; });
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
});

// ── 네비 배경: 첫 화면을 벗어나면 어두운 배경을 깐다 ──
const navbar = document.getElementById('navbar');
const updateNavBg = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', updateNavBg);
updateNavBg();

// ── 햄버거 (모바일 메뉴) — 메뉴 항목을 누르면 닫는다 ──
const navLinks = document.getElementById('navLinks');
document.getElementById('hamburger').addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navbar.classList.add('scrolled');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── 맨 위로 버튼 ──
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});
