/* =========================================================
   프로젝트 데이터
   ---------------------------------------------------------
   slug        : 주소에 쓰이는 이름 (project.html?p=slug), 영문/숫자/-
   title       : 프로젝트 제목
   subtitle    : 한 줄 설명
   role,period : Works 페이지 카드 하단 회색 정보
   thumbnail   : Works 페이지 카드 이미지 (가로:세로 ≈ 16:9)
   cover       : 메인 Selected Works 카드 이미지 (가로:세로 ≈ 511:328)
                 비워두면 thumbnail 을 사용
   featured    : true 면 메인 Selected Works 에 노출 (배열 순서대로)
   detail      : 상세 페이지 내용
     tagline     : 제목 아래 작은 회색 글씨
     description : 소개 문단
     info        : 왼쪽 하단 2열 정보 (label / value)
     blocks      : 오른쪽 콘텐츠 (위→아래 순서)
                   { src: "이미지 또는 .mp4 경로", alt: "" }
                   src 가 없으면 height 만큼 회색 자리표시 박스가 생깁니다.
   ========================================================= */

// 디자인 3번 프레임에 있던 자리표시 문구 — 프로젝트별로 교체하세요.
const PLACEHOLDER_DETAIL = {
  tagline: "Still Life Series",
  description:
    "A personal series about ordinary objects and the light that falls on them. Shot over one winter in a small studio with a single window.",
  info: [
    { label: "Client", value: "Self-initiated" },
    { label: "Services", value: "Photography & art direction" },
    { label: "Year", value: "2026" },
    { label: "Location", value: "Lisbon" },
  ],
  blocks: [{ height: 538 }, { height: 553 }, { height: 888 }],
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
      ...PLACEHOLDER_DETAIL,
      blocks: [
        { src: "assets/images/flov/detail-01.jpg", alt: "FLOV dashboard" },
        { height: 553 },
        { height: 888 },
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
