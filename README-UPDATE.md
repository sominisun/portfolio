# 포트폴리오 사이트 — 콘텐츠 업데이트 가이드 (v2)

모든 콘텐츠는 **`data/content.js` 파일 하나**로 관리됩니다. 수정 → 저장 → 새로고침 끝.

## 1. 유튜브 영상 추가 (AI 필름 섹션)

`films` 배열에 한 블록 추가:
```js
{ id: '유튜브영상ID',            // youtube.com/watch?v=이부분
  tag:   { en: 'AI Brand Film', kr: 'AI 브랜드 필름' },
  title: { en: 'Title', kr: '제목' },
  desc:  { en: 'One line.', kr: '한 줄 설명' } },
```
- `featured: true` = 큰 카드 (1개만). 배열 순서 = 표시 순서. 썸네일 자동.

## 2. 케이스 스토리 추가 (문제→과정→결과)

`cases` 배열에 추가. 미디어는 셋 중 하나:
- `yt: '영상ID'` (유튜브), 또는
- `img: 'assets/img/.../파일.webp'` (+ 선택 `gallery: [...]`), 또는
- `video: 'assets/video/파일.mp4', poster: '...'`
`problem / process / result` 각각 `{en, kr}` 로 작성.
`cta`: `{type:'video'}` | `{type:'link', url:'...'}` | `{type:'anchor', url:'#섹션'}`

## 3. 과거 작업물 추가 (헤리티지 갤러리)

1. `assets/img/<카테고리>/작품명.webp` (최대 1600px) + `작품명_t.webp` (640px) 넣기
   - 카테고리: `brand` `print` `space` `merch` `digital` `photo` `ai`
2. `works` 배열에 추가:
```js
{ id: '작품명', cat: 'brand', title: { en: 'Title', kr: '제목' }, meta: '클라이언트 · 연도' },
```
- 세로로 긴 보드는 `tall: true` → 호버 시 자동 스크롤 효과
- 라이브 사이트가 있으면 `link: 'https://...'` → LIVE ↗ 배지

## 4. 강의 자료 추가 (교육 섹션)

`edu.decks`에 추가:
```js
{ id: '고유id', kind: 'deck',            // 또는 'booklet'(PDF 있을 때)
  tag: { en: 'LECTURE DECK', kr: '강의안' },
  title: { en: '...', kr: '...' }, desc: { en: '...', kr: '...' },
  pdf: 'assets/edu/파일.pdf',            // 다운로드 제공 시
  pages: [ { src: 'assets/edu/페이지.webp', r: 0.563 }, ... ] },  // r = 높이/너비
```
PDF를 페이지 이미지로 바꾸려면: `cd E:\portfolio\_tools; node pdf-render.js <pdf> <출력폴더>`

## 5. 이미지/영상 변환 도구 (E:\portfolio\_tools)

- 이미지 webp 변환: `node convert.js` (스크립트 상단 SEL 배열에 추가)
- 영상 압축(720p):
  `ffmpeg -i 원본.mp4 -vf scale=-2:720 -c:v libx264 -crf 27 -an 결과.mp4`
  (강의 영상은 `-an` 빼고 `-c:a aac -b:a 96k`로 소리 유지)

## 6. 로컬 미리보기 & 배포

```powershell
npx http-server E:\portfolio\website -p 8123    # http://localhost:8123
cd E:\portfolio\website; git add -A; git commit -m "update"; git push   # GitHub 반영
```
닷홈은 변경 파일을 FTP로 다시 업로드 (DEPLOY.md 참고).

## 폴더 구조

```
website/
├─ index.html        구조
├─ css/style.css     라이트 매직 테마
├─ js/main.js        인터랙션 (커서·스파클·플립북·라이트박스)
├─ data/content.js   ★ 모든 콘텐츠
└─ assets/
   ├─ img/{ai,brand,print,space,merch,digital,photo}/
   ├─ edu/           강의 슬라이드·PDF·강의영상
   └─ video/         SUNNY 클립
```
