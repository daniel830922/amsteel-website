// 히어로 — 리본 인트로(처음 한 번) → 흰 빛 → 항공 영상 → 사진 슬라이드(hero-1~5) → 항공 영상 무한 반복

// ── 히어로 영상 → 슬라이드쇼 → 영상 무한 반복 ──
const heroVideo = document.getElementById('hero-video');
const slides = document.querySelectorAll('.hero-slide');
let cur = 0;

function showVideo() {
  slides.forEach(s => s.classList.remove('active'));
  heroVideo.style.display = 'block';
  heroVideo.currentTime = 0;
  heroVideo.play();
  setTimeout(() => { heroVideo.style.opacity = '1'; }, 50);
  heroVideo.addEventListener('ended', startSlideshow, {once:true});
}

function startSlideshow() {
  heroVideo.style.opacity = '0';
  setTimeout(() => { heroVideo.style.display = 'none'; }, 1800);
  cur = 0;
  slides[cur].classList.add('active');
  const timer = setInterval(() => {
    slides[cur].classList.remove('active');
    cur++;
    if (cur < slides.length) {
      slides[cur].classList.add('active');
    } else {
      clearInterval(timer);
      setTimeout(showVideo, 1800);
    }
  }, 3500);
}

// ── 리본 인트로 ──
// 페이지를 열 때 한 번만 재생한다. 영상 끝의 흰 빛을 흰 화면(.hero-flash)이 이어받고,
// 그 아래에서 항공 영상이 시작되며 흰 화면이 서서히 걷히고 첫 화면 글자가 함께 나타난다.
// (글자 숨김/등장은 <html>의 js-intro / intro-done 클래스로 CSS가 처리)
const heroIntro = document.getElementById('hero-intro');
const heroFlash = document.querySelector('.hero-flash');
let introFinished = false;

function startMainVideo() {
  heroVideo.style.display = 'block';
  heroVideo.style.opacity = '1';
  heroVideo.currentTime = 0;
  const p = heroVideo.play();
  if (p) p.catch(() => startSlideshow()); // 자동재생이 막히면 사진 슬라이드로
}

function finishIntro(withFlash) {
  if (introFinished) return;
  introFinished = true;
  if (withFlash && heroFlash) {
    heroFlash.classList.add('on');   // 영상 마지막 흰 화면을 그대로 이어받음
    void heroFlash.offsetWidth;      // 다음 변화에 transition 이 걸리도록 강제 갱신
  }
  if (heroIntro) { heroIntro.pause(); heroIntro.style.display = 'none'; }
  startMainVideo();
  if (heroFlash) requestAnimationFrame(() => heroFlash.classList.remove('on')); // 1.6초 동안 걷힘
  document.documentElement.classList.add('intro-done');
}

if (heroVideo) {
  heroVideo.loop = false;
  heroVideo.addEventListener('ended', startSlideshow, {once:true});
  heroVideo.addEventListener('error', startSlideshow, {once:true});

  // 움직임 줄이기 설정 등으로 인트로를 쓰지 않는 경우 바로 항공 영상부터
  const skipIntro = !heroIntro || !document.documentElement.classList.contains('js-intro');
  if (skipIntro) {
    if (heroIntro) heroIntro.remove();
    finishIntro(false);
  } else {
    heroIntro.addEventListener('ended', () => finishIntro(true), {once:true});
    heroIntro.addEventListener('error', () => finishIntro(false), {once:true});
    const p = heroIntro.play();
    if (p) p.catch(() => finishIntro(false));  // 저전력 모드 등으로 자동재생이 막힌 경우
    // 3초가 지나도 재생이 시작되지 않으면(느린 네트워크) 인트로를 건너뛴다
    setTimeout(() => { if (heroIntro.currentTime < 0.1) finishIntro(false); }, 3000);
    // 최대 12초 (영상 10초 + 여유)
    setTimeout(() => finishIntro(true), 12000);
  }
}
