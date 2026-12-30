/* ==========================================================================
   SkillTree — Gamified Developer Learning Platform
   Vanilla ES6+ | LocalStorage Persistence | Zero Frameworks
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. Constants & Icon Library (Lucide-style inline SVGs)
   -------------------------------------------------------------------------- */

const STORAGE_KEY = 'skilltree_app_state_v1';
const LEVEL_RING_CIRCUMFERENCE = 2 * Math.PI * 52; // 326.7256...

const ICONS = {
  logo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/><circle cx="12" cy="12" r="2"/><path d="M12 7.2V10"/><path d="M10.4 13.4 7.4 16.2"/><path d="M13.6 13.4 16.6 16.2"/></svg>`,
  'layout-dashboard': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
  'git-branch': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>`,
  target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  'panel-left-close': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/></svg>`,
  'panel-left-open': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/></svg>`,
  'chevron-right': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  'arrow-right': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,
  'shield-check': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  'check-circle': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  unlock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  'volume-2': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>`,
  'alert-triangle': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
  'trash-2': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`,
  award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>`,
  rocket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
  activity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>`,
  'book-open': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  'arrow-left': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  'rotate-ccw': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`
};

function getIcon(name) {
  return ICONS[name] || ICONS.code;
}

const VIEW_META = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Track your XP, missions, and developer progression'
  },
  'skill-tree': {
    title: 'Skill Tree',
    subtitle: 'Unlock connected programming skills by completing lessons & challenges'
  },
  lessons: {
    title: 'Lessons',
    subtitle: 'Interactive HTML, CSS, JavaScript & Advanced curriculum'
  },
  lesson: {
    title: 'Interactive Lesson',
    subtitle: 'Learn concepts, practice in the live sandbox, and pass the quiz'
  },
  missions: {
    title: 'Missions',
    subtitle: 'Complete daily, weekly, and challenge missions to earn XP'
  },
  achievements: {
    title: 'Achievements',
    subtitle: 'Milestones unlocked across your coding journey'
  },
  profile: {
    title: 'Profile',
    subtitle: 'Your developer stats, path mastery, and local identity'
  },
  settings: {
    title: 'Settings',
    subtitle: 'Manage display name, preferences, and local browser data'
  }
};

/* --------------------------------------------------------------------------
   2. Domain Data: Paths, Skills (29), Missions (16), Achievements (6)
   -------------------------------------------------------------------------- */

const PATHS = [
  {
    id: 'html',
    name: 'HTML Path',
    shortName: 'HTML',
    description: 'Structure meaningful, accessible web pages',
    color: '#06b6d4',
    badgeClass: 'badge-cyan',
    barClass: 'progress-fill-cyan'
  },
  {
    id: 'css',
    name: 'CSS Path',
    shortName: 'CSS',
    description: 'Design responsive, modern layouts & motion',
    color: '#3b82f6',
    badgeClass: 'badge-blue',
    barClass: 'progress-fill-blue'
  },
  {
    id: 'js',
    name: 'JavaScript Path',
    shortName: 'JavaScript',
    description: 'Build logic, interactivity, and browser state',
    color: '#8b5cf6',
    badgeClass: 'badge-purple',
    barClass: 'progress-fill-purple'
  },
  {
    id: 'advanced',
    name: 'Advanced Path',
    shortName: 'Advanced',
    description: 'Tooling, APIs, async flows & modern UI frameworks',
    color: '#10b981',
    badgeClass: 'badge-emerald',
    barClass: 'progress-fill-emerald'
  }
];

const SKILLS = [
  // HTML PATH (6)
  {
    id: 'html-basics',
    path: 'html',
    tier: 0,
    title: 'HTML Basics',
    xp: 50,
    prerequisites: [],
    description: 'Learn how HTML documents are structured using DOCTYPE, html, head, and body tags.',
    concepts: ['Document boilerplate & metadata', 'Opening, closing & self-closing tags', 'Nesting elements cleanly'],
    missionTask: 'Create a valid HTML5 skeleton with a page title and a welcome message inside the body.'
  },
  {
    id: 'html-headings',
    path: 'html',
    tier: 1,
    title: 'Headings and Paragraphs',
    xp: 50,
    prerequisites: ['html-basics'],
    description: 'Organize readable text content with semantic heading hierarchy (h1–h6) and paragraphs.',
    concepts: ['Single h1 per page best practice', 'Paragraphs, line breaks & emphasis', 'Logical content outlining'],
    missionTask: 'Write a short article page using h1, h2, h3, strong, em, and paragraph tags.'
  },
  {
    id: 'html-links',
    path: 'html',
    tier: 2,
    title: 'Links and Images',
    xp: 60,
    prerequisites: ['html-headings'],
    description: 'Connect pages with anchor links and embed accessible images with descriptive alt text.',
    concepts: ['Absolute vs relative URLs', 'target & rel security attributes', 'Accessible img alt descriptions'],
    missionTask: 'Add an internal jump link, an external link, and an image with meaningful alt text.'
  },
  {
    id: 'html-lists',
    path: 'html',
    tier: 2,
    title: 'Lists and Tables',
    xp: 60,
    prerequisites: ['html-headings'],
    description: 'Present structured collections using ordered/unordered lists and accessible data tables.',
    concepts: ['ul, ol, and nested lists', 'thead, tbody, tr, th & td', 'Table scope attributes'],
    missionTask: 'Build a clean learning schedule table and a bulleted checklist of daily goals.'
  },
  {
    id: 'html-forms',
    path: 'html',
    tier: 3,
    title: 'Forms and Inputs',
    xp: 80,
    prerequisites: ['html-links', 'html-lists'],
    description: 'Capture user input reliably using form controls, labels, and built-in HTML5 validation.',
    concepts: ['Connecting label and input via id/for', 'Text, email, radio, checkbox & select', 'required, minlength & pattern validation'],
    missionTask: 'Construct a contact form with proper labels, placeholders, and native validation.'
  },
  {
    id: 'html-semantic',
    path: 'html',
    tier: 4,
    title: 'Semantic HTML',
    xp: 90,
    prerequisites: ['html-forms'],
    description: 'Use landmark elements like header, nav, main, article, section, aside, and footer.',
    concepts: ['Meaning over generic div soup', 'Screen reader landmark navigation', 'SEO & maintainability benefits'],
    missionTask: 'Refactor a div-based layout into semantic HTML5 landmark elements.'
  },

  // CSS PATH (8)
  {
    id: 'css-basics',
    path: 'css',
    tier: 0,
    title: 'CSS Basics',
    xp: 50,
    prerequisites: ['html-basics'],
    description: 'Understand how stylesheets attach to HTML and how rules apply via the cascade.',
    concepts: ['External, internal & inline styles', 'Rule syntax: selector, property, value', 'Cascade & inheritance basics'],
    missionTask: 'Link an external styles.css file and apply base colors and font styles.'
  },
  {
    id: 'css-selectors',
    path: 'css',
    tier: 1,
    title: 'Selectors',
    xp: 60,
    prerequisites: ['css-basics'],
    description: 'Target exact elements using class, ID, attribute, combinator, and pseudo-class selectors.',
    concepts: ['Element, .class & #id selectors', 'Hover, focus-visible & nth-child', 'Specificity calculation'],
    missionTask: 'Style a list with hover states, first/last item rules, and zero !important overrides.'
  },
  {
    id: 'css-typography',
    path: 'css',
    tier: 2,
    title: 'Colours and Typography',
    xp: 60,
    prerequisites: ['css-selectors'],
    description: 'Craft readable type scales, contrast-safe palettes, and reusable CSS custom properties.',
    concepts: ['HEX, RGB, HSL & alpha transparency', 'Font sizes, line-height & letter-spacing', 'CSS variables for color systems'],
    missionTask: 'Define a dark theme color palette using :root variables and check text contrast.'
  },
  {
    id: 'css-box-model',
    path: 'css',
    tier: 2,
    title: 'Box Model',
    xp: 70,
    prerequisites: ['css-selectors'],
    description: 'Master content, padding, border, margin, and box-sizing for predictable spacing.',
    concepts: ['box-sizing: border-box', 'Padding vs margin collapsing', 'Border-radius, outline & overflow'],
    missionTask: 'Create evenly spaced UI cards using border-box sizing and consistent padding.'
  },
  {
    id: 'css-flexbox',
    path: 'css',
    tier: 3,
    title: 'Flexbox',
    xp: 90,
    prerequisites: ['css-box-model'],
    description: 'Align and distribute components seamlessly across one dimension with CSS Flexbox.',
    concepts: ['justify-content & align-items', 'flex-direction, wrap & gap', 'flex-grow, shrink & basis'],
    missionTask: 'Align a header navbar with logo on the left, links centered, and actions on the right.'
  },
  {
    id: 'css-grid',
    path: 'css',
    tier: 3,
    title: 'CSS Grid',
    xp: 90,
    prerequisites: ['css-box-model'],
    description: 'Build structured two-dimensional dashboard and gallery layouts using CSS Grid.',
    concepts: ['grid-template-columns & fr units', 'repeat(), minmax() & auto-fit', 'Spanning rows & columns cleanly'],
    missionTask: 'Create a responsive multi-column card grid that adapts cleanly without media queries.'
  },
  {
    id: 'css-responsive',
    path: 'css',
    tier: 4,
    title: 'Responsive Design',
    xp: 110,
    prerequisites: ['css-flexbox', 'css-grid'],
    description: 'Ensure interfaces look sharp on phones, tablets, laptops, and large monitors.',
    concepts: ['Fluid units (%, rem, clamp, vw)', 'Media query breakpoints', 'Preventing horizontal overflow'],
    missionTask: 'Adapt a two-column desktop page into a touch-friendly mobile layout.'
  },
  {
    id: 'css-animations',
    path: 'css',
    tier: 5,
    title: 'CSS Animations',
    xp: 100,
    prerequisites: ['css-typography', 'css-responsive'],
    description: 'Add subtle, performant transitions, hover feedback, and keyframe motion.',
    concepts: ['transition timing & easing curves', '@keyframes transform & opacity', 'prefers-reduced-motion accessibility'],
    missionTask: 'Build a smooth card hover lift and an animated progress bar sheen.'
  },

  // JAVASCRIPT PATH (11)
  {
    id: 'js-variables',
    path: 'js',
    tier: 0,
    title: 'Variables',
    xp: 60,
    prerequisites: ['css-basics'],
    description: 'Store and update program state cleanly using const, let, and block scope.',
    concepts: ['Prefer const by default', 'When to use let over const', 'Block scoping & naming conventions'],
    missionTask: 'Declare constants for user settings and let variables for changing scores.'
  },
  {
    id: 'js-types',
    path: 'js',
    tier: 1,
    title: 'Data Types',
    xp: 60,
    prerequisites: ['js-variables'],
    description: 'Work accurately with strings, numbers, booleans, null, undefined, and typeof.',
    concepts: ['Primitives vs reference types', 'Template literals with backticks', 'Type coercion & explicit conversion'],
    missionTask: 'Format a player summary string using template literals and numeric formatting.'
  },
  {
    id: 'js-operators',
    path: 'js',
    tier: 2,
    title: 'Operators',
    xp: 70,
    prerequisites: ['js-types'],
    description: 'Combine arithmetic, comparison, logical, and nullish operators safely.',
    concepts: ['Strict equality (===) vs loose (==)', 'Logical AND, OR, NOT & ??', 'Increment & compound assignment'],
    missionTask: 'Compute XP percentage progress and guard against division by zero.'
  },
  {
    id: 'js-conditions',
    path: 'js',
    tier: 3,
    title: 'Conditions',
    xp: 80,
    prerequisites: ['js-operators'],
    description: 'Control program flow using if/else chains, switch statements, and ternaries.',
    concepts: ['Truthy & falsy evaluation', 'Guard clauses for cleaner code', 'switch & ternary readability'],
    missionTask: 'Write time-of-day greeting logic returning morning, afternoon, or evening.'
  },
  {
    id: 'js-loops',
    path: 'js',
    tier: 4,
    title: 'Loops',
    xp: 80,
    prerequisites: ['js-conditions'],
    description: 'Iterate through ranges and collections with for, for...of, and while loops.',
    concepts: ['for...of vs classic index loops', 'break & continue controls', 'Avoiding accidental infinite loops'],
    missionTask: 'Calculate cumulative XP required across levels 1 through 10 with a loop.'
  },
  {
    id: 'js-functions',
    path: 'js',
    tier: 4,
    title: 'Functions',
    xp: 90,
    prerequisites: ['js-conditions'],
    description: 'Encapsulate reusable logic with parameters, default values, returns, and arrow syntax.',
    concepts: ['Pure vs side-effect functions', 'Default & destructured parameters', 'Arrow functions & callbacks'],
    missionTask: 'Write a reusable calculateLevel(totalXp) function returning level and progress.'
  },
  {
    id: 'js-arrays',
    path: 'js',
    tier: 5,
    title: 'Arrays',
    xp: 95,
    prerequisites: ['js-loops', 'js-functions'],
    description: 'Transform and query lists cleanly with map, filter, reduce, find, and some.',
    concepts: ['Non-mutating array transformations', 'Filtering & sorting lists', 'Preventing duplicate items'],
    missionTask: 'Filter completed missions and sum their XP rewards using .filter() and .reduce().'
  },
  {
    id: 'js-objects',
    path: 'js',
    tier: 5,
    title: 'Objects',
    xp: 95,
    prerequisites: ['js-functions'],
    description: 'Model structured app state using objects, destructuring, spread, and optional chaining.',
    concepts: ['Dot vs bracket property access', 'Object destructuring & spread copies', 'Optional chaining (?.)'],
    missionTask: 'Design a clean user profile and settings state object with helper accessors.'
  },
  {
    id: 'js-dom',
    path: 'js',
    tier: 6,
    title: 'DOM Manipulation',
    xp: 110,
    prerequisites: ['js-arrays', 'js-objects'],
    description: 'Query, create, update, and toggle DOM elements dynamically without page reloads.',
    concepts: ['querySelector & classList toggling', 'Safe textContent updates vs XSS', 'Building reusable UI renderers'],
    missionTask: 'Render a dynamic list of skill cards and update progress bar widths via JS.'
  },
  {
    id: 'js-events',
    path: 'js',
    tier: 7,
    title: 'Events',
    xp: 110,
    prerequisites: ['js-dom'],
    description: 'Respond to clicks, forms, keyboards, and delegated events reliably.',
    concepts: ['addEventListener & event delegation', 'preventDefault() on forms', 'Keyboard Escape & Enter handling'],
    missionTask: 'Wire up interactive filter tabs, modal dialogs, and form validation handlers.'
  },
  {
    id: 'js-storage',
    path: 'js',
    tier: 8,
    title: 'LocalStorage',
    xp: 120,
    prerequisites: ['js-events'],
    description: 'Persist application state safely in the browser across refreshes and sessions.',
    concepts: ['JSON.stringify & JSON.parse', 'try/catch for corrupted data', 'Schema validation & safe resets'],
    missionTask: 'Save user progress to LocalStorage and restore it gracefully on reload.'
  },

  // ADVANCED PATH (4)
  {
    id: 'adv-git',
    path: 'advanced',
    tier: 0,
    title: 'Git and GitHub',
    xp: 80,
    prerequisites: ['html-links'],
    description: 'Track code history, branch safely, collaborate with pull requests, and publish on GitHub Pages.',
    concepts: ['init, add, commit, status & diff', 'Feature branching & merging', 'Publishing static sites on GitHub Pages'],
    missionTask: 'Initialize a repo, commit your project files cleanly, and deploy a static site.'
  },
  {
    id: 'adv-apis',
    path: 'advanced',
    tier: 1,
    title: 'APIs',
    xp: 110,
    prerequisites: ['js-objects'],
    description: 'Understand REST endpoints, HTTP methods, status codes, and structured JSON responses.',
    concepts: ['GET, POST, PUT & DELETE verbs', 'HTTP status codes (200, 404, 500)', 'Inspecting JSON payloads safely'],
    missionTask: 'Design the request/response handling flow for a public JSON API.'
  },
  {
    id: 'adv-async',
    path: 'advanced',
    tier: 2,
    title: 'Async JavaScript',
    xp: 130,
    prerequisites: ['adv-apis'],
    description: 'Coordinate asynchronous work smoothly with Promises, async/await, and error handling.',
    concepts: ['Promise states & chaining', 'async / await with try/catch', 'Loading, empty & error UI states'],
    missionTask: 'Write an async fetch helper that handles network errors gracefully.'
  },
  {
    id: 'adv-react',
    path: 'advanced',
    tier: 3,
    title: 'React Fundamentals',
    xp: 160,
    prerequisites: ['adv-async', 'js-events'],
    description: 'Apply component thinking, props, state, and declarative rendering concepts.',
    concepts: ['Reusable components & JSX', 'State vs props data flow', 'Effects & list keys fundamentals'],
    missionTask: 'Map out how SkillTree could be decomposed into reusable UI components.'
  }
];

const MISSIONS = [
  // Daily Missions (4)
  {
    id: 'm-daily-html-tags',
    title: 'Learn five HTML tags',
    description: 'Review and practice using header, nav, main, article, and footer (or section, figure, figcaption, time, mark) in a small HTML snippet.',
    category: 'daily',
    difficulty: 'Easy',
    xp: 40,
    relatedSkillId: 'html-basics',
    isProject: false,
    objectives: [
      'Pick 5 HTML tags you use less often',
      'Write a short snippet demonstrating each tag',
      'Confirm proper nesting and closing tags'
    ]
  },
  {
    id: 'm-daily-css-palette',
    title: 'Practice CSS colour & font pairings',
    description: 'Test a dark-mode background, surface, primary text, and accent color pairing with strong visual contrast.',
    category: 'daily',
    difficulty: 'Easy',
    xp: 45,
    relatedSkillId: 'css-typography',
    isProject: false,
    objectives: [
      'Define 4 color variables inside :root',
      'Set a clear heading-to-body size ratio',
      'Verify body text stays easily readable'
    ]
  },
  {
    id: 'm-daily-js-logic',
    title: 'Solve three JavaScript logic checks',
    description: 'Write three short conditional expressions using strict equality (===), logical operators, and guard clauses.',
    category: 'daily',
    difficulty: 'Medium',
    xp: 60,
    relatedSkillId: 'js-conditions',
    isProject: false,
    objectives: [
      'Check even/odd or threshold ranges',
      'Return fallback text for empty inputs',
      'Avoid loose == equality'
    ]
  },
  {
    id: 'm-daily-semantic-audit',
    title: 'Review semantic landmarks',
    description: 'Inspect one of your pages and ensure it uses meaningful landmarks and proper heading order from h1 downwards.',
    category: 'daily',
    difficulty: 'Easy',
    xp: 40,
    relatedSkillId: 'html-semantic',
    isProject: false,
    objectives: [
      'Confirm exactly one h1 on the page',
      'Ensure nav and main landmarks exist',
      'Check that every button has clear accessible text'
    ]
  },

  // Weekly Missions (5)
  {
    id: 'm-weekly-first-page',
    title: 'Create your first webpage',
    description: 'Build a clean personal introduction or topic overview page using semantic HTML headings, paragraphs, links, and a list.',
    category: 'weekly',
    difficulty: 'Easy',
    xp: 80,
    relatedSkillId: 'html-headings',
    isProject: true,
    objectives: [
      'Start with a valid HTML5 document structure',
      'Include headings, paragraphs, and a list',
      'Add at least one link and image with alt text'
    ]
  },
  {
    id: 'm-weekly-flexbox',
    title: 'Understand CSS Flexbox',
    description: 'Practice aligning items along main and cross axes with justify-content, align-items, flex-wrap, and gap.',
    category: 'weekly',
    difficulty: 'Medium',
    xp: 100,
    relatedSkillId: 'css-flexbox',
    isProject: false,
    objectives: [
      'Center an element both horizontally and vertically',
      'Build a balanced row of 3 equal-height cards',
      'Test wrapping behavior on narrow viewports'
    ]
  },
  {
    id: 'm-weekly-responsive-nav',
    title: 'Build a responsive navigation bar',
    description: 'Create a navigation bar that displays inline on desktop and collapses cleanly into a mobile-friendly menu on phones.',
    category: 'weekly',
    difficulty: 'Medium',
    xp: 120,
    relatedSkillId: 'css-responsive',
    isProject: true,
    objectives: [
      'Use Flexbox for horizontal desktop alignment',
      'Add a media query breakpoint for smaller screens',
      'Keep touch targets at least 40px tall'
    ]
  },
  {
    id: 'm-weekly-first-function',
    title: 'Write your first JavaScript function',
    description: 'Create a clean, reusable JavaScript function that accepts parameters, computes a result, and returns it.',
    category: 'weekly',
    difficulty: 'Easy',
    xp: 90,
    relatedSkillId: 'js-functions',
    isProject: false,
    objectives: [
      'Define a function with descriptive naming',
      'Pass at least two arguments',
      'Test it with three different inputs'
    ]
  },
  {
    id: 'm-weekly-interactive-button',
    title: 'Create an interactive button',
    description: 'Wire up a button with addEventListener that updates page state, swaps styling, and gives clear visual feedback.',
    category: 'weekly',
    difficulty: 'Medium',
    xp: 100,
    relatedSkillId: 'js-events',
    isProject: true,
    objectives: [
      'Attach a click handler without inline onclick',
      'Update text content or classList dynamically',
      'Include hover and focus-visible styles'
    ]
  },

  // Learning Challenges (7)
  {
    id: 'm-chal-profile-card',
    title: 'Semantic Profile Card',
    description: 'Design a compact profile card using semantic HTML, Flexbox alignment, subtle borders, and clean typography.',
    category: 'challenge',
    difficulty: 'Easy',
    xp: 100,
    relatedSkillId: 'html-semantic',
    isProject: true,
    objectives: [
      'Use article, header, and clean hierarchy',
      'Style with box-sizing: border-box and CSS variables',
      'Keep spacing balanced on mobile and desktop'
    ]
  },
  {
    id: 'm-chal-grid-dashboard',
    title: 'CSS Grid Dashboard Layout',
    description: 'Construct a responsive analytics grid featuring stat cards, a wide hero banner, and a two-column lower panel.',
    category: 'challenge',
    difficulty: 'Hard',
    xp: 150,
    relatedSkillId: 'css-grid',
    isProject: true,
    objectives: [
      'Use CSS Grid repeat() and minmax() tracks',
      'Collapse smoothly to 1–2 columns on tablet/mobile',
      'Eliminate any horizontal overflow'
    ]
  },
  {
    id: 'm-chal-css-motion',
    title: 'Pure CSS Micro-Animation Set',
    description: 'Craft three tasteful UI transitions—button press, card hover lift, and progress shimmer—respecting reduced motion.',
    category: 'challenge',
    difficulty: 'Medium',
    xp: 110,
    relatedSkillId: 'css-animations',
    isProject: false,
    objectives: [
      'Animate only transform and opacity where possible',
      'Keep durations subtle (150ms–400ms)',
      'Add a @media (prefers-reduced-motion: reduce) rule'
    ]
  },
  {
    id: 'm-chal-array-drill',
    title: 'Array Transformation Drill',
    description: 'Take an array of task objects and chain .filter(), .map(), and .reduce() to calculate active totals.',
    category: 'challenge',
    difficulty: 'Medium',
    xp: 110,
    relatedSkillId: 'js-arrays',
    isProject: false,
    objectives: [
      'Filter items without mutating the source array',
      'Extract formatted display labels with .map()',
      'Sum numeric values cleanly with .reduce()'
    ]
  },
  {
    id: 'm-chal-storage-notes',
    title: 'LocalStorage Notes Mini Project',
    description: 'Build a browser-only note tracker that adds, deletes, and persists notes safely using LocalStorage and JSON.',
    category: 'challenge',
    difficulty: 'Hard',
    xp: 180,
    relatedSkillId: 'js-storage',
    isProject: true,
    objectives: [
      'Wrap JSON.parse in try/catch for safety',
      'Verify notes persist across a page refresh',
      'Show a helpful empty state when zero notes exist'
    ]
  },
  {
    id: 'm-chal-async-fetch',
    title: 'Async Data Fetch Prototype',
    description: 'Build an async/await helper that handles loading, success, and error UI states cleanly while reading JSON data.',
    category: 'challenge',
    difficulty: 'Hard',
    xp: 180,
    relatedSkillId: 'adv-async',
    isProject: true,
    objectives: [
      'Check response.ok before parsing JSON',
      'Display a clear message on failure',
      'Keep UI responsive during pending state'
    ]
  },
  {
    id: 'm-chal-mini-project',
    title: 'Build a mini project',
    description: 'Combine HTML, CSS, and JavaScript to design, build, and deploy a polished mini web app of your choice.',
    category: 'challenge',
    difficulty: 'Hard',
    xp: 200,
    relatedSkillId: 'adv-react',
    isProject: true,
    objectives: [
      'Plan layout, state, and interactive features',
      'Test responsive design on desktop and mobile',
      'Commit files cleanly and verify zero console errors'
    ]
  }
];

const ACHIEVEMENTS = [
  {
    id: 'ach-first-steps',
    title: 'First Steps',
    description: 'Complete your first mission.',
    icon: 'sparkles',
    target: 1,
    metricLabel: 'missions',
    getProgress: (stats) => stats.completedMissionsCount
  },
  {
    id: 'ach-getting-started',
    title: 'Getting Started',
    description: 'Earn 100 XP.',
    icon: 'zap',
    target: 100,
    metricLabel: 'XP',
    getProgress: (stats) => stats.totalXp
  },
  {
    id: 'ach-consistent-learner',
    title: 'Consistent Learner',
    description: 'Complete a 3-day learning streak.',
    icon: 'flame',
    target: 3,
    metricLabel: 'day streak',
    getProgress: (stats) => Math.max(stats.currentStreak, stats.longestStreak)
  },
  {
    id: 'ach-explorer',
    title: 'Explorer',
    description: 'Unlock five skills.',
    icon: 'compass',
    target: 5,
    metricLabel: 'skills',
    getProgress: (stats) => stats.unlockedSkillsCount
  },
  {
    id: 'ach-project-builder',
    title: 'Project Builder',
    description: 'Complete a project mission.',
    icon: 'rocket',
    target: 1,
    metricLabel: 'project',
    getProgress: (stats) => stats.completedProjectsCount
  },
  {
    id: 'ach-dedicated-dev',
    title: 'Dedicated Developer',
    description: 'Complete ten missions.',
    icon: 'trophy',
    target: 10,
    metricLabel: 'missions',
    getProgress: (stats) => stats.completedMissionsCount
  }
];

const MOTIVATIONAL_MESSAGES = [
  'Small consistent sessions build serious engineering skill.',
  'Unlock one node at a time and watch your developer tree grow.',
  'Reading code teaches syntax; completing missions builds fluency.',
  'Focus on understanding prerequisites—every strong stack has solid roots.',
  'Momentum beats intensity. Keep your daily streak alive!'
];

// Fast lookup maps
const PATH_MAP = Object.fromEntries(PATHS.map((p) => [p.id, p]));
const SKILL_MAP = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
const MISSION_MAP = Object.fromEntries(MISSIONS.map((m) => [m.id, m]));
const ACHIEVEMENT_MAP = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));

/* --------------------------------------------------------------------------
   3. Date, Cycle & XP Calculation Helpers
   -------------------------------------------------------------------------- */

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(date = new Date()) {
  const prev = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
  return getLocalDateKey(prev);
}

function getIsoWeekKey(date = new Date()) {
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayNum = (target.getDay() + 6) % 7; // Mon=0 ... Sun=6
  target.setDate(target.getDate() - dayNum + 3);
  const firstThursday = new Date(target.getFullYear(), 0, 4);
  const firstDayNum = (firstThursday.getDay() + 6) % 7;
  firstThursday.setDate(firstThursday.getDate() - firstDayNum + 3);
  const weekNo = 1 + Math.round((target - firstThursday) / 604800000);
  return `${target.getFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function getMissionCycleKey(mission, date = new Date()) {
  if (mission.category === 'daily') return getLocalDateKey(date);
  if (mission.category === 'weekly') return getIsoWeekKey(date);
  return 'once';
}

function getTimeUntilNextDay() {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const diffMs = Math.max(0, next - now);
  const hours = Math.floor(diffMs / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);
  return `${hours}h ${mins}m`;
}

function getXpNeededForLevel(level) {
  // Level 1 -> 2: 100 XP, Level 2 -> 3: 150 XP, Level 3 -> 4: 200 XP, etc.
  return 100 + (Math.max(1, level) - 1) * 50;
}

function calculateLevelInfo(totalXp) {
  const safeXp = Math.max(0, Math.floor(Number(totalXp) || 0));
  let level = 1;
  let remaining = safeXp;
  let needed = getXpNeededForLevel(level);

  while (remaining >= needed) {
    remaining -= needed;
    level += 1;
    needed = getXpNeededForLevel(level);
  }

  return {
    totalXp: safeXp,
    level,
    currentLevelXp: remaining,
    nextLevelXp: needed,
    xpToNext: needed - remaining,
    progressPct: Math.min(100, Math.round((remaining / needed) * 100))
  };
}

function getRankTitle(level) {
  if (level >= 13) return 'Master Developer';
  if (level >= 10) return 'Systems Architect';
  if (level >= 7) return 'Full-Stack Explorer';
  if (level >= 5) return 'Frontend Builder';
  if (level >= 3) return 'Syntax Apprentice';
  return 'Novice Coder';
}

function getInitials(name) {
  const cleaned = String(name || '').trim().replace(/\s+/g, ' ');
  if (!cleaned) return 'ST';
  const parts = cleaned.split(' ');
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDate(isoStr) {
  if (!isoStr) return '';
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatRelativeTime(isoStr) {
  if (!isoStr) return 'Just now';
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return 'Recently';
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(isoStr);
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/* --------------------------------------------------------------------------
   4. Synthesized Sound Effects (Web Audio API — zero external assets)
   -------------------------------------------------------------------------- */

const SoundEngine = {
  ctx: null,

  ensureContext() {
    if (!state.settings.soundEnabled) return null;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    } catch {
      return null;
    }
  },

  playTone(freq, startOffset, duration, volume = 0.06, type = 'sine') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Audio playback can fail silently in restricted environments
    }
  },

  playXp() {
    this.playTone(587.33, 0, 0.14, 0.055, 'triangle');
    this.playTone(880, 0.08, 0.22, 0.05, 'sine');
  },

  playSkillUnlock() {
    this.playTone(523.25, 0, 0.14, 0.055, 'triangle');
    this.playTone(659.25, 0.07, 0.16, 0.055, 'triangle');
    this.playTone(783.99, 0.14, 0.28, 0.05, 'sine');
  },

  playAchievement() {
    this.playTone(523.25, 0, 0.22, 0.05, 'sine');
    this.playTone(659.25, 0.09, 0.22, 0.05, 'sine');
    this.playTone(783.99, 0.18, 0.24, 0.05, 'sine');
    this.playTone(1046.5, 0.27, 0.42, 0.06, 'triangle');
  },

  playLevelUp() {
    this.playTone(440, 0, 0.18, 0.06, 'triangle');
    this.playTone(554.37, 0.1, 0.18, 0.06, 'triangle');
    this.playTone(659.25, 0.2, 0.2, 0.06, 'triangle');
    this.playTone(880, 0.3, 0.48, 0.07, 'sine');
  },

  playLocked() {
    this.playTone(190, 0, 0.12, 0.04, 'sawtooth');
  }
};

/* --------------------------------------------------------------------------
   5. State Management & Defensive LocalStorage Persistence
   -------------------------------------------------------------------------- */

function createDefaultState() {
  return {
    version: 1,
    profile: {
      name: 'Aniket',
      onboarded: false,
      createdAt: new Date().toISOString()
    },
    xp: 0,
    level: 1,
    completedSkills: [], // Array of skill IDs (unique)
    skillCompletedAt: {}, // { [skillId]: ISO date string }
    completedMissions: [], // Array of { missionId, cycleKey, completedAt, xpAwarded }
    lessonProgress: {}, // { [skillId]: { practicePassed, quizPassed, bestQuizScore, completedAt, draft: {html,css,js} } }
    rewardedKeys: [], // Strict anti-duplication set: 'skill:<id>', 'practice:<id>', 'quiz:<id>', 'mission:<id>:<cycleKey>'
    achievements: {}, // { [achievementId]: ISO date string }
    streak: {
      current: 0,
      longest: 0,
      lastActiveDate: null // YYYY-MM-DD local date
    },
    activity: [], // Most recent first: { id, type, title, xp, timestamp }
    settings: {
      soundEnabled: true,
      sidebarCollapsed: false
    }
  };
}

function validateAndNormalizeState(raw) {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;

  // Profile
  const name = typeof raw.profile?.name === 'string' && raw.profile.name.trim()
    ? raw.profile.name.trim().slice(0, 24)
    : base.profile.name;
  base.profile = {
    name,
    onboarded: Boolean(raw.profile?.onboarded),
    createdAt: typeof raw.profile?.createdAt === 'string' ? raw.profile.createdAt : base.profile.createdAt
  };

  // XP & Level (always derive level consistently from XP)
  const xp = Math.max(0, Math.floor(Number(raw.xp) || 0));
  base.xp = xp;
  base.level = calculateLevelInfo(xp).level;

  // Skills (deduplicate & keep only valid IDs)
  if (Array.isArray(raw.completedSkills)) {
    const validSet = new Set();
    raw.completedSkills.forEach((id) => {
      if (typeof id === 'string' && SKILL_MAP[id]) validSet.add(id);
    });
    base.completedSkills = Array.from(validSet);
  }

  if (raw.skillCompletedAt && typeof raw.skillCompletedAt === 'object') {
    Object.entries(raw.skillCompletedAt).forEach(([k, v]) => {
      if (SKILL_MAP[k] && typeof v === 'string') base.skillCompletedAt[k] = v;
    });
  }

  // Missions (deduplicate by missionId:cycleKey)
  if (Array.isArray(raw.completedMissions)) {
    const seen = new Set();
    raw.completedMissions.forEach((entry) => {
      if (
        entry &&
        typeof entry === 'object' &&
        typeof entry.missionId === 'string' &&
        MISSION_MAP[entry.missionId] &&
        typeof entry.cycleKey === 'string'
      ) {
        const key = `${entry.missionId}:${entry.cycleKey}`;
        if (!seen.has(key)) {
          seen.add(key);
          base.completedMissions.push({
            missionId: entry.missionId,
            cycleKey: entry.cycleKey,
            completedAt: typeof entry.completedAt === 'string' ? entry.completedAt : new Date().toISOString(),
            xpAwarded: Math.max(0, Number(entry.xpAwarded) || MISSION_MAP[entry.missionId].xp)
          });
        }
      }
    });
  }

  // Rewarded keys (always sync with completed records too)
  const rewardSet = new Set();
  if (Array.isArray(raw.rewardedKeys)) {
    raw.rewardedKeys.forEach((k) => {
      if (typeof k === 'string') rewardSet.add(k);
    });
  }
  base.completedSkills.forEach((id) => rewardSet.add(`skill:${id}`));
  base.completedMissions.forEach((m) => rewardSet.add(`mission:${m.missionId}:${m.cycleKey}`));
  base.rewardedKeys = Array.from(rewardSet);

  // Achievements
  if (raw.achievements && typeof raw.achievements === 'object') {
    Object.entries(raw.achievements).forEach(([id, ts]) => {
      if (ACHIEVEMENT_MAP[id] && typeof ts === 'string') {
        base.achievements[id] = ts;
      }
    });
  }

  // Streak
  const longest = Math.max(0, Math.floor(Number(raw.streak?.longest) || 0));
  const current = Math.max(0, Math.floor(Number(raw.streak?.current) || 0));
  const lastActiveDate = typeof raw.streak?.lastActiveDate === 'string' ? raw.streak.lastActiveDate : null;
  base.streak = {
    current,
    longest: Math.max(longest, current),
    lastActiveDate
  };

  // Activity (capped at 40 latest entries)
  if (Array.isArray(raw.activity)) {
    base.activity = raw.activity
      .filter((item) => item && typeof item.title === 'string' && typeof item.type === 'string')
      .slice(0, 40);
  }

  // Settings
  base.settings = {
    soundEnabled: raw.settings?.soundEnabled !== undefined ? Boolean(raw.settings.soundEnabled) : true,
    sidebarCollapsed: Boolean(raw.settings?.sidebarCollapsed)
  };

  // Lesson Progress (validate keys against SKILL_MAP)
  if (raw.lessonProgress && typeof raw.lessonProgress === 'object' && !Array.isArray(raw.lessonProgress)) {
    Object.entries(raw.lessonProgress).forEach(([id, entry]) => {
      if (!SKILL_MAP[id] || !entry || typeof entry !== 'object') return;
      const draft = entry.draft && typeof entry.draft === 'object'
        ? {
            html: typeof entry.draft.html === 'string' ? entry.draft.html : '',
            css: typeof entry.draft.css === 'string' ? entry.draft.css : '',
            js: typeof entry.draft.js === 'string' ? entry.draft.js : ''
          }
        : null;
      base.lessonProgress[id] = {
        practicePassed: Boolean(entry.practicePassed),
        quizPassed: Boolean(entry.quizPassed),
        bestQuizScore: Math.max(0, Math.min(100, Number(entry.bestQuizScore) || 0)),
        completedAt: typeof entry.completedAt === 'string' ? entry.completedAt : null,
        draft
      };
    });
  }

  return base;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    return validateAndNormalizeState(parsed);
  } catch (err) {
    console.warn('SkillTree: Could not load saved data, falling back to defaults.', err);
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (err) {
    console.warn('SkillTree: Could not save data to localStorage.', err);
    showToast('error', 'Storage Warning', 'Could not save progress to browser storage.');
    return false;
  }
}

function getStorageSizeLabel() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || '';
    const bytes = new Blob([raw]).size;
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(2)} KB`;
  } catch {
    return '0 KB';
  }
}

/* --------------------------------------------------------------------------
   6. Runtime Application State & UI Selectors
   -------------------------------------------------------------------------- */

let state = loadState();
let ui = {
  activeView: 'dashboard',
  pathFilter: 'all',
  lessonFilter: 'all',
  activeLessonId: 'html-basics',
  activeLessonTab: 'learn',
  activeEditorLang: 'html',
  quizSelections: {},
  quizSubmitted: false,
  missionCategory: 'all',
  missionStatus: 'all',
  confirmCallback: null,
  lastFocusedElement: null
};

const DOM = {};

function cacheDom() {
  DOM.onboardingOverlay = document.getElementById('onboarding-overlay');
  DOM.onboardingForm = document.getElementById('onboarding-form');
  DOM.onboardingNameInput = document.getElementById('onboarding-name-input');
  DOM.onboardingNameError = document.getElementById('onboarding-name-error');
  DOM.onboardingAvatar = document.getElementById('onboarding-avatar');
  DOM.onboardingPreviewName = document.getElementById('onboarding-preview-name');

  DOM.sidebar = document.getElementById('sidebar');
  DOM.sidebarBackdrop = document.getElementById('sidebar-backdrop');
  DOM.sidebarCollapseBtn = document.getElementById('sidebar-collapse-btn');
  DOM.mobileMenuBtn = document.getElementById('mobile-menu-btn');
  DOM.sidebarAvatar = document.getElementById('sidebar-avatar');
  DOM.sidebarUserName = document.getElementById('sidebar-user-name');
  DOM.sidebarUserLevel = document.getElementById('sidebar-user-level');

  DOM.navSkillsBadge = document.getElementById('nav-skills-badge');
  DOM.navLessonsBadge = document.getElementById('nav-lessons-badge');
  DOM.navMissionsBadge = document.getElementById('nav-missions-badge');
  DOM.navAchievementsBadge = document.getElementById('nav-achievements-badge');

  DOM.pageTitle = document.getElementById('page-title');
  DOM.pageSubtitle = document.getElementById('page-subtitle');
  DOM.topbarStreak = document.getElementById('topbar-streak');
  DOM.topbarXp = document.getElementById('topbar-xp');
  DOM.topbarLevel = document.getElementById('topbar-level');

  // Dashboard
  DOM.dashboardDate = document.getElementById('dashboard-date');
  DOM.dashboardGreeting = document.getElementById('dashboard-greeting');
  DOM.dashboardMotivation = document.getElementById('dashboard-motivation');
  DOM.heroLevelRingProgress = document.getElementById('hero-level-ring-progress');
  DOM.heroLevelNumber = document.getElementById('hero-level-number');
  DOM.heroRankTitle = document.getElementById('hero-rank-title');
  DOM.statTotalXp = document.getElementById('stat-total-xp');
  DOM.statLevel = document.getElementById('stat-level');
  DOM.statRankMeta = document.getElementById('stat-rank-meta');
  DOM.statMissions = document.getElementById('stat-missions');
  DOM.statMissionsMeta = document.getElementById('stat-missions-meta');
  DOM.statStreak = document.getElementById('stat-streak');
  DOM.statStreakMeta = document.getElementById('stat-streak-meta');
  DOM.xpCardSubtitle = document.getElementById('xp-card-subtitle');
  DOM.xpCurrentLevelVal = document.getElementById('xp-current-level-val');
  DOM.xpNextLevelVal = document.getElementById('xp-next-level-val');
  DOM.dashboardXpProgressbar = document.getElementById('dashboard-xp-progressbar');
  DOM.dashboardXpFill = document.getElementById('dashboard-xp-fill');
  DOM.xpFooterLeft = document.getElementById('xp-footer-left');
  DOM.xpFooterPct = document.getElementById('xp-footer-pct');
  DOM.xpFooterRight = document.getElementById('xp-footer-right');
  DOM.continuePathBadge = document.getElementById('continue-path-badge');
  DOM.continuePathName = document.getElementById('continue-path-name');
  DOM.continuePathCount = document.getElementById('continue-path-count');
  DOM.continuePathFill = document.getElementById('continue-path-fill');
  DOM.continueNextSkill = document.getElementById('continue-next-skill');
  DOM.continueNextMission = document.getElementById('continue-next-mission');
  DOM.activityCountBadge = document.getElementById('activity-count-badge');
  DOM.recentActivityList = document.getElementById('recent-activity-list');

  // Skill Tree
  DOM.skillCategoryProgress = document.getElementById('skill-category-progress');
  DOM.skillTreeCanvas = document.getElementById('skill-tree-canvas');
  DOM.skillTreeLinks = document.getElementById('skill-tree-links');
  DOM.skillTreePaths = document.getElementById('skill-tree-paths');

  // Lessons Catalog
  DOM.lessonsOverviewBadge = document.getElementById('lessons-overview-badge');
  DOM.lessonsOverviewPct = document.getElementById('lessons-overview-pct');
  DOM.lessonsOverviewFill = document.getElementById('lessons-overview-fill');
  DOM.lessonsContinueBtn = document.getElementById('lessons-continue-btn');
  DOM.lessonsPathList = document.getElementById('lessons-path-list');

  // Interactive Lesson Workspace
  DOM.lessonStepProgress = document.getElementById('lesson-step-progress');
  DOM.lessonHeroBadges = document.getElementById('lesson-hero-badges');
  DOM.lessonTitle = document.getElementById('lesson-title');
  DOM.lessonSummary = document.getElementById('lesson-summary');
  DOM.lessonProgressLabel = document.getElementById('lesson-progress-label');
  DOM.lessonProgressFill = document.getElementById('lesson-progress-fill');
  DOM.lessonTabPracticeStatus = document.getElementById('lesson-tab-practice-status');
  DOM.lessonTabQuizStatus = document.getElementById('lesson-tab-quiz-status');
  DOM.lessonConceptsGrid = document.getElementById('lesson-concepts-grid');
  DOM.lessonExamplesList = document.getElementById('lesson-examples-list');
  DOM.lessonMistakesList = document.getElementById('lesson-mistakes-list');
  DOM.challengeTitle = document.getElementById('challenge-title');
  DOM.challengeInstructions = document.getElementById('challenge-instructions');
  DOM.challengeStatusBadge = document.getElementById('challenge-status-badge');
  DOM.challengeHintText = document.getElementById('challenge-hint-text');
  DOM.editorHtml = document.getElementById('editor-html');
  DOM.editorCss = document.getElementById('editor-css');
  DOM.editorJs = document.getElementById('editor-js');
  DOM.playgroundResetBtn = document.getElementById('playground-reset-btn');
  DOM.playgroundRunBtn = document.getElementById('playground-run-btn');
  DOM.playgroundPreview = document.getElementById('playground-preview');
  DOM.playgroundClearConsoleBtn = document.getElementById('playground-clear-console-btn');
  DOM.consoleCount = document.getElementById('console-count');
  DOM.consoleOutput = document.getElementById('console-output');
  DOM.challengeSubmitBtn = document.getElementById('challenge-submit-btn');
  DOM.challengeFeedback = document.getElementById('challenge-feedback');
  DOM.quizStatusBadge = document.getElementById('quiz-status-badge');
  DOM.lessonQuizList = document.getElementById('lesson-quiz-list');
  DOM.quizScoreSummary = document.getElementById('quiz-score-summary');
  DOM.quizRetryBtn = document.getElementById('quiz-retry-btn');
  DOM.quizSubmitBtn = document.getElementById('quiz-submit-btn');
  DOM.lessonPrevBtn = document.getElementById('lesson-prev-btn');
  DOM.lessonNextBtn = document.getElementById('lesson-next-btn');
  DOM.lessonCompletionBanner = document.getElementById('lesson-completion-banner');

  // Missions
  DOM.missionsSummary = document.getElementById('missions-summary');
  DOM.missionStatusFilter = document.getElementById('mission-status-filter');
  DOM.missionsCycleBanner = document.getElementById('missions-cycle-banner');
  DOM.missionsGrid = document.getElementById('missions-grid');

  // Achievements
  DOM.achOverviewBadge = document.getElementById('ach-overview-badge');
  DOM.achOverviewPct = document.getElementById('ach-overview-pct');
  DOM.achOverviewFill = document.getElementById('ach-overview-fill');
  DOM.achievementsGrid = document.getElementById('achievements-grid');

  // Profile
  DOM.profileAvatar = document.getElementById('profile-avatar');
  DOM.profileDisplayName = document.getElementById('profile-display-name');
  DOM.profileLevelBadge = document.getElementById('profile-level-badge');
  DOM.profileRankSubtitle = document.getElementById('profile-rank-subtitle');
  DOM.profileDates = document.getElementById('profile-dates');
  DOM.profileNameForm = document.getElementById('profile-name-form');
  DOM.profileNameInput = document.getElementById('profile-name-input');
  DOM.profileNameError = document.getElementById('profile-name-error');
  DOM.profileStatsGrid = document.getElementById('profile-stats-grid');
  DOM.profilePathMastery = document.getElementById('profile-path-mastery');
  DOM.profileDetailStats = document.getElementById('profile-detail-stats');

  // Settings
  DOM.settingsNameForm = document.getElementById('settings-name-form');
  DOM.settingsNameInput = document.getElementById('settings-name-input');
  DOM.settingsNameError = document.getElementById('settings-name-error');
  DOM.settingsSoundToggle = document.getElementById('settings-sound-toggle');
  DOM.settingsTestSoundBtn = document.getElementById('settings-test-sound-btn');
  DOM.settingsStorageSize = document.getElementById('settings-storage-size');
  DOM.restoreDefaultsBtn = document.getElementById('restore-defaults-btn');
  DOM.resetProgressBtn = document.getElementById('reset-progress-btn');

  // Modals
  DOM.detailModalOverlay = document.getElementById('detail-modal-overlay');
  DOM.detailModalBadges = document.getElementById('detail-modal-badges');
  DOM.detailModalBody = document.getElementById('detail-modal-body');
  DOM.detailModalFooter = document.getElementById('detail-modal-footer');
  DOM.detailModalClose = document.getElementById('detail-modal-close');

  DOM.confirmModalOverlay = document.getElementById('confirm-modal-overlay');
  DOM.confirmModalIcon = document.getElementById('confirm-modal-icon');
  DOM.confirmModalTitle = document.getElementById('confirm-modal-title');
  DOM.confirmModalMessage = document.getElementById('confirm-modal-message');
  DOM.confirmModalClose = document.getElementById('confirm-modal-close');
  DOM.confirmModalCancel = document.getElementById('confirm-modal-cancel');
  DOM.confirmModalAccept = document.getElementById('confirm-modal-accept');

  DOM.levelupOverlay = document.getElementById('levelup-overlay');
  DOM.levelupTitle = document.getElementById('levelup-title');
  DOM.levelupRank = document.getElementById('levelup-rank');
  DOM.levelupDesc = document.getElementById('levelup-desc');
  DOM.levelupCloseBtn = document.getElementById('levelup-close-btn');

  DOM.toastContainer = document.getElementById('toast-container');
}

function hydrateStaticIcons() {
  const onboardingLogo = document.getElementById('onboarding-logo');
  const sidebarLogo = document.getElementById('sidebar-logo');
  if (onboardingLogo) onboardingLogo.innerHTML = ICONS.logo;
  if (sidebarLogo) sidebarLogo.innerHTML = ICONS.logo;

  document.querySelectorAll('[data-icon]').forEach((el) => {
    const iconName = el.getAttribute('data-icon');
    el.innerHTML = getIcon(iconName);
  });
}

/* --------------------------------------------------------------------------
   7. Progression Logic: Skills, Missions, Streak, XP, Achievements
   -------------------------------------------------------------------------- */

function getSkillStatus(skillId) {
  const skill = SKILL_MAP[skillId];
  if (!skill) return 'locked';
  if (state.completedSkills.includes(skillId)) return 'completed';
  const prereqsMet = skill.prerequisites.every((pid) => state.completedSkills.includes(pid));
  return prereqsMet ? 'available' : 'locked';
}

function getMissingPrerequisites(skillId) {
  const skill = SKILL_MAP[skillId];
  if (!skill) return [];
  return skill.prerequisites.filter((pid) => !state.completedSkills.includes(pid));
}

function getDownstreamSkills(skillId) {
  return SKILLS.filter((s) => s.prerequisites.includes(skillId));
}

function isMissionCompletedInCurrentCycle(mission) {
  const cycleKey = getMissionCycleKey(mission);
  return state.completedMissions.some(
    (entry) => entry.missionId === mission.id && entry.cycleKey === cycleKey
  );
}

function getMissionCompletionRecord(mission) {
  const cycleKey = getMissionCycleKey(mission);
  return state.completedMissions.find(
    (entry) => entry.missionId === mission.id && entry.cycleKey === cycleKey
  ) || null;
}

function getEffectiveStreak() {
  const today = getLocalDateKey();
  const yesterday = getYesterdayKey();
  const last = state.streak.lastActiveDate;
  if (!last) return 0;
  if (last === today || last === yesterday) return state.streak.current;
  return 0;
}

function recordLearningActivityForStreak() {
  const today = getLocalDateKey();
  const yesterday = getYesterdayKey();
  const last = state.streak.lastActiveDate;

  if (last === today) {
    // Already counted today
    return;
  }

  if (last === yesterday) {
    state.streak.current += 1;
  } else {
    state.streak.current = 1;
  }

  state.streak.lastActiveDate = today;
  if (state.streak.current > state.streak.longest) {
    state.streak.longest = state.streak.current;
  }
}

function pushActivity({ type, title, xp = 0 }) {
  state.activity.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type, // 'skill' | 'mission' | 'achievement' | 'level'
    title,
    xp,
    timestamp: new Date().toISOString()
  });
  if (state.activity.length > 40) {
    state.activity = state.activity.slice(0, 40);
  }
}

function computeStats() {
  const levelInfo = calculateLevelInfo(state.xp);
  const completedMissionsCount = state.completedMissions.length;
  const activeCycleMissionsDone = MISSIONS.filter((m) => isMissionCompletedInCurrentCycle(m)).length;
  const completedProjectsCount = state.completedMissions.filter(
    (entry) => MISSION_MAP[entry.missionId]?.isProject
  ).length;
  const currentStreak = getEffectiveStreak();
  const longestStreak = Math.max(state.streak.longest, currentStreak);
  const unlockedSkillsCount = state.completedSkills.length;
  const unlockedAchievementsCount = Object.keys(state.achievements).length;

  return {
    ...levelInfo,
    rank: getRankTitle(levelInfo.level),
    completedMissionsCount,
    activeCycleMissionsDone,
    completedProjectsCount,
    currentStreak,
    longestStreak,
    unlockedSkillsCount,
    unlockedAchievementsCount
  };
}

function awardXp(amount, rewardKey) {
  if (!rewardKey || state.rewardedKeys.includes(rewardKey)) {
    return { awarded: false, leveledUp: false, newLevel: state.level };
  }
  const previousLevel = calculateLevelInfo(state.xp).level;
  state.rewardedKeys.push(rewardKey);
  state.xp += Math.max(0, Math.floor(amount));
  const newLevelInfo = calculateLevelInfo(state.xp);
  state.level = newLevelInfo.level;

  const leveledUp = newLevelInfo.level > previousLevel;
  if (leveledUp) {
    pushActivity({
      type: 'level',
      title: `Reached Level ${newLevelInfo.level} · ${getRankTitle(newLevelInfo.level)}`,
      xp: 0
    });
  }

  return { awarded: true, leveledUp, previousLevel, newLevel: newLevelInfo.level };
}

function checkAndUnlockAchievements() {
  const stats = computeStats();
  const newlyUnlocked = [];

  ACHIEVEMENTS.forEach((ach) => {
    if (state.achievements[ach.id]) return;
    if (ach.getProgress(stats) >= ach.target) {
      const now = new Date().toISOString();
      state.achievements[ach.id] = now;
      newlyUnlocked.push(ach);
      pushActivity({
        type: 'achievement',
        title: `Unlocked achievement: ${ach.title}`,
        xp: 0
      });
    }
  });

  if (newlyUnlocked.length > 0) {
    SoundEngine.playAchievement();
    newlyUnlocked.forEach((ach, idx) => {
      setTimeout(() => {
        showToast('achievement', 'Achievement Unlocked!', ach.title);
      }, idx * 250 + 180);
    });
  }
}

function completeSkill(skillId) {
  const skill = SKILL_MAP[skillId];
  if (!skill) return false;

  const status = getSkillStatus(skillId);
  if (status === 'locked') {
    SoundEngine.playLocked();
    const missing = getMissingPrerequisites(skillId).map((id) => SKILL_MAP[id]?.title || id);
    showToast('error', 'Skill Locked', `Complete first: ${missing.join(', ')}`);
    return false;
  }

  if (status === 'completed') {
    showToast('info', 'Already Completed', `${skill.title} XP has already been awarded.`);
    return false;
  }

  const rewardKey = `skill:${skillId}`;
  if (state.rewardedKeys.includes(rewardKey)) {
    showToast('info', 'Already Rewarded', 'Duplicate XP rewards are disabled.');
    return false;
  }

  state.completedSkills.push(skillId);
  state.skillCompletedAt[skillId] = new Date().toISOString();
  recordLearningActivityForStreak();

  const xpResult = awardXp(skill.xp, rewardKey);
  pushActivity({
    type: 'skill',
    title: `Completed skill: ${skill.title}`,
    xp: xpResult.awarded ? skill.xp : 0
  });

  checkAndUnlockAchievements();
  saveState();
  renderAll();

  if (xpResult.leveledUp) {
    SoundEngine.playLevelUp();
    showLevelUpModal(xpResult.newLevel);
  } else {
    SoundEngine.playSkillUnlock();
  }

  // Highlight newly unlocked downstream skills
  const unlockedNow = getDownstreamSkills(skillId).filter((s) => getSkillStatus(s.id) === 'available');
  const unlockNote = unlockedNow.length > 0
    ? ` · Unlocked ${unlockedNow.length} new skill${unlockedNow.length > 1 ? 's' : ''}!`
    : '';
  showToast('xp', `+${skill.xp} XP Earned`, `${skill.title} completed${unlockNote}`);
  return true;
}

function completeMission(missionId) {
  const mission = MISSION_MAP[missionId];
  if (!mission) return false;

  const cycleKey = getMissionCycleKey(mission);
  const rewardKey = `mission:${missionId}:${cycleKey}`;

  if (isMissionCompletedInCurrentCycle(mission) || state.rewardedKeys.includes(rewardKey)) {
    showToast('info', 'Mission Already Completed', 'XP can only be earned once per mission cycle.');
    return false;
  }

  state.completedMissions.push({
    missionId,
    cycleKey,
    completedAt: new Date().toISOString(),
    xpAwarded: mission.xp
  });

  recordLearningActivityForStreak();

  const xpResult = awardXp(mission.xp, rewardKey);
  pushActivity({
    type: 'mission',
    title: `Completed mission: ${mission.title}`,
    xp: xpResult.awarded ? mission.xp : 0
  });

  checkAndUnlockAchievements();
  saveState();
  renderAll();

  if (xpResult.leveledUp) {
    SoundEngine.playLevelUp();
    showLevelUpModal(xpResult.newLevel);
  } else {
    SoundEngine.playXp();
  }

  showToast('xp', `+${mission.xp} XP Earned`, `${mission.title} completed`);
  return true;
}

function updateDisplayName(rawName, errorEl) {
  const cleaned = String(rawName || '').trim().replace(/\s+/g, ' ');
  if (cleaned.length < 2) {
    if (errorEl) {
      errorEl.textContent = 'Please enter at least 2 characters.';
      errorEl.classList.remove('hidden');
    }
    return false;
  }
  if (cleaned.length > 24) {
    if (errorEl) {
      errorEl.textContent = 'Display name must be 24 characters or fewer.';
      errorEl.classList.remove('hidden');
    }
    return false;
  }
  if (errorEl) errorEl.classList.add('hidden');
  state.profile.name = cleaned;
  saveState();
  renderAll();
  return true;
}

/* --------------------------------------------------------------------------
   8. Rendering Functions
   -------------------------------------------------------------------------- */

function renderAll() {
  const stats = computeStats();
  renderChrome(stats);
  renderDashboard(stats);
  renderSkillTree();
  renderLessonsCatalog();
  if (ui.activeView === 'lesson') {
    renderActiveLessonChrome();
  }
  renderMissions();
  renderAchievements(stats);
  renderProfile(stats);
  renderSettings();
}

function renderChrome(stats) {
  const name = state.profile.name;
  const initials = getInitials(name);

  // Sidebar collapse state
  document.body.classList.toggle('sidebar-collapsed', Boolean(state.settings.sidebarCollapsed));
  if (DOM.sidebarCollapseBtn) {
    const isCollapsed = Boolean(state.settings.sidebarCollapsed);
    DOM.sidebarCollapseBtn.innerHTML = getIcon(isCollapsed ? 'panel-left-open' : 'panel-left-close');
    DOM.sidebarCollapseBtn.setAttribute('aria-label', isCollapsed ? 'Expand sidebar' : 'Collapse sidebar');
    DOM.sidebarCollapseBtn.setAttribute('aria-expanded', String(!isCollapsed));
    DOM.sidebarCollapseBtn.title = isCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
  }

  // Sidebar user summary
  DOM.sidebarAvatar.textContent = initials;
  DOM.sidebarUserName.textContent = name;
  DOM.sidebarUserLevel.textContent = `Level ${stats.level} · ${stats.totalXp} XP`;

  // Sidebar badges
  DOM.navSkillsBadge.textContent = `${stats.unlockedSkillsCount}/${SKILLS.length}`;
  if (DOM.navLessonsBadge) {
    DOM.navLessonsBadge.textContent = `${getCompletedLessonsCount()}/${SKILLS.length}`;
  }
  DOM.navMissionsBadge.textContent = String(MISSIONS.length - stats.activeCycleMissionsDone);
  DOM.navAchievementsBadge.textContent = `${stats.unlockedAchievementsCount}/${ACHIEVEMENTS.length}`;

  // Topbar live metrics
  DOM.topbarStreak.textContent = `${stats.currentStreak}d`;
  DOM.topbarXp.textContent = `${stats.totalXp} XP`;
  DOM.topbarLevel.textContent = `Lv ${stats.level}`;

  // Page header
  const meta = VIEW_META[ui.activeView] || VIEW_META.dashboard;
  DOM.pageTitle.textContent = meta.title;
  DOM.pageSubtitle.textContent = meta.subtitle;
}

function renderDashboard(stats) {
  const todayLabel = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  DOM.dashboardDate.textContent = todayLabel;
  DOM.dashboardGreeting.textContent = `${getGreeting()}, ${state.profile.name}`;

  const msgIdx = (stats.level + stats.completedMissionsCount + new Date().getDate()) % MOTIVATIONAL_MESSAGES.length;
  DOM.dashboardMotivation.textContent = MOTIVATIONAL_MESSAGES[msgIdx];

  // Hero Level Ring
  const ringOffset = LEVEL_RING_CIRCUMFERENCE * (1 - stats.progressPct / 100);
  DOM.heroLevelRingProgress.style.strokeDashoffset = String(ringOffset);
  DOM.heroLevelNumber.textContent = String(stats.level);
  DOM.heroRankTitle.textContent = stats.rank;

  // 4 Stat Cards
  DOM.statTotalXp.textContent = stats.totalXp.toLocaleString();
  DOM.statLevel.textContent = String(stats.level);
  DOM.statRankMeta.textContent = stats.rank;
  DOM.statMissions.textContent = String(stats.completedMissionsCount);
  DOM.statMissionsMeta.textContent = `${stats.activeCycleMissionsDone}/${MISSIONS.length} active cycle`;
  DOM.statStreak.textContent = `${stats.currentStreak} ${stats.currentStreak === 1 ? 'day' : 'days'}`;
  DOM.statStreakMeta.textContent = `Best: ${stats.longestStreak} ${stats.longestStreak === 1 ? 'day' : 'days'}`;

  // XP Progress Bar
  DOM.xpCardSubtitle.textContent = `${stats.xpToNext} XP remaining to reach Level ${stats.level + 1}`;
  DOM.xpCurrentLevelVal.textContent = String(stats.currentLevelXp);
  DOM.xpNextLevelVal.textContent = `${stats.nextLevelXp} XP`;
  DOM.dashboardXpProgressbar.setAttribute('aria-valuenow', String(stats.progressPct));
  DOM.dashboardXpFill.style.width = `${stats.progressPct}%`;
  DOM.xpFooterLeft.textContent = `Level ${stats.level} · ${stats.rank}`;
  DOM.xpFooterPct.textContent = `${stats.progressPct}%`;
  DOM.xpFooterRight.textContent = `Level ${stats.level + 1} · ${getRankTitle(stats.level + 1)}`;

  // Continue Learning: find first incomplete path
  let activePath = PATHS[0];
  for (const path of PATHS) {
    const pathSkills = SKILLS.filter((s) => s.path === path.id);
    const done = pathSkills.filter((s) => state.completedSkills.includes(s.id)).length;
    if (done < pathSkills.length) {
      activePath = path;
      break;
    }
  }
  const activePathSkills = SKILLS.filter((s) => s.path === activePath.id);
  const activePathDone = activePathSkills.filter((s) => state.completedSkills.includes(s.id)).length;
  const activePathPct = Math.round((activePathDone / activePathSkills.length) * 100);

  DOM.continuePathBadge.className = `badge ${activePath.badgeClass}`;
  DOM.continuePathBadge.textContent = activePath.name;
  DOM.continuePathName.textContent = activePath.description;
  DOM.continuePathCount.textContent = `${activePathDone} / ${activePathSkills.length} skills`;
  DOM.continuePathFill.className = `progress-fill ${activePath.barClass}`;
  DOM.continuePathFill.style.width = `${activePathPct}%`;

  // Recommended next available skill
  const nextSkill = SKILLS.find((s) => s.path === activePath.id && getSkillStatus(s.id) === 'available')
    || SKILLS.find((s) => getSkillStatus(s.id) === 'available');

  if (nextSkill) {
    DOM.continueNextSkill.innerHTML = `
      <div class="recommended-info">
        <span class="recommended-eyebrow">${getIcon('book-open')} Next Lesson</span>
        <div class="recommended-title">${escapeHtml(nextSkill.title)}</div>
        <div class="recommended-desc">${escapeHtml(nextSkill.description)}</div>
        <div class="recommended-meta">
          <span class="badge ${PATH_MAP[nextSkill.path].badgeClass}">${escapeHtml(PATH_MAP[nextSkill.path].shortName)}</span>
          <span class="badge badge-cyan mono">+${nextSkill.xp} XP</span>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-sm" data-open-lesson="${escapeHtml(nextSkill.id)}">
        <span>Start Lesson</span>
        <span class="btn-icon">${getIcon('arrow-right')}</span>
      </button>
    `;
  } else {
    DOM.continueNextSkill.innerHTML = `
      <div class="recommended-info">
        <span class="recommended-eyebrow">${getIcon('check-circle')} Skill Tree Mastered</span>
        <div class="recommended-title">All 29 skills completed!</div>
        <div class="recommended-desc">Incredible work—keep sharpening your skills with daily and weekly missions.</div>
      </div>
    `;
  }

  // Recommended next pending mission
  const nextMission = MISSIONS.find((m) => !isMissionCompletedInCurrentCycle(m) && m.category === 'daily')
    || MISSIONS.find((m) => !isMissionCompletedInCurrentCycle(m));

  if (nextMission) {
    const diffBadge = getDifficultyBadgeClass(nextMission.difficulty);
    DOM.continueNextMission.innerHTML = `
      <div class="recommended-info">
        <span class="recommended-eyebrow">${getIcon('target')} Recommended Mission</span>
        <div class="recommended-title">${escapeHtml(nextMission.title)}</div>
        <div class="recommended-desc">${escapeHtml(nextMission.description)}</div>
        <div class="recommended-meta">
          <span class="badge ${diffBadge}">${escapeHtml(nextMission.difficulty)}</span>
          <span class="badge badge-neutral">${capitalize(nextMission.category)}</span>
          <span class="badge badge-purple mono">+${nextMission.xp} XP</span>
        </div>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" data-open-mission="${escapeHtml(nextMission.id)}">
        <span>View</span>
      </button>
    `;
  } else {
    DOM.continueNextMission.innerHTML = `
      <div class="recommended-info">
        <span class="recommended-eyebrow">${getIcon('trophy')} All Caught Up</span>
        <div class="recommended-title">All missions in this cycle completed!</div>
        <div class="recommended-desc">Daily missions reset in ${getTimeUntilNextDay()}.</div>
      </div>
    `;
  }

  // Recent Activity
  DOM.activityCountBadge.textContent = `${state.activity.length} ${state.activity.length === 1 ? 'entry' : 'entries'}`;
  if (state.activity.length === 0) {
    DOM.recentActivityList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">${getIcon('activity')}</div>
        <div class="empty-state-title">No activity yet</div>
        <div class="empty-state-text">Complete your first skill or mission to start recording your developer journey.</div>
      </div>
    `;
  } else {
    DOM.recentActivityList.innerHTML = state.activity.slice(0, 8).map((item) => {
      const iconMeta = getActivityIconMeta(item.type);
      return `
        <div class="activity-item">
          <div class="activity-icon ${iconMeta.cls}">${getIcon(iconMeta.icon)}</div>
          <div class="activity-content">
            <div class="activity-title">${escapeHtml(item.title)}</div>
            <div class="activity-time">${escapeHtml(formatRelativeTime(item.timestamp))}</div>
          </div>
          ${item.xp > 0 ? `<span class="activity-xp">+${item.xp} XP</span>` : ''}
        </div>
      `;
    }).join('');
  }
}

function getActivityIconMeta(type) {
  switch (type) {
    case 'skill': return { icon: 'git-branch', cls: 'stat-icon-cyan' };
    case 'mission': return { icon: 'target', cls: 'stat-icon-blue' };
    case 'achievement': return { icon: 'trophy', cls: 'stat-icon-purple' };
    case 'level': return { icon: 'award', cls: 'stat-icon-amber' };
    default: return { icon: 'sparkles', cls: 'stat-icon-emerald' };
  }
}

function renderSkillTree() {
  // Category Progress Cards (4 paths + Overall)
  const totalDone = state.completedSkills.length;
  const totalPct = Math.round((totalDone / SKILLS.length) * 100);
  const progressCards = PATHS.map((path) => {
    const list = SKILLS.filter((s) => s.path === path.id);
    const done = list.filter((s) => state.completedSkills.includes(s.id)).length;
    const pct = Math.round((done / list.length) * 100);
    return `
      <div class="card cat-progress-card">
        <div class="cat-progress-top">
          <span class="cat-progress-name">${escapeHtml(path.shortName)}</span>
          <span class="cat-progress-count">${done}/${list.length}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${path.barClass}" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  });
  progressCards.push(`
    <div class="card cat-progress-card">
      <div class="cat-progress-top">
        <span class="cat-progress-name">Overall</span>
        <span class="cat-progress-count">${totalDone}/${SKILLS.length} (${totalPct}%)</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill progress-fill-xp" style="width: ${totalPct}%"></div>
      </div>
    </div>
  `);
  DOM.skillCategoryProgress.innerHTML = progressCards.join('');

  // Render visible path swimlanes
  const visiblePaths = ui.pathFilter === 'all'
    ? PATHS
    : PATHS.filter((p) => p.id === ui.pathFilter);

  DOM.skillTreePaths.innerHTML = visiblePaths.map((path) => {
    const pathSkills = SKILLS.filter((s) => s.path === path.id);
    const doneCount = pathSkills.filter((s) => state.completedSkills.includes(s.id)).length;
    const maxTier = Math.max(...pathSkills.map((s) => s.tier));

    const tierColumns = [];
    for (let t = 0; t <= maxTier; t++) {
      const tierSkills = pathSkills.filter((s) => s.tier === t);
      if (tierSkills.length === 0) continue;
      const nodesHtml = tierSkills.map((skill) => {
        const status = getSkillStatus(skill.id);
        const statusIcon = status === 'completed' ? 'check' : status === 'available' ? 'unlock' : 'lock';
        const statusLabel = status === 'completed' ? 'Completed' : status === 'available' ? 'Available' : 'Locked';
        const crossPathPrereqs = skill.prerequisites.filter((pid) => SKILL_MAP[pid]?.path !== skill.path);
        const crossHint = crossPathPrereqs.length > 0 && status === 'locked'
          ? `<span>Req: ${escapeHtml(PATH_MAP[SKILL_MAP[crossPathPrereqs[0]].path].shortName)}</span>`
          : '';
        return `
          <button
            type="button"
            class="skill-node ${status}"
            data-skill-id="${escapeHtml(skill.id)}"
            data-open-skill="${escapeHtml(skill.id)}"
            aria-label="${escapeHtml(skill.title)}, ${statusLabel}, ${skill.xp} XP"
            title="${escapeHtml(skill.title)} — ${statusLabel} (${skill.xp} XP)"
          >
            <div class="skill-node-top">
              <span class="skill-node-icon">${getIcon(statusIcon)}</span>
              <span class="skill-node-xp">+${skill.xp} XP</span>
            </div>
            <div class="skill-node-title">${escapeHtml(skill.title)}</div>
            <div class="skill-node-footer">
              <span>${statusLabel}</span>
              ${crossHint}
            </div>
          </button>
        `;
      }).join('');
      tierColumns.push(`<div class="tree-tier-col">${nodesHtml}</div>`);
    }

    return `
      <section class="tree-path-section" data-path="${escapeHtml(path.id)}">
        <div class="tree-path-header">
          <div class="tree-path-title-wrap">
            <span class="tree-path-dot" style="background: ${path.color}"></span>
            <h3 class="tree-path-title">${escapeHtml(path.name)}</h3>
            <span class="tree-path-desc">${escapeHtml(path.description)}</span>
          </div>
          <span class="tree-path-stat">${doneCount} / ${pathSkills.length} completed</span>
        </div>
        <div class="tree-tiers">
          ${tierColumns.join('')}
        </div>
      </section>
    `;
  }).join('');

  // Draw SVG connecting lines after layout settles
  requestAnimationFrame(drawSkillTreeLinks);
}

function drawSkillTreeLinks() {
  if (ui.activeView !== 'skill-tree') return;
  const svg = DOM.skillTreeLinks;
  const canvas = DOM.skillTreeCanvas;
  if (!svg || !canvas) return;

  const canvasRect = canvas.getBoundingClientRect();
  if (canvasRect.width === 0 || canvasRect.height === 0) return;

  const nodeEls = new Map();
  canvas.querySelectorAll('.skill-node[data-skill-id]').forEach((el) => {
    nodeEls.set(el.getAttribute('data-skill-id'), el);
  });

  const pathsMarkup = [];
  SKILLS.forEach((skill) => {
    const targetEl = nodeEls.get(skill.id);
    if (!targetEl) return;
    const targetRect = targetEl.getBoundingClientRect();
    const targetStatus = getSkillStatus(skill.id);

    skill.prerequisites.forEach((prereqId) => {
      const prereqSkill = SKILL_MAP[prereqId];
      // Draw same-path connectors cleanly so cross-lane lines don't cut across cards
      if (!prereqSkill || prereqSkill.path !== skill.path) return;
      const sourceEl = nodeEls.get(prereqId);
      if (!sourceEl) return;

      const sourceRect = sourceEl.getBoundingClientRect();
      const x1 = sourceRect.right - canvasRect.left;
      const y1 = sourceRect.top + sourceRect.height / 2 - canvasRect.top;
      const x2 = targetRect.left - canvasRect.left;
      const y2 = targetRect.top + targetRect.height / 2 - canvasRect.top;
      const dx = Math.max(24, (x2 - x1) * 0.52);

      const sourceDone = state.completedSkills.includes(prereqId);
      let linkClass = 'tree-link-locked';
      if (sourceDone && targetStatus === 'completed') {
        linkClass = 'tree-link-completed';
      } else if (sourceDone) {
        linkClass = 'tree-link-available';
      }

      // If connector skips an intermediate tier column, arc cleanly above the cards
      if (skill.tier - prereqSkill.tier > 1) {
        const laneSection = sourceEl.closest('.tree-tiers');
        const laneTop = laneSection ? laneSection.getBoundingClientRect().top - canvasRect.top : Math.min(y1, y2) - 40;
        const arcY = laneTop - 6;
        const sx = sourceRect.left + sourceRect.width / 2 - canvasRect.left;
        const sy = sourceRect.top - canvasRect.top;
        const tx = targetRect.left + targetRect.width / 2 - canvasRect.left;
        const ty = targetRect.top - canvasRect.top;
        pathsMarkup.push(
          `<path class="tree-link ${linkClass}" d="M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${sx.toFixed(1)} ${arcY.toFixed(1)}, ${tx.toFixed(1)} ${arcY.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}"></path>`
        );
      } else {
        pathsMarkup.push(
          `<path class="tree-link ${linkClass}" d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}"></path>`
        );
      }
    });
  });

  const w = Math.ceil(canvas.scrollWidth);
  const h = Math.ceil(canvas.scrollHeight);
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('width', String(w));
  svg.setAttribute('height', String(h));
  svg.style.width = `${w}px`;
  svg.style.height = `${h}px`;
  svg.innerHTML = pathsMarkup.join('');
}

function renderMissions() {
  const dailyList = MISSIONS.filter((m) => m.category === 'daily');
  const weeklyList = MISSIONS.filter((m) => m.category === 'weekly');
  const challengeList = MISSIONS.filter((m) => m.category === 'challenge');

  const dailyDone = dailyList.filter((m) => isMissionCompletedInCurrentCycle(m)).length;
  const weeklyDone = weeklyList.filter((m) => isMissionCompletedInCurrentCycle(m)).length;
  const challengeDone = challengeList.filter((m) => isMissionCompletedInCurrentCycle(m)).length;
  const totalCycleDone = dailyDone + weeklyDone + challengeDone;

  DOM.missionsSummary.innerHTML = `
    <div class="stat-card card">
      <div class="stat-icon stat-icon-cyan">${getIcon('calendar')}</div>
      <div class="stat-body">
        <span class="stat-label">Daily Missions</span>
        <span class="stat-value">${dailyDone}/${dailyList.length}</span>
        <span class="stat-meta">Resets in ${getTimeUntilNextDay()}</span>
      </div>
    </div>
    <div class="stat-card card">
      <div class="stat-icon stat-icon-blue">${getIcon('clock')}</div>
      <div class="stat-body">
        <span class="stat-label">Weekly Missions</span>
        <span class="stat-value">${weeklyDone}/${weeklyList.length}</span>
        <span class="stat-meta">Cycle: ${getIsoWeekKey()}</span>
      </div>
    </div>
    <div class="stat-card card">
      <div class="stat-icon stat-icon-purple">${getIcon('layers')}</div>
      <div class="stat-body">
        <span class="stat-label">Challenges</span>
        <span class="stat-value">${challengeDone}/${challengeList.length}</span>
        <span class="stat-meta">One-time mastery</span>
      </div>
    </div>
    <div class="stat-card card">
      <div class="stat-icon stat-icon-emerald">${getIcon('check-circle')}</div>
      <div class="stat-body">
        <span class="stat-label">Current Cycle</span>
        <span class="stat-value">${totalCycleDone}/${MISSIONS.length}</span>
        <span class="stat-meta">${state.completedMissions.length} lifetime total</span>
      </div>
    </div>
  `;

  // Date cycle banner
  const todayFormatted = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  DOM.missionsCycleBanner.innerHTML = `
    <span class="cycle-banner-item">${getIcon('calendar')} <span><strong>Daily cycle:</strong> ${todayFormatted} (resets in ${getTimeUntilNextDay()})</span></span>
    <span class="cycle-banner-item">${getIcon('shield-check')} <span>XP is awarded strictly once per mission cycle.</span></span>
  `;

  // Filter missions
  const filtered = MISSIONS.filter((m) => {
    if (ui.missionCategory !== 'all' && m.category !== ui.missionCategory) return false;
    const completed = isMissionCompletedInCurrentCycle(m);
    if (ui.missionStatus === 'pending' && completed) return false;
    if (ui.missionStatus === 'completed' && !completed) return false;
    return true;
  });

  if (filtered.length === 0) {
    DOM.missionsGrid.innerHTML = `
      <div class="card" style="grid-column: 1 / -1;">
        <div class="empty-state">
          <div class="empty-state-icon">${getIcon('target')}</div>
          <div class="empty-state-title">No missions match this filter</div>
          <div class="empty-state-text">Try switching categories or status filters to see more missions.</div>
        </div>
      </div>
    `;
    return;
  }

  DOM.missionsGrid.innerHTML = filtered.map((m) => {
    const completed = isMissionCompletedInCurrentCycle(m);
    const record = getMissionCompletionRecord(m);
    const relatedSkill = SKILL_MAP[m.relatedSkillId];
    const diffClass = getDifficultyBadgeClass(m.difficulty);
    const catClass = m.category === 'daily' ? 'badge-cyan' : m.category === 'weekly' ? 'badge-blue' : 'badge-purple';

    return `
      <article class="card mission-card ${completed ? 'completed' : ''}">
        <div class="mission-card-top">
          <div class="mission-badges">
            <span class="badge ${catClass}">${capitalize(m.category)}</span>
            <span class="badge ${diffClass}">${escapeHtml(m.difficulty)}</span>
            ${m.isProject ? '<span class="badge badge-amber">Project</span>' : ''}
          </div>
          <span class="mission-xp-tag">${completed ? 'Earned ' : '+'}${m.xp} XP</span>
        </div>

        <div>
          <h3 class="mission-title">${escapeHtml(m.title)}</h3>
          <p class="mission-desc">${escapeHtml(m.description)}</p>
        </div>

        ${relatedSkill ? `
          <button type="button" class="mission-skill-link" data-open-skill="${escapeHtml(relatedSkill.id)}">
            ${getIcon('git-branch')}
            <span>Related skill: ${escapeHtml(relatedSkill.title)}</span>
          </button>
        ` : ''}

        <div class="mission-card-footer">
          <span class="mission-cycle-note">
            ${completed
              ? `Completed ${escapeHtml(formatDate(record?.completedAt))}`
              : m.category === 'daily' ? 'Daily availability' : m.category === 'weekly' ? 'Weekly availability' : 'One-time challenge'}
          </span>
          <div class="mission-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-open-mission="${escapeHtml(m.id)}">Details</button>
            ${completed
              ? `<button type="button" class="btn btn-success btn-sm" disabled>${getIcon('check')} <span>Completed</span></button>`
              : `<button type="button" class="btn btn-primary btn-sm" data-complete-mission="${escapeHtml(m.id)}">Complete</button>`
            }
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderAchievements(stats) {
  const unlockedCount = stats.unlockedAchievementsCount;
  const pct = Math.round((unlockedCount / ACHIEVEMENTS.length) * 100);

  DOM.achOverviewBadge.textContent = `${unlockedCount} / ${ACHIEVEMENTS.length} Unlocked`;
  DOM.achOverviewPct.textContent = `${pct}%`;
  DOM.achOverviewFill.style.width = `${pct}%`;

  DOM.achievementsGrid.innerHTML = ACHIEVEMENTS.map((ach) => {
    const unlockedAt = state.achievements[ach.id];
    const isUnlocked = Boolean(unlockedAt);
    const current = Math.min(ach.target, ach.getProgress(stats));
    const progressPct = Math.round((current / ach.target) * 100);

    return `
      <article class="card achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
        <div class="achievement-top">
          <div class="achievement-icon">${getIcon(ach.icon)}</div>
          <span class="badge ${isUnlocked ? 'badge-purple' : 'badge-neutral'}">
            ${isUnlocked ? 'Unlocked' : 'Locked'}
          </span>
        </div>
        <div>
          <h3 class="achievement-title">${escapeHtml(ach.title)}</h3>
          <p class="achievement-desc">${escapeHtml(ach.description)}</p>
        </div>
        ${isUnlocked
          ? `<div class="achievement-date">Unlocked on ${escapeHtml(formatDate(unlockedAt))}</div>`
          : `
            <div class="achievement-progress-wrap">
              <div class="progress-label-row" style="margin-bottom: 0;">
                <span>Progress</span>
                <span class="mono">${current} / ${ach.target} ${escapeHtml(ach.metricLabel)}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill progress-fill-purple" style="width: ${progressPct}%"></div>
              </div>
            </div>
          `
        }
      </article>
    `;
  }).join('');
}

function renderProfile(stats) {
  DOM.profileAvatar.textContent = getInitials(state.profile.name);
  DOM.profileDisplayName.textContent = state.profile.name;
  DOM.profileLevelBadge.textContent = `Level ${stats.level}`;
  DOM.profileRankSubtitle.textContent = stats.rank;
  DOM.profileDates.textContent = `Started ${formatDate(state.profile.createdAt) || 'today'} · Saved locally in this browser`;

  if (document.activeElement !== DOM.profileNameInput) {
    DOM.profileNameInput.value = state.profile.name;
  }

  DOM.profileStatsGrid.innerHTML = `
    <div class="stat-card card">
      <div class="stat-icon stat-icon-purple">${getIcon('zap')}</div>
      <div class="stat-body">
        <span class="stat-label">Total XP</span>
        <span class="stat-value">${stats.totalXp.toLocaleString()}</span>
        <span class="stat-meta">${stats.xpToNext} XP to Lv ${stats.level + 1}</span>
      </div>
    </div>
    <div class="stat-card card">
      <div class="stat-icon stat-icon-cyan">${getIcon('git-branch')}</div>
      <div class="stat-body">
        <span class="stat-label">Skills Completed</span>
        <span class="stat-value">${stats.unlockedSkillsCount}/${SKILLS.length}</span>
        <span class="stat-meta">${Math.round((stats.unlockedSkillsCount / SKILLS.length) * 100)}% mastery</span>
      </div>
    </div>
    <div class="stat-card card">
      <div class="stat-icon stat-icon-blue">${getIcon('target')}</div>
      <div class="stat-body">
        <span class="stat-label">Missions Done</span>
        <span class="stat-value">${stats.completedMissionsCount}</span>
        <span class="stat-meta">${stats.completedProjectsCount} project missions</span>
      </div>
    </div>
    <div class="stat-card card">
      <div class="stat-icon stat-icon-amber">${getIcon('flame')}</div>
      <div class="stat-body">
        <span class="stat-label">Learning Streak</span>
        <span class="stat-value">${stats.currentStreak}d</span>
        <span class="stat-meta">Longest: ${stats.longestStreak}d</span>
      </div>
    </div>
  `;

  DOM.profilePathMastery.innerHTML = PATHS.map((path) => {
    const list = SKILLS.filter((s) => s.path === path.id);
    const done = list.filter((s) => state.completedSkills.includes(s.id)).length;
    const pct = Math.round((done / list.length) * 100);
    return `
      <div class="mastery-row">
        <div class="progress-label-row" style="margin-bottom: 0;">
          <span style="font-weight: 600; color: var(--text-primary);">${escapeHtml(path.name)}</span>
          <span class="mono">${done}/${list.length} (${pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${path.barClass}" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');

  DOM.profileDetailStats.innerHTML = `
    <div class="detail-stat-row">
      <span class="detail-stat-label">Developer Level</span>
      <span class="detail-stat-value">Level ${stats.level} (${escapeHtml(stats.rank)})</span>
    </div>
    <div class="detail-stat-row">
      <span class="detail-stat-label">Lifetime XP Earned</span>
      <span class="detail-stat-value">${stats.totalXp.toLocaleString()} XP</span>
    </div>
    <div class="detail-stat-row">
      <span class="detail-stat-label">Achievements Unlocked</span>
      <span class="detail-stat-value">${stats.unlockedAchievementsCount} / ${ACHIEVEMENTS.length}</span>
    </div>
    <div class="detail-stat-row">
      <span class="detail-stat-label">Project Missions Completed</span>
      <span class="detail-stat-value">${stats.completedProjectsCount}</span>
    </div>
    <div class="detail-stat-row">
      <span class="detail-stat-label">Longest Learning Streak</span>
      <span class="detail-stat-value">${stats.longestStreak} ${stats.longestStreak === 1 ? 'day' : 'days'}</span>
    </div>
    <div class="detail-stat-row">
      <span class="detail-stat-label">Lessons Completed</span>
      <span class="detail-stat-value">${getCompletedLessonsCount()} / ${SKILLS.length}</span>
    </div>
    <div class="detail-stat-row">
      <span class="detail-stat-label">Practice Challenges Passed</span>
      <span class="detail-stat-value">${getPracticePassedCount()} / ${SKILLS.length}</span>
    </div>
    <div class="detail-stat-row">
      <span class="detail-stat-label">Quizzes Passed</span>
      <span class="detail-stat-value">${getQuizPassedCount()} / ${SKILLS.length}</span>
    </div>
    <div class="detail-stat-row">
      <span class="detail-stat-label">Storage Mode</span>
      <span class="detail-stat-value">Browser LocalStorage</span>
    </div>
  `;
}

function renderSettings() {
  if (document.activeElement !== DOM.settingsNameInput) {
    DOM.settingsNameInput.value = state.profile.name;
  }
  DOM.settingsSoundToggle.checked = Boolean(state.settings.soundEnabled);
  DOM.settingsStorageSize.textContent = getStorageSizeLabel();
}

function getDifficultyBadgeClass(difficulty) {
  if (difficulty === 'Easy') return 'badge-emerald';
  if (difficulty === 'Medium') return 'badge-amber';
  return 'badge-rose';
}

function capitalize(str) {
  const s = String(str || '');
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}

/* --------------------------------------------------------------------------
   9. Modals, Dialogs & Toast Notifications
   -------------------------------------------------------------------------- */

function openSkillModal(skillId) {
  const skill = SKILL_MAP[skillId];
  if (!skill) return;

  const path = PATH_MAP[skill.path];
  const status = getSkillStatus(skillId);
  const completedAt = state.skillCompletedAt[skillId];
  const downstream = getDownstreamSkills(skillId);
  const relatedMissions = MISSIONS.filter((m) => m.relatedSkillId === skillId);

  const statusBadgeClass = status === 'completed' ? 'badge-emerald' : status === 'available' ? 'badge-cyan' : 'badge-neutral';
  const statusLabel = status === 'completed' ? 'Completed' : status === 'available' ? 'Available' : 'Locked';

  DOM.detailModalBadges.innerHTML = `
    <span class="badge ${path.badgeClass}">${escapeHtml(path.name)}</span>
    <span class="badge ${statusBadgeClass}">${statusLabel}</span>
    <span class="badge badge-purple mono">+${skill.xp} XP</span>
  `;

  const prereqHtml = skill.prerequisites.length === 0
    ? '<p class="modal-text" style="font-size: 0.85rem;">No prerequisites — available right from the start.</p>'
    : `<div class="prereq-chips">
        ${skill.prerequisites.map((pid) => {
          const pSkill = SKILL_MAP[pid];
          const done = state.completedSkills.includes(pid);
          return `
            <button type="button" class="prereq-chip ${done ? 'done' : ''}" data-open-skill="${escapeHtml(pid)}">
              ${getIcon(done ? 'check' : 'lock')}
              <span>${escapeHtml(pSkill?.title || pid)}</span>
            </button>
          `;
        }).join('')}
      </div>`;

  const downstreamHtml = downstream.length > 0
    ? `
      <div>
        <div class="modal-section-label">Unlocks Next</div>
        <div class="prereq-chips">
          ${downstream.map((ds) => `
            <button type="button" class="prereq-chip ${state.completedSkills.includes(ds.id) ? 'done' : ''}" data-open-skill="${escapeHtml(ds.id)}">
              ${getIcon('arrow-right')}
              <span>${escapeHtml(ds.title)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `
    : '';

  const relatedHtml = relatedMissions.length > 0
    ? `
      <div>
        <div class="modal-section-label">Related Missions</div>
        <div class="prereq-chips">
          ${relatedMissions.map((rm) => {
            const done = isMissionCompletedInCurrentCycle(rm);
            return `
              <button type="button" class="prereq-chip ${done ? 'done' : ''}" data-open-mission="${escapeHtml(rm.id)}">
                ${getIcon(done ? 'check' : 'target')}
                <span>${escapeHtml(rm.title)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `
    : '';

  DOM.detailModalBody.innerHTML = `
    <div>
      <h2 id="detail-modal-title" class="modal-title">${escapeHtml(skill.title)}</h2>
      <p class="modal-text" style="margin-top: 8px;">${escapeHtml(skill.description)}</p>
    </div>

    <div>
      <div class="modal-section-label">Key Concepts</div>
      <ul class="modal-list">
        ${skill.concepts.map((c) => `<li class="modal-list-item">${getIcon('check-circle')}<span>${escapeHtml(c)}</span></li>`).join('')}
      </ul>
    </div>

    <div>
      <div class="modal-section-label">Skill Learning Mission</div>
      <p class="modal-text" style="font-size: 0.88rem; padding: 12px 14px; background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
        ${escapeHtml(skill.missionTask)}
      </p>
    </div>

    <div>
      <div class="modal-section-label">Prerequisites</div>
      ${prereqHtml}
    </div>

    ${downstreamHtml}
    ${relatedHtml}
  `;

  if (status === 'completed') {
    const lp = getLessonProgress(skill.id);
    DOM.detailModalFooter.innerHTML = `
      <span style="margin-right: auto; font-size: 0.82rem; color: #34d399; font-weight: 600;">
        Completed ${escapeHtml(formatDate(completedAt))} · Practice ${lp.practicePassed ? '✓' : '—'} · Quiz ${lp.quizPassed ? '✓' : '—'}
      </span>
      <button type="button" class="btn btn-secondary" data-close-modal="detail">Close</button>
      <button type="button" class="btn btn-primary" data-open-lesson="${escapeHtml(skill.id)}">
        ${getIcon('book-open')}
        <span>Review Lesson</span>
      </button>
    `;
  } else if (status === 'available') {
    const lp = getLessonProgress(skill.id);
    const hasStarted = lp.practicePassed || lp.quizPassed;
    DOM.detailModalFooter.innerHTML = `
      <span style="margin-right: auto; font-size: 0.8rem; color: var(--text-secondary);">
        Practice ${lp.practicePassed ? '✓' : '0/1'} · Quiz ${lp.quizPassed ? '✓' : '0/1'}
      </span>
      <button type="button" class="btn btn-secondary" data-close-modal="detail">Close</button>
      <button type="button" class="btn btn-primary" data-open-lesson="${escapeHtml(skill.id)}">
        ${getIcon('book-open')}
        <span>${hasStarted ? 'Continue Lesson' : 'Start Interactive Lesson'}</span>
      </button>
    `;
  } else {
    DOM.detailModalFooter.innerHTML = `
      <button type="button" class="btn btn-secondary" data-close-modal="detail">Close</button>
      <button type="button" class="btn btn-secondary" disabled>${getIcon('lock')} <span>Complete Prerequisites First</span></button>
    `;
  }

  openOverlay(DOM.detailModalOverlay);
}

function openMissionModal(missionId) {
  const mission = MISSION_MAP[missionId];
  if (!mission) return;

  const completed = isMissionCompletedInCurrentCycle(mission);
  const record = getMissionCompletionRecord(mission);
  const relatedSkill = SKILL_MAP[mission.relatedSkillId];
  const catClass = mission.category === 'daily' ? 'badge-cyan' : mission.category === 'weekly' ? 'badge-blue' : 'badge-purple';

  DOM.detailModalBadges.innerHTML = `
    <span class="badge ${catClass}">${capitalize(mission.category)}</span>
    <span class="badge ${getDifficultyBadgeClass(mission.difficulty)}">${escapeHtml(mission.difficulty)}</span>
    ${mission.isProject ? '<span class="badge badge-amber">Project Mission</span>' : ''}
    <span class="badge badge-purple mono">+${mission.xp} XP</span>
  `;

  DOM.detailModalBody.innerHTML = `
    <div>
      <h2 id="detail-modal-title" class="modal-title">${escapeHtml(mission.title)}</h2>
      <p class="modal-text" style="margin-top: 8px;">${escapeHtml(mission.description)}</p>
    </div>

    <div>
      <div class="modal-section-label">Mission Objectives</div>
      <ul class="modal-list">
        ${mission.objectives.map((obj) => `<li class="modal-list-item">${getIcon('check-circle')}<span>${escapeHtml(obj)}</span></li>`).join('')}
      </ul>
    </div>

    ${relatedSkill ? `
      <div>
        <div class="modal-section-label">Related Skill &amp; Lesson</div>
        <div class="prereq-chips">
          <button type="button" class="prereq-chip ${state.completedSkills.includes(relatedSkill.id) ? 'done' : ''}" data-open-skill="${escapeHtml(relatedSkill.id)}">
            ${getIcon('git-branch')}
            <span>${escapeHtml(relatedSkill.title)} (${escapeHtml(PATH_MAP[relatedSkill.path].shortName)})</span>
          </button>
          ${getSkillStatus(relatedSkill.id) !== 'locked' ? `
            <button type="button" class="prereq-chip" data-open-lesson="${escapeHtml(relatedSkill.id)}">
              ${getIcon('book-open')}
              <span>Open Lesson</span>
            </button>
          ` : ''}
        </div>
      </div>
    ` : ''}

    <div style="font-size: 0.8rem; color: var(--text-muted);">
      Reward policy: Completing this mission awards <strong>+${mission.xp} XP</strong> once per ${mission.category === 'challenge' ? 'profile' : `${mission.category} cycle`}.
    </div>
  `;

  if (completed) {
    DOM.detailModalFooter.innerHTML = `
      <span style="margin-right: auto; font-size: 0.82rem; color: #34d399; font-weight: 600;">
        Completed ${escapeHtml(formatDate(record?.completedAt))}
      </span>
      <button type="button" class="btn btn-secondary" data-close-modal="detail">Close</button>
      <button type="button" class="btn btn-success" disabled>${getIcon('check')} <span>Completed</span></button>
    `;
  } else {
    DOM.detailModalFooter.innerHTML = `
      <button type="button" class="btn btn-secondary" data-close-modal="detail">Close</button>
      <button type="button" class="btn btn-primary" data-complete-mission="${escapeHtml(mission.id)}">
        ${getIcon('check-circle')}
        <span>Mark Mission Completed (+${mission.xp} XP)</span>
      </button>
    `;
  }

  openOverlay(DOM.detailModalOverlay);
}

function openConfirmDialog({ title, message, confirmText = 'Confirm', isDanger = true, onConfirm }) {
  DOM.confirmModalTitle.textContent = title;
  DOM.confirmModalMessage.textContent = message;
  DOM.confirmModalAccept.textContent = confirmText;
  DOM.confirmModalAccept.className = isDanger ? 'btn btn-danger' : 'btn btn-primary';
  DOM.confirmModalIcon.className = isDanger ? 'confirm-icon-wrap' : 'confirm-icon-wrap neutral';
  DOM.confirmModalIcon.innerHTML = getIcon(isDanger ? 'alert-triangle' : 'info');
  ui.confirmCallback = onConfirm;
  openOverlay(DOM.confirmModalOverlay);
}

function showLevelUpModal(newLevel) {
  DOM.levelupTitle.textContent = `Level ${newLevel}`;
  DOM.levelupRank.textContent = getRankTitle(newLevel);
  DOM.levelupDesc.textContent = `You reached Level ${newLevel}! Keep completing missions to climb even higher.`;
  openOverlay(DOM.levelupOverlay);
}

function openOverlay(overlayEl) {
  if (!overlayEl) return;
  if (overlayEl.classList.contains('hidden')) {
    ui.lastFocusedElement = document.activeElement;
  }
  overlayEl.classList.remove('hidden');
  const firstFocusable = overlayEl.querySelector('button, input, select, [tabindex="0"]');
  if (firstFocusable) firstFocusable.focus();
}

function closeOverlay(overlayEl) {
  if (!overlayEl || overlayEl.classList.contains('hidden')) return;
  overlayEl.classList.add('hidden');
  if (ui.lastFocusedElement && typeof ui.lastFocusedElement.focus === 'function') {
    try { ui.lastFocusedElement.focus(); } catch {}
    ui.lastFocusedElement = null;
  }
}

function showToast(type, title, message) {
  const iconMap = {
    success: 'check-circle',
    xp: 'zap',
    achievement: 'trophy',
    error: 'alert-triangle',
    info: 'info'
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
  toast.innerHTML = `
    <div class="toast-icon">${getIcon(iconMap[type] || 'info')}</div>
    <div class="toast-body">
      <div class="toast-title">${escapeHtml(title)}</div>
      ${message ? `<div class="toast-message">${escapeHtml(message)}</div>` : ''}
    </div>
  `;

  DOM.toastContainer.appendChild(toast);

  // Cap visible toasts
  while (DOM.toastContainer.children.length > 6) {
    DOM.toastContainer.removeChild(DOM.toastContainer.firstChild);
  }

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 240);
  }, 3600);
}

/* --------------------------------------------------------------------------
   10. Navigation & Onboarding
   -------------------------------------------------------------------------- */

function navigateTo(viewId) {
  if (!VIEW_META[viewId]) return;
  ui.activeView = viewId;

  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  const targetView = document.getElementById(`view-${viewId}`);
  if (targetView) targetView.classList.add('active');

  document.querySelectorAll('.sidebar-nav .nav-item').forEach((btn) => {
    const navKey = btn.getAttribute('data-nav');
    const isActive = navKey === viewId || (viewId === 'lesson' && navKey === 'lessons');
    btn.classList.toggle('active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  // Close mobile menu after navigating
  setMobileMenuOpen(false);

  const stats = computeStats();
  renderChrome(stats);
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  if (viewId === 'skill-tree') {
    requestAnimationFrame(() => {
      drawSkillTreeLinks();
      setTimeout(drawSkillTreeLinks, 60);
    });
  } else if (viewId === 'settings') {
    renderSettings();
  }
}

function setMobileMenuOpen(open) {
  document.body.classList.toggle('mobile-menu-open', open);
  DOM.sidebarBackdrop.classList.toggle('visible', open);
  DOM.mobileMenuBtn.setAttribute('aria-expanded', String(open));
}

function checkOnboarding() {
  if (!state.profile.onboarded) {
    DOM.onboardingNameInput.value = state.profile.name || 'Aniket';
    updateOnboardingPreview();
    DOM.onboardingOverlay.classList.remove('hidden');
    setTimeout(() => DOM.onboardingNameInput.focus(), 60);
  } else {
    DOM.onboardingOverlay.classList.add('hidden');
  }
}

function updateOnboardingPreview() {
  const val = DOM.onboardingNameInput.value.trim() || 'Aniket';
  DOM.onboardingAvatar.textContent = getInitials(val);
  DOM.onboardingPreviewName.textContent = val;
}

/* --------------------------------------------------------------------------
   11. Event Binding (No Inline Handlers)
   -------------------------------------------------------------------------- */

function bindEvents() {
  // Onboarding live preview & submit
  DOM.onboardingNameInput.addEventListener('input', () => {
    DOM.onboardingNameError.classList.add('hidden');
    updateOnboardingPreview();
  });

  DOM.onboardingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = updateDisplayName(DOM.onboardingNameInput.value, DOM.onboardingNameError);
    if (!ok) return;
    state.profile.onboarded = true;
    state.profile.createdAt = new Date().toISOString();
    saveState();
    DOM.onboardingOverlay.classList.add('hidden');
    navigateTo('dashboard');
    renderAll();
    SoundEngine.playSkillUnlock();
    showToast('success', `Welcome, ${state.profile.name}!`, 'Your developer journey has begun.');
  });

  // Delegated clicks across the entire document
  document.addEventListener('click', (e) => {
    const navTrigger = e.target.closest('[data-nav]');
    if (navTrigger) {
      e.preventDefault();
      navigateTo(navTrigger.getAttribute('data-nav'));
      return;
    }

    const closeModalBtn = e.target.closest('[data-close-modal]');
    if (closeModalBtn) {
      const target = closeModalBtn.getAttribute('data-close-modal');
      if (target === 'detail') closeOverlay(DOM.detailModalOverlay);
      return;
    }

    const completeSkillBtn = e.target.closest('[data-complete-skill]');
    if (completeSkillBtn) {
      const skillId = completeSkillBtn.getAttribute('data-complete-skill');
      if (completeSkill(skillId)) {
        closeOverlay(DOM.detailModalOverlay);
      }
      return;
    }

    const completeMissionBtn = e.target.closest('[data-complete-mission]');
    if (completeMissionBtn) {
      const missionId = completeMissionBtn.getAttribute('data-complete-mission');
      if (completeMission(missionId)) {
        if (!DOM.detailModalOverlay.classList.contains('hidden')) {
          closeOverlay(DOM.detailModalOverlay);
        }
      }
      return;
    }

    const openLessonTrigger = e.target.closest('[data-open-lesson]');
    if (openLessonTrigger) {
      const sid = openLessonTrigger.getAttribute('data-open-lesson');
      const tab = openLessonTrigger.getAttribute('data-lesson-start-tab') || 'learn';
      closeOverlay(DOM.detailModalOverlay);
      openLesson(sid, tab);
      return;
    }

    const lessonFilterBtn = e.target.closest('[data-lesson-filter]');
    if (lessonFilterBtn) {
      ui.lessonFilter = lessonFilterBtn.getAttribute('data-lesson-filter');
      document.querySelectorAll('[data-lesson-filter]').forEach((b) => {
        const active = b === lessonFilterBtn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderLessonsCatalog();
      return;
    }

    const lessonTabBtn = e.target.closest('[data-lesson-tab]');
    if (lessonTabBtn) {
      switchLessonTab(lessonTabBtn.getAttribute('data-lesson-tab'));
      return;
    }

    const editorTabBtn = e.target.closest('[data-editor-lang]');
    if (editorTabBtn) {
      switchEditorLang(editorTabBtn.getAttribute('data-editor-lang'));
      return;
    }

    const tryExampleBtn = e.target.closest('[data-try-example]');
    if (tryExampleBtn) {
      const idx = Number(tryExampleBtn.getAttribute('data-try-example'));
      loadExampleIntoPlayground(idx);
      return;
    }

    const openSkillTrigger = e.target.closest('[data-open-skill]');
    if (openSkillTrigger) {
      openSkillModal(openSkillTrigger.getAttribute('data-open-skill'));
      return;
    }

    const openMissionTrigger = e.target.closest('[data-open-mission]');
    if (openMissionTrigger) {
      openMissionModal(openMissionTrigger.getAttribute('data-open-mission'));
      return;
    }

    const pathFilterBtn = e.target.closest('[data-path-filter]');
    if (pathFilterBtn) {
      ui.pathFilter = pathFilterBtn.getAttribute('data-path-filter');
      document.querySelectorAll('[data-path-filter]').forEach((b) => {
        const active = b === pathFilterBtn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderSkillTree();
      return;
    }

    const missionCatBtn = e.target.closest('[data-mission-category]');
    if (missionCatBtn) {
      ui.missionCategory = missionCatBtn.getAttribute('data-mission-category');
      document.querySelectorAll('[data-mission-category]').forEach((b) => {
        const active = b === missionCatBtn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderMissions();
    }
  });

  // Mission status select
  DOM.missionStatusFilter.addEventListener('change', (e) => {
    ui.missionStatus = e.target.value;
    renderMissions();
  });

  // Sidebar collapse toggle (desktop)
  DOM.sidebarCollapseBtn.addEventListener('click', () => {
    state.settings.sidebarCollapsed = !state.settings.sidebarCollapsed;
    saveState();
    renderChrome(computeStats());
    if (ui.activeView === 'skill-tree') {
      setTimeout(drawSkillTreeLinks, 260);
    }
  });

  // Mobile menu toggle
  DOM.mobileMenuBtn.addEventListener('click', () => {
    const isOpen = document.body.classList.contains('mobile-menu-open');
    setMobileMenuOpen(!isOpen);
  });

  DOM.sidebarBackdrop.addEventListener('click', () => setMobileMenuOpen(false));

  // Profile name edit form
  DOM.profileNameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (updateDisplayName(DOM.profileNameInput.value, DOM.profileNameError)) {
      showToast('success', 'Profile Updated', `Display name saved as ${state.profile.name}.`);
    }
  });

  // Settings name edit form
  DOM.settingsNameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (updateDisplayName(DOM.settingsNameInput.value, DOM.settingsNameError)) {
      showToast('success', 'Display Name Updated', `Display name saved as ${state.profile.name}.`);
    }
  });

  // Sound toggle & preview
  DOM.settingsSoundToggle.addEventListener('change', (e) => {
    state.settings.soundEnabled = e.target.checked;
    saveState();
    if (state.settings.soundEnabled) SoundEngine.playXp();
    showToast('info', 'Preferences Saved', `Sound effects ${state.settings.soundEnabled ? 'enabled' : 'disabled'}.`);
  });

  DOM.settingsTestSoundBtn.addEventListener('click', () => {
    if (!state.settings.soundEnabled) {
      showToast('info', 'Sound is Muted', 'Enable Sound Effects above to hear reward chimes.');
      return;
    }
    SoundEngine.playLevelUp();
    showToast('info', 'Audio Preview', 'Played reward chime preview.');
  });

  // Restore Default Settings
  DOM.restoreDefaultsBtn.addEventListener('click', () => {
    openConfirmDialog({
      title: 'Restore Default Settings?',
      message: 'This resets sound effects and sidebar layout to defaults. Your XP, skills, missions, achievements, and display name will be kept safely.',
      confirmText: 'Restore Defaults',
      isDanger: false,
      onConfirm: () => {
        state.settings = { soundEnabled: true, sidebarCollapsed: false };
        saveState();
        renderAll();
        showToast('success', 'Settings Restored', 'Sound and layout preferences reset to defaults.');
      }
    });
  });

  // Reset All Progress
  DOM.resetProgressBtn.addEventListener('click', () => {
    openConfirmDialog({
      title: 'Reset All Learning Progress?',
      message: 'This will permanently delete all XP, level progress, completed missions, unlocked skills, achievements, learning streak, and activity stored in this browser. This cannot be undone.',
      confirmText: 'Yes, Reset Everything',
      isDanger: true,
      onConfirm: () => {
        try { localStorage.removeItem(STORAGE_KEY); } catch {}
        state = createDefaultState();
        saveState();
        renderAll();
        navigateTo('dashboard');
        checkOnboarding();
        showToast('info', 'Progress Reset', 'All local progress has been cleared.');
      }
    });
  });

  // Detail modal close & backdrop click
  DOM.detailModalClose.addEventListener('click', () => closeOverlay(DOM.detailModalOverlay));
  DOM.detailModalOverlay.addEventListener('click', (e) => {
    if (e.target === DOM.detailModalOverlay) closeOverlay(DOM.detailModalOverlay);
  });

  // Confirm modal controls
  DOM.confirmModalClose.addEventListener('click', () => {
    ui.confirmCallback = null;
    closeOverlay(DOM.confirmModalOverlay);
  });
  DOM.confirmModalCancel.addEventListener('click', () => {
    ui.confirmCallback = null;
    closeOverlay(DOM.confirmModalOverlay);
  });
  DOM.confirmModalAccept.addEventListener('click', () => {
    const cb = ui.confirmCallback;
    ui.confirmCallback = null;
    closeOverlay(DOM.confirmModalOverlay);
    if (typeof cb === 'function') cb();
  });
  DOM.confirmModalOverlay.addEventListener('click', (e) => {
    if (e.target === DOM.confirmModalOverlay) {
      ui.confirmCallback = null;
      closeOverlay(DOM.confirmModalOverlay);
    }
  });

  // Level-up modal close
  DOM.levelupCloseBtn.addEventListener('click', () => closeOverlay(DOM.levelupOverlay));
  DOM.levelupOverlay.addEventListener('click', (e) => {
    if (e.target === DOM.levelupOverlay) closeOverlay(DOM.levelupOverlay);
  });

  // Escape key closes open dialogs / mobile drawer
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!DOM.confirmModalOverlay.classList.contains('hidden')) {
      ui.confirmCallback = null;
      closeOverlay(DOM.confirmModalOverlay);
    } else if (!DOM.levelupOverlay.classList.contains('hidden')) {
      closeOverlay(DOM.levelupOverlay);
    } else if (!DOM.detailModalOverlay.classList.contains('hidden')) {
      closeOverlay(DOM.detailModalOverlay);
    } else if (document.body.classList.contains('mobile-menu-open')) {
      setMobileMenuOpen(false);
    }
  });

  // Recompute SVG connector lines on resize
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (ui.activeView === 'skill-tree') drawSkillTreeLinks();
    }, 80);
  });
}

/* --------------------------------------------------------------------------
   12. Interactive Lesson System, Sandboxed Playground, Challenges & Quizzes
   -------------------------------------------------------------------------- */

const PRACTICE_XP = 20;
const QUIZ_XP = 20;
const QUIZ_PASS_RATIO = 0.66; // Pass at 2/3 or 3/4+

// Ordered curriculum matches the existing Skill Tree progression naturally
const LESSON_ORDER = SKILLS.map((s) => s.id);

let playgroundState = {
  runId: 0,
  logs: [],
  pendingCheckTimer: null,
  pendingCheckCallback: null,
  draftSaveTimer: null
};

function getLessonData(skillId) {
  return (window.SKILLTREE_LESSONS && window.SKILLTREE_LESSONS[skillId]) || null;
}

function getLessonProgress(skillId) {
  if (!state.lessonProgress) state.lessonProgress = {};
  if (!state.lessonProgress[skillId]) {
    state.lessonProgress[skillId] = {
      practicePassed: false,
      quizPassed: false,
      bestQuizScore: 0,
      completedAt: null,
      draft: null
    };
  }
  return state.lessonProgress[skillId];
}

function isLessonCompleted(skillId) {
  const lp = state.lessonProgress?.[skillId];
  return Boolean(lp && lp.practicePassed && lp.quizPassed);
}

function getCompletedLessonsCount() {
  return LESSON_ORDER.filter((id) => isLessonCompleted(id)).length;
}

function getPracticePassedCount() {
  return LESSON_ORDER.filter((id) => Boolean(state.lessonProgress?.[id]?.practicePassed)).length;
}

function getQuizPassedCount() {
  return LESSON_ORDER.filter((id) => Boolean(state.lessonProgress?.[id]?.quizPassed)).length;
}

function stripCssComments(css) {
  return String(css || '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
}

function stripJsComments(js) {
  return String(js || '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '')
    .trim();
}

function renderLessonsCatalog() {
  if (!DOM.lessonsPathList) return;

  const doneCount = getCompletedLessonsCount();
  const totalCount = LESSON_ORDER.length;
  const pct = Math.round((doneCount / totalCount) * 100);

  DOM.lessonsOverviewBadge.textContent = `${doneCount} / ${totalCount} Completed`;
  DOM.lessonsOverviewPct.textContent = `${pct}%`;
  DOM.lessonsOverviewFill.style.width = `${pct}%`;

  const nextOpenId = LESSON_ORDER.find((id) => !isLessonCompleted(id) && getSkillStatus(id) !== 'locked')
    || LESSON_ORDER[0];
  if (DOM.lessonsContinueBtn) {
    const label = doneCount === 0 ? 'Start First Lesson' : doneCount === totalCount ? 'Review HTML Basics' : `Continue: ${SKILL_MAP[nextOpenId]?.title || 'Lesson'}`;
    DOM.lessonsContinueBtn.innerHTML = `<span class="btn-icon">${getIcon('play')}</span><span>${escapeHtml(label)}</span>`;
    DOM.lessonsContinueBtn.setAttribute('data-open-lesson', nextOpenId);
  }

  const visiblePaths = ui.lessonFilter === 'all'
    ? PATHS
    : PATHS.filter((p) => p.id === ui.lessonFilter);

  let globalIndex = 0;
  DOM.lessonsPathList.innerHTML = visiblePaths.map((path) => {
    const pathSkills = SKILLS.filter((s) => s.path === path.id);
    const pathDone = pathSkills.filter((s) => isLessonCompleted(s.id)).length;

    const cardsHtml = pathSkills.map((skill) => {
      globalIndex += 1;
      const lesson = getLessonData(skill.id);
      const lp = state.lessonProgress?.[skill.id] || {};
      const skillStatus = getSkillStatus(skill.id);
      const lessonDone = Boolean(lp.practicePassed && lp.quizPassed);
      const isLocked = skillStatus === 'locked' && !lessonDone;
      const orderNum = LESSON_ORDER.indexOf(skill.id) + 1;

      const statusBadge = lessonDone
        ? '<span class="badge badge-emerald">Lesson Completed</span>'
        : isLocked
          ? '<span class="badge badge-neutral">Locked</span>'
          : skillStatus === 'completed'
            ? '<span class="badge badge-blue">Skill Done · Practice Open</span>'
            : '<span class="badge badge-cyan">Ready to Learn</span>';

      return `
        <article class="lesson-list-card ${lessonDone ? 'completed' : ''} ${isLocked ? 'locked' : ''}">
          <div class="lesson-list-top">
            <span class="lesson-order-num">LESSON ${String(orderNum).padStart(2, '0')}</span>
            ${statusBadge}
          </div>
          <div>
            <h4 class="lesson-list-title">${escapeHtml(skill.title)}</h4>
            <p class="lesson-list-desc">${escapeHtml(lesson?.summary || skill.description)}</p>
          </div>
          <div class="lesson-mini-chips">
            <span class="mini-chip">${getIcon('clock')} ${lesson?.estimatedMinutes || 8} min</span>
            <span class="mini-chip ${lp.practicePassed ? 'done' : ''}">${getIcon(lp.practicePassed ? 'check' : 'code')} Practice</span>
            <span class="mini-chip ${lp.quizPassed ? 'done' : ''}">${getIcon(lp.quizPassed ? 'check' : 'target')} Quiz</span>
            <span class="mini-chip mono">+${PRACTICE_XP + QUIZ_XP + skill.xp} XP</span>
          </div>
          <div class="lesson-list-footer">
            <span class="mission-cycle-note">
              ${isLocked
                ? `Requires: ${skill.prerequisites.map((pid) => SKILL_MAP[pid]?.title || pid).join(', ')}`
                : escapeHtml(lesson?.difficulty || 'Beginner')}
            </span>
            ${isLocked
              ? `<button type="button" class="btn btn-secondary btn-sm" data-open-skill="${escapeHtml(skill.id)}">${getIcon('lock')} <span>View Prereqs</span></button>`
              : `<button type="button" class="btn ${lessonDone ? 'btn-secondary' : 'btn-primary'} btn-sm" data-open-lesson="${escapeHtml(skill.id)}">
                  <span>${lessonDone ? 'Review' : (lp.practicePassed || lp.quizPassed ? 'Continue' : 'Start Lesson')}</span>
                  ${getIcon('arrow-right')}
                </button>`
            }
          </div>
        </article>
      `;
    }).join('');

    return `
      <section class="lesson-path-group">
        <div class="lesson-path-group-header">
          <div class="lesson-path-group-title">
            <span class="tree-path-dot" style="background: ${path.color}"></span>
            <h3>${escapeHtml(path.name)}</h3>
            <span class="tree-path-desc">${escapeHtml(path.description)}</span>
          </div>
          <span class="tree-path-stat">${pathDone} / ${pathSkills.length} lessons completed</span>
        </div>
        <div class="lesson-cards-grid">${cardsHtml}</div>
      </section>
    `;
  }).join('');
}

function openLesson(skillId, initialTab = 'learn') {
  const skill = SKILL_MAP[skillId];
  const lesson = getLessonData(skillId);
  if (!skill || !lesson) {
    showToast('error', 'Lesson Not Found', 'Could not load lesson content.');
    return;
  }

  const skillStatus = getSkillStatus(skillId);
  if (skillStatus === 'locked' && !isLessonCompleted(skillId)) {
    SoundEngine.playLocked();
    const missing = getMissingPrerequisites(skillId).map((pid) => SKILL_MAP[pid]?.title || pid);
    showToast('error', 'Lesson Locked', `Complete first: ${missing.join(', ')}`);
    openSkillModal(skillId);
    return;
  }

  ui.activeLessonId = skillId;
  ui.activeLessonTab = initialTab;
  ui.quizSelections = {};
  ui.quizSubmitted = false;

  // Determine default editor language for the path
  ui.activeEditorLang = skill.path === 'css' ? 'css' : (skill.path === 'js' || skill.path === 'advanced') ? 'js' : 'html';

  const lp = getLessonProgress(skillId);
  const starter = lesson.starter || { html: '', css: '', js: '' };
  const initialCode = lp.draft || starter;
  DOM.editorHtml.value = initialCode.html ?? starter.html;
  DOM.editorCss.value = initialCode.css ?? starter.css;
  DOM.editorJs.value = initialCode.js ?? starter.js;

  // Clear previous feedback & console
  DOM.challengeFeedback.classList.add('hidden');
  DOM.challengeFeedback.innerHTML = '';
  clearConsole();

  renderActiveLessonContent();
  renderActiveLessonChrome();
  switchLessonTab(initialTab);
  switchEditorLang(ui.activeEditorLang);
  navigateTo('lesson');

  // Execute starter/draft preview smoothly
  runPlayground();
}

function renderActiveLessonContent() {
  const skill = SKILL_MAP[ui.activeLessonId];
  const lesson = getLessonData(ui.activeLessonId);
  if (!skill || !lesson) return;

  const path = PATH_MAP[skill.path];
  const orderIndex = LESSON_ORDER.indexOf(skill.id);

  DOM.lessonStepProgress.textContent = `Lesson ${orderIndex + 1} of ${LESSON_ORDER.length} · ${path.shortName}`;
  DOM.lessonTitle.textContent = skill.title;
  DOM.lessonSummary.textContent = lesson.summary;

  // Concepts
  DOM.lessonConceptsGrid.innerHTML = lesson.concepts.map((c) => `
    <div class="concept-card">
      <h4>${escapeHtml(c.title)}</h4>
      <p>${escapeHtml(c.text)}</p>
    </div>
  `).join('');

  // Code Examples
  DOM.lessonExamplesList.innerHTML = lesson.examples.map((ex, idx) => `
    <div class="example-block">
      <div class="example-header">
        <span class="example-title">
          <span class="badge ${path.badgeClass}">${escapeHtml(ex.lang.toUpperCase())}</span>
          <span>${escapeHtml(ex.title)}</span>
        </span>
        <button type="button" class="btn btn-secondary btn-sm" data-try-example="${idx}">
          ${getIcon('play')}
          <span>Try in Playground</span>
        </button>
      </div>
      <pre class="example-code"><code>${escapeHtml(ex.code)}</code></pre>
      <div class="example-explanation">${escapeHtml(ex.explanation)}</div>
    </div>
  `).join('');

  // Common Mistakes
  DOM.lessonMistakesList.innerHTML = lesson.mistakes.map((m) => `
    <div class="mistake-card">
      <div class="mistake-pair">
        <div class="mistake-box mistake-wrong"><span class="mistake-label">Avoid</span>${escapeHtml(m.wrong)}</div>
        <div class="mistake-box mistake-right"><span class="mistake-label">Use Instead</span>${escapeHtml(m.right)}</div>
      </div>
      <p class="mistake-reason">${escapeHtml(m.reason)}</p>
    </div>
  `).join('');

  // Challenge header
  DOM.challengeTitle.textContent = lesson.challenge.title;
  DOM.challengeInstructions.textContent = lesson.challenge.instructions;
  DOM.challengeHintText.textContent = lesson.challenge.hint;

  // Quiz render
  renderQuiz();
}

function renderActiveLessonChrome() {
  const skill = SKILL_MAP[ui.activeLessonId];
  const lesson = getLessonData(ui.activeLessonId);
  if (!skill || !lesson) return;

  const path = PATH_MAP[skill.path];
  const lp = getLessonProgress(skill.id);
  const completedCount = (lp.practicePassed ? 1 : 0) + (lp.quizPassed ? 1 : 0);
  const pct = completedCount * 50;
  const lessonDone = completedCount === 2;

  DOM.lessonHeroBadges.innerHTML = `
    <span class="badge ${path.badgeClass}">${escapeHtml(path.name)}</span>
    <span class="badge badge-neutral">${escapeHtml(lesson.difficulty)}</span>
    <span class="badge badge-neutral">${getIcon('clock')} ${lesson.estimatedMinutes} min</span>
    <span class="badge badge-purple mono">+${PRACTICE_XP + QUIZ_XP + skill.xp} total XP</span>
    ${lessonDone ? '<span class="badge badge-emerald">Lesson Completed</span>' : ''}
  `;

  DOM.lessonProgressLabel.textContent = `${completedCount} / 2 milestones (Practice + Quiz)`;
  DOM.lessonProgressFill.style.width = `${pct}%`;

  DOM.lessonTabPracticeStatus.innerHTML = lp.practicePassed ? getIcon('check-circle') : '';
  DOM.lessonTabQuizStatus.innerHTML = lp.quizPassed ? getIcon('check-circle') : '';

  DOM.challengeStatusBadge.className = lp.practicePassed ? 'badge badge-emerald' : 'badge badge-neutral';
  DOM.challengeStatusBadge.textContent = lp.practicePassed ? 'Passed (+20 XP)' : 'Not Passed';

  DOM.quizStatusBadge.className = lp.quizPassed ? 'badge badge-emerald' : 'badge badge-neutral';
  DOM.quizStatusBadge.textContent = lp.quizPassed ? `Passed · Best ${lp.bestQuizScore}%` : (lp.bestQuizScore > 0 ? `Best ${lp.bestQuizScore}%` : 'Not Attempted');

  // Prev / Next lesson buttons
  const idx = LESSON_ORDER.indexOf(skill.id);
  const prevId = idx > 0 ? LESSON_ORDER[idx - 1] : null;
  const nextId = idx >= 0 && idx < LESSON_ORDER.length - 1 ? LESSON_ORDER[idx + 1] : null;

  DOM.lessonPrevBtn.disabled = !prevId;
  DOM.lessonPrevBtn.setAttribute('data-nav-lesson', prevId || '');

  if (nextId) {
    const nextLocked = getSkillStatus(nextId) === 'locked' && !isLessonCompleted(nextId);
    DOM.lessonNextBtn.disabled = nextLocked;
    DOM.lessonNextBtn.setAttribute('data-nav-lesson', nextId);
    DOM.lessonNextBtn.innerHTML = nextLocked
      ? `${getIcon('lock')}<span>Complete This Lesson</span>`
      : `<span>Next: ${escapeHtml(SKILL_MAP[nextId].title)}</span><span class="btn-icon">${getIcon('arrow-right')}</span>`;
  } else {
    DOM.lessonNextBtn.disabled = true;
    DOM.lessonNextBtn.removeAttribute('data-nav-lesson');
    DOM.lessonNextBtn.innerHTML = `<span>Final Lesson</span>`;
  }

  if (lessonDone) {
    DOM.lessonCompletionBanner.className = 'lesson-completion-banner done';
    DOM.lessonCompletionBanner.textContent = 'Lesson complete! Skill mastered & synced with Skill Tree.';
  } else {
    DOM.lessonCompletionBanner.className = 'lesson-completion-banner';
    const remaining = [];
    if (!lp.practicePassed) remaining.push('Practice Challenge');
    if (!lp.quizPassed) remaining.push('Quiz');
    DOM.lessonCompletionBanner.textContent = `Complete ${remaining.join(' + ')} to unlock the next skill.`;
  }
}

function switchLessonTab(tabName) {
  if (!['learn', 'practice', 'quiz'].includes(tabName)) return;
  ui.activeLessonTab = tabName;

  document.querySelectorAll('.lesson-tab[data-lesson-tab]').forEach((btn) => {
    const active = btn.getAttribute('data-lesson-tab') === tabName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  document.querySelectorAll('.lesson-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `lesson-panel-${tabName}`);
  });

  if (tabName === 'practice') {
    runPlayground();
  }
}

function switchEditorLang(lang) {
  if (!['html', 'css', 'js'].includes(lang)) return;
  ui.activeEditorLang = lang;

  document.querySelectorAll('.editor-tab[data-editor-lang]').forEach((btn) => {
    const active = btn.getAttribute('data-editor-lang') === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  DOM.editorHtml.classList.toggle('active', lang === 'html');
  DOM.editorCss.classList.toggle('active', lang === 'css');
  DOM.editorJs.classList.toggle('active', lang === 'js');
}

function loadExampleIntoPlayground(exampleIndex) {
  const lesson = getLessonData(ui.activeLessonId);
  const ex = lesson?.examples?.[exampleIndex];
  if (!ex) return;

  if (ex.lang === 'html') {
    // Strip doctype/html/body wrapper if present so it runs smoothly inside body
    const bodyMatch = ex.code.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    DOM.editorHtml.value = bodyMatch ? bodyMatch[1].trim() : ex.code;
  } else if (ex.lang === 'css') {
    DOM.editorCss.value = ex.code;
  } else if (ex.lang === 'js') {
    DOM.editorJs.value = ex.code;
  }

  persistPlaygroundDraft();
  switchLessonTab('practice');
  switchEditorLang(ex.lang);
  showToast('info', 'Example Loaded', 'Press Run or edit the code to experiment!');
}

function persistPlaygroundDraft() {
  if (!ui.activeLessonId || !SKILL_MAP[ui.activeLessonId]) return;
  const lp = getLessonProgress(ui.activeLessonId);
  lp.draft = {
    html: DOM.editorHtml.value,
    css: DOM.editorCss.value,
    js: DOM.editorJs.value
  };
  clearTimeout(playgroundState.draftSaveTimer);
  playgroundState.draftSaveTimer = setTimeout(saveState, 300);
}

function resetPlaygroundCode() {
  const lesson = getLessonData(ui.activeLessonId);
  if (!lesson?.starter) return;
  DOM.editorHtml.value = lesson.starter.html;
  DOM.editorCss.value = lesson.starter.css;
  DOM.editorJs.value = lesson.starter.js;
  const lp = getLessonProgress(ui.activeLessonId);
  lp.draft = null;
  saveState();
  runPlayground();
  showToast('info', 'Code Reset', 'Starter code restored.');
}

function clearConsole() {
  playgroundState.logs = [];
  if (DOM.consoleCount) DOM.consoleCount.textContent = '0 logs';
  if (DOM.consoleOutput) {
    DOM.consoleOutput.innerHTML = '<span class="console-empty">No console output yet.</span>';
  }
}

function appendConsoleLine(level, message) {
  if (!DOM.consoleOutput) return;
  const empty = DOM.consoleOutput.querySelector('.console-empty');
  if (empty) empty.remove();

  const line = document.createElement('div');
  line.className = `console-line console-${level === 'error' ? 'error' : level === 'warn' ? 'warn' : 'log'}`;
  line.textContent = level === 'error' ? `Error: ${message}` : message;
  DOM.consoleOutput.appendChild(line);
  DOM.consoleOutput.scrollTop = DOM.consoleOutput.scrollHeight;
  DOM.consoleCount.textContent = `${playgroundState.logs.length} ${playgroundState.logs.length === 1 ? 'log' : 'logs'}`;
}

function buildSandboxSrcdoc(html, css, js, runId) {
  // Neutralize closing script tag sequence inside student JS so it cannot break out of <script>
  const safeJs = String(js || '').replace(/<\/script/gi, '<\\/script');
  const safeCss = String(css || '').replace(/<\/style/gi, '<\\/style');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; }
    ${safeCss}
  </style>
</head>
<body>
  ${html}
  <script>
    (function() {
      const RUN_ID = ${Number(runId)};
      const send = (level, args) => {
        try {
          const text = args.map((a) => {
            if (typeof a === 'string') return a;
            if (typeof a === 'undefined') return 'undefined';
            if (a === null) return 'null';
            try { return JSON.stringify(a); } catch { return String(a); }
          }).join(' ');
          parent.postMessage({ source: 'skilltree-sandbox', runId: RUN_ID, level, text }, '*');
        } catch {}
      };

      // Safe virtual console forwarding to parent panel
      const realConsole = window.console;
      window.console = {
        log: (...a) => { send('log', a); realConsole?.log?.(...a); },
        warn: (...a) => { send('warn', a); realConsole?.warn?.(...a); },
        error: (...a) => { send('error', a); realConsole?.error?.(...a); },
        info: (...a) => { send('log', a); realConsole?.info?.(...a); }
      };

      // Safe in-memory mock localStorage so LocalStorage lessons work inside sandbox="allow-scripts"
      const mem = new Map();
      const mockStorage = {
        getItem: (k) => (mem.has(String(k)) ? mem.get(String(k)) : null),
        setItem: (k, v) => { mem.set(String(k), String(v)); },
        removeItem: (k) => { mem.delete(String(k)); },
        clear: () => { mem.clear(); },
        get length() { return mem.size; },
        key: (i) => Array.from(mem.keys())[i] || null
      };
      try {
        Object.defineProperty(window, 'localStorage', { value: mockStorage, configurable: true });
      } catch {}

      window.addEventListener('error', (e) => {
        send('error', [e.message || 'Runtime error']);
      });
      window.addEventListener('unhandledrejection', (e) => {
        send('error', [e.reason?.message || String(e.reason || 'Unhandled rejection')]);
      });

      try {
        ${safeJs}
      } catch (err) {
        send('error', [err?.message || String(err)]);
      }

      setTimeout(() => {
        parent.postMessage({ source: 'skilltree-sandbox-done', runId: RUN_ID }, '*');
      }, 40);
    })();
  <\/script>
</body>
</html>`;
}

function runPlayground(onDone) {
  if (!DOM.playgroundPreview) return;
  clearConsole();
  playgroundState.runId += 1;
  const currentRunId = playgroundState.runId;

  clearTimeout(playgroundState.pendingCheckTimer);
  playgroundState.pendingCheckCallback = typeof onDone === 'function' ? onDone : null;

  const html = DOM.editorHtml.value;
  const css = DOM.editorCss.value;
  const js = DOM.editorJs.value;
  DOM.playgroundPreview.srcdoc = buildSandboxSrcdoc(html, css, js, currentRunId);

  if (typeof onDone === 'function') {
    // Fallback timeout so checks always complete even if async code hangs
    playgroundState.pendingCheckTimer = setTimeout(() => {
      if (playgroundState.pendingCheckCallback) {
        const cb = playgroundState.pendingCheckCallback;
        playgroundState.pendingCheckCallback = null;
        cb();
      }
    }, 350);
  }
}

function submitPracticeChallenge() {
  const skillId = ui.activeLessonId;
  const lesson = getLessonData(skillId);
  if (!lesson?.challenge) return;

  persistPlaygroundDraft();
  DOM.challengeSubmitBtn.disabled = true;

  runPlayground(() => {
    DOM.challengeSubmitBtn.disabled = false;
    const html = DOM.editorHtml.value;
    const css = DOM.editorCss.value;
    const js = DOM.editorJs.value;
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const helpers = {
      doc,
      html,
      css,
      js,
      cssClean: stripCssComments(css),
      jsClean: stripJsComments(js),
      consoleLogs: [...playgroundState.logs]
    };

    const results = lesson.challenge.checks.map((chk) => {
      let ok = false;
      try { ok = Boolean(chk.test(helpers)); } catch { ok = false; }
      return { label: chk.label, hint: chk.hint, ok };
    });

    const allPassed = results.every((r) => r.ok);
    const passedCount = results.filter((r) => r.ok).length;

    DOM.challengeFeedback.classList.remove('hidden', 'passed', 'failed');
    DOM.challengeFeedback.classList.add(allPassed ? 'passed' : 'failed');
    DOM.challengeFeedback.innerHTML = `
      <div class="feedback-summary" style="color: ${allPassed ? '#34d399' : '#fda4af'};">
        ${allPassed
          ? `All ${results.length}/${results.length} checks passed! Great work!`
          : `${passedCount}/${results.length} checks passed — review the items below and try again.`}
      </div>
      <ul class="feedback-list">
        ${results.map((r) => `
          <li class="feedback-item ${r.ok ? 'pass' : 'fail'}">
            ${getIcon(r.ok ? 'check-circle' : 'alert-triangle')}
            <div>
              <span>${escapeHtml(r.label)}</span>
              ${!r.ok ? `<span class="feedback-hint">Hint: ${escapeHtml(r.hint)}</span>` : ''}
            </div>
          </li>
        `).join('')}
      </ul>
    `;

    if (allPassed) {
      const lp = getLessonProgress(skillId);
      const wasPassed = lp.practicePassed;
      lp.practicePassed = true;
      recordLearningActivityForStreak();

      const xpRes = awardXp(PRACTICE_XP, `practice:${skillId}`);
      if (!wasPassed) {
        pushActivity({
          type: 'skill',
          title: `Passed practice challenge: ${SKILL_MAP[skillId].title}`,
          xp: xpRes.awarded ? PRACTICE_XP : 0
        });
        checkAndUnlockAchievements();
        SoundEngine.playXp();
        if (xpRes.awarded) {
          showToast('xp', `+${PRACTICE_XP} XP Earned`, `Practice challenge passed: ${SKILL_MAP[skillId].title}`);
        }
        if (xpRes.leveledUp) {
          SoundEngine.playLevelUp();
          showLevelUpModal(xpRes.newLevel);
        }
      } else {
        showToast('success', 'Checks Passed!', 'You already earned XP for this practice challenge.');
      }

      maybeCompleteLessonAndSkill(skillId);
      saveState();
      renderAll();
    } else {
      SoundEngine.playLocked();
      showToast('error', 'Not Quite Yet', `${passedCount}/${results.length} requirements met. Check the hints below!`);
    }
  });
}

function renderQuiz() {
  const lesson = getLessonData(ui.activeLessonId);
  if (!lesson?.quiz) return;

  DOM.lessonQuizList.innerHTML = lesson.quiz.map((q, qIdx) => {
    const chosen = ui.quizSelections[qIdx];
    const submitted = ui.quizSubmitted;
    const isCorrect = submitted && chosen === q.answer;
    const cardState = submitted ? (isCorrect ? 'correct' : 'incorrect') : '';

    return `
      <div class="quiz-question-card ${cardState}">
        <div class="quiz-question-title">${qIdx + 1}. ${escapeHtml(q.question)}</div>
        <div class="quiz-options">
          ${q.options.map((opt, optIdx) => {
            const isSelected = chosen === optIdx;
            let optCls = isSelected ? 'selected' : '';
            if (submitted) {
              if (optIdx === q.answer) optCls = 'correct-choice';
              else if (isSelected && optIdx !== q.answer) optCls = 'wrong-choice';
            }
            return `
              <label class="quiz-option ${optCls}">
                <input
                  type="radio"
                  name="quiz-q-${qIdx}"
                  value="${optIdx}"
                  data-quiz-q="${qIdx}"
                  ${isSelected ? 'checked' : ''}
                  ${submitted ? 'disabled' : ''}
                />
                <span>${escapeHtml(opt)}</span>
              </label>
            `;
          }).join('')}
        </div>
        ${submitted ? `
          <div class="quiz-explanation">
            <strong>${isCorrect ? 'Correct!' : 'Incorrect.'}</strong> ${escapeHtml(q.explanation)}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  if (ui.quizSubmitted) {
    DOM.quizSubmitBtn.classList.add('hidden');
    DOM.quizRetryBtn.classList.remove('hidden');
  } else {
    DOM.quizSubmitBtn.classList.remove('hidden');
    DOM.quizRetryBtn.classList.add('hidden');
    DOM.quizScoreSummary.textContent = '';
  }
}

function submitQuiz() {
  const skillId = ui.activeLessonId;
  const lesson = getLessonData(skillId);
  if (!lesson?.quiz) return;

  const total = lesson.quiz.length;
  const answered = lesson.quiz.filter((_, idx) => ui.quizSelections[idx] !== undefined).length;
  if (answered < total) {
    showToast('error', 'Answer All Questions', `Please answer all ${total} questions before checking.`);
    return;
  }

  let correctCount = 0;
  lesson.quiz.forEach((q, idx) => {
    if (ui.quizSelections[idx] === q.answer) correctCount += 1;
  });

  const scorePct = Math.round((correctCount / total) * 100);
  const passed = (correctCount / total) >= QUIZ_PASS_RATIO;

  ui.quizSubmitted = true;
  renderQuiz();

  const lp = getLessonProgress(skillId);
  lp.bestQuizScore = Math.max(lp.bestQuizScore || 0, scorePct);

  DOM.quizScoreSummary.style.color = passed ? '#34d399' : '#fda4af';
  DOM.quizScoreSummary.textContent = passed
    ? `Score: ${correctCount}/${total} (${scorePct}%) — Quiz Passed!`
    : `Score: ${correctCount}/${total} (${scorePct}%) — Need at least 67% to pass. Review explanations and retry!`;

  if (passed) {
    const alreadyPassed = lp.quizPassed;
    lp.quizPassed = true;
    recordLearningActivityForStreak();

    const xpRes = awardXp(QUIZ_XP, `quiz:${skillId}`);
    if (!alreadyPassed) {
      pushActivity({
        type: 'mission',
        title: `Passed quiz: ${SKILL_MAP[skillId].title} (${scorePct}%)`,
        xp: xpRes.awarded ? QUIZ_XP : 0
      });
      checkAndUnlockAchievements();
      SoundEngine.playXp();
      if (xpRes.awarded) {
        showToast('xp', `+${QUIZ_XP} XP Earned`, `Quiz passed (${scorePct}%) for ${SKILL_MAP[skillId].title}`);
      }
      if (xpRes.leveledUp) {
        SoundEngine.playLevelUp();
        showLevelUpModal(xpRes.newLevel);
      }
    } else {
      showToast('success', 'Quiz Passed!', `You scored ${scorePct}%. (Quiz XP already awarded.)`);
    }

    maybeCompleteLessonAndSkill(skillId);
  } else {
    SoundEngine.playLocked();
    showToast('error', 'Try Again', `You scored ${correctCount}/${total}. Read the explanations and click Retry Quiz.`);
  }

  saveState();
  renderAll();
}

function retryQuiz() {
  ui.quizSelections = {};
  ui.quizSubmitted = false;
  renderQuiz();
}

function maybeCompleteLessonAndSkill(skillId) {
  const lp = getLessonProgress(skillId);
  if (!lp.practicePassed || !lp.quizPassed) return;

  if (!lp.completedAt) {
    lp.completedAt = new Date().toISOString();
  }

  // Sync with Skill Tree automatically if skill is not yet marked complete
  if (!state.completedSkills.includes(skillId) && getSkillStatus(skillId) !== 'locked') {
    const skill = SKILL_MAP[skillId];
    state.completedSkills.push(skillId);
    state.skillCompletedAt[skillId] = new Date().toISOString();
    const xpRes = awardXp(skill.xp, `skill:${skillId}`);
    pushActivity({
      type: 'skill',
      title: `Mastered skill via lesson: ${skill.title}`,
      xp: xpRes.awarded ? skill.xp : 0
    });
    checkAndUnlockAchievements();

    const unlockedNow = getDownstreamSkills(skillId).filter((s) => getSkillStatus(s.id) === 'available');
    const note = unlockedNow.length > 0 ? ` Unlocked ${unlockedNow.length} new skill${unlockedNow.length > 1 ? 's' : ''}!` : '';
    SoundEngine.playSkillUnlock();
    showToast('success', `Skill Mastered: ${skill.title}`, `+${xpRes.awarded ? skill.xp : 0} XP.${note}`);
    if (xpRes.leveledUp) {
      SoundEngine.playLevelUp();
      showLevelUpModal(xpRes.newLevel);
    }
  }
}

function bindLessonEvents() {
  // Listen for sandboxed iframe console output safely
  window.addEventListener('message', (e) => {
    const data = e.data;
    if (!data || typeof data !== 'object') return;
    if (data.runId !== playgroundState.runId) return;

    if (data.source === 'skilltree-sandbox') {
      playgroundState.logs.push(String(data.text));
      appendConsoleLine(data.level || 'log', String(data.text));
    } else if (data.source === 'skilltree-sandbox-done') {
      clearTimeout(playgroundState.pendingCheckTimer);
      if (playgroundState.pendingCheckCallback) {
        const cb = playgroundState.pendingCheckCallback;
        playgroundState.pendingCheckCallback = null;
        cb();
      }
    }
  });

  // Auto-save editor drafts & support Tab indentation in code editors
  [DOM.editorHtml, DOM.editorCss, DOM.editorJs].forEach((editor) => {
    if (!editor) return;
    editor.addEventListener('input', persistPlaygroundDraft);
    editor.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.value = editor.value.substring(0, start) + '  ' + editor.value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + 2;
        persistPlaygroundDraft();
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runPlayground();
      }
    });
  });

  DOM.playgroundRunBtn?.addEventListener('click', () => runPlayground());
  DOM.playgroundResetBtn?.addEventListener('click', resetPlaygroundCode);
  DOM.playgroundClearConsoleBtn?.addEventListener('click', clearConsole);
  DOM.challengeSubmitBtn?.addEventListener('click', submitPracticeChallenge);

  // Quiz selection & actions
  DOM.lessonQuizList?.addEventListener('change', (e) => {
    const input = e.target.closest('input[data-quiz-q]');
    if (!input || ui.quizSubmitted) return;
    const qIdx = Number(input.getAttribute('data-quiz-q'));
    ui.quizSelections[qIdx] = Number(input.value);
    renderQuiz();
  });
  DOM.quizSubmitBtn?.addEventListener('click', submitQuiz);
  DOM.quizRetryBtn?.addEventListener('click', retryQuiz);

  // Prev / Next lesson buttons
  DOM.lessonPrevBtn?.addEventListener('click', () => {
    const prevId = DOM.lessonPrevBtn.getAttribute('data-nav-lesson');
    if (prevId) openLesson(prevId, 'learn');
  });
  DOM.lessonNextBtn?.addEventListener('click', () => {
    const nextId = DOM.lessonNextBtn.getAttribute('data-nav-lesson');
    if (nextId) openLesson(nextId, 'learn');
  });
}

/* --------------------------------------------------------------------------
   13. Application Bootstrap
   -------------------------------------------------------------------------- */

function init() {
  cacheDom();
  hydrateStaticIcons();
  bindEvents();
  bindLessonEvents();
  renderAll();
  checkOnboarding();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (ui.activeView === 'skill-tree') drawSkillTreeLinks();
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
