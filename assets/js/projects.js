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
  // Works 페이지 카드 순서 = 이 배열 순서 (Figma Work 페이지 기준)
  {
    slug: "9px-internship",
    title: "9px Internship",
    subtitle: "Assisted motion and graphic design for Hyundai UX Studio Project",
    role: "Team Project, Assistant Designer",
    period: "2024.10 - 2025.04",
    thumbnail: "assets/images/9px-internship/thumbnail.jpg",
    cover: "assets/images/9px-internship/cover-v2.jpg",
    featured: true,
    detail: {
      hero: "assets/images/9px-internship/hero.jpg",
      subtitle: "Assisted motion and graphic design for Hyundai UX Studio Project",
      meta: [
        {
          label: "Note",
          value: "Images replaced with official website materials for confidentiality.\nYou can check project information through the links below.",
          links: [
            { label: "UX Validation Buck ↗", href: "https://www.9px.co.kr/work/work_uxs_val.php" },
            { label: "Pleos Connect ↗", href: "https://www.9px.co.kr/work/work_uxs_pleos.php" },
          ],
          intro: true,
        },
        { label: "Date", value: "2024.10 - 2025.04" },
        { label: "Contribution", value: "UXUI Intern", note: "Assisted with UX/UI and motion design", full: true },
      ],
      sections: [
        {
          label: "Background",
          heading: "9px × Hyundai\nMotor Company",
          body: "Hyundai Motor Company partnered with 9px, a UX/UI design agency, to design the in-vehicle experiences exhibited at its Gangnam UX Studio — the Connect Test Buck and UX Validation Buck. I was working at 9px as a UX/UI intern at the time, which gave me the chance to join the project and support the team across UI flows, the design system and motion.",
          media: [{ src: "assets/images/9px-internship/collaboration-v2.jpg", alt: "Hyundai Motor Company (client) and 9px (design partner)" }],
        },
        {
          label: "Project Brief",
          heading: "Pleos Connect\nat Hyundai UX Studio",
          body: "This project designed the interface of a UX Test Buck at Hyundai Motor's own UX experience studio in Gangnam, Seoul, so visitors could experience Hyundai's next-generation infotainment system, Pleos Connect. Based on this, our team designed the user flow below and its interfaces.",
          media: [{ src: "assets/images/9px-internship/brief-v2.jpg", alt: "UX Test Buck user flow from destination setting to charging completed" }],
        },
        {
          label: "What I Assisted",
          heading: "Assisting the\nDesign System",
          body: "Supporting the designers, I designed and managed layouts, fonts, icons and a range of components for the IVI screens.",
          media: [{ src: "assets/images/9px-internship/design-system.jpg", alt: "IVI design system: layout, font, color, icons and components" }],
        },
        {
          label: "What I Assisted",
          heading: "Graphic & Motion\nConcepts",
          body: "I proposed various design concepts for the parking cluster animation, audio control guide animation, and weather panel graphics. Several of my designs were ultimately selected and implemented in the vehicle's displays.",
          media: [
            { src: "assets/images/9px-internship/motion-01.jpg", alt: "Parking cluster animation concepts" },
            { src: "assets/images/9px-internship/motion-02.jpg", alt: "Audio control guide animation concepts" },
            { src: "assets/images/9px-internship/motion-03.jpg", alt: "Charging, weather and OTT panel graphics" },
          ],
        },
        {
          media: [{ src: "assets/images/9px-internship/outro.jpg", alt: "UX Test Buck at Hyundai UX Studio" }],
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
    cover: "assets/images/haios/cover-v2.jpg",
    featured: true,
    detail: {
      hero: "assets/images/haios/hero.jpg",
      subtitle: "Circular-display mobility OS for leisure and social connection",
      description:
        "Haios proposes a new mobility experience for socially minded Gen Z, enabling natural connections with new people and immersive leisure activities. An adaptable interior and mode-based OS shift between solo and group activities, balancing personal space with social connection on the move.",
      meta: [
        { label: "Video", value: "Motion & introduction film ↗", href: "https://drive.google.com/drive/folders/1nR1zL7b0dfc2OhP3G_cLsm8QvIW3chjN?usp=sharing", intro: true },
        { label: "Date", value: "2026.03~2026.10" },
        { label: "Project member", value: "Team Project (3) · 1 Interior, 2 UX/UI", full: true },
        { label: "Contribution", value: "UX/UI Designer · Overall 33.3%", note: "50% of planning, research, interior UX,\ncircular-display UX/UI and GUI design", full: true },
      ],
      sections: [
        {
          label: "Background",
          stack: true,
          heading: "Gen Z prefers loose connections.\nOur focus: outdoor leisure groups",
          body: "Loose connections center on being ‘apart yet together’: flexible relationships built around shared goals and needs, rather than emotional bonds or ongoing interaction. Among various social groups, we focused on outdoor leisure groups. These groups travel beyond the city to beaches, mountains, and ski resorts to enjoy leisure activities.",
          media: [
            { src: "assets/images/haios/bg-cards-v2.jpg", alt: "Spatial flexibility in mobility · Gen Z seeking socializing" },
            { src: "assets/images/haios/bg-diagram.jpg", alt: "Companion, purpose and needs map of outdoor leisure groups" },
          ],
        },
        {
          label: "Interior",
          heading: "New Composition\nof Interior",
          body: "Seamless transition between Group and Personal modes. Swivel seats gather four passengers around a circular display, or turn them toward their own window for time alone.",
          media: [{ src: "assets/images/haios/mode-switch-poster.jpg", video: "assets/videos/haios/mode-switch.mp4", alt: "Interior with four swivel seats around the circular display" }],
        },
        {
          label: "Interior",
          heading: "Interaction Table",
          body: [
            "Common Tab — Unify controls with a shared interface. To keep interactions simple and prevent conflicts among four users, each pair shares a single tab for key controls.",
            "Personal Panel — Private content at the ideal viewing angle. Dedicated personal panels let each user view private information and essential content at an optimal angle from their seat.",
          ],
          media: [{ src: "assets/images/haios/table.jpg", alt: "Interaction table: common tab and personal panel" }],
        },
        {
          label: "Concept",
          heading: "Apart Yet Together",
          body: "Inspired by an interior where four people gather around a circular display to share an experience or enjoy time alone, the symbol uses five circles that morph, merge, and separate. A circular halftone pattern extends this visual language across the graphics, creating a cohesive identity.",
          media: [
            { src: "assets/images/haios/concept-logo.jpg", alt: "Haios logo" },
            {
              template: "358fr 261fr 299fr",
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
          media: [{ src: "assets/images/haios/brand.jpg", alt: "Key colors #5E79FF, #763CFF, #A256DF · Funnel Display, Pretendard" }],
        },
        {
          label: "Explore",
          heading: "AI Recommendations",
          body: "They can access Haios AI anytime through an AI button for activity-based recommendations and route adjustments.",
          media: [
            { src: "assets/images/haios/explore-ai-poster.jpg", video: "assets/videos/haios/explore-ai.mp4", rounded: true, alt: "AI button, voice request and AI recommending spots on the circular display" },
          ],
        },
        {
          label: "Explore",
          heading: "Immersive Exploration",
          body: "They can seamlessly switch between 2D and 3D views to explore recommended locations more immersively, with real-time weather conditions and realistic views.",
          media: [{ src: "assets/images/haios/2d-to-3d-poster.jpg", video: "assets/videos/haios/2d-to-3d.mp4", alt: "2D to 3D map on the circular display" }],
        },
        {
          label: "Explore",
          heading: "Route Preview",
          body: "Once the route is finalized, they can preview the journey through a simulation before reaching their destination.",
          media: [
            {
              template: "710fr 227fr",
              rounded: true,
              grid: [
                { src: "assets/images/haios/route-01.jpg", alt: "Route on circular display" },
                { src: "assets/images/haios/route-02.jpg", alt: "Route simulation" },
              ],
            },
            {
              text: {
                label: "Explore",
                heading: "Expanding into\nMore Activities",
                body: "Haios supports a wide range of activities, such as snowboarding to surfing, providing tailored information for each.",
              },
            },
            { src: "assets/images/haios/expand.jpg", alt: "Snowboarding and surfing content on the circular display" },
          ],
        },
        {
          label: "Personal Mode",
          heading: "Personalized Relaxation",
          body: "Pressing the PUI button on the seat activates Personal Mode, giving passengers a moment to relax in their own space. The content shifts from the circular display to the window UI, so passengers can continue viewing it there.",
          media: [
            {
              ratio: "938/697",
              rounded: true,
              grid: [
                { src: "assets/images/haios/personal-02.jpg", alt: "PUI button on the seat", caption: "PUI button on the seat" },
                { src: "assets/images/haios/personal-03.jpg", alt: "Swivel seat in personal mode", caption: "Swivel Seat in Personal Mode" },
              ],
            },
            { src: "assets/images/haios/personal-mode-poster.jpg", video: "assets/videos/haios/personal-mode.mp4", rounded: true, alt: "Window UI in personal mode" },
          ],
        },
        {
          label: "Process",
          heading: "Working Process",
          body: "From paper prototypes and user tests around a round table to the final circular-display mockup shown at the exhibition.",
          media: [{ src: "assets/images/haios/process-v2.jpg", alt: "Working process photos" }],
        },
      ],
    },
  },
  {
    slug: "flov",
    title: "FLOV",
    subtitle: "AI co-pilot for unmanned store management",
    role: "Personal Project",
    period: "2025.09~2025.12",
    thumbnail: "assets/images/flov/thumbnail.jpg",
    cover: "assets/images/flov/cover-v2.jpg",
    featured: true,
    detail: {
      hero: "assets/images/flov/hero.jpg",
      subtitle: "Mobility IVI-based Work Management AI Co-Pilot",
      description:
        "A calm flow for your busy life. FLOV is an AI co-pilot built into the vehicle’s IVI dashboard that helps people running a main job and a side business switch tasks and manage their unmanned store safely while on the move.",
      meta: [
        { label: "Date", value: "2025.09~2025.12" },
        { label: "Contribution", value: "Personal Project", note: "Planning & Research 100%\nUXUI Design 100%", full: true },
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
          heading: "Seamless\nand Interactive",
          body: "The AI Assistant of FLOV is inspired by the flexible movement and organic form of jellyfish.\nA jellyfish glides naturally with the flow without forcing direction, reflecting the role of an AI that gently accompanies the user throughout their day.",
          media: [
            {
              template: "406fr 531fr",
              grid: [
                { src: "assets/images/flov/concept-jellyfish.jpg", alt: "Jellyfish reference" },
                // 영상으로 바꾸려면: video: "assets/videos/flov/orb.mp4"
                { src: "assets/images/flov/orb-poster.jpg", video: "assets/videos/flov/orb.mp4", alt: "FLOV AI assistant orb" },
              ],
            },
          ],
        },
        {
          stack: true,
          gap: 0,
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
                { src: "assets/images/flov/color-gradient-v2.jpg", alt: "FLOV gradient with four key colors" },
                // 영상으로 바꾸려면: video: "assets/videos/flov/wave.mp4"
                { src: "assets/images/flov/wave-poster.jpg", video: "assets/videos/flov/wave.mp4", alt: "Deep-sea wave motion" },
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
          body: "What the user naturally says while driving is recognized by the AI in real time and automatically converted into to-do list items. The generated tasks are instantly reflected in the calendar, allowing the schedule to be managed automatically.",
          media: [
            // 영상으로 바꾸려면: video: "assets/videos/flov/text-to-task.mp4"
            { src: "assets/images/flov/text-to-task-poster.jpg", video: "assets/videos/flov/text-to-task.mp4", rounded: true, alt: "Voice input on the IVI dashboard" },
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
                { src: "assets/images/flov/scenario-03-mobile-v2.jpg", alt: "Store control on mobile" },
                // 피그마의 흰색 빈 박스 — 이미지/영상이 정해지면 src 또는 video 를 넣으세요
                { src: "assets/images/flov/scenario-03-photo.jpg", alt: "Store owner checking the store on a phone" },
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
    slug: "frame",
    title: "FRA:ME",
    subtitle: "PBV customization service",
    role: "Team Project, Sole UXUI Designer",
    period: "2025.09~2025.12",
    thumbnail: "assets/images/frame/thumbnail.jpg",
    cover: "assets/images/frame/cover-v2.jpg",
    featured: true,
    detail: {
      hero: "assets/images/frame/hero.jpg",
      subtitle: "A PBV customization service for creators",
      description:
        "FRA:ME treats the vehicle body as a platform, letting users reconfigure partitions, seats, the front passenger area, and other elements as modules.",
      meta: [
        { label: "Industry Partner", value: "Kia Worldwide", intro: true },
        { label: "Date", value: "2025.09~2025.12" },
        { label: "Project member", value: "Team Project (3) · 1 Interior, 1 Product, 1 UX/UI", full: true },
        { label: "Contribution", value: "Team Leader, Sole UX/UI Designer · Overall 33.3%", note: "Led the project from initial planning;\n100% of PBV UX scenarios, customization app and IVI UX/UI design, and prototyping", full: true },
      ],
      sections: [
        {
          label: "What if",
          heading: "An Expansion Platform\nwithin the Existing PV5",
          body: "Not a new vehicle, but an expansion platform for versatile layouts within the existing PV5\n— Frame Wall and interior modules that can be purchased for long-term use or rented for project-based use.",
          media: [{ src: "assets/images/frame/whatif.jpg", alt: "What if questions, future direction and PV5 + Frame Wall + modules structure" }],
        },
        {
          label: "Branding",
          heading: "Logo, Color & Type",
          body: "“Frame” as a unit of film, and “Frame” as a modular structure.\nThe symbol is inspired by the forms of horizontal rail modules.",
          media: [
            { src: "assets/images/frame/logo.jpg", alt: "FRA:ME logo and variations" },
            { src: "assets/images/frame/branding.jpg", alt: "Symbol, app icon, key colors and fonts" },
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
              template: "332fr 605fr",
              align: "center",
              rounded: true,
              grid: [
                { src: "assets/images/frame/onboarding-poster.jpg", video: "assets/videos/frame/onboarding.mp4", alt: "Home to purpose selection and recommended layout" },
                { src: "assets/images/frame/scenario-01-panel.jpg", alt: "Find a PBV, purpose selection and recommended layout screens" },
              ],
            },
          ],
        },
        {
          label: "UX Scenario 02",
          heading: "Customize Your\nPBV Layout",
          body: "Adjust module packages, partitions, and seating to your liking. You can also swap individual modules within each package.",
          media: [
            {
              template: "332fr 605fr",
              align: "center",
              rounded: true,
              grid: [
                { src: "assets/images/frame/wall-move-poster.jpg", video: "assets/videos/frame/wall-move.mp4", alt: "Switching from packages to walls and moving the partition" },
                { src: "assets/images/frame/scenario-02-panel-a.jpg", alt: "Packages and walls customization screens" },
              ],
            },
            {
              template: "332fr 605fr",
              align: "center",
              mt: "45px",
              rounded: true,
              grid: [
                { src: "assets/images/frame/seat-ip-poster.jpg", video: "assets/videos/frame/seat-ip.mp4", alt: "Adjusting seats and the passenger-side IP" },
                { src: "assets/images/frame/scenario-02-panel-b.jpg", alt: "Seats and IP/passenger customization screens" },
              ],
            },
          ],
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
    cover: "assets/images/strm/cover-v2.jpg",
    featured: true,
    detail: {
      hero: "assets/images/strm/hero.jpg",
      subtitle: "Broadcast Management Application for Streamers",
      description:
        "An integrated creator platform that lets streamers manage the entire workflow within a single application—from pre-production and live broadcasting to post-stream analysis and clip uploads. With AI-powered analytics and automatic highlight detection, STRM supports multi-platform streaming and seamless management across broadcasting, analysis, and content generation.",
      meta: [
        { label: "Date", value: "2024.03~2024.06" },
        { label: "Contribution", value: "Personal Project", note: "Planning & Research 100%\nUXUI Design 100%", full: true },
      ],
      sections: [
        {
          label: "User Research",
          heading: "Solo Streamers Handle\nEverything Alone",
          body: [
            "A solo streamer often struggles to handle the entire workflow alone, making it difficult to build an efficient growth routine.",
            "Through interviews with three streamers, we identified the challenges they face before and after broadcasting.",
          ],
          media: [
            {
              template: "478fr 459fr",
              rounded: true,
              grid: [
                { src: "assets/images/strm/research-v2.jpg", alt: "Interview quotes from three streamers" },
                { src: "assets/images/strm/research-2-v2.jpg", alt: "Streamer setting up a live broadcast" },
              ],
            },
          ],
        },
        {
          label: "Solution",
          heading: "One App for Every\nStage of a Broadcast",
          body: "Simplifying the streaming workflow for solo streamers so they can manage every stage of their broadcast with ease: multi-platform streaming in a single app, AI-powered viewer reaction & channel insights, and easy schedule & viewer management.",
          media: [{ src: "assets/images/strm/solution.jpg", rounded: true, alt: "Three key solutions" }],
        },
        {
          label: "Branding",
          heading: "Logo, Color & Type",
          body: "The bracket symbol frames the stream like a broadcast screen. A vivid lime key color sits on a dark interface, with Strech Pro for the logotype and Pretendard for the UI.",
          media: [{ src: "assets/images/strm/branding-v2.jpg", rounded: true, alt: "Main logo, letter logo, symbols, key colors and fonts" }],
        },
        {
          label: "Main Home",
          heading: "Home & Multistreaming",
          body: "Easily check your scheduled broadcasts and past highlights right from the home screen.\nStream to multiple platforms simultaneously through multi-output settings\n— all within a single app.",
          media: [{ src: "assets/images/strm/home.jpg", rounded: true, alt: "Home screen, multistreaming and connected channels" }],
        },
        {
          label: "AI Assistant",
          heading: "Automatic Highlights\nfrom Viewer Reactions",
          body: "AI analyzes real-time chat, emotions, and viewing patterns, and after the stream, provides data-driven reports that support channel growth — automatically generating highlights based on viewer reactions.",
          media: [{ src: "assets/images/strm/ai.jpg", rounded: true, alt: "Stream recap, top moments and donations" }],
        },
        {
          label: "Schedule & Viewer",
          heading: "Plan Streams,\nUnderstand Viewers",
          body: [
            "Schedule — Register upcoming streams and view summaries of past broadcasts at a glance. Schedule your broadcast time, output platforms, and more with ease.",
            "Viewer — Understand the direction of your content using AI-driven viewer insights.",
          ],
          media: [
            {
              ratio: "937/800",
              rounded: true,
              grid: [
                { src: "assets/images/strm/schedule.jpg", alt: "Calendar and stream scheduling", caption: "Schedule" },
                { src: "assets/images/strm/viewer.jpg", alt: "Viewer rankings, trends and AI channel coaching", caption: "Viewer" },
              ],
            },
          ],
        },
        {
          label: "Design System",
          heading: "One System,\nEvery Screen",
          body: "Every screen was rebuilt on a dark-first design system — color, spacing and radius tokens, a Pretendard type scale, logotype rules, and a component library organized from atoms to organisms, with all UI flows documented in English for handoff.",
          media: [
            {
              src: "assets/images/strm/design-system.jpg",
              rounded: true,
              alt: "STRM Design System file cover",
              link: { href: "https://www.figma.com/design/ZSb25Jp1hPt9PtwQqyAWNc/STRM-Design-System?node-id=4-2589&t=I9QyNdnLkcoaa8TI-1", label: "Go to Design System File ↗" },
            },
          ],
        },
      ],
    },
  },
  {
    slug: "gongjakso",
    title: "Gongjakso",
    subtitle: "Team-Building Web Platform",
    role: "Team Project, Sole UXUI Designer",
    period: "2023.09~2025.02",
    thumbnail: "assets/images/gongjakso/thumbnail-v2.jpg",
    featured: false,
    detail: {
      hero: "assets/images/gongjakso/hero.jpg",
      subtitle: "Team-Building Web Platform",
      description:
        "Designed end-to-end UX/UI for a web platform supporting side-project and competition team formation.\nWorked with frontend, backend, and planning teams, gaining hands-on communication experience with developers and officially launched the project.",
      meta: [
        { label: "Date", value: "2023.09~2025.02" },
        { label: "Project member", value: "Team Project (10) · 1 Plan, 4 FE, 4 BE, 1 UX/UI", full: true },
        { label: "Contribution", value: "Sole UX/UI Designer", note: "UX/UI Design 100%", full: true },
      ],
      sections: [
        {
          label: "Branding",
          heading: "Logo, Color & Type",
          body: "A single-stroke symbol drawn from the Korean name sits beside a bold blue wordmark. A blue-to-sky key palette with mint, violet and pink accents, Pretendard and The Jamsil for type, and a set of 3D Blender icons give the service a friendly, approachable tone.",
          media: [{ src: "assets/images/gongjakso/branding-v2.jpg", alt: "Main logo, letter logo, symbols, key colors and fonts" }],
        },
        {
          label: "Design System",
          heading: "One System,\nEvery Screen",
          body: "Every desktop and mobile screen was rebuilt on a shared component library — navigation, buttons, forms, cards, lists and status chips organized by category, with desktop and mobile versions side by side.",
          media: [{ src: "assets/images/gongjakso/design-system-v2.jpg", rounded: true, alt: "Gongjakso UI Kit file cover", link: { href: "https://www.figma.com/design/wHsHA04e3YzO0MDop2KAsz/gongjakso-UI-Kit--Community-?node-id=0-1&t=WfpxtMhjWQOYZrg0-1", label: "Go to Design System File ↗", bg: "#0054FF", color: "#FFFFFF", hover: "#3477FF" } }],
        },
        {
          label: "Main Page",
          heading: "Every Core Feature\nat a Glance",
          body: [
            "The main page lets visitors explore Gongjakso's core features at a glance.",
            "Log-in and contest browsing CTAs come first, so users can start right away the moment they land on the site.",
          ],
          media: [{ src: "assets/images/gongjakso/main.jpg", rounded: true, alt: "Main page with feature introductions" }],
        },
        {
          label: "Searching Team",
          heading: "Find a Team,\nApply in One Page",
          body: [
            "The contest post page gathers every team-recruiting post written by team leaders in one place.",
            "Open roles, headcount, days left and scraps are visible at a glance, and posts can be filtered by area and sort order.\nApplications — role, reason and portfolio — are written right on the same page.",
          ],
          media: [{ src: "assets/images/gongjakso/post.jpg", rounded: true, alt: "Contest post list, post detail and application flow" }],
        },
        {
          label: "Surfing",
          heading: "Browse Every\nContest at Once",
          body: [
            "No contest that fits you yet? The contest list shows contests across Korea in one feed — scroll through deadlines and posters quickly.",
            "Open a contest to see its details and the teams recruiting for it, or start building your own team first.",
          ],
          media: [{ src: "assets/images/gongjakso/list.jpg", rounded: true, alt: "Contest list, contest detail and team creation" }],
        },
        {
          label: "My Portfolio",
          heading: "Build a Portfolio\nin Minutes",
          body: "On My Page, users can create a portfolio directly on Gongjakso by entering their info, or register one they already have as a PDF or Notion link. The portfolio is delivered to the team leader along with the applied role and reason.",
          media: [{ src: "assets/images/gongjakso/portfolio.jpg", rounded: true, alt: "My Page portfolio creation flow" }],
        },
        {
          label: "Team Manage",
          heading: "Manage Your Team\nand Applicants",
          body: "Team leaders check their recruiting status, review each applicant's application and portfolio, and pick members. Joined, not selected and pending states are shown at a glance — and applicants see the leader's decision right away.",
          media: [{ src: "assets/images/gongjakso/team.jpg", rounded: true, alt: "Team management and applicant status" }],
        },
      ],
    },
  },
  {
    slug: "rei",
    hidden: true, // Works 목록에서 숨김 (Figma Works 기준)
    title: "Rei",
    subtitle: "Modular system and UX scenarios for a leisure-assist robot",
    role: "Team Project, Sole UXUI Designer",
    period: "2025.05 - 2025.10",
    thumbnail: "assets/images/rei/thumbnail.jpg",
    cover: "assets/images/rei/cover-v2.jpg",
    featured: true,
    detail: { ...PLACEHOLDER_DETAIL },
  },
  {
    slug: "muve",
    hidden: true, // Works 목록에서 숨김 (Figma Works 기준)
    title: "muve",
    subtitle: "Interaction platform for robotic appliances and small home robots",
    role: "Team Project, Industrial Designer",
    period: "2024.07~2024.08",
    thumbnail: "assets/images/muve/thumbnail.jpg",
    featured: false,
    detail: { ...PLACEHOLDER_DETAIL },
  },
];
