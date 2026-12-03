/* =========================================================
   사이트 기본 정보 · 링크 설정
   - 여기 값만 바꾸면 모든 페이지에 반영됩니다.
   - 이미지 경로는 index.html 기준 상대경로입니다.
   ========================================================= */
window.SITE = {
  // 브라우저 탭 제목
  siteTitle: "Jinwoo Han — Portfolio",

  // 메인 소개 영역
  greeting: "Hi! My name is",
  name: "Jinwoo Han",
  intro:
    "I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````I’m~````",
  profileImage: "assets/images/profile.jpg",

  // 밑줄 링크 (Email / Linkedin / Resume)
  // label: 화면에 보이는 글자, url: 이동할 주소
  // newTab: true 면 새 탭에서 열림
  links: [
    { label: "Email↗", url: "mailto:jinhanwoo3_@naver.com", newTab: false },
    { label: "Linkedin ↗", url: "https://www.linkedin.com/in/jinwoo-han-gkswlz0320", newTab: true },
    { label: "Resume ↗", url: "assets/files/resume.pdf", newTab: true },
  ],

  // 상단 헤더 메뉴
  nav: [
    { label: "About", url: "index.html" },
    { label: "Work", url: "works.html" },
    { label: "Contact", url: "mailto:jinhanwoo3_@naver.com" },
  ],

  // 메인의 "Selected Works" 영역
  selectedWorksTitle: "Selected Works",
  viewAllLabel: "View All ↗",
};
