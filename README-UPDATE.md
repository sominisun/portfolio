# 포트폴리오 사이트 — 콘텐츠 업데이트 가이드

사이트의 모든 텍스트/작품/영상은 **`data/content.js` 파일 하나**로 관리됩니다.
HTML/CSS를 몰라도 이 파일만 수정하면 됩니다. 수정 후 저장 → 새로고침 끝.

## 1. 유튜브 영상 추가 (가장 자주 할 일)

`data/content.js`의 `films` 배열에 한 블록 추가:

```js
{ id: '유튜브영상ID',                       // https://youtube.com/watch?v=여기부분
  tag:   { en: 'AI Brand Film', kr: 'AI 브랜드 필름' },
  title: { en: 'English Title', kr: '한글 제목' },
  desc:  { en: 'One-line description.', kr: '한 줄 설명' } },
```

- `featured: true`를 붙이면 큰 카드(2배 크기)로 표시됩니다. 1개만 지정하세요.
- 썸네일은 유튜브에서 자동으로 가져옵니다. 이미지 준비 불필요.
- 배열의 순서 = 화면 표시 순서.

## 2. 과거 작업물 추가

1. 이미지 2개를 `assets/img/<카테고리>/` 에 넣기:
   - `작품명.webp` — 큰 이미지 (가로 최대 1600px)
   - `작품명_t.webp` — 썸네일 (가로 640px)
   - 카테고리 폴더: `brand` `print` `space` `merch` `digital` `photo` `ai`
2. `content.js`의 `works` 배열에 추가:
   ```js
   { id: '작품명', cat: 'brand', title: { en: 'Title', kr: '제목' }, meta: '클라이언트 · 연도' },
   ```

> WebP 변환은 https://squoosh.app (무료, 설치 불필요)에서 하거나,
> `E:\portfolio\_tools`의 변환 스크립트를 사용하세요:
> `node convert.js` (목록은 스크립트 상단 SEL 배열에 추가)

## 3. Sunny 클립 교체/추가

`assets/video/`에 mp4를 넣고 `content.js`의 `sunny.clips`에 추가.
큰 원본은 압축 필요 (ffmpeg):

```
ffmpeg -i 원본.mp4 -vf scale=-2:720 -c:v libx264 -crf 27 -an 결과.mp4
```

## 4. 문구 수정 (KR/EN)

`content.js`의 `i18n` 객체에서 해당 키의 `en` / `kr` 값을 수정.
서비스 소개는 `services`, 경력 타임라인은 `timeline`에 있습니다.

## 5. 로컬에서 미리보기

```
npx http-server E:\portfolio\website -p 8123
```
브라우저에서 http://localhost:8123 접속.

## 폴더 구조

```
website/
├─ index.html          ← 구조 (수정할 일 거의 없음)
├─ css/style.css       ← 디자인
├─ js/main.js          ← 동작 (수정할 일 거의 없음)
├─ data/content.js     ★ 모든 콘텐츠는 여기
└─ assets/
   ├─ img/{ai,brand,print,space,merch,digital,photo}/
   └─ video/           ← Sunny 클립 (mp4 + 포스터 jpg)
```
