// 한/영 전환 — 전역 변수 lang 을 다른 스크립트(modal.js, contact.js)에서도 사용

// ── 언어 토글 ──
let lang = 'ko';
const langBtn = document.getElementById('langBtn');
langBtn.addEventListener('click', () => {
  lang = lang === 'ko' ? 'en' : 'ko';
  document.body.className = 'lang-' + lang;
  document.documentElement.lang = lang;   // 화면 낭독기·번역기가 현재 언어를 알도록
  langBtn.textContent = lang === 'ko' ? 'EN' : 'KO';
  // ISO 인증서 이미지 교체
  const iso9001 = document.getElementById('img-iso9001');
  const iso14001 = document.getElementById('img-iso14001');
  if (iso9001) iso9001.src = lang === 'en' ? './images/iso-9001-en.jpg' : './images/iso-9001-ko.jpg';
  if (iso14001) iso14001.src = lang === 'en' ? './images/iso-14001-en.jpg' : './images/iso-14001-ko.jpg';
});
