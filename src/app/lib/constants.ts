export const SITE_URL = 'https://justinnwang.com';
export const DEV_NAME = 'Justin Wang';
export const DESIGN_STATEMENT = 'Designed and built with Next.js and Tailwind CSS'
export const COPYRIGHT = `\u00A9 ${new Date().getFullYear()}`;
export const MAIN_TITLE = 'Full Stack Developer';
export const SECONDARY_TITLE = 'Design Engineer';

/* Experience Interfaces */
export type Showcase = 'uic';

export interface ExperienceSection {
  company: string, 
  logo: string,
  link: string, 
  location: string,
  positions: Position[]
};

export interface Position {
  title: string,
  duration: string,
  description: string,
  showcase?: Showcase;
  skills: Skill[]
};

export interface Skill {
  skill: string,
  detail?: string
};

export const EXPERIENCE_LABEL = 'Experience';

export const EXPERIENCES: ExperienceSection[] = [
  {
    company: "Lowe's",
    logo: 'Lowes.webp',
    link: 'https://lowes.com',
    location: 'Charlotte, NC',
    positions: [
      {
        title: 'Software Engineer',
        duration: 'Jul 2026 — Present',
        description: [
          "Android engineering for Mylow Companion, an AI-powered mobile assistant for Lowe's",
          "floor associates to help answer product questions and offer installation services."
        ].join(' '),
        skills: [
          { skill: 'Android', detail: 'Kotlin, XML, MVVM' },
        ]
      }
    ]
  },
  {
    company: 'UIC Payments',
    logo: 'UIC.webp',
    link: 'https://uicpaymentsinc.com/',
    location: 'Fremont, CA',
    positions: [
      {
        title: 'Software Engineer',
        duration: 'Oct 2025 — Jul 2026',
        description: [
          "Engineered secure, high-performance Point-of-Sale (POS) systems for native Android.",
          "Integrated UIC's payment engine with NEXGO hardware terminals,",
          'delivering fault-tolerant transaction flows for reliable daily commerce.'
        ].join(' '),
        showcase: 'uic',
        skills: [
          { skill: 'Android', detail: 'Kotlin, Compose, MVVM' },
          { skill: 'Network', detail: 'TCP (XML & JSON)' }
        ]
      }
    ]
  },
  {
    company: 'Agrofocal Technologies',
    logo: 'Agrofocal.webp',
    link: 'https://agrofocal.ai',
    location: 'San Jose, CA',
    positions: [
      {
        title: 'Software Developer',
        duration: 'Jan 2024 — Oct 2025',
        description: [
          'Designed React frontends and Flask APIs',
          'integrated with AWS and MongoDB.'
        ].join(' '),
        skills: [
          { skill: 'Web Apps', detail: 'React, Tailwind CSS' },
          { skill: 'Cloud', detail: 'Flask, AWS (boto3)' },
          { skill: 'Database', detail: 'MongoDB (PyMongo)' },
        ]
      },
      {
        title: 'Software Developer Intern & Co-op',
        duration: 'Jul 2022 — Dec 2023',
        description: [
          'Developed a native Android camera application with RTSP',
          'video streaming and motion tracking (OpenCV Java).'
        ].join(' '),
        skills: [
          { skill: 'Android', detail: 'Java, Camera2 API' },
          { skill: 'ML', detail: 'OpenCV' }
        ]
      }
    ]
  }
];

/* UIC Showcase */
export interface UICModel {
  name: string;
  label: string;
  alt: string;
  sizeClass: string;
};

export const UIC_SHOWCASE_LABEL = '// System Design';

export const UIC_DESIGN_STATEMENT = [
  'Restaurant point-of-sale applications',
  'require interfaces that are highly responsive and',
  'instantly intuitive - UI that demonstrates meticulous care',
  'for user experience at every stage of the transaction flow.'
].join(' ');

export const UIC_MODELS: UICModel[] = [
  {
    name: 'N96',
    label: 'Checkout',
    alt: 'NEXGO N96 handheld terminal showing the checkout keypad with a $1.99 charge',
    sizeClass: 'w-1/5 tablet:w-1/7 laptop:w-1/9'
  },
  {
    name: 'CT20P',
    label: 'Customer Payment',
    alt: 'NEXGO CT20P customer-facing terminal prompting to tap, insert or swipe a card for a $1.00 total',
    sizeClass: 'w-1/4 tablet:w-1/6 laptop:w-1/7'
  },
  {
    name: 'EF20',
    label: 'Post-Auth Adjustments',
    alt: 'NEXGO EF20 tablet showing the adjust-tip screen with tip percentage options',
    sizeClass: 'w-3/10 tablet:w-1/5 laptop:w-1/6'
  }
];

/* 404 Page */
export const NOT_FOUND = {
  code: '404',
  message: '> Page not found',
  detail: [
    'This portfolio is a single-page layout —',
    'there are no internal links to follow.'
  ],
  cta: 'Return Home'
};

/* About Section Interface */
export interface AboutSectionLabels {
  header: string,
  title: string
};

/* About Me Section */ 
export const ABOUT_ME_SECTION: AboutSectionLabels = {
  header: 'Current Snapshot',
  title: 'Iterating toward those just-right moments'
};

export const ABOUT_ME_STATEMENT = [
  "Whether I'm shipping Android apps at work or prototyping web layouts at home,",
  "I'm always chasing that sweet spot where solid logic meets clean design."
].join(' ');

export const ABOUT_ME_BASED_LOCATION = 'BASED - Charlotte, NC';
export const ABOUT_ME_ORIGIN_LOCATION = 'ORIGIN - Pleasanton, CA';

/* Active Section */
export const ABOUT_ACTIVE_SECTION: AboutSectionLabels = {
  header: 'Offline Discipline',
  title: 'Routine by design'
};

interface DayIntensityMapping {
  dayLabel: string,
  intensityClass: string
};

export const ACTIVE_INTENSITY_HEATMAP: DayIntensityMapping[] = [
  { dayLabel: 'S', intensityClass: 'opacity-75' },
  { dayLabel: 'M', intensityClass: 'opacity-25' },
  { dayLabel: 'T', intensityClass: 'opacity-100' },
  { dayLabel: 'W', intensityClass: 'opacity-75' },
  { dayLabel: 'T', intensityClass: 'opacity-100' }, 
  { dayLabel: 'F', intensityClass: 'opacity-25' },
  { dayLabel: 'S', intensityClass: 'opacity-75' }
];

export const ACTIVE_STATEMENT = 'Less screen time, more';

export const ACTIVE_ACTIVITIES = [
  'Badminton', 'Squash', 'Swimming', 'Running', 'Weights'
];

/* Games Section */
export const ABOUT_GAMES_SECTION: AboutSectionLabels = {
  header: 'After Hours',
  title: 'Competitive Matchmaking'
};

export const MAIN_GAME = 'Battlefield 6';

export const GAMES = [
  'Overwatch', 'Honkai: Star Rail', 'Clash Royale'
];

/* PC Parts Section */
export interface PCPart {
  partName: string,
  partValues: PCValue[]
};

interface PCValue {
  value: string,
  detail?: string
};

export const BUILD_PARTS: PCPart[] = [
  {partName: 'Case', partValues: [
    {value: 'Fractal Terra'}
  ]},
  {partName: 'CPU', partValues: [
    {value: 'AMD 7800X3D'}
  ]},
  {partName: 'GPU', partValues: [
    {value: 'NVIDIA RTX 5070 Ti'}
  ]}
];

export const PERIPHERALS: PCPart[] = [
  {partName: 'Display', partValues: [
    {value: 'MSI 27" 1440p QD-OLED'}
  ]},
  {partName: 'Input', partValues: [
    {value: 'Razer Huntsman V3 Pro'},
    {value: 'Finalmouse ULX'}
  ]}
];

export const ABOUT_PC_SECTION: AboutSectionLabels = {
  header: 'Optimizing thermals',
  title: 'Daily Workstation'
};