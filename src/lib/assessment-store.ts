import {
  TITLE_BASE_SCORES,
  TASK_WEIGHTS,
  TOOL_WEIGHTS,
  TEAM_CHANGE_MODIFIERS,
  EXPERIENCE_MODIFIERS,
  TASK_STRENGTHS,
  type Experience,
  type TeamChange,
} from '../data/assessment';

export interface AssessmentAnswers {
  language: string | null;
  customLanguage: string;
  background: string[];
  customBackground: string;
  jobTitle: string | null;
  experience: Experience | null;
  tasks: string[];
  teamChange: TeamChange | null;
  tools: string[];
}

export interface ConversationResult {
  strengths: string[];
  pathwayIds: string[];
  language: string;
  headline: string;
  summary: string;
}

export interface ScoreResult {
  score: number;
  zone: 'low' | 'medium' | 'high';
  summary: string;
  strengths: string[];
}

const initial: AssessmentAnswers = {
  language: null,
  customLanguage: '',
  background: [],
  customBackground: '',
  jobTitle: null,
  experience: null,
  tasks: [],
  teamChange: null,
  tools: [],
};

let _answers: AssessmentAnswers = { ...initial };
let _conversationResult: ConversationResult | null = null;
let _listeners: Array<() => void> = [];

function notify() {
  _listeners.forEach((fn) => fn());
}

function computeScore(): ScoreResult {
  const { jobTitle, experience, tasks, teamChange, tools } = _answers;

  const base = jobTitle ? (TITLE_BASE_SCORES[jobTitle] ?? 65) : 65;

  const taskRaw = tasks.reduce((sum, t) => sum + (TASK_WEIGHTS[t] ?? 0), 0);
  const taskMod = Math.min(taskRaw, 15);

  const teamMod = teamChange ? (TEAM_CHANGE_MODIFIERS[teamChange] ?? 0) : 0;

  const toolRaw = tools.reduce((sum, t) => sum + (TOOL_WEIGHTS[t] ?? 0), 0);
  const toolMod = Math.min(Math.max(toolRaw, -5), 8);

  const expMod = experience ? (EXPERIENCE_MODIFIERS[experience] ?? 0) : 0;

  const raw = base + taskMod + teamMod + toolMod + expMod;
  const score = Math.min(100, Math.max(0, raw));

  const zone: ScoreResult['zone'] =
    score < 45 ? 'low' : score < 68 ? 'medium' : 'high';

  // Identify protective strengths from tasks
  const strengthSet = new Set<string>();
  for (const task of tasks) {
    const s = TASK_STRENGTHS[task];
    if (s) strengthSet.add(s);
  }
  // Always surface at least two strengths even if no tasks selected
  if (strengthSet.size === 0) strengthSet.add('communication and coordination');
  if (strengthSet.size < 2) strengthSet.add('attention to detail and accuracy');
  const strengths = Array.from(strengthSet).slice(0, 3);

  const summary = buildSummary(score, zone, strengths);

  return { score, zone, summary, strengths };
}

function buildSummary(
  score: number,
  zone: ScoreResult['zone'],
  strengths: string[],
): string {
  const s1 = strengths[0] ?? 'communication';
  const s2 = strengths[1] ?? 'attention to detail';

  if (zone === 'low') {
    return `Your role has lower exposure to AI automation in the next 3–5 years. The good news is that your skills in ${s1} and ${s2} are becoming more valuable with AI, not less — and there are clear paths forward if you want to get ahead of the curve.`;
  }
  if (zone === 'medium') {
    return `Your role has moderate exposure to AI automation in the next 3–5 years. Parts of your day will change — but your strengths in ${s1} and ${s2} are things AI still can't replicate well. People who move now tend to have the most options.`;
  }
  return `Your role has higher exposure to AI automation in the next 3–5 years. That's not a judgment — it's information. Your skills in ${s1} and ${s2} transfer well to adjacent roles that are growing, and connecting with people in similar situations helps a lot.`;
}

export const assessmentStore = {
  getAnswers: (): AssessmentAnswers => ({ ..._answers }),

  getScore: (): ScoreResult => computeScore(),

  setLanguage: (language: string | null, custom = '') => {
    _answers = { ..._answers, language, customLanguage: custom };
    notify();
  },

  setBackground: (background: string[], custom = '') => {
    _answers = { ..._answers, background, customBackground: custom };
    notify();
  },

  setJobTitle: (jobTitle: string | null) => {
    _answers = { ..._answers, jobTitle };
    notify();
  },

  setExperience: (experience: Experience | null) => {
    _answers = { ..._answers, experience };
    notify();
  },

  setTasks: (tasks: string[]) => {
    _answers = { ..._answers, tasks };
    notify();
  },

  setTeamChange: (teamChange: TeamChange | null) => {
    _answers = { ..._answers, teamChange };
    notify();
  },

  setTools: (tools: string[]) => {
    _answers = { ..._answers, tools };
    notify();
  },

  setConversationResult: (result: ConversationResult) => {
    _conversationResult = result;
    notify();
  },

  getConversationResult: (): ConversationResult | null => _conversationResult,

  reset: () => {
    _answers = { ...initial };
    _conversationResult = null;
    notify();
  },

  subscribe: (fn: () => void): (() => void) => {
    _listeners.push(fn);
    return () => {
      _listeners = _listeners.filter((l) => l !== fn);
    };
  },
};
