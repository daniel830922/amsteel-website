// 문의 폼 — Web3Forms 로 sccho@amsteel.co.kr 에 발송
//
// ※ Access Key 는 공개돼도 되는 값이다. Web3Forms 에 등록한 수신 주소로만 메일을 보낼 수 있고,
//   수신 주소를 바꾸거나 다른 곳으로 보내는 데 쓸 수 없다.
//   비밀번호·SMTP 정보·비공개 API 키는 절대 이 파일에 넣지 않는다.
// ※ 키를 비워 두면 발송하지 않고, 메일 프로그램(mailto)으로 보낼지 묻는다.
const WEB3FORMS_ACCESS_KEY = 'a06cdaf2-eda8-47e4-8056-55818742bd2a';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const INQUIRY_TO = 'sccho@amsteel.co.kr';

const inquiryLoadedAt = Date.now();
let inquirySending = false;

const INQUIRY_MSG = {
  required: { ko: '이름, 이메일, 문의 내용은 필수입니다.', en: 'Name, email, and message are required.' },
  badEmail: { ko: '이메일 주소 형식을 확인해 주세요.', en: 'Please check your email address.' },
  sending:  { ko: '발송 중...', en: 'Sending...' },
  success:  { ko: '✅ 문의가 성공적으로 발송되었습니다!\n담당자가 확인 후 연락드리겠습니다.', en: '✅ Inquiry sent successfully!\nWe will contact you soon.' },
  failed:   { ko: '⚠️ 문의 발송에 실패했습니다.\n메일 프로그램으로 직접 보내시겠습니까?\n(' + INQUIRY_TO + ')', en: '⚠️ Failed to send your inquiry.\nWould you like to send it with your email app instead?\n(' + INQUIRY_TO + ')' },
};
const inquiryText = key => INQUIRY_MSG[key][lang === 'en' ? 'en' : 'ko'];

const INQUIRY_FIELDS = ['f-company', 'f-name', 'f-phone', 'f-email', 'f-spec', 'f-msg'];

function sendInquiry() {
  if (inquirySending) return; // 중복 클릭 방지

  const val = id => document.getElementById(id).value.trim();
  const co = val('f-company'), nm = val('f-name'), ph = val('f-phone');
  const em = val('f-email'), sp = val('f-spec'), ms = val('f-msg');

  // 스팸 방지: 허니팟이 채워졌거나, 페이지를 연 지 3초 안에 보낸 경우 → 봇으로 보고 조용히 무시
  const honeypot = document.getElementById('f-website');
  if ((honeypot && honeypot.value) || Date.now() - inquiryLoadedAt < 3000) {
    alert(inquiryText('success'));
    return;
  }

  // 필수값 검증
  if (!nm || !em || !ms) { alert(inquiryText('required')); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { alert(inquiryText('badEmail')); return; }

  // 발송 중에는 한/영 버튼 모두 비활성화
  const btns = document.querySelectorAll('.btn-primary[onclick="sendInquiry()"]');
  const btn = document.querySelector('.btn-primary.' + lang + '[onclick="sendInquiry()"]');
  const origText = btn.textContent;
  inquirySending = true;
  btns.forEach(b => { b.disabled = true; });
  btn.textContent = inquiryText('sending');

  const subject = '[AMSTEEL 홈페이지 문의] ' + (co || '회사명 미입력') + ' / ' + nm;
  const done = () => {
    inquirySending = false;
    btns.forEach(b => { b.disabled = false; });
    btn.textContent = origText;
  };
  const fallbackToMailto = () => {
    if (!confirm(inquiryText('failed'))) return;
    const body = '◎ 에이엠스틸 홈페이지 제품 문의\n\n회사명: ' + co + '\n담당자: ' + nm + '\n연락처: ' + ph + '\n이메일: ' + em + '\n\n문의 제품/규격: ' + sp + '\n\n문의 내용:\n' + ms;
    window.location.href = 'mailto:' + INQUIRY_TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  };

  if (!WEB3FORMS_ACCESS_KEY) {
    console.warn('[문의 폼] WEB3FORMS_ACCESS_KEY 가 비어 있어 mailto 로 대체합니다.');
    done();
    fallbackToMailto();
    return;
  }

  fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: subject,
      from_name: 'AMSTEEL 홈페이지',
      replyto: em,           // 하이웍스에서 '답장' 하면 고객에게 감
      botcheck: '',          // Web3Forms 서버 측 허니팟
      name: nm,
      email: em,
      '회사명': co || '(미입력)',
      '연락처': ph || '(미입력)',
      '문의 제품/규격': sp || '(미입력)',
      message: ms,
      '언어': lang === 'en' ? 'English' : '한국어',
    }),
  })
    .then(res => res.json().catch(() => ({})).then(data => ({ ok: res.ok, data })))
    .then(({ ok, data }) => {
      if (!ok || !data.success) throw new Error(data.message || 'send failed');
      done();
      alert(inquiryText('success'));
      INQUIRY_FIELDS.forEach(id => { document.getElementById(id).value = ''; });
    })
    .catch(err => {
      console.error('[문의 폼] 발송 실패:', err);
      done();
      fallbackToMailto();
    });
}
