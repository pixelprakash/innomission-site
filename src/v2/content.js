/* ═══════════════════════════════════════════════
   V2 COPY — taken from "InnoMission — Website Copy &
   Visual Design Guide". Edit words here, not in pages.
   (The business-plan section of that document is
   internal and deliberately not included.)
   ═══════════════════════════════════════════════ */

export const EMAIL = 'contact@innomission.in';
export const HQ = 'Hyderabad, Telangana, India';

/* Set to a form service URL (e.g. Formspree) to receive inquiries by POST.
   While empty, "Send Inquiry" opens the visitor's own email app instead. */
export const INQUIRY_ENDPOINT = '';

export const NAV = [
  { label: 'Programs', path: '/programs' },
  { label: 'Challenges', path: '/challenges' },
  { label: 'Inspire', path: '/inspire' },
  { label: 'Collaborate', path: '/collaborate' },
  { label: 'About', path: '/about' },
];

export const FOOTER_SUMMARY =
  'An open innovation platform bridging academia, industry, and government through programs, global challenges, interactive quizzes, and strategic consulting.';

export const FOOTER_COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Programs & Training', path: '/programs' },
      { label: 'Global Challenges', path: '/challenges' },
      { label: 'Innovation Quizzes', path: '/programs#quizzes' },
      { label: 'Inspiration Videos', path: '/inspire' },
    ],
  },
  {
    title: 'Collaborate',
    links: [
      { label: 'Product & UX Consulting', path: '/collaborate#ux' },
      { label: 'Academia–Industry Bridges', path: '/collaborate#academia' },
      { label: 'Government & Civic Programs', path: '/collaborate#government' },
      { label: 'Sponsor a Challenge', path: '/collaborate#sponsor' },
    ],
  },
];

export const PARTNERS = ['IIT Hyderabad', 'JNAFAU', 'T-Hub', 'TSAA', 'MiNDI Productions', 'Creativee Community'];

/* ── Home ── */
export const HOME = {
  title: ['Bridging Academia, Industry & Government for', 'Innovation'],
  intro:
    'A global platform for applied innovation programs, interactive readiness quizzes, inspiration videos, and open challenges—equipping students, enterprises, and public institutions to turn bold ideas into scalable impact.',
  pillarsTitle: ['One Platform.', 'Three Stages of Impact.'],
  pillarsIntro:
    'Innovation is not magic—it is a learnable, repeatable practice built through inquiry, hands-on capability, and cross-sector execution.',
  pillars: [
    {
      name: 'Inspire',
      focus: 'Videos & Quizzes',
      text: 'Spark creative confidence through founder dialogues, conference talks, and interactive innovation quizzes that benchmark problem-solving skills.',
      action: 'Watch & Take a Quiz',
      to: '/inspire',
    },
    {
      name: 'Innovate',
      focus: 'Programs & Training',
      text: 'Build real-world capability through Design Thinking sprints, student bootcamps, faculty workshops, and executive leadership cohorts.',
      action: 'Browse Programs',
      to: '/programs',
    },
    {
      name: 'Implement',
      focus: 'Global Challenges & Business',
      text: 'Solve real circular economy, civic, and enterprise problem statements through global open challenges, Product & UX consulting, and ecosystem partnerships.',
      action: 'Explore Challenges & Consulting',
      to: '/challenges',
    },
  ],
  pathways: [
    {
      title: 'For Students & Universities',
      text: 'Access hands-on sprints, interactive innovation quizzes, faculty capability workshops, and global challenge tracks aligned with NAAC/NIRF research outcomes.',
      action: 'Explore Academic Programs',
      to: '/programs',
    },
    {
      title: 'For Industry & Enterprises',
      text: 'Sponsor targeted innovation challenges, upskill product teams, or engage our Principal-led Product & UX Consulting practice.',
      action: 'Partner With Us',
      to: '/contact?type=ux',
    },
    {
      title: 'For Government & Policy',
      text: 'Co-design civic innovation challenges, circular economy sprints, and regional capacity-building programs with measurable public impact.',
      action: 'Discuss Civic Collaboration',
      to: '/contact?type=government',
    },
  ],
};

/* ── Programs ── */
export const PROGRAMS = [
  {
    name: 'Design Thinking Sprint',
    format: '2 Days · Hands-On',
    group: 'student',
    audience: 'Students, Educators & Cross-Functional Teams',
    curriculum: 'Contextual inquiry, rapid ideation, problem-framing, and structured critique to move from ambiguity to testable prototypes.',
    outcomes: ['Problem-framing toolkit', 'Testable prototype', 'Verifiable participation certificate'],
    action: 'View Syllabus / Request Cohort',
    to: '/contact?type=student',
  },
  {
    name: 'Startup Launchpad',
    format: '12 Weeks · Cohort-Based',
    group: 'student',
    audience: 'Student Founders & Early-Stage Teams',
    curriculum: 'Pathway from concept to pilot-ready venture: UX validation, business modeling, mentor clinics, and Demo Day.',
    outcomes: ['Validated MVP', 'Investor pitch deck', 'Direct mentor network access'],
    action: 'Apply / Partner for Campus Cohort',
    to: '/contact?type=student',
  },
  {
    name: 'Innovation Leadership Bootcamp',
    format: '5 Days · Executive Intensive',
    group: 'executive',
    audience: 'Corporate Leads, R&D Teams & University Administrators',
    curriculum: 'Repeatable innovation operating models, moving beyond slide decks to live experimentation pipelines and KPI tracking.',
    outcomes: ['Custom innovation pipeline', '3 validated growth concepts', 'Team governance playbook'],
    action: 'Request Corporate Proposal',
    to: '/contact?type=ux',
  },
];

/* module photos are stock from Pexels (free to use, pexels.com/license), not
   InnoMission sessions: replace `image` with your own files in public/media */
const pexels = (path) => `https://images.pexels.com/photos/${path}?auto=compress&cs=tinysrgb&w=900`;

export const MODULES = [
  { name: 'Faculty Development Programs (STEAM) / Design Pedagogy Training', text: 'Capability development for higher-education educators aligning curricula with applied experiential rubrics.',
    image: pexels('40259557/pexels-photo-40259557/free-photo-of-interactive-classroom-session-with-engaged-students.jpeg'), alt: 'A facilitator leading a training session for adults seated at desks' },
  { name: 'ABCD™ Visual Thinking Workshops', text: 'Structured spatial and visual modeling frameworks for cross-functional alignment.',
    image: pexels('8000537/pexels-photo-8000537.jpeg'), alt: 'Hands sketching and annotating drawings spread across a table' },
  { name: 'Lean Startup for Enterprises', text: 'Hypothesis-driven sprint validation for intrapreneurship units.',
    image: pexels('7581110/pexels-photo-7581110.jpeg'), alt: 'A team standing around a progress board covered in sticky notes' },
];

export const QUIZ_INTRO =
  'Test your creative problem-solving instincts, benchmark design thinking fluency, and earn instant feedback. Free for students; available as white-labeled diagnostics for universities and corporate teams.';

export const OTHER_QUIZZES = [
  {
    name: 'Innovation Readiness Quiz',
    meta: '5 Minutes · 10 Questions · All Levels',
    text: 'Discover your innovation archetype (Explorer, Architect, Builder, or Catalyst) and receive personalized program recommendations.',
    action: 'Opening soon — tell me when',
  },
  {
    name: 'Design Thinking & UX Challenge Quiz',
    meta: '8 Minutes · 12 Scenario Questions · Students & Practitioners',
    text: 'Navigate real-world user research, prototyping, and circular design dilemmas to earn a shareable digital score badge.',
    action: 'Opening soon — tell me when',
  },
  {
    name: 'Institutional Innovation Benchmark',
    meta: 'Custom Assessment · Colleges & Corporates',
    text: 'Measure cohort or team readiness before and after training sprints to track quantifiable skill growth.',
    action: 'Request Institutional Access',
  },
];

/* ── Challenges ── */
export const CHALLENGE = {
  status: 'Upcoming', // change to 'Open for submissions' when the cycle opens
  title: 'Global Circular Design Challenge',
  summary: 'Interdisciplinary student and startup teams collaborate across borders to reimagine waste streams, low-cost modular living, and regenerative community tools.',
  facts: [
    ['Format', '48-Hour / Multi-Week Online Sprint'],
    ['Eligibility', 'Global UG/PG Students & Early Teams'],
    ['Incentives', 'Prizes, Mentorship & Incubation Pathways'],
  ],
};

export const TRACKS = [
  {
    art: 'city',
    title: 'Smart Sustainable Cities & Circular Systems',
    text: 'Tackling urban waste, water resilience, affordable modular housing, and localized green tools for schools and communities.',
  },
  {
    art: 'heritage',
    title: 'AI for Education, Heritage & Accessibility',
    text: 'Designing human-centered AI tools, bilingual learning frameworks, and inclusive digital interfaces for underserved learners and cultural preservation.',
  },
];

/* ── Inspire ── */
export const SERIES = {
  voices: {
    name: 'Voices of Innovations',
    text: 'In-depth interviews with innovators, industry veterans, design leaders, and ecosystem builders sharing tactical lessons from shipping real innovations.',
  },
  future: {
    name: 'Future Innovators',
    text: 'Spotlighting student teams, emerging founders, and young researchers building applied solutions for circular economy, education, and social impact.',
  },
  conference: {
    name: 'International Conference Dialogues',
    text: 'On-the-ground conversations with conference chairs, international delegates, and design researchers from ServDes’25 at IIT Hyderabad and allied global forums.',
  },
};

/* The four ServDes’25 interviews from the conference playlist on youtube.com/@Inno_mission.
   Names and roles are as printed on each video's thumbnail. */
export const CONFERENCE_PLAYLIST = 'PLBOGkjVPZGkWnqFmCMeNqxFfvqMlrUJVM';
export const CONFERENCE_TALKS = [
  { video: 'j_PDlxxK32g', title: 'Design for Participation and Humanity', name: 'Peter Martin', role: 'Assistant Professor in Design, Virginia Commonwealth University' },
  { video: '9WvRC7TTwdA', title: 'The Digital Mission of India', name: 'Vivek Sawant', role: 'Keynote speaker; Chief Mentor, Maharashtra Knowledge Corporation (MKCL)' },
  { video: 'UWmHH1idEnU', title: 'Empowering Diversity & Lasting Impact', name: 'Dr. Prasad Onkar', role: 'ServDes’25 Conference Chair; Associate Professor of Design, IIT Hyderabad' },
  { video: 'dIgYhpJ_0Sw', title: 'The Vision for ServDes’25', name: 'Dr. Ravi Mahamuni', role: 'ServDes’25 Conference Chair; Head, Design Research Lab, TCS Research' },
];

/* Instagram reels posted as "Voices of Innovations" on @inno_mission */
export const VOICES_REELS = [
  { code: 'DTMmKtWEVVd', title: 'Voices of Innovations: Smart Infrastructure, Murali Duddi, IIT Hyderabad' },
  { code: 'DTQn_ixEtbg', title: 'Voices of Innovations: multi-utility drone fleet, Nikhil, IIT Hyderabad' },
  { code: 'DTMkv_VEePH', title: 'Voices of Innovations: running a business on wheels, a design for street vendors, Avisa Automotive' },
];

/* home page "Stories from the community": one video from each series, taken
   from the three playlists on youtube.com/@Inno_mission */
export const STORIES = [
  {
    series: SERIES.voices.name,
    video: '510KiBoVxx0',
    playlist: 'PLBOGkjVPZGkWyOsqkbLT1iak5ml657dOm',
    title: 'Agriculture, Defense & Rescue: The Ultimate Drone Fleet',
    who: 'Nikhil, Qoptars Startup, IIT Hyderabad',
  },
  {
    series: SERIES.future.name,
    video: '1k2IklUEA80',
    playlist: 'PLBOGkjVPZGkWlBFtMYPa2kMmcCr2Pz9gm',
    title: 'Green Materials & Circular Economy Special',
    who: 'Interviews at MSME Tech-Connect 2026',
  },
  {
    series: SERIES.conference.name,
    video: 'j_PDlxxK32g',
    playlist: 'PLBOGkjVPZGkWnqFmCMeNqxFfvqMlrUJVM',
    title: 'Design for Participation and Humanity',
    who: 'Peter Martin at ServDes’25',
  },
];

/* ── Collaborate ── */
export const OFFERINGS = [
  {
    id: 'ux',
    name: 'Product & UX Innovation Consulting',
    bestFor: 'Enterprises, GCCs & Funded Startups',
    scope: 'Principal-led UX strategy, ethnographic user research, enterprise workflow simplification, design systems, and patent ideation sprints backed by 20+ years of global Fortune 500 leadership.',
    deliverables: ['UX Readiness Audit', 'System Architecture & Prototypes', 'Usability Validation', 'Patent Ideation Workshops'],
  },
  {
    id: 'academia',
    name: 'Academia–Industry Research Bridges',
    bestFor: 'Universities, Design Schools & CSR Foundations',
    scope: 'Designing MoU-backed innovation cells, Schedule VII CSR-aligned skilling programs, faculty capability workshops, and industry-mentored sprints supporting NAAC/NIRF outcomes.',
    deliverables: ['Custom Campus Sprints', 'Faculty Development Programs', 'Bilingual Pedagogy Tools', 'Impact Reports'],
  },
  {
    id: 'government',
    name: 'Government & Civic Innovation Programs',
    bestFor: 'State Innovation Bodies, Smart Cities & Global Grants',
    scope: 'End-to-end design and execution of public-sector problem challenges, circular economy pilots, and capacity-building initiatives connecting grassroots talent with policy goals.',
    deliverables: ['Challenge Design & Operations', 'Stakeholder Co-Creation Workshops', 'Pilot Prototyping', 'Grant Execution'],
  },
  {
    id: 'sponsor',
    name: 'Corporate Innovation & Startup Advisory',
    bestFor: 'Corporate R&D Teams, Incubators & Accelerators',
    scope: 'Sponsored global challenges, innovation readiness diagnostics, startup mentorship clinics, and structured rapid-experimentation playbooks.',
    deliverables: ['Sponsored Global Challenges', 'Executive Innovation Bootcamps', 'Pitch & PMF Clinics', 'KPI Frameworks'],
  },
];

export const STEPS = [
  { name: 'Discovery & Diagnostic', text: 'Align on institutional goals, audience parameters, and quantifiable success metrics (1–2 weeks).' },
  { name: 'Co-Creation Sprint', text: 'Design and deploy the program, UX engagement, or challenge framework alongside your internal teams.' },
  { name: 'Ecosystem Scale & Impact', text: 'Deliver operational prototypes, capability transfer playbooks, and documented impact metrics for sustainable institutional adoption.' },
];

/* ── About ── */
export const ABOUT = {
  intro: 'Founded in Hyderabad with a global outlook, InnoMission bridges the worlds of academic inquiry, enterprise execution, and public impact.',
  mission: 'To build practical bridges between academia, industry, and government by educating and inspiring students, enabling hands-on innovation training, and co-creating scalable solutions to real-world challenges.',
  vision: 'To grow into a trusted global platform for open innovation programs, interactive skill diagnostics, inspiring dialogues, and high-impact cross-sector partnerships.',
  distinction: 'Unlike traditional consulting agencies or isolated academic labs, InnoMission integrates applied fine arts, enterprise human-centered design, and doctoral research rigor—turning complex theoretical ideas into tangible, culturally grounded solutions.',
};

/* photos for the advisory board (names come from TEAM in utils/constants);
   anyone without one shows their initials */
export const ADVISORY_PHOTOS = {
  'Ganesh Kumar Malthurkar': '/media/founder.webp',
};

/* ── Partner / contact ── */
export const PARTNER_INTRO =
  'Tell us what you are building—whether a campus sprint, a sponsored global challenge, a CSR partnership, or a UX engagement.';

export const TOUCHPOINTS = [
  ['Universities & Students', 'Campus workshops, faculty training, innovation quizzes, and research collaborations.'],
  ['Industry & Enterprises', 'Product & UX consulting, corporate bootcamps, and sponsored open challenges.'],
  ['Government & Civic Bodies', 'Regional innovation sprints, sustainability initiatives, and grant execution.'],
];

export const INQUIRY_TYPES = [
  ['sponsor', 'Sponsor a Global Challenge'],
  ['ux', 'Product & UX Consulting'],
  ['university', 'University or CSR Partnership'],
  ['student', 'Student Program or Quiz Access'],
  ['government', 'Government & Civic Innovation'],
  ['media', 'Speaking or Media Inquiry'],
];

/* ── Quiz: The 3-Minute Innovation Spark ── */
export const QUIZ = {
  title: 'The 3-Minute Innovation Spark',
  audience: 'Undergraduate students — Engineering, Design, Arts, Science, Commerce',
  meta: '3 minutes · 6 everyday scenarios',
  arc: ['Spot the problem', 'Question assumptions', 'Build fast & cheap', 'Test with real people', 'Use limits as fuel', 'Take the first step'],
  questions: [
    {
      stage: 'Spotting the real problem',
      art: 'canteen',
      scene: 'A crowded college canteen at 1:15 PM: students checking their watches, two people walking away hungry, and one confused cashier juggling cash and UPI screenshots.',
      prompt: 'Look at this lunchtime rush. Most students complain, “The canteen needs more tables.” As an innovator, what do you check first?',
      options: [
        'Count how many extra chairs can fit in the room.',
        'Stand near the counter for 15 minutes and watch where people actually get stuck.',
        'Design a flashy food-delivery app for the whole campus tonight.',
        'Ask the canteen owner to hire 5 more cooks.',
      ],
      best: 1,
      insight: 'Great innovators don’t jump straight to solutions. Watching real behavior for 15 minutes often reveals the real bottleneck—like payment verification delays, not missing tables.',
    },
    {
      stage: 'Questioning assumptions',
      art: 'qr',
      scene: 'On the left, a complex ₹15,000 smart locker with biometric scanners. On the right, a simple ₹50 laminated QR code sticker taped to a street vendor’s cart.',
      prompt: 'Innovation is often confused with expensive technology. Why did simple QR-code payments change everyday life across India faster than smart card machines?',
      options: [
        'Because it removed cost and friction for both the seller and the buyer.',
        'Because it used the most complicated hardware available.',
        'Because only tech experts could figure out how to use it.',
        'Because it required a huge advertising budget.',
      ],
      best: 0,
      insight: 'Real innovation isn’t about how complex your tech is—it’s about how effortlessly it fits into someone’s daily life.',
    },
    {
      stage: 'Building fast & cheap',
      art: 'cardboard',
      scene: 'Four college friends on campus grass with cardboard boxes, sticky notes and a marker, sketching a foldable desk for tiny hostel rooms.',
      prompt: 'You have an idea for a hostel-room study organizer. You have ₹300 and one weekend. What’s the smartest next move?',
      options: [
        'Wait until you win a ₹50,000 grant to manufacture a metal version.',
        'Spend 3 weeks perfecting a 30-slide PowerPoint presentation.',
        'Build a rough cardboard-and-tape version in 2 hours and put it on your roommate’s bed to see if it actually works.',
        'Keep the idea completely secret so nobody copies it.',
      ],
      best: 2,
      insight: 'A ₹50 cardboard mockup teaches you more in one afternoon than 30 slides ever will. Fail cheap, learn fast.',
    },
    {
      stage: 'Testing with real users',
      art: 'tester',
      scene: 'A student hands a campus bus-tracker prototype on a phone to a first-year, who squints and taps the wrong corner of the screen.',
      prompt: 'You’re testing your prototype with a classmate, and they keep tapping the wrong button. What should you do?',
      options: [
        'Quickly grab the phone and show them the “right” way to use it.',
        'Stay quiet, watch what they try next, and ask, “What did you expect to happen there?”',
        'Assume they just aren’t tech-savvy and test someone else.',
        'Add a 5-page instruction manual inside the app.',
      ],
      best: 1,
      insight: 'If a user struggles, the design—not the user—needs a fix. Quiet observation is a superpower.',
    },
    {
      stage: 'Turning limits into superpowers',
      art: 'upcycle',
      scene: 'Before and after: leftover college fest flex banners and scrap wood turn into waterproof laptop sleeves and modular campus seating.',
      prompt: 'Your team enters a 48-hour campus challenge with zero budget and only discarded waste materials allowed. How does an innovator see this rule?',
      options: [
        'Impossible—real innovation always requires brand-new materials.',
        'A creative filter that forces fresh ideas nobody with a big budget would ever think of.',
        'A reason to quit and wait for a funded competition.',
        'Just an arts-and-crafts project, not real problem-solving.',
      ],
      best: 1,
      insight: 'Constraints don’t kill creativity—they focus it. Some of the best circular designs start with what everyone else throws away.',
    },
    {
      stage: 'Taking the first step',
      art: 'stones',
      scene: 'A three-step stepping-stone path from a dorm notebook doodle, to a 48-hour campus sprint, to a real working community pilot.',
      prompt: 'You don’t feel like a “genius inventor” yet. What actually separates people who innovate from people who only talk about ideas?',
      options: [
        'Having a PhD or 10 years of corporate experience first.',
        'Waiting for a once-in-a-lifetime “Eureka!” moment.',
        'Starting small—testing one real problem with one real person this week.',
        'Having investors already lined up.',
      ],
      best: 2,
      insight: 'Innovation isn’t a personality trait—it’s a habit. Every big breakthrough started as a tiny experiment.',
    },
  ],
};
