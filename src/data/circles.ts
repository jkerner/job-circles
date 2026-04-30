export interface CircleMember {
  id: string;
  initials: string;
  color: string;
}

export interface Circle {
  id: string;
  name: string;
  tagline: string;
  memberCount: number;
  members: CircleMember[];
  nextMeeting: string;
  nextMeetingDate: string;
  location: string;
  isVirtual: boolean;
  language: string;
  tags: string[];
  description: string;
  recentActivity: string;
  facilitator: string;
  roleFilter: string;
  neighborhoodFilter: string;
  stageFilter: string;
}

export const CIRCLES: Circle[] = [
  {
    id: 'cs-brooklyn',
    name: 'Customer Service in Transition',
    tagline: 'Brooklyn cohort',
    memberCount: 8,
    members: [
      { id: '1', initials: 'ML', color: '#43B1E8' },
      { id: '2', initials: 'TA', color: '#AAA8D6' },
      { id: '3', initials: 'RJ', color: '#F59E0B' },
      { id: '4', initials: 'DS', color: '#7999C1' },
      { id: '5', initials: 'YM', color: '#43B1E8' },
    ],
    nextMeeting: 'Thursday, May 8 at 6:00 PM',
    nextMeetingDate: 'Thu May 8',
    location: 'ShapeShifter Lab, Park Slope',
    isVirtual: false,
    language: 'English',
    tags: ['Customer service', 'Brooklyn', 'Getting started'],
    description:
      'A small group of customer service workers in Brooklyn — call centers, retail, support desks — figuring out what AI tools are actually doing to our work, and what we want to do next. We meet every other Thursday at ShapeShifter Lab.',
    recentActivity: 'Last week: we broke down what "AI-powered support" actually means at most companies — and why the human layer still matters.',
    facilitator: 'Maya L.',
    roleFilter: 'Customer service',
    neighborhoodFilter: 'Brooklyn',
    stageFilter: 'Getting started',
  },
  {
    id: 'admin-queens',
    name: 'Admin Pros Building What\'s Next',
    tagline: 'Queens / virtual',
    memberCount: 12,
    members: [
      { id: '1', initials: 'CP', color: '#AAA8D6' },
      { id: '2', initials: 'LN', color: '#43B1E8' },
      { id: '3', initials: 'AM', color: '#F59E0B' },
      { id: '4', initials: 'TW', color: '#7999C1' },
      { id: '5', initials: 'JR', color: '#43B1E8' },
    ],
    nextMeeting: 'Tuesday, May 6 at 7:00 PM',
    nextMeetingDate: 'Tue May 6',
    location: 'Virtual (Zoom)',
    isVirtual: true,
    language: 'English / Español',
    tags: ['Admin', 'Executive assistant', 'Queens', 'Bilingual'],
    description:
      'Executive and administrative assistants at all levels. We share what tools are being pushed on us, what we\'re actually using, and how to turn our coordination skills into something more strategic. Bilingual in English and Spanish.',
    recentActivity: 'Last week: members shared salary data from adjacent ops roles — eye-opening for several people.',
    facilitator: 'Carmen P.',
    roleFilter: 'Admin & executive support',
    neighborhoodFilter: 'Queens',
    stageFilter: 'Exploring options',
  },
  {
    id: 'legal-manhattan',
    name: 'Legal & Paralegal Futures',
    tagline: 'Manhattan cohort',
    memberCount: 6,
    members: [
      { id: '1', initials: 'NB', color: '#7999C1' },
      { id: '2', initials: 'PK', color: '#43B1E8' },
      { id: '3', initials: 'SV', color: '#AAA8D6' },
      { id: '4', initials: 'EH', color: '#F59E0B' },
      { id: '5', initials: 'DO', color: '#7999C1' },
    ],
    nextMeeting: 'Wednesday, May 7 at 5:30 PM',
    nextMeetingDate: 'Wed May 7',
    location: 'ShapeShifter Lab, Park Slope',
    isVirtual: false,
    language: 'English',
    tags: ['Paralegal', 'Legal assistant', 'Manhattan'],
    description:
      'Paralegals and legal assistants navigating AI tools that are reshaping document review, research, and contract work. We look at where the real legal judgment happens — and how to get more of it.',
    recentActivity: 'Last week: deep dive into what Harvey AI and Contract Express actually do — and what they can\'t replace.',
    facilitator: 'Nadia B.',
    roleFilter: 'Legal',
    neighborhoodFilter: 'Manhattan',
    stageFilter: 'Making a move',
  },
  {
    id: 'healthcare-admin',
    name: 'Healthcare Admin Futures',
    tagline: 'Brooklyn / Haitian Creole & English',
    memberCount: 9,
    members: [
      { id: '1', initials: 'JJ', color: '#F59E0B' },
      { id: '2', initials: 'MC', color: '#43B1E8' },
      { id: '3', initials: 'RB', color: '#AAA8D6' },
      { id: '4', initials: 'KF', color: '#7999C1' },
      { id: '5', initials: 'AD', color: '#43B1E8' },
    ],
    nextMeeting: 'Monday, May 5 at 6:00 PM',
    nextMeetingDate: 'Mon May 5',
    location: 'ShapeShifter Lab, Park Slope',
    isVirtual: false,
    language: 'English / Haitian Creole',
    tags: ['Healthcare admin', 'Medical billing', 'Brooklyn', 'Bilingual'],
    description:
      'Medical billing, records, and front-office staff in Brooklyn working through what automation means for healthcare admin — and how to build toward clinical operations or patient advocacy roles.',
    recentActivity: 'Last week: walkthrough of AI-assisted prior auth tools and what billers actually still have to do.',
    facilitator: 'Jean J.',
    roleFilter: 'Healthcare admin',
    neighborhoodFilter: 'Brooklyn',
    stageFilter: 'Getting started',
  },
  {
    id: 'retail-bk-queens',
    name: 'Retail Managers Navigating Change',
    tagline: 'Brooklyn & Queens / virtual',
    memberCount: 11,
    members: [
      { id: '1', initials: 'OT', color: '#43B1E8' },
      { id: '2', initials: 'BG', color: '#AAA8D6' },
      { id: '3', initials: 'IW', color: '#F59E0B' },
      { id: '4', initials: 'MS', color: '#7999C1' },
      { id: '5', initials: 'PL', color: '#43B1E8' },
    ],
    nextMeeting: 'Saturday, May 10 at 10:00 AM',
    nextMeetingDate: 'Sat May 10',
    location: 'Virtual (Zoom)',
    isVirtual: true,
    language: 'English / Español',
    tags: ['Retail', 'Management', 'Brooklyn', 'Queens', 'Bilingual'],
    description:
      'Store managers and floor leads who are watching inventory systems and scheduling tools automate parts of what they do — and figuring out how their people skills and operational knowledge translate to roles in retail tech, operations, or supply chain.',
    recentActivity: 'Last week: members shared job descriptions from operations manager roles at e-commerce companies — big overlap with what we already do.',
    facilitator: 'Omar T.',
    roleFilter: 'Retail',
    neighborhoodFilter: 'Brooklyn',
    stageFilter: 'Exploring options',
  },
  {
    id: 'call-center-bk',
    name: 'Call Center Workers Circle',
    tagline: 'Brooklyn cohort',
    memberCount: 7,
    members: [
      { id: '1', initials: 'VR', color: '#AAA8D6' },
      { id: '2', initials: 'TM', color: '#43B1E8' },
      { id: '3', initials: 'GL', color: '#F59E0B' },
      { id: '4', initials: 'SK', color: '#7999C1' },
      { id: '5', initials: 'FC', color: '#AAA8D6' },
    ],
    nextMeeting: 'Friday, May 9 at 5:00 PM',
    nextMeetingDate: 'Fri May 9',
    location: 'ShapeShifter Lab, Park Slope',
    isVirtual: false,
    language: 'English',
    tags: ['Call center', 'Brooklyn', 'Making a move'],
    description:
      'Call center agents — inbound, outbound, healthcare, finance — talking honestly about what AI voice tools are replacing, what they\'re not, and how to use the listening and de-escalation skills we\'ve built in roles that are growing.',
    recentActivity: 'Last week: one member landed an interview for a quality assurance role at an AI company — we workshopped her pitch.',
    facilitator: 'Valerie R.',
    roleFilter: 'Customer service',
    neighborhoodFilter: 'Brooklyn',
    stageFilter: 'Making a move',
  },
];

export const ROLE_FILTERS = ['All roles', 'Customer service', 'Admin & executive support', 'Legal', 'Healthcare admin', 'Retail'];
export const NEIGHBORHOOD_FILTERS = ['All neighborhoods', 'Brooklyn', 'Queens', 'Manhattan', 'Virtual'];
export const STAGE_FILTERS = ['All stages', 'Getting started', 'Exploring options', 'Making a move'];
export const LANGUAGE_FILTERS = ['All languages', 'English only', 'Bilingual'];
