# 몽글몽글 힐링 펫 — 웹앱(PWA)·스토어 배포 패키지

**라이브 주소 (GitHub Pages, 2026-11-29 게시)**
- 게임: https://kjrhkrwns99-cmd.github.io/healing-pet-game/
- 개인정보처리방침: https://kjrhkrwns99-cmd.github.io/healing-pet-game/privacy.html

원본 프로토타입 `downloads/pet_healing_game_prototype.html`(v10 모찌볼 손맛)을 **한 줄도 고치지 않고** 그대로 복사한 뒤,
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

지금 게임 안의 `애정도 2배` · `특별 간식` 은 **광고 없는 무료 보너스**입니다 (v1.0.1부터, v1.0.2/v10에서도 그대로).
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

## 6.5 v10 모찌볼 업데이트 (v1.0.2)

- **모찌볼 손맛**: 볼을 잡아당길 때 비선형 저항(처음엔 쫀득, 끝은 팽팽)으로 늘어나고,
  손을 놓으면 감쇠 스프링이 살짝 지나쳤다가 두세 번 출렁이며 돌아옵니다(오버슈트 후 감쇠).
- **가중치 마스크**: 4종 모두 볼·턱·배만 말랑하게 지정하고 눈·코·귀 끝·배경은 가중치 0 —
  당기는 동안에도 그 픽셀은 1비트도 움직이지 않습니다. 마스크 경사는 접힘(야코비) 0을 지키도록 넓게 페더링했습니다.
- **📷 내 사진 모드**: 다섯 번째 탭에서 사진 선택(파일/드래그/붙여넣기) → 브러시로 말랑한 부위 칠하기(지우개·전체·초기화)
  → `놀기!` 로 바로 모찌처럼 당기기. 사진은 브라우저 메모리에서만 처리되고 서버로 전송되지 않습니다.
- 서비스워커 캐시 `healing-pet-v1.0.2` (이전 캐시 자동 삭제).

## 7. 검증 결과 (2026-11-29, v10)

`work_v10/check_v10.py` **25/25 PASS** (390×844·DPR3, CDP 실제 터치)
- 콘솔/페이지 에러 **0 / 0**, WebGL 렌더러 `webgl-mochi-v10` 정상
- 눈·코·배경·앞발 패치 채널차 **0** (당김 중에도 완전 고정), 마스크 가중치 볼 0.87 / 눈 0 / 배경 0
- 볼 당김 **0.076 uv ≈ 37~41px**, 접힘(야코비) 한 손 min **+0.22** · 양손 min **+0.16**, 뒤집힘 **0**
- 손을 놓으면 정지점을 지나 **반대로 0.035 uv** 튕겼다가 감쇠, 최종 원본 해시와 완전 동일
- 4종(고양이·강아지·카피바라·햄스터) 모두 당김·접힘 0, 내 사진 모드 업로드→칠하기→놀기→당김 동작
- 무료 보너스 버튼(광고 없음) 1.4초 충전 → 자동 지급, info 모달, localStorage 진행 유지 모두 정상
- WebGL 차단 시 2D 폴백으로 사진 표시

`verify_package.py` 자동 검증 **PASS** (v1.0.1, 캐시 `healing-pet-v1.0.1`)
- 모든 파일 200 (index·manifest·sw·privacy·아이콘 6종·스토어 자산 4종), 4xx/5xx 0건
- `test_bonus_flow.py` — 하단 두 버튼에 `AD` 배지·광고 문구 없음, 모의 광고 모달 없음, 클릭 → 1.4초 충전 → 자동 지급
  (`애정도 2배` 60초 지속 / `특별 간식` 애정 +45·코인 +20), 오버레이 자동 사라짐, 콘솔 에러 0
- WebGL 렌더러 `webgl-squish-v9` 정상, `glErr` 없음, 약 58fps
- 탭 전환·간식 주기·스퀴시(눌림) 반응 정상, 콘솔 에러 0 · 경고 0 · pageerror 0
- 서비스워커 등록·활성, 프리캐시 10개 항목, **오프라인 새로고침에서도 게임 실행**
- 정보(ⓘ) 모달 열림 + `./privacy.html` 링크 연결, 정책 페이지 한국어/영어 렌더링 정상
- 헤더 레이아웃: 360·375·390·412px 폭에서 깨짐 없음

## 6.6 🏆 랭킹 + 고양이 아이콘 (v1.0.4, 2026-12-01)

- **랭킹**: `index.html` 안 `Rank` 모듈이 Firebase Realtime Database(프로젝트 `healing-pet-ranking`,
  리전 싱가포르·asia-southeast1, Spark 무료)와 REST로 통신합니다.
  - 점수 = 이 기기에서 쌓은 **모은 하트 누적 합계**(다섯 마리 전부). 일간 점수는 날짜가 바뀌면 0부터 다시 셉니다.
  - 매크로·오토클릭 방지: 토큰 버킷(초당 30개 인정, 순간 여유 300개) — 한도를 넘는 하트는 게임에는 남지만 랭킹 점수에는 들어가지 않습니다.
  - **4초 간격**으로 묶어서 `/scores/all/{uid}`·`/scores/daily/{YYYY-MM-DD}/{uid}`에 전송합니다(`nickname`·`score`·`updated`).
  - 랭킹 창을 열면 🔥 오늘의 랭킹 / 👑 전체 랭킹 TOP 20과 내 순위가 보이고, 열려 있는 동안 10초마다 갱신됩니다.
  - 닉네임(1~12자)은 기기에 저장(`monggle_rank_v1`)되고, **닉네임을 저장하기 전에는 아무것도 전송되지 않습니다**(선택 참여).
  - 보안 규칙: `scores/all/{uid}`·`scores/daily/{date}/{uid}`만 읽기 공개, 쓰기는 `nickname`(1~12자 문자열)·`score`(0 이상 정수)·`updated`(숫자) 검증을 통과할 때만 허용. 그 밖의 경로는 모두 차단.
  - 개인정보처리방침 3항에 랭킹 전송 항목(닉네임·하트 점수·익명 기기 키)을 명시했습니다.
- **아이콘**: 귀여운 아기 고양이 얼굴(파스텔 크림·피치)로 `icons/` 6종(192/512/1024/maskable 192·512/apple-touch/favicon)을 교체.
  `manifest.json`·HTML 아이콘 링크에 `?v=2`를 붙여 홈 화면 추가 시 이전 캐시를 우회합니다.
- 서비스워커 캐시 `healing-pet-v1.0.4`.
- 검증 페이지 파라미터: `?debug=1` 로 열면 콘솔·페이지 에러가 `window.__errs` 배열에 쌓입니다.

**검증 (2026-12-01, 라이브 https://kjrhkrwns99-cmd.github.io/healing-pet-game/)**
- 390×844·360×800 뷰포트: 헤더 한 줄 유지(브랜드·코인·진동·소리·🏆·ⓘ), 콘솔·페이지 에러 0, 서비스워커 제어 O
- 실제 포인터 드래그로 쓰다듬기 → 하트 7 → 4초 뒤 `scores/all/{uid}`·`scores/daily/2026-12-01/{uid}`에 `{nickname:"몽글테스트", score:7}` 기록 확인, 모달 🔥오늘/👑전체 탭·내 순위 2위 표시 정상
- 보안 규칙 실측: 음수 점수·13자 닉네임·필드 누락·다른 경로·REST DELETE 모두 401 거부, 정상 레코드만 200
- 아이콘 6종·manifest(`?v=2`)·sw.js(v1.0.4) 모두 200 응답

## 6.7 🖐️ 손가락 마디 굴곡 (v1.0.7, 2026-12-02)

- 손 사진 한 장을 그대로 움직이던 방식에서, **손가락마다 3마디(prox·mid·dist)로 잘라 관절 축으로 꺾는** 방식으로 바꿨습니다.
  - 손바닥은 손허리(너클) 선 아래를 그대로 두고, 손가락 밴드만 뽑아 씁니다. 각 조각은 자기 위 관절을 축으로 돌고,
    아래 조각 위로 26px 겹쳐 그려져 관절이 벌어지지 않습니다.
  - 밴드는 사진에서 읽은 손가락 경계(손가락 사이 주름·밝은 골)를 그대로 따르고, 손허리 아래로는 손가락 축 쪽으로
    좁아지게 잘라 옆 손가락을 침범하지 않습니다. 관절 축은 손톱 중심에서 손허리로 내려오는 손가락 중심선입니다.
  - 각 조각의 잘린 아래 모서리는 3px 폭으로 부드럽게 풀어, 큰 각도에서도 계단이나 실선이 생기지 않습니다.
  - 손가락 밴드 아래에는 **손가락별 피부색 밑판**을 깔았습니다. 밴드마다 줄 단위로 그 손가락의 톤을 읽어 채우고
    테두리를 흐리게 풀어, 관절이 크게 벌어져도 흰 털이나 빈틈이 아니라 살색이 보입니다.
  - 각도: `prox = bend*0.6`, `mid = bend*0.9`, `dist = bend*0.5` — 마디마다 조금씩 다르게 꺾여 실제 손가락처럼 휩니다.
  - 손가락별 배율은 검지·중지·약지 1.0, 새끼 0.55, 엄지 0.40(보조). 위상은 손가락마다 0.15초씩 어긋나
    손등을 따라 물결이 지나갑니다(4.4~7.1 rad/s에서 0.7~1.0 rad 시차).
  - 타이밍: `amp = 0.11 + 0.26*press + 0.15*inten + 0.04*hold` rad — 손이 살짝 닿아 있기만 해도 0.11(손끝 합산 13°)
    로 눈에 보이게 꼼지락대고, 누르거나 문지르면 0.5 안팎까지 올라가 손끝이 50~65° 오므라들었다 펴집니다.
    속도는 4.4 → 7.1 rad/s로 빨라집니다.
  - 손 그림자·손끝 딤플·당김 회전은 v1.0.5 그대로입니다.
- 손 이미지가 준비되기 전이거나 분할에 실패하면 예전처럼 통짜 사진으로 그립니다(폴백).
- 검증용 훅: `__petgame.fingers()`(손가락별 각도·amp·wave 속도) 와 `__petgame.fingerPose(amp, phase)`(자세 고정).
- 서비스워커 캐시 `healing-pet-v1.0.7`.

## 6.8 📊 유입 출처 카운터 (v1.1.1, 2026-12-08)

- `?from=mango`, `?utm_source=mango` 처럼 들어온 방문을 Firebase에 기록합니다. 게임 로직과 분리된 마지막 `<script>` 한 덩어리이고, 실패해도 게임에는 영향이 없습니다.
- 출처 키: 소문자로 바꾼 뒤 영문·숫자·`_`·`-`만 남겨 24자로 자릅니다. 파라미터가 없으면 아무것도 기록하지 않습니다.
- 같은 탭 세션에서 같은 출처는 한 번만 셉니다(`sessionStorage` 중복 방지). 새 탭·새 방문은 다시 셉니다.
- 저장 위치 (Realtime Database, `healing-pet-ranking`):
  - `/visits/sources/{출처}` = `{count, first, last}` — 누적 방문 수·첫 방문·마지막 방문(ms)
  - `/visits/daily/{YYYY-MM-DD}/{출처}` = 그날 방문 수
- 조회 예: `https://healing-pet-ranking-default-rtdb.asia-southeast1.firebasedatabase.app/visits/sources.json`, `/visits/daily/2026-12-08.json`
- 보안 규칙에 `visits` 노드를 추가했습니다(읽기 공개, 쓰기는 `count`·`last` 모양 검증). `scores`·`snow_village` 규칙은 그대로입니다.
- 검증(2026-12-08): 라이브 `?from=mango` 접속 → 콘솔 에러 0, `/visits/sources/mango` `{count:1,...}` 기록, 새로고침·파라미터 없는 방문은 기록 없음. 서비스워커 캐시 `healing-pet-v1.1.1`.
