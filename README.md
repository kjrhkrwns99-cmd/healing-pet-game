# 몽글몽글 힐링 펫 — 웹앱(PWA)·스토어 배포 패키지

**라이브 주소 (GitHub Pages, 2026-11-29 게시)**
- 게임: https://kjrhkrwns99-cmd.github.io/healing-pet-game/
- 개인정보처리방침: https://kjrhkrwns99-cmd.github.io/healing-pet-game/privacy.html

원본 프로토타입 `downloads/pet_healing_game_prototype.html`(v9 타바 스퀴시)을 **한 줄도 고치지 않고** 그대로 복사한 뒤,
PWA·스토어 출시에 필요한 껍데기(manifest, 서비스워커, 메타태그, 아이콘, 정책 페이지)만 덧붙인 패키지입니다.
게임 로직(WebGL 메쉬, 손 스프라이트, ASMR 사운드, localStorage 저장)은 원본과 동일합니다.

```
pet_healing_release/
├─ index.html                  ← 원본 + PWA 메타/정보 모달/서비스워커 등록
├─ manifest.json               ← 앱 이름·아이콘·standalone·portrait·#FDF8EE
├─ sw.js                       ← 앱 셸 캐시 (오프라인 실행)
├─ privacy.html                ← 개인정보처리방침 (한국어 + English)
├─ README.md                   ← 이 문서
├─ icons/
│   ├─ icon-192.png  icon-512.png  icon-1024.png      (any)
│   ├─ icon-maskable-192.png  icon-maskable-512.png   (maskable, 원형 마스크 안전)
│   ├─ apple-touch-icon.png (180)  ·  favicon.ico (16/32/48)
└─ store_assets/
    ├─ feature_graphic_1024x500.png   ← 플레이스토어 상단 그래픽 (정확히 1024×500)
    ├─ screenshot-1.png               ← 1170×2340 (2:1) 세로 스크린샷 3장
    ├─ screenshot-2.png
    └─ screenshot-3.png
```

## 1. 로컬에서 바로 확인

```bash
cd pet_healing_release
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/index.html
```
`file://` 로 열면 서비스워커가 등록되지 않습니다. 반드시 localhost(또는 HTTPS)로 열어 주세요.

## 2. 웹 배포 (가장 빠른 출시 경로)

정적 호스팅이면 어디든 됩니다. **HTTPS 필수**(서비스워커·설치 프롬프트 조건).

- **GitHub Pages**: 이 폴더를 저장소에 올리고 Settings → Pages → Branch `main` / root
- **Netlify / Vercel / Cloudflare Pages**: 폴더를 드래그해 배포 (빌드 명령 없음, publish 디렉터리 = 이 폴더)
- 배포 후 주소에서 확인할 것
  - 설치 배너/`홈 화면에 추가`가 뜨는지 (Chrome 기준: 주소창 오른쪽 설치 아이콘)
  - 비행기 모드에서도 실행되는지
  - 카카오톡에 링크를 붙였을 때 미리보기 카드가 뜨는지

> ⚠️ 배포 도메인이 정해지면 `index.html` `<head>` 의
> `og:image`, `og:url`, `og:image`(twitter) 를 **`https://도메인/...` 절대 URL** 로 바꿔야
> 카카오톡·페이스북·X 미리보기 이미지가 뜹니다. (상대 경로는 크롤러가 못 읽습니다)

## 3. 구글 플레이스토어 출시

이 패키지는 그대로 **TWA(Trusted Web Activity)** 또는 **WebView 래핑** 앱의 웹 자산으로 쓰입니다.

### (A) TWA — 웹앱을 그대로 앱으로 (추천, 코드 수정 없음)
1. 웹 배포로 HTTPS 주소 확보
2. [PWABuilder](https://www.pwabuilder.com) 에 주소 입력 → Android 패키지 생성
   또는 `npm i -g @bubblewrap/cli && bubblewrap init --manifest https://도메인/manifest.json`
3. 나온 **AAB** 를 Play Console 에 업로드, `assetlinks.json` 을 도메인 `/.well-known/` 에 올려 주소창 제거
4. 개발자 등록비 1회 **25달러**, 심사 보통 1~7일

### (B) WebView 래핑 (Capacitor 등) — 애드몹을 네이티브로 붙일 때
- `index.html`·`icons`·`store_assets` 를 앱 assets 로 넣고 WebView 로 로드
- 이 경우 `manifest.json`/`sw.js` 는 쓰이지 않아도 무해합니다

### 스토어 등록 자산 규격 체크
| 항목 | 규격 | 이 패키지 |
|---|---|---|
| 앱 아이콘 | 512×512 PNG (32비트, 알파 허용) | `icons/icon-512.png` ✅ |
| 피처 그래픽 | 1024×500 PNG/JPG (투명도 불가) | `store_assets/feature_graphic_1024x500.png` ✅ |
| 휴대전화 스크린샷 | 320~3840px, 최대 2:1, 2~8장 | `screenshot-1~3.png` (1170×2340) ✅ |
| 개인정보처리방침 URL | 필수 | `privacy.html` 배포 주소 |

## 4. 공개 정보 (2026-11-29 반영 완료)

- `privacy.html` — 개발자 `Jooning`, 이메일 `kjrhkrwns99@gmail.com`, 시행일 `2026-11-29` (국문·영문 모두 반영)
- `index.html` — `og:url`·`og:image`·`twitter:url`·`twitter:image` 를 GitHub Pages 절대 URL 로 변경
- 라이브: https://kjrhkrwns99-cmd.github.io/healing-pet-game/

## 5. 보너스 버튼 · 광고(수익화) 연결

지금 게임 안의 `애정도 2배` · `특별 간식` 은 **광고 없는 무료 보너스**입니다 (v1.0.1).
- 버튼을 누르면 1.4초 동안 하트·반짝임과 함께 게이지가 차오른 뒤, 별도 확인 없이 바로 보상이 들어갑니다
  (`애정도 2배 · 60초` / `특별 간식 · 애정 +45, 코인 +20`). 하루 제한·쿨타임은 없습니다.
- `AD` 배지와 `광고 보고 …` 문구, AdMob 모의 광고 모달은 모두 제거했습니다. (문구: `무료 60초 부스트` / `무료 보너스 +45 애정`)

실제 수익을 내려면 아래 중 하나로 연결해야 합니다.

- **웹(PWA/웹 배포)**: Google AdSense — `index.html` 에 광고 스크립트 삽입, 보상형은 AdSense에 없으므로 일반/전면 광고로 대체
- **Android 앱(WebView 래핑)**: Google AdMob 보상형 — 네이티브 브리지로 `showRewardedAd()` 호출,
  `openBonus()` 첫머리(또는 `grantBonus()` 직전)에 연결하면 지금의 충전 연출을 그대로 살릴 수 있습니다
- 광고를 붙인 뒤 `privacy.html` 3항(광고 및 쿠키) 내용이 실제와 맞는지 다시 확인하고, Play Console 의 **데이터 보안** 항목에
  "광고 ID 수집"을 체크해야 합니다. (지금 문구는 광고 도입을 전제로 이미 작성되어 있습니다)

광고 없이 먼저 출시해도 됩니다. 그 경우 privacy 3항의 "향후 광고를 표시할 수 있습니다" 문구는 그대로 두어도 무리는 없습니다.

## 6. 자산 재생성 (그래픽을 바꾸고 싶을 때)

작업 스크립트는 `pet_build_tmp/` 에 있습니다. (이 환경에서는 chromium 실행에 `LD_LIBRARY_PATH` 지정이 필요합니다)

```bash
cd /workspace
python3 pet_build_tmp/patch_index.py          # index.html 재생성 (원본 → 패키지, 모의 광고→무료 보너스 포함)
python3 pet_build_tmp/make_icons.py           # 아이콘 세트
python3 pet_build_tmp/make_feature_graphic.py # 피처 그래픽
LD_LIBRARY_PATH=/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu \
  python3 pet_build_tmp/make_screenshots.py   # 실제 앱 렌더링으로 스크린샷 3장
LD_LIBRARY_PATH=/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu \
  python3 pet_build_tmp/verify_package.py     # 404·에러·오프라인·manifest 자동 검증
```

## 7. 검증 결과 (2026-11-29)

`verify_package.py` 자동 검증 **PASS** (v1.0.1, 캐시 `healing-pet-v1.0.1`)
- 모든 파일 200 (index·manifest·sw·privacy·아이콘 6종·스토어 자산 4종), 4xx/5xx 0건
- `test_bonus_flow.py` — 하단 두 버튼에 `AD` 배지·광고 문구 없음, 모의 광고 모달 없음, 클릭 → 1.4초 충전 → 자동 지급
  (`애정도 2배` 60초 지속 / `특별 간식` 애정 +45·코인 +20), 오버레이 자동 사라짐, 콘솔 에러 0
- WebGL 렌더러 `webgl-squish-v9` 정상, `glErr` 없음, 약 58fps
- 탭 전환·간식 주기·스퀴시(눌림) 반응 정상, 콘솔 에러 0 · 경고 0 · pageerror 0
- 서비스워커 등록·활성, 프리캐시 10개 항목, **오프라인 새로고침에서도 게임 실행**
- 정보(ⓘ) 모달 열림 + `./privacy.html` 링크 연결, 정책 페이지 한국어/영어 렌더링 정상
- 헤더 레이아웃: 360·375·390·412px 폭에서 깨짐 없음
