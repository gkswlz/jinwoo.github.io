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

## 이미지 · 영상 교체 방법

### 이미지
1. 새 이미지를 `assets/images/<프로젝트>/` 에 **같은 파일 이름**으로 덮어쓰면 끝입니다. (예: `assets/images/flov/hero.jpg`)
2. 새 파일을 추가할 때는 `assets/js/projects.js` 에서 해당 블록의 `src` 경로를 바꿔 주세요.
- 권장 크기: 가로 1914px(본문 폭 957px의 2배), JPG 품질 85 전후, 한 장 500KB 이하
- 피그마에서 내보낼 때: 레이어 선택 → Export → **2x · JPG**

### 영상 (mp4)
1. 영상을 `assets/videos/<프로젝트>/` 에 넣습니다. (예: `assets/videos/flov/orb.mp4`)
2. `projects.js` 에서 해당 블록의 `video: ""` 에 경로를 적습니다.
   ```js
   { src: "assets/images/flov/concept-orb.jpg", video: "assets/videos/flov/orb.mp4" }
   ```
   `src` 이미지는 영상이 뜨기 전 보이는 첫 화면(포스터)으로 쓰입니다.
- 영상은 자동 재생 · 무음 · 반복으로 재생됩니다.
- 권장: H.264 mp4, 가로 1914px 이하, 10MB 이하 (GitHub는 100MB 넘는 파일을 받지 않아요)

### 블록 옵션 요약 (projects.js)
| 옵션 | 효과 |
| --- | --- |
| `rounded: true` | 모서리 14px 둥글게 |
| `template: "406fr 531fr"` | 여러 장을 지정한 비율로 나란히 |
| `align: "bottom"` / `"center"` | 나란히 놓인 이미지 세로 정렬 |
| `caption: "..."` | 이미지 아래 회색 설명 |
| `{ ratio: "504 / 459", color: "#ffffff" }` | 이미지 없는 자리표시 박스 |
