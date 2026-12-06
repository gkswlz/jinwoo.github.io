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
    "With a background in industrial design and a focus on UX/UI, I explore digital experiences beyond conventional apps and websites.\nMy work spans mobility, robotics, and home appliances, where I design interfaces with an understanding of physical environments and diverse user contexts.\nI aim to create intuitive and visually refined experiences that seamlessly connect the physical and digital worlds.",
  profileImage: "assets/images/profile-v2.jpg",

  // 밑줄 링크 (Email / Linkedin)
  // label: 화면에 보이는 글자, url: 이동할 주소
  // newTab: true 면 새 탭에서 열림
  links: [
    { label: "Email↗", url: "mailto:jinhanwoo3_@naver.com", newTab: false },
    { label: "Linkedin ↗", url: "https://www.linkedin.com/in/jinwoo-han-gkswlz0320", newTab: true },
  ],

  // 상단 헤더 메뉴
  nav: [
    { label: "About", url: "index.html" },
    { label: "Work", url: "works.html" },
    { label: "Contact", url: "mailto:jinhanwoo3_@naver.com" },
  ],

  // 메인 이력 영역 (Resume)
  // - 항목을 추가/삭제하면 그대로 반영됩니다.
  // - desc 는 줄마다 배열로 적으면 줄바꿈됩니다.
  resume: {
    info: [
      { label: "Education", lines: ["Hongik University", "B.A. in Industrial Design", "2022 – 2027 (expected Feb 2027) · GPA 4.01"] },
      { label: "Language", lines: ["English", "Korean"] },
    ],
    columns: [
      [
        {
          title: "Work Experience",
          items: [
            {
              name: "9px design, Design Intern",
              date: "2024.10 – 2025.04",
              sub: "Mobility UXUI Design, Motion Design",
              children: [
                {
                  name: "Hyundai UX Studio Project",
                  role: "Assistant Designer",
                  desc: [
                    "Assisted in designing UX flows based on Hyundai’s next-generation infotainment system, Pleos Connect.",
                    "Supported UI design and motion design in IVI.",
                  ],
                },
              ],
            },
          ],
        },
        {
          title: "Project Experience",
          items: [
            { name: "BMW Designworks", date: "2026.06 – Current", sub: "Future Bespoke for BMW Alpina", role: "UXUI Designer" },
            {
              name: "Kia Worldwide",
              date: "2025.09 – 2025.12",
              sub: "PBV Project",
              role: "Team Leader, UXUI Designer",
              desc: [
                "Project planning and leadership for the PBV initiative.",
                "Led mobile and IVI UX/UI design by conducting user research and developing user scenarios.",
              ],
            },
            {
              name: "Rainbow Robotics",
              date: "2025.05 – 2025.10",
              sub: "Humanizing Home Robotics Project",
              note: "Exhibited at 2025 DDP Design Fair",
              role: "UXUI Designer",
              desc: [
                "UX scenario design, robot display UI, and motion design for home robotic interactions.",
                "Designed the ProtoPie prototype for a tablet application that enables robot customization.",
              ],
            },
            {
              name: "LG Electronics",
              date: "2024.07 – 2024.08",
              sub: "Home Compact Robot Project",
              role: "Industrial Designer",
              desc: [
                "Collaborated with LG on the design of the next model of the Q9 home robot.",
                "Designed UX scenarios for in-home use, robot product designs, and produced scenario visualization videos.",
              ],
            },
          ],
        },
      ],
      [
        {
          title: "Activities",
          items: [
            { name: "Korea Design Membership 7th", date: "2026.03 – Current", role: "UXUI Designer" },
            {
              name: "Design Studio i",
              date: "2024.09 – 2025.08",
              sub: "Hongik University, Product Design Study Group",
              role: "Vice President",
              desc: "Organized and led activities for a product design academic club, coordinating workshops, exhibitions and managed the club’s Instagram content.",
            },
          ],
        },
        {
          title: "Skills",
          skills: [
            { level: "Advanced", list: ["Figma", "After Effects", "ProtoPie", "Illustrator", "Blender", "Photoshop", "Lightroom", "Premiere Pro"] },
            { level: "Intermediate", list: ["InDesign", "Rhino"] },
          ],
        },
        {
          title: "Award",
          items: [{ name: "Red Dot Award: Design Concept 2026", date: "June 2026", sub: "Winner" }],
        },
      ],
    ],
  },

  // Selected Works 카드가 흐르는 속도 (카드 1장당 초, 클수록 느림)
  marqueeSecondsPerCard: 13,

  // 메인의 "Selected Works" 영역
  selectedWorksTitle: "Selected Works",
  viewAllLabel: "View All ↗",
};
