// 문의 폼 — EmailJS 발송, 실패 시 mailto 로 대체 (기존 코드 그대로)

// ── EmailJS 초기화 ──
// ※ 아래 'YOUR_PUBLIC_KEY' 를 EmailJS 공개키로 교체해 주세요
emailjs.init('YOUR_PUBLIC_KEY');

// ── 문의 이메일 발송 (EmailJS) ──
function sendInquiry() {
  const co = document.getElementById('f-company').value.trim();
  const nm = document.getElementById('f-name').value.trim();
  const ph = document.getElementById('f-phone').value.trim();
  const em = document.getElementById('f-email').value.trim();
  const sp = document.getElementById('f-spec').value.trim();
  const ms = document.getElementById('f-msg').value.trim();

  if (!nm || !em || !ms) {
    alert(lang === 'ko' ? '이름, 이메일, 문의 내용은 필수입니다.' : 'Name, email, and message are required.');
    return;
  }

  // 현재 언어로 보이는 버튼(.ko 또는 .en)을 잡는다
  const btn = document.querySelector('.btn-primary.' + lang + '[onclick="sendInquiry()"]');
  const origText = btn.textContent;
  btn.textContent = lang === 'ko' ? '발송 중...' : 'Sending...';
  btn.disabled = true;

  // ※ 'YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID' 를 EmailJS에서 발급받은 값으로 교체
  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    company: co || '(미입력)',
    name: nm,
    phone: ph || '(미입력)',
    email: em,
    spec: sp || '(미입력)',
    message: ms,
    to_email: 'sccho@amsteel.co.kr',
  }).then(() => {
    alert(lang === 'ko' ? '✅ 문의가 성공적으로 발송되었습니다!\n담당자가 확인 후 연락드리겠습니다.' : '✅ Inquiry sent successfully!\nWe will contact you soon.');
    ['f-company','f-name','f-phone','f-email','f-spec','f-msg'].forEach(id => document.getElementById(id).value = '');
  }).catch(() => {
    // EmailJS 미설정 시 mailto로 fallback
    const sub = encodeURIComponent('[AMSTEEL 홈페이지 문의] ' + co + ' / ' + nm);
    const body = encodeURIComponent('◎ 에이엠스틸 홈페이지 제품 문의\n\n회사명: ' + co + '\n담당자: ' + nm + '\n연락처: ' + ph + '\n이메일: ' + em + '\n\n문의 제품/규격: ' + sp + '\n\n문의 내용:\n' + ms);
    window.location.href = 'mailto:sccho@amsteel.co.kr?subject=' + sub + '&body=' + body;
  }).finally(() => {
    btn.textContent = origText;
    btn.disabled = false;
  });
}
