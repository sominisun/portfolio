# GitHub 퍼블리싱 원클릭 스크립트
# 선행 조건(최초 1회): 터미널에서 아래 명령 실행 후 브라우저 로그인
#   & "$env:ProgramFiles\GitHub CLI\gh.exe" auth login
# 그 다음 이 스크립트 실행:
#   powershell -File E:\portfolio\website\publish-github.ps1

$ErrorActionPreference = 'Stop'
$gh = "$env:ProgramFiles\GitHub CLI\gh.exe"
Set-Location E:\portfolio\website

# 1) 로그인 확인
& $gh auth status
if ($LASTEXITCODE -ne 0) { Write-Host "먼저 gh auth login 을 실행해 주세요."; exit 1 }

# 2) 저장소 생성 + 푸시 (이미 있으면 푸시만)
$user = (& $gh api user --jq .login)
$repo = 'portfolio'
$exists = & $gh repo view "$user/$repo" 2>$null
if (-not $exists) {
  & $gh repo create $repo --public --source . --remote origin --push
} else {
  if (-not (git remote | Select-String origin)) { git remote add origin "https://github.com/$user/$repo.git" }
  git push -u origin master
}

# 3) GitHub Pages 활성화 (master 브랜치 루트)
& $gh api "repos/$user/$repo/pages" -X POST -f "source[branch]=master" -f "source[path]=/" 2>$null
Write-Host ""
Write-Host "완료! 1~2분 후 접속 가능:"
Write-Host "  https://$user.github.io/$repo/"
Write-Host "업데이트 배포는: git add -A; git commit -m 'update'; git push"
