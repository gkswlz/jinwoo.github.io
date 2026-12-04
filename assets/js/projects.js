/* =========================================================
   프로젝트 데이터
   ---------------------------------------------------------
   slug        : 주소에 쓰이는 이름 (project.html?p=slug), 영문/숫자/-
   title       : 프로젝트 제목
   subtitle    : 한 줄 설명 (카드 · 상세 페이지 공통)
   role,period : Works 페이지 카드 하단 회색 정보
   thumbnail   : Works 페이지 카드 이미지 (가로:세로 ≈ 16:9)
   cover       : 메인 Selected Works 카드 이미지 (가로:세로 ≈ 511:328)
   featured    : true 면 메인 Selected Works 에 노출 (배열 순서대로)

   detail      : 상세 페이지 (위 → 아래 한 줄로 스크롤)
     hero        : 맨 위 대표 이미지
     subtitle    : 제목 아래 회색 한 줄 (없으면 위 subtitle 사용)
     description : 소개 문단
     meta        : 오른쪽 정보 [{ label, value }]  (value 줄바꿈은 \n)
     sections    : 본문 섹션 목록
       { label: "Background",          ← 작은 회색 라벨
         heading: "제목",               ← 굵은 제목 (줄바꿈 \n)
         body: "문단" 또는 ["문단1","문단2"],
         tags: ["#Calm", ...],          ← (선택) 해시태그
         media: [ 블록들 ] }
     블록 종류
       { src, alt }                         이미지 / .mp4 영상 (가로 꽉 차게)
       { grid: [{src,alt}, ...], ratio }    여러 장 나란히 (ratio 예: "1/1")
       { stagger: [{src,alt}, ...] }        계단식으로 어긋난 카드
       { statement: { bg, heading, body } } 배경 사진 위 가운데 문구
       { swatches: [{name, hex}, ...] }     컬러 칩
       { height }                           src 없으면 회색 자리표시
   ========================================================= */

// 아직 내용을 채우지 않은 프로젝트용 기본 구조
const PLACEHOLDER_DETAIL = {
  description: "프로젝트 설명을 projects.js 에서 입력하세요.",
  sections: [
    { label: "Background", heading: "Section title", body: "Section description.", media: [{ height: 538 }] },
  ],
};

window.PROJECTS = [
  {
    slug: "flov",
    title: "FLOV",
    subtitle: "AI co-pilot for unmanned store management",
    role: "Team Project, Sole UXUI Designer",
    period: "2025.09~2025.12",
    thumbnail: "assets/images/flov/thumbnail.jpg",
    cover: "assets/images/flov/cover.jpg",
    featured: true,
    detail: {
      hero: "assets/images/flov/hero.jpg",
      subtitle: "Mobility IVI-based Work Management AI Co-Pilot",
      description:
        "A calm flow for your busy life. FLOV is an AI co-pilot built into the vehicle’s IVI dashboard that helps people running a main job and a side business switch tasks and manage their unmanned store safely while on the move.",
      meta: [
        { label: "Date", value: "2024.09~2024.12" },
        { label: "Project member", value: "Personal Project" },
        { label: "Contribution", value: "Planning & Research 20%\nUXUI Design 100%" },
      ],
      sections: [
        {
          label: "Background",
          heading: "Complex Workflows\nin Daily Mobility",
          body: "Modern workers who juggle multiple roles need to switch tasks frequently, yet there is little support for managing them efficiently. Work management via smartphone while driving is risky, leaving commute time as an unproductive gap.",
          media: [
            {
              stagger: [
                { src: "assets/images/flov/issue-01.jpg", alt: "Work Experience Issue 01 — Handle dual jobs more effectively" },
                { src: "assets/images/flov/issue-02.jpg", alt: "Work Experience Issue 02 — Seamless switching between work and side business" },
                { src: "assets/images/flov/issue-03.jpg", alt: "Work Experience Issue 03 — Management with phone is too risky while driving" },
              ],
            },
            {
              statement: {
                bg: "assets/images/flov/we-need.jpg",
                heading: "We need",
                body: [
                  "Users need a safe and efficient way to manage both primary and side-work tasks while on the move.",
                  "Our service delivers seamless task switching and store management through an AI Co-Pilot integrated into the vehicle’s IVI dashboard.",
                ],
              },
            },
          ],
        },
        {
          label: "Concept",
          heading: "Seamless and Interactive",
          body: "The AI Assistant of FLOV is inspired by the flexible movement and organic form of jellyfish. A jellyfish glides naturally with the flow without forcing direction, reflecting the role of an AI that gently accompanies the user throughout their day.",
          media: [
            {
              ratio: "1/1",
              grid: [
                { src: "assets/images/flov/concept-jellyfish.jpg", alt: "Jellyfish reference" },
                { src: "assets/images/flov/concept-orb.jpg", alt: "FLOV AI assistant orb" },
              ],
            },
          ],
        },
        {
          label: "Concept",
          heading: "AI Assistant Variation",
          tags: ["#Calm", "#Seamless", "#Connected", "#Trustworthy", "#Fluid"],
          media: [{ src: "assets/images/flov/ai-variation.jpg", alt: "AI assistant form variations" }],
        },
        {
          label: "Color System",
          heading: "Calm Deep-Sea Inspired\nColor System",
          body: "FLOV’s color system is inspired by the calm layers and subtle light shifts of the deep sea. The gradient that moves from bright, watery hues to deep navy visually conveys a sense of stability, focus, and continuity without disrupting the user’s daily flow.",
          media: [
            {
              ratio: "1/1",
              grid: [
                { src: "assets/images/flov/color-gradient.jpg", alt: "FLOV gradient with four key colors" },
                { src: "assets/images/flov/color-wave.jpg", alt: "Deep-sea wave graphic" },
              ],
            },
            {
              swatches: [
                { name: "Color 01", hex: "#DBEBFF" },
                { name: "Color 02", hex: "#A5BCD9" },
                { name: "Color 03", hex: "#486181" },
                { name: "Color 04", hex: "#080D15" },
              ],
            },
          ],
        },
        {
          label: "Iconography",
          heading: "Seamless Connection,\nLike Liquid Cohesion",
          body: "FLOV’s icons are designed based on the organic curves and flowing forms created by the cohesive behavior of liquids.",
          media: [{ src: "assets/images/flov/iconography.jpg", alt: "FLOV icon grid and icon set" }],
        },
        {
          label: "Scenario 01",
          heading: "Routine-Aware Start",
          body: "When the user gets into the vehicle, FLOV’s AI Co-Pilot automatically initiates a morning briefing and asks whether to open the unmanned store.",
          media: [{ src: "assets/images/flov/scenario-01.jpg", alt: "Morning briefing on the IVI dashboard" }],
        },
        {
          label: "Scenario 02",
          heading: "Voice-Based\nTask Management",
          body: [
            "What the user naturally says while driving is recognized by the AI in real time and automatically converted into to-do list items.",
            "The generated tasks are instantly reflected in the calendar, allowing the schedule to be managed automatically.",
          ],
          media: [{ src: "assets/images/flov/scenario-02.jpg", alt: "Voice input, task generation and daily to-do list" }],
        },
        {
          label: "Scenario 03",
          heading: "Store Control\nThrough IoT Integration",
          body: "IoT-based store integration allows users to intuitively monitor and control their shop directly from the vehicle dashboard. Lighting, music, door locks, HVAC, and CCTV can all be managed in real time while on the move, enabling seamless store operation from anywhere.",
          media: [{ src: "assets/images/flov/scenario-03.jpg", alt: "Store control on dashboard and mobile" }],
        },
        {
          media: [{ src: "assets/images/flov/outro.jpg", alt: "FLOV IVI screens overview" }],
        },
      ],
    },
  },
  {
    slug: "haios",
    title: "Haios",
    subtitle: "Circular-display mobility OS for leisure and social connection",
    role: "Team Project, UXUI Designer",
    period: "2026.03~2026.10",
    thumbnail: "assets/images/haios/thumbnail.jpg",
    cover: "assets/images/haios/cover.jpg",
    featured: true,
    detail: { ...PLACEHOLDER_DETAIL },
  },
  {
    slug: "frame",
    title: "FRA:ME",
    subtitle: "PBV customization service",
    role: "Team Project, Sole UXUI Designer",
    period: "2025.09~2025.12",
    thumbnail: "assets/images/frame/thumbnail.jpg",
    cover: "assets/images/frame/cover.jpg",
    featured: true,
    detail: { ...PLACEHOLDER_DETAIL },
  },
  {
    slug: "strm",
    title: "STRM",
    subtitle: "Streaming management service",
    role: "Personal Project",
    period: "2024.03~2024.06",
    thumbnail: "assets/images/strm/thumbnail.jpg",
    cover: "assets/images/strm/cover.jpg",
    featured: true,
    detail: { ...PLACEHOLDER_DETAIL },
  },
  {
    slug: "rei",
    title: "Rei",
    subtitle: "Modular system and UX scenarios for a leisure-assist robot",
    role: "Team Project, Sole UXUI Designer",
    period: "2025.05 - 2025.10",
    thumbnail: "assets/images/rei/thumbnail.jpg",
    cover: "assets/images/rei/cover.jpg",
    featured: true,
    detail: { ...PLACEHOLDER_DETAIL },
  },
  {
    slug: "9px-internship",
    title: "9px Internship",
    subtitle: "Assisted motion and graphic design for Hyundai UX Studio Project",
    role: "Team Project, Assistant Designer",
    period: "2024.10 - 2025.04",
    thumbnail: "assets/images/9px-internship/thumbnail.jpg",
    cover: "assets/images/9px-internship/cover.jpg",
    featured: true,
    detail: { ...PLACEHOLDER_DETAIL },
  },
  {
    slug: "muve",
    title: "muve",
    subtitle: "Interaction platform for robotic appliances and small home robots",
    role: "Team Project, Industrial Designer",
    period: "2024.07~2024.08",
    thumbnail: "assets/images/muve/thumbnail.jpg",
    featured: false,
    detail: { ...PLACEHOLDER_DETAIL },
  },
  // 디자인에서 muve 카드가 한 번 더 복제되어 있어 그대로 넣었습니다.
  // 8번째 프로젝트로 교체하거나 이 블록을 지우세요.
  {
    slug: "muve-2",
    title: "muve",
    subtitle: "Interaction platform for robotic appliances and small home robots",
    role: "Team Project, Industrial Designer",
    period: "2024.07~2024.08",
    thumbnail: "assets/images/muve/thumbnail.jpg",
    featured: false,
    detail: { ...PLACEHOLDER_DETAIL },
  },
];
