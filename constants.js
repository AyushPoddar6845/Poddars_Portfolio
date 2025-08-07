export const METADATA = {
  author: "Ayush Poddar",
  title: "Portfolio | Ayush Poddar",
  description:
    "Ayush Poddar is a passionate Frontend Engineer, dedicated to crafting aesthetic and modern apps that captivate and engage users.",
  keywords: [
    "Ayush Poddar",
    "Full Stack Developer",
    "Game Developer",
    "Software Engineer",
    "Portfolio",
  ].join(", "),

  language: "English",
  themeColor: "#000000",
};

export const MENULINKS = [
  {
    name: "Home",
    ref: "home",
  },
  {
    name: "Skills",
    ref: "skills",
  },
  {
    name: "Projects",
    ref: "projects",
  },
  {
    name: "Work",
    ref: "work",
  },
  {
    name: "Contact",
    ref: "contact",
  },
];

export const TYPED_STRINGS = [
  "A passionate Full Stack Developer",
  "Creating sleek web and game UIs",
  "Turning ideas into interactive reality",
  "Solving problems with clean code",
];

export const SOCIAL_LINKS = [
  {
    name: "mail",
    url: "mailto: ayushpoddar2025@gmail.com",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/ayushpoddar2026/",
  },
  {
    name: "github",
    url: "https://github.com/ayushpoddar6845",
  },
  {
    name: "instagram",
    url: "https://www.instagram.com/",
  },
  {
    name: "twitter",
    url: "https://x.com/ByteMaverick101",
  },
];

export const SKILLS = {
  languagesAndTools: [
    "c++",
    "python-5",
    "html",
    "css",
    "javascript",
    "typescript",
    "java",
    "nodejs",
  ],
  librariesAndFrameworks: [
    "react",
    "tailwindcss",
    "styledcomponents",
    "unity",
    "bootstrap",
    "numpy",
    "sass",
  ],
  databases: ["mysql", "mongodb"],
  other: ["git", "github"],
};

export const PROJECTS = [
  {
    name: "AlumConnect",
    image: "/projects/alumconnect.webp",
    blurImage: "/projects/blur/alumconnect-blur.webp",
    description: "AlumConnect: Bridging institutions and alumni through data 🎓🌐🤝",
    gradient: ["#F14658", "#DC2537"],
    url: "https://alum-connect-nine.vercel.app/",
    tech: ["nodejs", "react", "tailwindcss", "mongodb"],
  },
  {
    name: "JWST Visuals & Sounds",
    image: "/projects/jwst.webp",
    blurImage: "/projects/blur/jwst-blur.webp",
    description: "Immersive space simulation with James Webb Space Telescope data 🚀✨🔭",
    gradient: ["#FFA62E", "#EA4D2C"],
    url: "https://github.com/AyushPoddar6845/JWST-Visuals-And-Sounds",
    tech: ["html", "css", "nodejs", "tailwindcss"],
  },
  {
    name: "Transparent Supply Chain DApp",
    image: "/projects/supplychain.webp",
    blurImage: "/projects/blur/supplychain-blur.webp",
    description:
      "Decentralized app for transparent, automated supply chains 🚚🔗",
    gradient: ["#000066", "#6699FF"],
    url: "https://github.com/AyushPoddar6845/supplyChain-codered25",
    tech: ["solidity", "metamask", "nextjs", "ethereum", "tailwindcss"],
  },
  {
    name: "Stockpile Chopper",
    image: "/projects/stockpile.webp",
    blurImage: "/projects/blur/stockpile-blur.webp",
    description: "Helicopter simulation with realistic flight and upgrades 🚁🌍",
    gradient: ["#142D46", "#2E4964"],
    url: "https://github.com/AyushPoddar6845/Stockpile-Chopper",
    tech: ["unreal_engine", "webpack", "game_asset_store"],
  },
];


export const WORK_CONTENTS = {
  EPICOR: [
    {
      title: "Epicor",
      description:
        "Epicor is a global enterprise software company that delivers industry-specific business solutions including ERP, supply chain, and retail management software.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Driving innovation through enterprise-grade business solutions
        </div>
      ),
    },
    {
      title: "Product Development",
      description:
        "As a Product Development Intern, I contribute to full-cycle feature development—from ideation to delivery—ensuring scalable, high-performance modules within ERP platforms. I collaborate across departments to streamline solutions tailored for manufacturing and retail domains.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Product Development Intern
        </div>
      ),
    },
  ],
  KENSHIN: [
    {
      title: "Kenshin & Company",
      description:
        "Kenshin & Company is a software services firm providing web and backend development solutions to clients worldwide.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Delivering modern web platforms with precision and speed
        </div>
      ),
    },
    {
      title: "Full Stack Development",
      description:
        "Completed a remote internship as a Frontend and Backend Developer Intern from July 2024 to September 2024. Built responsive web applications using HTML, CSS, JavaScript, and Node.js with a focus on component-driven UI, basic routing, and backend logic handling. Prioritized cross-device usability and architectural optimization.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Frontend & Backend Developer Intern
        </div>
      ),
    },
  ]
};


export const GTAG = "G-5HCTL2TJ5W";
