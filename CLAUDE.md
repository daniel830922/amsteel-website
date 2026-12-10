# 에이엠스틸(AMSTEEL) 홈페이지

GitHub Pages(`daniel830922/amsteel-website`, `main` 브랜치)로 배포하는 정적 사이트다. 빌드 도구는 없고 파일을 그대로 올린다.

## 도메인

- 대표 주소는 `https://www.amsteel.co.kr`이다. 저장소 루트의 `CNAME` 파일(내용 `www.amsteel.co.kr`)이 GitHub Pages 커스텀 도메인을 정한다. `amsteel.co.kr`과 `daniel830922.github.io/amsteel-website/`는 www로 자동 이동한다.
- DNS는 가비아 네임서버(`ns.gabia.co.kr`)에서 관리한다. 같은 도메인으로 하이웍스 메일을 쓰므로 **MX, TXT(SPF·DKIM 등), `mail` CNAME은 절대 수정·삭제하지 않는다.** 루트(`@`)에는 CNAME을 만들지 않는다(MX가 끊긴다). 웹용 레코드는 `www` CNAME과 루트 A/AAAA만 쓴다.
- `CNAME` 파일은 DNS가 연결된 뒤에 push한다. DNS보다 먼저 올라가면 github.io 주소가 아직 열리지 않는 www로 이동해 사이트가 안 보인다.

## 검색 노출 (SEO)

- `<head>`에 title, description, canonical(`https://www.amsteel.co.kr/`), Open Graph·Twitter 카드, 파비콘, JSON-LD(Organization·WebSite)가 있다. 회사 정보는 푸터에 공개된 것만 쓴다. 바꾸면 푸터와 JSON-LD를 함께 고친다.
- 공유 미리보기 이미지 `images/og-image.jpg`(1200×630)는 `factory.webp` 위에 로고·문구를 얹어 만든 것이다.
- 파비콘: `favicon.svg`(CI의 'A' = 파란 사선 + 흰 다리), `favicon.ico`, `apple-touch-icon.png`, `images/favicon-32.png`, `images/icon-192/512.png`, `site.webmanifest`.
- `sitemap.xml`·`robots.txt`는 저장소 루트에 있다. 내용이 크게 바뀌면 sitemap의 `lastmod`를 갱신한다.
- h1은 첫 화면 제목 1개뿐이다(ko/en은 안쪽 `span`으로 나눔). 섹션 제목은 h2, 항목은 h3.
- 한/영 전환은 JS라 검색엔진은 한국어(기본)만 읽는다. 영어 검색이 필요하면 `/en/` 별도 페이지 + hreflang을 검토한다(미구현).
- 네이버·구글 소유 확인은 `<head>`의 주석 처리된 `naver-site-verification` / `google-site-verification` 메타에 값을 넣는 방식으로 한다(DNS TXT 추가 불필요).

## 작업 규칙

- 답변은 항상 한국어로 한다.
- **push는 사용자가 요청할 때만 한다.** 커밋도 사용자가 원할 때만 하고, 요청이 없으면 변경 사항만 남겨 둔다.
- 화면 디자인이나 동작을 바꾸는 수정은 사용자가 요청한 범위 안에서만 한다.
- 저장소는 public이다. 비밀번호, SMTP 계정, 비공개 API 키는 절대 커밋하지 않는다.

## 문의 폼 (`js/contact.js`)

- [Web3Forms](https://web3forms.com)로 `sccho@amsteel.co.kr`에 발송한다. 서버가 없으므로 브라우저에서 `https://api.web3forms.com/submit`로 바로 보낸다.
- `WEB3FORMS_ACCESS_KEY`는 공개돼도 되는 값이다. 등록된 수신 주소로만 보낼 수 있다. 비어 있으면 발송하지 않고 mailto로 보낼지 묻는다.
- 스팸 방지: 숨은 허니팟 칸 `#f-website`(CSS `.hp-field`)가 채워졌거나 페이지를 연 지 3초 안에 보내면 봇으로 보고, 성공 메시지만 띄우고 발송하지 않는다.
- 문의 유형 칩(`input[name=itype]`: 견적·샘플·기술 상담·기타)을 제목(`[AMSTEEL 홈페이지 문의 · 유형]`)과 본문 '문의 유형'에 넣는다.
- 발송에 성공하면 alert 대신 폼 카드 안에 접수 완료 화면(`#formDone`, `showInquiryDone()` / `resetInquiry()`)을 보여준다.
- 제품 카드의 '이 제품 문의하기'(`.prod-ask`, `data-ask`=제품명)는 규격 칸에 제품명을 채우고 '견적'을 고른다.
- 따라다니는 문의 버튼(`#askFloat`)은 첫 화면을 지나면 보이고 문의 섹션에서는 숨는다. 모바일에서는 화면 아래 '전화 · 제품 문의하기' 바가 된다.
- 필수값은 이름, 이메일(형식 검사 포함), 문의 내용이다. 발송 중에는 한/영 버튼을 모두 비활성화해 중복 클릭을 막는다.
- 메시지는 `INQUIRY_MSG`에 한/영 쌍으로 둔다. 실패하면 mailto로 보낼지 확인창으로 묻는다.
- 무료 한도는 월 250건이다. 하이웍스에서 Web3Forms 발신 주소를 스팸 허용 목록에 넣어 두어야 한다.

## 파일 구조

```
index.html        마크업만 (CSS·JS는 외부 파일)
css/style.css     전체 스타일 (디자인 토큰은 맨 위 :root)
js/i18n.js        한/영 전환 — 전역 변수 lang 정의
js/main.js        전체 메뉴(가운데 동그라미 버튼), 스무스 스크롤, 현재 섹션 표시, 네비 배경, 등장 효과, 맨 위로 버튼
js/modal.js       인증서 4장 팝업, 제조 가능 범위 차트 팝업, Esc 닫기
js/contact.js     문의 폼 (Web3Forms 발송, 실패 시 mailto 확인)
js/hero.js        히어로: 리본 인트로(처음 한 번) → 항공 영상 → 사진 5장 슬라이드 → 항공 영상 무한 반복
images/           모든 이미지·영상
```

- JS는 모듈이 아닌 일반 `<script>`로, `</body>` 바로 앞에서 `i18n → main → modal → contact → hero` 순서로 불러온다. 파일끼리 전역(`lang`, `openCert` 등)을 공유하므로 `type="module"`로 바꾸지 않는다.
- HTML의 `onclick="openCert(...)"`, `openSpecChart()`, `closeModal(...)`, `sendInquiry()`는 전역 함수를 호출한다. 함수 이름을 바꾸면 HTML도 함께 바꾼다.
- 여러 파일에서 같은 이름으로 최상위 `let`/`const`를 선언하면 오류가 나서 페이지 전체가 멈춘다. 새 전역 이름을 만들 때 겹치지 않게 한다.

## 디자인 토큰 (`css/style.css`의 `:root`)

2026년 리뉴얼 디자인. 색은 CI 가이드(`AMSTEEL+LOGO.ai`) 기준이다.

| 토큰 | 값 | 용도 |
|---|---|---|
| `--accent` | `#0086D1` | **CI 공식 블루.** 유일한 강조색 (버튼, 태그, 활성 표시) |
| `--ci-dark` / `--ci-gray` | `#3E3A39` / `#9FA0A0` | CI 공식 다크 / 그레이 (흰 바탕 로고) |
| `--ink` / `--ink-deep` | `#0A0F1A` / `#05080F` | 어두운 바탕 (히어로·네비·문의 / 푸터) |
| `--steel-700` / `--steel-500` / `--steel-300` / `--steel-100` | `#2B3441` / `#6B7685` / `#AEB6C1` / `#E4E7EC` | 보조 글자, 라벨, 어두운 바탕 위 글자, 구분선 |
| `--paper` / `--white` | `#F4F5F7` / `#FFFFFF` | 밝은 섹션 바탕 (두 가지를 번갈아 씀) |
| `--ff` | Pretendard Variable | 본문·제목 (jsDelivr CDN) |
| `--mono` | JetBrains Mono | 숫자, 사양, 영문 라벨 (Google Fonts) |

- 새 색상은 하드코딩하지 말고 위 토큰을 쓴다. 꼭 필요하면 `:root`에 토큰을 추가한다.
- 스타일 원칙: 그림자·그라데이션·이모지·둥근 카드를 쓰지 않는다. 모서리 2px, 1px 구분선, 숫자는 mono.
- 반응형 기준: `1599px`(오른쪽 섹션 표시 숨김), `1080px`(1단 배치), `640px` (`max-width`).

## 화면 구성

- 섹션: 첫 화면(`#home`) → 01 About → 02 Products → 03 Applications → 04 Facility → 05 News → 06 Contact → 푸터. 번호를 바꾸면 전체 메뉴(`#navLinks`), 오른쪽 섹션 표시(`#secDots`), 각 섹션의 `.sec-label` 세 곳을 함께 고친다.
- 메뉴: 상단 오른쪽(EN 버튼 왼쪽) 동그라미 버튼(`#hamburger`)이 오른쪽 정렬된 작은 패널(`#navLinks.menu`)을 연다. 메뉴 번호는 흰색. 모든 화면 폭에서 같은 메뉴를 쓴다. Esc·바깥 클릭·메뉴 항목 클릭으로 닫힌다.
- 섹션 바탕: 흰(About) → 회색(Products) → 어두움(Applications) → 흰(Facility) → 회색(News) → 어두움(Contact). 클래스는 `.sec`(회색), `.sec-white`, `.sec-dark`.
- 현재 섹션: 상단 바 `#navSec`(예: 04 / 06 FACILITY)와 1600px 이상 화면의 오른쪽 `#secDots`가 표시한다.
- 자석 스크롤(scroll-snap)은 쓰지 않는다. 섹션이 한 화면보다 길어서(1.1~3.3배) 붙이면 위아래가 잘려 보인다. 섹션 구분은 바탕색 교차로 한다.
- 공정 흐름: INCOMING → ZRM → BAL → DGL → TLL → QC/QA → DELIVERY. 아래에 핵심 4개 라인 단면도(`images/process-*.webp`, 원본은 `_originals/`)를 가로 스크롤로 잇는다. 단면도 바탕색은 `--line-bg`(`#ECEEF2`)와 맞춘다.

## CI 로고

- 로고는 `index.html`에 인라인 SVG로 두 곳에 들어 있다.
  - 상단 네비: `<svg class="ci ci-word">` — AMSTEEL 워드마크만(ADVANCED MATERIAL 없음), 전부 흰색, 높이 22px.
  - 푸터: `<svg class="ci">` — 전체 CI, 사선 마크 `.logo-mark`는 CI 블루, 글자 `.logo-type`은 `currentColor`.
- 파일 버전: `images/amsteel-logo.svg`(흰 바탕용, 다크 글자), `images/amsteel-logo-reverse.svg`(어두운 바탕용, 흰 글자).
- 로고 모양을 손으로 다시 그리지 않는다. CI 원본에서 뽑은 패스를 그대로 쓴다.

## 한/영 전환

- 문구는 한국어 요소에 `class="ko"`, 영어 요소에 `class="en"`을 붙여 **둘 다** 마크업에 넣는다.
- `body`의 클래스가 `lang-ko` 또는 `lang-en`이고, CSS가 반대 언어를 숨긴다. 블록 요소는 `display:block`, `span`/`b`는 `inline`으로 보인다.
- 버튼·링크처럼 `inline-flex`로 보여야 하는 요소는 `class="ko ix"`처럼 `.ix`를 함께 붙인다. (`.ko`/`.en`은 flex·grid 컨테이너가 아닌 글자 요소에 붙인다.)
- EN/KO 버튼(`#langBtn`)을 누르면 `js/i18n.js`가 `lang` 값과 `body` 클래스, 버튼 글자를 바꾼다.
- 언어별로 다른 이미지는 JS에서 `src`를 바꾼다. 지금은 ISO 인증서 2장이 해당된다(`iso-9001-ko/en.jpg`, `iso-14001-ko/en.jpg`). `#img-iso9001`, `#img-iso14001`과 팝업(`openCert`) 두 곳 모두 처리한다.
- 언어별 이미지를 추가하면 `-ko` / `-en` 접미사로 짝을 맞춘다.

## 이미지 경로 규칙

- 모든 이미지·영상은 `images/` 한 폴더에 둔다. `image/` 같은 다른 폴더는 만들지 않는다.
- 파일 이름은 소문자 + 하이픈(`hero-1.webp`, `iso-9001-ko.jpg`)으로 한다. GitHub Pages는 대소문자를 구분하므로 `Sendzimir.jpg`와 `sendzimir.jpg`는 다른 파일이다.
- 경로는 항상 상대경로를 쓴다. 사이트가 `/amsteel-website/` 하위 경로에서 열리므로 `/images/...`처럼 `/`로 시작하는 경로는 깨진다.
  - HTML·JS에서: `./images/파일명`
  - CSS에서: `../images/파일명` (CSS 파일 위치 기준)
- 히어로 슬라이드는 `images/hero-1.webp` ~ `hero-5.webp`, 영상은 `images/hero-video.mp4`, 영상 poster는 `images/hero-poster.webp`다.
- 리본 인트로 `images/hero-intro.mp4`(10초, 1920×1080, 원본 `_originals/am-steel-stainless-ribbon.mp4`)는 페이지를 열 때 한 번만 재생한다.
  - 재생 중에는 첫 화면 글자(`.hero-body`)와 어두운 덧칠(`.hero::before`)을 숨긴다. `<head>`의 인라인 스크립트가 `<html>`에 `js-intro`를 붙이고, `js/hero.js`가 끝나면 `intro-done`을 붙인다.
  - 영상 끝의 흰 빛을 `.hero-flash`(흰 화면)가 이어받아 1.6초 동안 걷히며 항공 영상이 시작되고, 글자가 차례로 나타난다.
  - 자동재생이 막히거나 3초 안에 재생이 시작되지 않으면 인트로를 건너뛴다. 최대 12초, `<head>` 안전장치 14초 뒤에는 무조건 글자를 보인다. '동작 줄이기' 설정이면 인트로를 쓰지 않는다.
- 히어로 영상은 원본(`_originals/hero-video.mp4`, 8초)의 3초 지점부터 자른 5초짜리다(지구 구간 제거). 우하단 생성 AI 워터마크가 빠지도록 가장자리 6%를 잘라내고 다시 1280×720으로 맞췄다. 이전 버전은 `_originals/hero-video-v1-earth.mp4`.

## 이미지·영상 최적화 규칙

- 원본은 `_originals/`에 보관한다. 이 폴더는 `.gitignore`에 들어 있어 저장소에 올라가지 않는다.
- 일반 사진(설비, 회사, 적용분야)은 가로 **1280px**, 히어로 사진은 가로 **1600px**까지 줄이고 **WebP(품질 80)**로 저장한다. 화면 표시 크기의 약 2배다.
- 인증서(`iso-*`, `venture-cert`, `patent-cert`)와 `spec-chart`는 확대해서 글씨를 읽는 용도라 **화질을 낮추지 않는다.** JPG 원본 그대로 둔다.
- 영상은 H.264, CRF 25, 오디오 제거, `+faststart`로 인코딩한다(무음 자동재생이라 소리를 쓰지 않음). poster는 첫 프레임이다.
- `<img>`에는 `alt`, 실제 픽셀 `width`/`height`, `loading="lazy"`, `decoding="async"`를 붙인다. 첫 화면(히어로)은 영상과 CSS 배경이라 lazy 대상이 없다.
- CSS가 `aspect-ratio`로 높이를 정하는 이미지는 `height:auto`(또는 컨테이너에 비율을 주고 `height:100%`)가 있어야 `height` 속성에 끌려가지 않는다. 지금은 `.cert img`가 `height:auto`, 사진들은 컨테이너 비율 + `object-fit:cover`다.
- 변환 도구: ffmpeg (`winget install Gyan.FFmpeg`). 예)
  `ffmpeg -i 원본.jpg -vf "scale='min(1280,iw)':-2:flags=lanczos" -c:v libwebp -quality 80 -compression_level 6 images/이름.webp`

## 로컬 확인

`file://`로 열면 영상이 재생되지 않을 수 있으니 로컬 서버로 연다. 예: 폴더에서 `npx serve` 또는 `python -m http.server` 실행 후 브라우저에서 열기.

확인할 것: 한/영 전환과 ISO 이미지 교체, 히어로(리본 인트로 10초 동안 글자 숨김 → 흰 빛 → 항공 영상과 글자 등장 → 사진 5장 각 3.5초 → 다시 항공 영상), 인증서 4장·제조 범위 팝업(✕, 바깥 클릭, Esc로 닫힘), 스크롤 시 맨 위로 버튼과 네비 활성화, 모바일 폭에서 햄버거 메뉴.
