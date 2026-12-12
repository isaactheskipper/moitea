export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Academics', href: '/academics' },
  { label: 'Student Life', href: '/student-life' },
  { label: 'News', href: '/news' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
] as const;

export const footerLinks = [
  ...navLinks,
  { label: 'Admissions', href: '/admissions' },
] as const;

export const sources = {
  profile: 'https://educationnewshub.co.ke/moi-tea-girls-senior-school-in-kericho-county',
  results: 'https://static.educationnewshub.co.ke/moi-tea-girls-high-schools-kcse-2025-results-analysis-grade-count/',
  history: 'https://newsblaze.co.ke/complete-guide-on-moi-tea-girls-high-secondary-school-kcse-performance-location-history-fees-contacts-portal-login-postal-address-knec-code-photos-and-admissions/',
  aiTraining: 'https://kenyanews.go.ke/kericho-teachers-trained-on-ai',
  dormitory: 'https://www.linkedin.com/posts/kenya-tea-growers-association_ktga-education-communitydevelopment-activity-7479805655244173312-1MEF',
  placement: 'https://placement.education.go.ke/',
  selection: 'https://selection.education.go.ke/about',
  pathways: 'https://selection.education.go.ke/pathways',
  ktga: 'https://ktga.or.ke/csr-projects/',
  photoLicense: 'https://www.pexels.com/license/',
} as const;

export const pathways = [
  {
    number: '01',
    name: 'STEM',
    fullName: 'Science, Technology, Engineering & Mathematics',
    tracks: ['Pure Sciences', 'Applied Sciences', 'Technical Studies'],
    description: 'Scientific inquiry, digital literacy and applied technical study for learners who enjoy investigating how things work.',
  },
  {
    number: '02',
    name: 'Social Sciences',
    fullName: 'Languages, Humanities & Business',
    tracks: ['Languages & Literature', 'Humanities & Business Studies'],
    description: 'Language, human society and enterprise for learners interested in people, ideas, communication and organisations.',
  },
  {
    number: '03',
    name: 'Arts & Sports',
    fullName: 'Arts & Sports Science',
    tracks: ['Arts', 'Sports & Recreation'],
    description: 'Creative and athletic disciplines that give artistic expression, performance and physical education a place in Senior School.',
  },
] as const;

export const milestones = [
  {
    year: '2018',
    value: '73.962',
    title: 'Reported top KCSE position in Kericho County',
    note: 'Newsblaze records a performance index of 73.962 for the 2018 cohort.',
    source: sources.history,
    sourceLabel: 'Newsblaze',
  },
  {
    year: '2025',
    value: '93.38%',
    title: 'Reported university-entry grades',
    note: '127 of 136 candidates achieved C+ or above in third-party reporting of the 2025 KCSE results.',
    source: sources.results,
    sourceLabel: 'Education News Hub',
  },
  {
    year: '2026',
    value: '120',
    title: 'Teachers trained on campus',
    note: 'The school hosted a three-day CEMASTEA programme on responsible AI use in CBE classrooms.',
    source: sources.aiTraining,
    sourceLabel: 'Kenya News Agency',
  },
] as const;

export const newsItems = [
  {
    date: '06 Jul 2026',
    category: 'Boarding',
    title: 'KTGA announces a 192-place dormitory for Moi Tea Girls',
    summary: 'The school sponsor reports the dedication of a new students’ dormitory and continued investment in learning infrastructure.',
    source: sources.dormitory,
    sourceLabel: 'Read KTGA’s announcement',
  },
  {
    date: '16 Apr 2026',
    category: 'Professional learning',
    title: 'Moi Tea Girls hosts CEMASTEA AI-in-education training',
    summary: 'A three-day programme brought 120 senior-school teachers together to examine practical, responsible uses of AI in CBE teaching.',
    source: sources.aiTraining,
    sourceLabel: 'Read Kenya News Agency',
  },
  {
    date: 'Jan 2026',
    category: 'Academic record',
    title: 'Reported 2025 KCSE results show 127 university-entry grades',
    summary: 'Education publications report 127 candidates at C+ or above from a cohort of 136, with a mean of 8.66.',
    source: sources.results,
    sourceLabel: 'Review the published results',
  },
] as const;

export const photographyCredits = [
  { label: 'Hero portrait — iLead Rwanda', href: 'https://www.pexels.com/photo/confident-student-outdoors-in-school-uniform-30649799/' },
  { label: 'Kenyan farmland — Lil Kym Kenya', href: 'https://www.pexels.com/photo/aerial-view-of-green-croplands-in-the-countryside-19510350/' },
  { label: 'Classroom collaboration — Tosin Olowoleni', href: 'https://www.pexels.com/photo/african-school-students-engaged-in-classroom-activity-34211750/' },
  { label: 'Science portrait — R F', href: 'https://www.pexels.com/photo/focused-african-american-teenage-chemist-working-on-formula-in-scientific-center-3825461/' },
  { label: 'Student community — Tosin Olowoleni', href: 'https://www.pexels.com/photo/smiling-schoolchildren-in-uniform-share-a-moment-34162710/' },
  { label: 'Students in transition — Tosin Olowoleni', href: 'https://www.pexels.com/photo/diverse-high-school-girls-in-classroom-setting-34211744/' },
  { label: 'Student friendship — Andy Coffie', href: 'https://www.pexels.com/photo/smiling-african-students-inside-classroom-36830932/' },
  { label: 'Sports portrait — Mary Taylor', href: 'https://www.pexels.com/photo/smiling-diverse-schoolgirls-looking-at-camera-5896972/' },
] as const;
