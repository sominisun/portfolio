# 배포 가이드 — GitHub Pages & 닷홈(aha.dothome.co.kr)

이 사이트는 정적 사이트(빌드 불필요)입니다. `website` 폴더가 곧 사이트 전체입니다.
로컬 git 저장소는 이미 만들어져 있고 첫 커밋까지 완료된 상태입니다.

## 1. GitHub 퍼블리싱 (2단계)

**1단계 — GitHub 로그인 (최초 1회, 브라우저 인증이라 본인만 가능):**
```powershell
& "$env:ProgramFiles\GitHub CLI\gh.exe" auth login
```
→ `GitHub.com` → `HTTPS` → `Login with a web browser` 선택 → 표시되는 코드를 브라우저에 입력

**2단계 — 원클릭 퍼블리시:**
```powershell
powershell -File E:\portfolio\website\publish-github.ps1
```
→ 저장소 생성 + 푸시 + GitHub Pages 활성화까지 자동.
→ 완료 후 `https://<아이디>.github.io/portfolio/` 에서 접속 가능.

이후 업데이트는:
```powershell
cd E:\portfolio\website; git add -A; git commit -m "update"; git push
```

## 2. 닷홈 연결 (aha.dothome.co.kr)

닷홈은 FTP 업로드 방식입니다. 업로드 파일은 이미 준비되어 있습니다:
**`E:\portfolio\portfolio-dothome.zip` (57.9MB)**

1. [dothome.co.kr](https://www.dothome.co.kr) 로그인 → 내 호스팅 → FTP 정보 확인
   - FTP 주소: `aha.dothome.co.kr` (또는 호스팅 관리에 표시된 주소)
   - 아이디: `aha` / 비밀번호: 호스팅 신청 시 설정한 값
2. FileZilla(무료) 등 FTP 프로그램으로 접속
3. 서버의 **`html` 폴더 안에** zip을 풀어 올리기
   (zip을 먼저 로컬에서 풀고, 내용물 전체를 html 폴더로 업로드)
   - `index.html`이 `html/index.html` 위치에 오면 성공
4. 브라우저에서 `http://aha.dothome.co.kr` 접속 확인

> 참고: 닷홈 무료 호스팅은 용량 300MB / 일일 트래픽 1GB 제한이 있습니다.
> 현재 사이트는 58MB로 용량은 여유가 있지만, 방문자가 늘어 트래픽 제한에
> 걸리면 GitHub Pages 주소를 메인으로 쓰는 것을 권장합니다 (트래픽 제한 사실상 없음).

### FTP 비밀번호를 알려주시면
다음 대화에서 비밀번호를 주시면 제가 직접 FTP 업로드까지 완료해 드릴 수 있습니다.
(보안상 사용 후 비밀번호 변경을 권장합니다.)

## 3. 커스텀 도메인 (선택)

- GitHub Pages: 저장소 Settings → Pages → Custom domain에 도메인 입력 + DNS에 CNAME 추가
- 닷홈: 유료 호스팅으로 전환 시 도메인 연결 메뉴 제공
