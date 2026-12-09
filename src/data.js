/**
 * PORTFOLIO DATA — MUHAMMAD ARYZAM
 * Source: LinkedIn Profile PDF (with sensitive fields permanently redacted).
 *
 * NOTE: Sensitive personal identifiers (mobile phone number and Malaysian IC / MyKad)
 * are intentionally omitted from source code and replaced with redacted placeholders.
 */

window.ARYZAM_DATA = {
  identity: {
    handle: 'ARYZAM.EXE',
    name: 'Muhammad Aryzam',
    roles: ['Graphic Designer', 'Game Developer', 'Game Enthusiast'],
    location: 'Greater Johor Bahru, Malaysia',
    status: 'ONLINE // OPEN TO COLLAB',
    avatarPath: 'assets/images/netrunner-avatar.jpg',
    // Strictly redacted — raw digits are never stored in the codebase
    redactedIdentifiers: [
      {
        label: 'IC // MYKAD',
        masked: '██████-██-████',
        tag: 'CENSORED // PRIVACY_LOCK'
      },
      {
        label: 'VOICE // MOBILE',
        masked: '███-███ ████',
        tag: 'CENSORED // PRIVACY_LOCK'
      }
    ]
  },

  summary: {
    headline: 'CRAFTING WORLDS PIXEL BY PIXEL — ZERO AI SHORTCUTS',
    paragraphs: [
      'I am an aspiring game developer and former Artificial Intelligence student at UiTM Shah Alam with experience in C++, Python, and JavaScript.',
      'Despite my background in AI, I am dedicated to making video games completely from scratch without relying on AI tools. For me, the meticulous, pixel-by-pixel process of building a world by hand is what gives a game its soul.'
    ],
    stats: [
      { label: 'CLASS', value: 'PIXEL ARTISAN / DEV' },
      { label: 'ORIGIN', value: 'UiTM SHAH ALAM' },
      { label: 'AI RELIANCE', value: '0% // PURE HANDCRAFT' },
      { label: 'CORE LANGUAGES', value: 'C++ / PYTHON / JS' }
    ]
  },

  videoStory: {
    file: 'assets/video/aryzam-story.mp4',
    title: 'DEV_TRANSMISSION // S1_ORIGIN_STORY.MP4',
    badge: '9:16 HOLO-FEED',
    caption:
      'From Intelligent Systems Engineering & automation to hand-drawing isometric cyberpunk sprites on a blank digital canvas—discover why every pixel and turn-based combat mechanic is built by hand.',
    highlights: [
      'Intelligent Systems Engineering graduate fluent in Python & automation',
      'Hand-drawn isometric sprites with gritty cyberpunk atmosphere',
      'Custom-coded dice rolls & turn-based tabletop RPG mechanics',
      '100% human-crafted pixels, friction, and soul'
    ]
  },

  skills: {
    codeAndSystems: [
      { name: 'C++', level: 82, tag: 'ENGINE / LOGIC' },
      { name: 'Python', level: 88, tag: 'AUTOMATION / SCRAPING' },
      { name: 'JavaScript', level: 80, tag: 'WEB / INTERACTIVE' },
      { name: 'Database Administration', level: 84, tag: 'DATA TRACKING' },
      { name: 'Data Scraping', level: 85, tag: 'WORKFLOW OPS' },
      { name: 'Chatbot Setup (Wabot)', level: 78, tag: 'INTEGRATION' }
    ],
    creativeAndTools: [
      { name: 'Graphic & Display Design', level: 90, tag: 'VISUAL ART' },
      { name: 'Video Editing', level: 84, tag: 'MEDIA PROD' },
      { name: 'TikTok Creator Marketplace', level: 80, tag: 'CREATOR OPS' },
      { name: 'Microsoft Excel', level: 86, tag: 'DATA SHEETS' }
    ]
  },

  experience: [
    {
      id: 'GIG-01',
      company: 'Ferryrich SDN BHD',
      role: 'Database Administrator',
      period: 'September 2025 – December 2025',
      duration: '4 months',
      location: 'Ayer Keroh, Melaka',
      status: 'COMPLETED',
      bullets: [
        'Administered and tracked company data across operational workflows.',
        'Implemented data-scraping techniques to reduce manual team workload.',
        'Collaborated across multiple departments to keep records synchronized.',
        'Helped the company set up and deploy a new chatbot system called Wabot.'
      ],
      tags: ['Database Admin', 'Data Scraping', 'Wabot', 'Cross-Team Ops']
    },
    {
      id: 'GIG-02',
      company: 'Mydin Malaysia',
      role: 'Display Artist',
      period: 'February 2023 – June 2023',
      duration: '5 months',
      location: 'Taman Rinting, Masai, Johor Bahru',
      status: 'COMPLETED',
      bullets: [
        'Designed custom display arts tailored for each store department.',
        'Handled special visual display requests from promoters.',
        'Managed daily price changes and discounted item signage.',
        'Supported cross-department retail operations including cashier duties.'
      ],
      tags: ['Display Art', 'Visual Merchandising', 'Promoter Support', 'Retail Ops']
    }
  ],

  education: [
    {
      id: 'EDU-01',
      institution: 'Universiti Teknologi MARA (UiTM)',
      degree: "Bachelor's degree, Intelligent Systems Engineering",
      period: 'October 2023 – December 2025',
      badge: 'DEGREE // AI & SYSTEMS'
    },
    {
      id: 'EDU-02',
      institution: 'Universiti Teknologi MARA (UiTM)',
      degree: 'Diploma of Education, Computer Science',
      period: '2019 – 2022',
      badge: 'DIPLOMA // CS CORE'
    }
  ],

  projects: [
    {
      id: 'ROM-01',
      title: 'SNAKE-HEAD // HTML5 & WIN64',
      status: 'PLAYABLE INLINE // CLICK COVER TO START',
      image: 'assets/images/project-placeholder.jpg',
      isPlaceholder: true,
      description:
        'A hand-crafted GameMaker arcade build embedded directly inside the portfolio frame. Click the cover image to boot Snake-Head in-place, pause/resume anytime, or download the standalone Windows build.',
      stack: ['GameMaker', 'HTML5 Canvas (800×800)', 'Windows x64'],
      downloadUrl: 'assets/downloads/Snake-Head-Win64.zip',
      downloadLabel: '[ DOWNLOAD_WIN64.ZIP (3.1 MB) ]',
      playableUrl: 'assets/games/snake-head/index.html',
      note: 'Click the cover image to play directly in the frame. Tip: serve over a local/live HTTP server (e.g., Live Server, GitHub Pages, Vercel) so GameMaker HTML5 assets & audio load cleanly.'
    },
    {
      id: 'ROM-02',
      title: 'PROJECT: CYBER-TABLETOP RPG',
      status: 'IN DEVELOPMENT',
      image: null,
      isPlaceholder: true,
      description:
        'A hand-crafted isometric cyberpunk tabletop RPG built completely from scratch—featuring hand-drawn pixel sprites, dice-roll mechanics, and turn-based combat without AI generation.',
      stack: ['C++ / Custom Engine', 'Hand-Drawn Pixel Art', 'Isometric RPG'],
      downloadUrl: null,
      playableUrl: null,
      note: 'In development — ready to populate in src/data.js'
    },
    {
      id: 'ROM-03',
      title: 'EMPTY CARTRIDGE // SLOT_03',
      status: 'AWAITING UPLOAD',
      image: null,
      isPlaceholder: true,
      description:
        'Reserved memory bay for an upcoming showcase piece, tool, or visual art collection.',
      stack: ['Graphic Design', 'Video Editing'],
      downloadUrl: null,
      playableUrl: null,
      note: 'Ready to populate in src/data.js'
    }
  ],

  contact: {
    email: 'aryzamayie10@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/aryzamnazri',
    linkedinDisplay: 'linkedin.com/in/aryzamnazri',
    location: 'Greater Johor Bahru, Malaysia'
  }
};
