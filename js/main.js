// 공통 UI — 전체 메뉴(가운데 버튼), 스무스 스크롤, 섹션 위치 표시, 네비 배경, 등장 효과, 맨 위로 버튼

const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');   // 전체 메뉴 오버레이
const menuBtn = document.getElementById('hamburger');   // 가운데 동그라미 버튼
const secDots = document.getElementById('secDots');     // 오른쪽 섹션 표시 (넓은 화면)
const navSec = document.getElementById('navSec');       // 상단 바 섹션 번호

// ── 전체 메뉴 열기/닫기 ──
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  navLinks.setAttribute('aria-hidden', open ? 'false' : 'true');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  navbar.classList.toggle('menu-open', open);
  document.documentElement.classList.toggle('no-scroll', open);
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
// 패널 바깥(어두운 배경)을 누르면 닫는다
navLinks.addEventListener('click', e => { if (e.target === navLinks) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ── 스무스 스크롤 (메뉴가 열려 있으면 먼저 닫는다) ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    if (navLinks.classList.contains('open')) setMenu(false);
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({behavior:'smooth'});
  });
});

// ── 현재 섹션 표시: 전체 메뉴 + 오른쪽 섹션 표시 ──
const secs = document.querySelectorAll('section[id]');
function updateActive() {
  let cur = '';
  secs.forEach(s => { if (window.scrollY >= s.offsetTop - window.innerHeight * 0.4) cur = s.id; });
  document.querySelectorAll('.nav-links a[href^="#"], .sec-dots a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
  // 첫 화면에서는 섹션 표시를 숨기고, 어두운 섹션 위에서는 밝은 색으로
  const inSection = cur !== '' && cur !== 'home';
  secDots.classList.toggle('show', inSection);
  secDots.classList.toggle('on-dark', cur === 'application' || cur === 'contact');
  // 상단 바의 섹션 번호 (예: 04 / 06 FACILITY)
  const curDot = secDots.querySelector('a.active');
  navSec.classList.toggle('show', inSection && !!curDot);
  if (curDot) {
    navSec.querySelector('b').textContent = curDot.querySelector('.n').textContent;
    navSec.querySelector('span').textContent = curDot.querySelector('.l').textContent;
  }
}
window.addEventListener('scroll', updateActive, {passive:true});
updateActive();

// ── 네비 배경: 첫 화면을 벗어나면 어두운 배경을 깐다 ──
const updateNavBg = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', updateNavBg, {passive:true});
updateNavBg();

// ── 등장 효과: 섹션 제목·본문이 화면에 들어오면 살짝 떠오른다 ──
const revealEls = document.querySelectorAll('.sec-head, .about-grid, .history, .prod, .tol, .apps, .feature, .fac, .flow, .news-item, .contact-grid');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealEls.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, {rootMargin: '0px 0px -8% 0px'});
  revealEls.forEach(el => io.observe(el));
}

// ── 맨 위로 버튼 ──
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}, {passive:true});

// ── 따라다니는 문의 버튼 ──
// 첫 화면을 지나면 보이고, 문의 섹션이 화면에 들어오면 숨긴다(폼과 겹치지 않게).
const askFloat = document.getElementById('askFloat');
const contactSec = document.getElementById('contact');
function updateAskFloat() {
  const pastHero = window.scrollY > window.innerHeight * 0.6;
  const contactTop = contactSec.getBoundingClientRect().top;
  askFloat.classList.toggle('show', pastHero && contactTop > window.innerHeight * 0.75);
}
window.addEventListener('scroll', updateAskFloat, {passive:true});
updateAskFloat();
