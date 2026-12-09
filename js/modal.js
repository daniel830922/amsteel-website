// 팝업 — 인증서 4장, 제조 가능 범위 차트 (HTML onclick 에서 호출하므로 전역 함수 유지)

// ── 모달 공통 ──
function closeModal(id, e) {
  if (e.target === document.getElementById(id))
    document.getElementById(id).classList.remove('open');
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('cert-modal').classList.remove('open');
    document.getElementById('spec-modal').classList.remove('open');
  }
});

// ── 인증서 팝업 ──
function openCert(type) {
  const isEn = lang === 'en';
  const map = {
    'iso-9001':  isEn ? './images/iso-9001-en.jpg'  : './images/iso-9001-ko.jpg',
    'iso-14001': isEn ? './images/iso-14001-en.jpg' : './images/iso-14001-ko.jpg',
    'venture':   './images/venture-cert.jpg',
    'patent':    './images/patent-cert.jpg',
  };
  document.getElementById('cert-modal-img').src = map[type];
  document.getElementById('cert-modal').classList.add('open');
}

// ── 제조 가능 범위 팝업 ──
function openSpecChart() {
  document.getElementById('spec-modal').classList.add('open');
}
