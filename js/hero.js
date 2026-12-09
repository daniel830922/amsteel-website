// 히어로 — 영상 → 사진 슬라이드(hero-1~5) → 영상 무한 반복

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

if (heroVideo) {
  heroVideo.loop = false;
  heroVideo.addEventListener('ended', startSlideshow, {once:true});
  heroVideo.addEventListener('error', startSlideshow, {once:true});
}
