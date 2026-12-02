# Jinwoo Han — Portfolio

빌드 과정 없는 정적 사이트(HTML/CSS/JS)입니다. GitHub Pages에 그대로 올리면 됩니다.

## 로컬에서 확인

```bash
cd portfolio-website
python3 -m http.server 8000
```
브라우저에서 http://localhost:8000 을 열어 주세요. (종료: `Ctrl + C`)

## 수정하는 곳

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 이름, 소개글, 프로필 사진, Email·Linkedin·Resume 링크, 헤더 메뉴 링크 | `assets/js/config.js` |
| 프로젝트 제목·설명·이미지·순서, 메인 노출 여부, 상세 페이지 내용 | `assets/js/projects.js` |
| 색, 간격, 폰트, 호버 효과 | `assets/css/style.css` |

- **이미지 교체**: `assets/images/<프로젝트>/` 안의 파일을 같은 이름으로 덮어쓰거나, 새 파일을 넣고 `projects.js`의 경로를 바꾸세요.
  - `cover.jpg` → 메인 Selected Works 카드 (511:328 비율)
  - `thumbnail.jpg` → Works 목록 카드 (16:9 비율)
  - 상세 페이지 이미지는 `detail.blocks` 에 순서대로 추가 (`.mp4` 동영상도 가능)
- **이력서**: PDF를 `assets/files/resume.pdf` 로 넣으면 Resume 링크가 바로 연결됩니다.
- **프로젝트 추가**: `projects.js` 배열에 블록 하나를 복사해 붙이고 `slug`만 겹치지 않게 바꾸면 됩니다. 메인에 띄우려면 `featured: true`.
- **호버 그라데이션 진하기**: `style.css` 의 `--hover-shade` (0 이면 없음).

## GitHub Pages 배포

```bash
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/<아이디>/<저장소이름>.git
git push -u origin main
```
GitHub 저장소 → Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save.
저장소 이름을 `<아이디>.github.io` 로 만들면 주소가 `https://<아이디>.github.io` 가 됩니다.
