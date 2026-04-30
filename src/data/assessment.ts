export const LANGUAGES = [
  'English',
  'Spanish / Español',
  'Mandarin / 中文',
  'Cantonese / 廣東話',
  'Russian / Русский',
  'Haitian Creole / Kreyòl Ayisyen',
  'Bengali / বাংলা',
  'Arabic / العربية',
  'Korean / 한국어',
  'French / Français',
] as const;

export const BACKGROUNDS = [
  'Hispanic or Latino/a/e',
  'Black or African American',
  'Asian or Asian American',
  'White',
  'Middle Eastern or North African',
  'Native American or Alaska Native',
  'Native Hawaiian or Pacific Islander',
  'Multiracial',
  'Prefer to self-describe',
  'Prefer not to say',
] as const;

export const JOB_TITLES = [
  'Customer service rep',
  'Executive assistant',
  'Administrative assistant',
  'Receptionist',
  'Paralegal',
  'Legal assistant',
  'Data entry clerk',
  'Medical billing specialist',
  'Medical records clerk',
  'Accounts payable clerk',
  'Bookkeeper',
  'Retail associate',
  'Retail manager',
  'Call center agent',
  'Claims processor',
  'HR assistant',
  'Marketing coordinator',
  'Junior analyst',
  'Content moderator',
  'Recruiting coordinator',
] as const;

export type JobTitle = typeof JOB_TITLES[number];

// Base exposure scores per role (0–100). Higher = more exposed to AI automation.
export const TITLE_BASE_SCORES: Record<string, number> = {
  'Customer service rep': 78,
  'Executive assistant': 71,
  'Administrative assistant': 75,
  'Receptionist': 69,
  'Paralegal': 62,
  'Legal assistant': 64,
  'Data entry clerk': 85,
  'Medical billing specialist': 72,
  'Medical records clerk': 70,
  'Accounts payable clerk': 79,
  'Bookkeeper': 68,
  'Retail associate': 45,
  'Retail manager': 38,
  'Call center agent': 82,
  'Claims processor': 80,
  'HR assistant': 66,
  'Marketing coordinator': 55,
  'Junior analyst': 60,
  'Content moderator': 58,
  'Recruiting coordinator': 63,
};

export const EXPERIENCE_OPTIONS = [
  { label: 'Less than a year', value: '<1yr' },
  { label: '1 to 3 years', value: '1-3yr' },
  { label: '3 to 5 years', value: '3-5yr' },
  { label: 'More than 5 years', value: '5+yr' },
] as const;

export type Experience = typeof EXPERIENCE_OPTIONS[number]['value'];

export const TASKS = [
  'Answering emails',
  'Taking calls',
  'Scheduling',
  'Data entry',
  'Document review',
  'Customer support',
  'Reporting',
  'Drafting documents',
  'Processing forms',
  'Research',
  'Managing people',
  'Vendor or contract work',
] as const;

// How much each task adds to exposure score (max total capped at +15)
export const TASK_WEIGHTS: Record<string, number> = {
  'Data entry': 5,
  'Processing forms': 5,
  'Document review': 4,
  'Reporting': 3,
  'Scheduling': 3,
  'Answering emails': 2,
  'Drafting documents': 1,
  'Taking calls': 1,
  'Customer support': 1,
  'Research': 1,
  'Managing people': 0,
  'Vendor or contract work': 0,
};

export const TEAM_CHANGE_OPTIONS = [
  { label: 'It\'s grown', value: 'grown' },
  { label: 'Stayed about the same', value: 'same' },
  { label: 'Gotten smaller', value: 'smaller' },
  { label: 'Been restructured', value: 'restructured' },
  { label: 'I was let go', value: 'let-go' },
] as const;

export type TeamChange = typeof TEAM_CHANGE_OPTIONS[number]['value'];

export const TEAM_CHANGE_MODIFIERS: Record<string, number> = {
  'grown': -5,
  'same': 0,
  'smaller': 8,
  'restructured': 5,
  'let-go': 15,
};

export const TOOLS = [
  'Excel or Google Sheets',
  'Email (Outlook, Gmail)',
  'Google Workspace',
  'Microsoft Office',
  'Salesforce',
  'Zendesk',
  'Slack',
  'Internal tools',
  'Custom or proprietary software',
  'SAP or Oracle',
  'QuickBooks',
  'ATS (Workday, Greenhouse, etc.)',
] as const;

// How much each tool adds to exposure (max total capped at +8)
export const TOOL_WEIGHTS: Record<string, number> = {
  'Excel or Google Sheets': 2,
  'Email (Outlook, Gmail)': 2,
  'Google Workspace': 1,
  'Microsoft Office': 1,
  'Salesforce': 1,
  'Zendesk': 2,
  'Slack': 0,
  'Internal tools': 0,
  'Custom or proprietary software': -2,
  'SAP or Oracle': 1,
  'QuickBooks': 1,
  'ATS (Workday, Greenhouse, etc.)': 0,
};

export const EXPERIENCE_MODIFIERS: Record<string, number> = {
  '<1yr': 3,
  '1-3yr': 0,
  '3-5yr': -2,
  '5+yr': -5,
};

// Maps tasks to the protective strengths they represent
export const TASK_STRENGTHS: Record<string, string> = {
  'Taking calls': 'real-time problem-solving',
  'Customer support': 'customer empathy and relationship management',
  'Drafting documents': 'writing and clear communication',
  'Document review': 'attention to detail and pattern recognition',
  'Scheduling': 'coordination and priority management',
  'Reporting': 'data synthesis and storytelling',
  'Research': 'critical thinking and synthesis',
  'Managing people': 'leadership and team coordination',
  'Vendor or contract work': 'negotiation and relationship management',
  'Answering emails': 'written communication',
  'Data entry': 'precision and systematic thinking',
  'Processing forms': 'process compliance and accuracy',
};
