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
        { label: "Contribution", value: "Planning & Research 100%\nUXUI Design 100%" },
        { label: "Project member", value: "Personal Project" },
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
                body: "Users need a safe and efficient way to manage both primary and side-work tasks while on the move.\nOur service delivers seamless task switching and store management through an\nAI Co-Pilot integrated into the vehicle’s IVI dashboard.",
              },
            },
          ],
        },
        {
          label: "Visual Concept",
          heading: "Seamless and Interactive",
          body: "The AI Assistant of FLOV is inspired by the flexible movement and organic form of jellyfish. A jellyfish glides naturally with the flow without forcing direction, reflecting the role of an AI that gently accompanies the user throughout their day.",
          media: [
            {
              template: "406fr 531fr",
              grid: [
                { src: "assets/images/flov/concept-jellyfish.jpg", alt: "Jellyfish reference" },
                // 영상으로 바꾸려면: video: "assets/videos/flov/orb.mp4"
                { src: "assets/images/flov/concept-orb.jpg", video: "", alt: "FLOV AI assistant orb" },
              ],
            },
          ],
        },
        {
          stack: true,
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
              align: "bottom",
              grid: [
                { src: "assets/images/flov/color-gradient.jpg", alt: "FLOV gradient with four key colors" },
                // 영상으로 바꾸려면: video: "assets/videos/flov/wave.mp4"
                { src: "assets/images/flov/color-wave.jpg", video: "", alt: "Deep-sea wave motion" },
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
          media: [{ src: "assets/images/flov/scenario-01.jpg", rounded: true, alt: "Morning briefing on the IVI dashboard" }],
        },
        {
          label: "Scenario 02",
          heading: "Voice-Based\nTask Management",
          body: [
            "What the user naturally says while driving is recognized by the AI in real time and automatically converted into to-do list items.",
            "The generated tasks are instantly reflected in the calendar, allowing the schedule to be managed automatically.",
          ],
          media: [
            // 영상으로 바꾸려면: video: "assets/videos/flov/text-to-task.mp4"
            { src: "assets/images/flov/scenario-02a.jpg", video: "", rounded: true, alt: "Voice input on the IVI dashboard" },
            { src: "assets/images/flov/scenario-02b.jpg", rounded: true, alt: "Voice input, task generation and daily to-do list" },
          ],
        },
        {
          label: "Scenario 03",
          heading: "Store Control\nThrough IoT Integration",
          body: "IoT-based store integration allows users to intuitively monitor and control their shop directly from the vehicle dashboard. Lighting, music, door locks, HVAC, and CCTV can all be managed in real time while on the move, enabling seamless store operation from anywhere.",
          media: [
            { src: "assets/images/flov/scenario-03.jpg", rounded: true, alt: "Store control on the dashboard" },
            {
              template: "433fr 504fr",
              align: "center",
              rounded: true,
              grid: [
                { src: "assets/images/flov/scenario-03-mobile.jpg", alt: "Store control on mobile" },
                // 피그마의 흰색 빈 박스 — 이미지/영상이 정해지면 src 또는 video 를 넣으세요
                { ratio: "504 / 459", color: "#ffffff" },
              ],
            },
          ],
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
    detail: {
      hero: "assets/images/haios/hero.jpg",
      subtitle: "Circular-display mobility OS for leisure and social connection",
      description:
        "Haios proposes a new mobility experience for socially minded Gen Z, enabling natural connections with new people and immersive leisure activities. An adaptable interior and mode-based OS shift between solo and group activities, balancing personal space with social connection on the move.",
      meta: [
        { label: "Date", value: "2026.03~2026.10" },
        { label: "Tools", value: "After Effects, Blender" },
        { label: "Project member", value: "Team Project (3) · 1 Transportation, 2 UX/UI", full: true },
        { label: "Contribution", value: "UX/UI Designer · Overall 33.3%\n50% of planning, research, interior UX, circular-display UX/UI and GUI design", full: true },
        { label: "Video", value: "Motion & introduction film ↗", href: "https://drive.google.com/drive/folders/1nR1zL7b0dfc2OhP3G_cLsm8QvIW3chjN?usp=sharing", full: true },
      ],
      sections: [
        {
          label: "Background",
          heading: "Gen Z prefers loose connections.\nOur focus: outdoor leisure groups",
          body: [
            "Loose connections center on being ‘apart yet together’: flexible relationships built around shared goals and needs, rather than emotional bonds or ongoing interaction.",
            "Among various social groups, we focused on outdoor leisure groups. These groups travel beyond the city to beaches, mountains, and ski resorts to enjoy leisure activities.",
          ],
          media: [
            {
              ratio: "718/567",
              grid: [
                { src: "assets/images/haios/bg-spatial.jpg", alt: "Flexible vehicle interior", caption: "<b>Spatial Flexibility in Mobility</b>\nAutonomous driving transforms the vehicle into a space for various experiences." },
                { src: "assets/images/haios/bg-social.jpg", alt: "Group of people socializing", caption: "<b>Gen Z, seeking Socializing</b>\nTogether yet apart, Gen Z seeks to socialize with strangers." },
              ],
            },
            { src: "assets/images/haios/bg-diagram.jpg", alt: "Companion, purpose and needs map of outdoor leisure groups" },
          ],
        },
        {
          label: "Interior",
          heading: "New Composition\nof Interior",
          body: "Seamless transition between Group and Personal modes. Swivel seats gather four passengers around a circular display, or turn them toward their own window for time alone.",
          media: [
            {
              ratio: "966/511",
              rounded: true,
              grid: [
                { src: "assets/images/haios/mode-group.jpg", alt: "Group mode seat layout", caption: "Group Mode" },
                { src: "assets/images/haios/mode-personal.jpg", alt: "Personal mode seat layout", caption: "Personal Mode" },
              ],
            },
          ],
        },
        {
          label: "Interior",
          heading: "Interaction Table",
          body: [
            "Common Tab — Unify controls with a shared interface. To keep interactions simple and prevent conflicts among four users, each pair shares a single tab for key controls.",
            "Personal Panel — Private content at the ideal viewing angle. Dedicated personal panels let each user view private information and essential content at an optimal angle from their seat.",
          ],
          media: [
            { src: "assets/images/haios/table.jpg", alt: "Interaction table with circular display", maxWidth: "760px" },
            {
              ratio: "666/375",
              rounded: true,
              grid: [
                { src: "assets/images/haios/table-common.jpg", alt: "Common tab", caption: "Common Tab" },
                { src: "assets/images/haios/table-panel.jpg", alt: "Personal panel", caption: "Personal Panel" },
              ],
            },
          ],
        },
        {
          label: "Concept",
          heading: "Apart Yet Together",
          body: [
            "Inspired by an interior where four people gather around a circular display to share an experience or enjoy time alone, the symbol uses five circles that morph, merge, and separate.",
            "A circular halftone pattern extends this visual language across the graphics, creating a cohesive identity.",
          ],
          media: [
            { src: "assets/images/haios/logo.jpg", alt: "Haios logo", maxWidth: "380px" },
            {
              template: "1.77fr 1.29fr 1.48fr",
              grid: [
                { src: "assets/images/haios/concept-interior.jpg", alt: "L4 interior composition", caption: "L4 composition inspired logo" },
                { src: "assets/images/haios/concept-symbol.jpg", alt: "Five-circle symbol on grid", caption: "Symbol grid" },
                { src: "assets/images/haios/concept-halftone.jpg", alt: "Halftone pattern", caption: "Logo graphic based halftone pattern" },
              ],
            },
          ],
        },
        {
          label: "Brand",
          heading: "Key Color & Typeface",
          body: "Main typeface — Funnel Display\nSub typeface — Pretendard",
          media: [
            {
              swatches: [
                { name: "Key Color 01", hex: "#5E79FF" },
                { name: "Key Color 02", hex: "#763CFF" },
                { name: "Key Color 03", hex: "#A256DF" },
              ],
            },
          ],
        },
        {
          label: "Explore",
          heading: "AI Recommendations",
          body: "They can access Haios AI anytime through an AI button for activity-based recommendations and route adjustments.",
          media: [
            {
              template: "1.05fr 1.65fr",
              rounded: true,
              grid: [
                { src: "assets/images/haios/ai-01.jpg", alt: "AI button and voice request" },
                { src: "assets/images/haios/ai-02.jpg", alt: "AI recommending spots on the circular display" },
              ],
            },
          ],
        },
        {
          label: "Explore",
          heading: "Immersive Exploration",
          body: "They can seamlessly switch between 2D and 3D views to explore recommended locations more immersively, with real-time weather conditions and realistic views.",
          media: [
            {
              ratio: "1292/722",
              rounded: true,
              grid: [
                { src: "assets/images/haios/explore-2d.jpg", alt: "2D map view", caption: "2D View" },
                { src: "assets/images/haios/explore-3d.jpg", alt: "3D terrain view", caption: "3D View" },
              ],
            },
          ],
        },
        {
          label: "Explore",
          heading: "Route Preview",
          body: "Once the route is finalized, they can preview the journey through a simulation before reaching their destination.",
          media: [
            {
              template: "1.66fr 0.53fr",
              rounded: true,
              grid: [
                { src: "assets/images/haios/route-01.jpg", alt: "Route on circular display" },
                { src: "assets/images/haios/route-02.jpg", alt: "Route simulation" },
              ],
            },
          ],
        },
        {
          label: "Personal Mode",
          heading: "Personalized Relaxation",
          body: "Pressing the PUI button on the seat activates Personal Mode, giving passengers a moment to relax in their own space. The content shifts from the circular display to the window UI, so passengers can continue viewing it there.",
          media: [
            { src: "assets/images/haios/personal-01.jpg", rounded: true, alt: "Window UI in personal mode" },
            {
              ratio: "726/539",
              rounded: true,
              grid: [
                { src: "assets/images/haios/personal-02.jpg", alt: "PUI button on the seat", caption: "PUI button on the seat" },
                { src: "assets/images/haios/personal-03.jpg", alt: "Seat turned to personal mode", caption: "Seat in Personal Mode" },
              ],
            },
          ],
        },
        {
          label: "Process",
          heading: "Working Process",
          body: "From paper prototypes and user tests around a round table to the final circular-display mockup shown at the exhibition.",
          media: [{ src: "assets/images/haios/process.jpg", alt: "Working process photos" }],
        },
      ],
    },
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
    detail: {
      hero: "assets/images/frame/hero.jpg",
      subtitle: "A PBV customization service for creators",
      description:
        "FRA:ME treats the vehicle body as a platform, letting users reconfigure partitions, seats, the front passenger area, and other elements as modules.",
      meta: [
        { label: "Date", value: "2025.09~2025.12" },
        { label: "Industry Partner", value: "Kia Worldwide" },
        { label: "Project member", value: "Team Project (3) · 1 Transportation, 1 Product, 1 UX/UI", full: true },
        { label: "Contribution", value: "Team Leader, Sole UX/UI Designer · Overall 33.3%\nLed the project from initial planning; 100% of PBV UX scenarios, customization app and IVI UX/UI design, and prototyping", full: true },
      ],
      sections: [
        {
          label: "What if",
          heading: "An Expansion Platform\nwithin the Existing PV5",
          body: [
            "What if you could arrange your vehicle for each purpose, just as you furnish a home? What if you could assemble and disassemble smaller interior units, rather than replace the vehicle or rear module?",
            "Not a new vehicle, but an expansion platform for versatile layouts within the existing PV5 — a Frame Wall and interior modules that can be purchased for long-term use or rented for project-based use.",
          ],
          media: [{ src: "assets/images/frame/direction.jpg", alt: "Existing PV5 structure + Frame Wall + interior modules" }],
        },
        {
          label: "Branding",
          heading: "Frame for Creator",
          body: [
            "“Frame” as a unit of film, and “Frame” as a modular structure.",
            "The symbol is inspired by the forms of horizontal rail modules.",
          ],
          media: [
            {
              template: "926fr 925fr",
              grid: [
                { src: "assets/images/frame/logo.jpg", alt: "FRA:ME logo" },
                { src: "assets/images/frame/symbol.jpg", alt: "FRA:ME symbol and app icon" },
              ],
            },
            { src: "assets/images/frame/brand.jpg", alt: "Typeface and color system" },
          ],
        },
        {
          label: "Module System",
          heading: "4-Step Platform System",
          body: "We defined a new 4-step platform system for detailed vehicle customization: adjust partitions, adjust seats, adjust the passenger-side IP, and move packages or edit small-module options.",
          media: [{ src: "assets/images/frame/module.jpg", rounded: true, alt: "Four-step module system" }],
        },
        {
          label: "UX Scenario 01",
          heading: "Find the Right PBV\nfor Your Needs",
          body: "Get a PBV layout tailored to your shoot using recommendations on Home.",
          media: [
            {
              template: "556fr 1318fr",
              rounded: true,
              grid: [
                { src: "assets/images/frame/scenario-01a.jpg", alt: "Home screen" },
                { src: "assets/images/frame/scenario-01b.jpg", alt: "Purpose selection and recommended layout" },
              ],
            },
          ],
        },
        {
          label: "UX Scenario 02",
          heading: "Customize Your PBV Layout\nto Suit Your Purpose",
          body: "Adjust module packages, partitions, and seating to your liking. You can also swap individual modules within each package.",
          media: [{ src: "assets/images/frame/scenario-02.jpg", rounded: true, alt: "Packages, walls and seats customization screens" }],
        },
        {
          label: "UX Scenario 03",
          heading: "Plan Together\nwith Your Team",
          body: "Invite teammates to add notes and build checklists. Keep shared checklists and notes so nothing is forgotten.",
          media: [{ src: "assets/images/frame/scenario-03.jpg", rounded: true, alt: "Team invite, route notes and checklists" }],
        },
        {
          label: "UX Scenario 04",
          heading: "Fine-Tune Your PBV\non the Route",
          body: "Add a Fra:me center to your route anytime to fine-tune your PBV for your needs. Access your route and PBV on your phone, in-car IVI, or tablet.",
          media: [{ src: "assets/images/frame/scenario-04.jpg", rounded: true, alt: "Route with Fra:me center on phone and IVI" }],
        },
      ],
    },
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
