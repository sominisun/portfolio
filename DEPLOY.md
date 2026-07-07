# 배포 & 도메인 가이드

이 사이트는 **정적 사이트**(빌드 불필요)라 어떤 호스팅에도 올릴 수 있습니다.
`website` 폴더 전체를 업로드하면 끝.

## 무료 도메인에 대한 사실 확인

`.com` 같은 **정식 도메인을 무료로 주는 곳은 현재 없습니다** (과거 Freenom의
무료 .tk/.ml은 2023년 서비스 중단). 대신 아래 무료 호스팅들이
**무료 서브도메인 + 글로벌 CDN**을 제공하고, 나중에 구매한 도메인을
무료로 연결할 수 있습니다.

| 서비스 | 무료 주소 예시 | 특징 |
|---|---|---|
| **Cloudflare Pages (추천)** | `sominbae.pages.dev` | 무제한 대역폭, 가장 빠른 글로벌 CDN, 커스텀 도메인 연결 무료 |
| Netlify | `sominbae.netlify.app` | 드래그&드롭 업로드가 가장 쉬움 (월 100GB) |
| Vercel | `sominbae.vercel.app` | 개발자 친화적 (월 100GB) |
| GitHub Pages | `아이디.github.io` | GitHub 계정만 있으면 됨 |

## 가장 쉬운 배포 (Netlify Drop — 5분, 계정만 필요)

1. https://app.netlify.com/drop 접속 (무료 가입)
2. `E:\portfolio\website` 폴더를 브라우저 창에 드래그&드롭
3. 즉시 `무작위이름.netlify.app` 주소 발급 → Site settings에서 이름 변경

## 추천 배포 (Cloudflare Pages — 글로벌 성능 최상)

1. https://dash.cloudflare.com 가입 → Workers & Pages → Create → Pages
2. "Upload assets" 선택 → `website` 폴더 업로드
3. 프로젝트 이름 입력 (예: `sominbae`) → `sominbae.pages.dev` 발급

## 보유/구매 도메인 연결 (예: sominbae.com)

도메인은 Cloudflare Registrar·가비아·후이즈 등에서 구매 (.com 연 $10~15,
Cloudflare Registrar가 원가 판매로 가장 저렴).

Cloudflare Pages 기준:
1. Pages 프로젝트 → **Custom domains** → 도메인 입력
2. 안내대로 DNS에 CNAME 레코드 추가 (`www` → `프로젝트.pages.dev`)
3. HTTPS 인증서 자동 발급 (몇 분 소요)

## 업데이트 배포

콘텐츠 수정 후(README-UPDATE.md 참고) 같은 방법으로 폴더를 다시 업로드하면
즉시 반영됩니다. 자주 업데이트한다면 GitHub 저장소 연동을 설정해
`git push`만으로 자동 배포되게 할 수도 있습니다.
