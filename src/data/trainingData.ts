export type EmployeeRole = 'Cook' | 'Server' | 'Cleaner';

export type TrainingStatus = 'Completed' | 'In Progress' | 'Not Started';

export type ProgressStage =
  | 'completed'
  | 'stopped_q3'
  | 'stopped_other'
  | 'opened_no_quiz'
  | 'never_opened';

export interface CourseStep {
  label: string;
  state: 'done' | 'stopped' | 'pending';
  detail: string;
}

export interface EmployeeRecord {
  id: string;
  name: string;
  role: EmployeeRole;
  location: string;
  shift: 'Morning' | 'Afternoon' | 'Evening';
  status: TrainingStatus;
  stage: ProgressStage;
  progressLabel: string;
  progressPercent: number;
  lastActivity: string;
  lastActivityTimestamp: number;
  device: string;
  attempts: number;
  inspectionReady: boolean;
  stoppedQuestion?: string;
  defaultNote: string;
  steps: CourseStep[];
}

export interface ChainSummary {
  restaurants: number;
  totalEmployees: number;
  completed: number;
  neverOpened: number;
  openedNoQuiz: number;
  stoppedAtQ3: number;
  stoppedOtherQuestions: number;
  quizStartedIncomplete: number;
  incompleteTotal: number;
  completionRate: number;
}

/**
 * Exact chain-wide assignment figures across all 40 restaurants (1,200 employees).
 * Categories are mutually exclusive: 480 + 240 + 60 + 330 + 90 = 1,200.
 */
export const CHAIN_SUMMARY: ChainSummary = {
  restaurants: 40,
  totalEmployees: 1200,
  completed: 480,
  neverOpened: 240,
  openedNoQuiz: 60,
  stoppedAtQ3: 330,
  stoppedOtherQuestions: 90,
  quizStartedIncomplete: 420, // 330 + 90
  incompleteTotal: 720, // 240 + 60 + 330 + 90
  completionRate: 40,
};

export const CHAIN_COHORT_BREAKDOWN = [
  {
    id: 'completed' as ProgressStage,
    label: 'Completed on time',
    count: CHAIN_SUMMARY.completed,
    percent: 40.0,
    colorHex: '#0F766E',
  },
  {
    id: 'never_opened' as ProgressStage,
    label: 'Never opened the course',
    count: CHAIN_SUMMARY.neverOpened,
    percent: 20.0,
    colorHex: '#B91C1C',
  },
  {
    id: 'opened_no_quiz' as ProgressStage,
    label: "Opened but didn't start quiz",
    count: CHAIN_SUMMARY.openedNoQuiz,
    percent: 5.0,
    colorHex: '#D97706',
  },
  {
    id: 'stopped_q3' as ProgressStage,
    label: 'Stopped at Question 3',
    count: CHAIN_SUMMARY.stoppedAtQ3,
    percent: 27.5,
    colorHex: '#DC2626',
  },
  {
    id: 'stopped_other' as ProgressStage,
    label: 'Stopped at other questions',
    count: CHAIN_SUMMARY.stoppedOtherQuestions,
    percent: 7.5,
    colorHex: '#64748B',
  },
];

export const ILLUSTRATIVE_LOCATIONS = [
  'All 40 Restaurants (Chain-wide)',
  'My Restaurant — Harbor Street #04 (Demo)',
  'Harbor Street #04 (Sample)',
  'Central Market #11 (Sample)',
  'Northgate Plaza #18 (Sample)',
  'Riverside Commons #27 (Sample)',
  'Westside Crossing #33 (Sample)',
];

function buildSteps(stage: ProgressStage, stoppedQuestion?: string): CourseStep[] {
  if (stage === 'completed') {
    return [
      { label: 'Course Opened', state: 'done', detail: 'Opened via personal mobile app' },
      { label: 'Safety Modules', state: 'done', detail: 'Reviewed core food handling lessons' },
      { label: 'Quiz Started', state: 'done', detail: 'Began annual assessment' },
      { label: 'Question 3', state: 'done', detail: 'Passed checkpoint question' },
      { label: 'Assessment Complete', state: 'done', detail: 'Passed & recorded for inspection' },
    ];
  }
  if (stage === 'stopped_q3') {
    return [
      { label: 'Course Opened', state: 'done', detail: 'Opened via personal mobile app' },
      { label: 'Safety Modules', state: 'done', detail: 'Reviewed core food handling lessons' },
      { label: 'Quiz Started', state: 'done', detail: 'Answered Questions 1 and 2' },
      { label: 'Question 3', state: 'stopped', detail: 'Exited session here — largest chain drop-off' },
      { label: 'Assessment Complete', state: 'pending', detail: 'Remaining questions not completed' },
    ];
  }
  if (stage === 'stopped_other') {
    const qLabel = stoppedQuestion || 'Question 5';
    return [
      { label: 'Course Opened', state: 'done', detail: 'Opened via personal mobile app' },
      { label: 'Safety Modules', state: 'done', detail: 'Reviewed core food handling lessons' },
      { label: 'Quiz Started', state: 'done', detail: 'Started annual assessment' },
      { label: 'Question 3', state: 'done', detail: qLabel === 'Question 2' ? 'Not yet reached' : 'Passed checkpoint question' },
      { label: qLabel, state: 'stopped', detail: `Exited session at ${qLabel}` },
    ];
  }
  if (stage === 'opened_no_quiz') {
    return [
      { label: 'Course Opened', state: 'done', detail: 'Opened course landing screen on phone' },
      { label: 'Safety Modules', state: 'stopped', detail: 'Left before starting the assessment' },
      { label: 'Quiz Started', state: 'pending', detail: 'Quiz not started' },
      { label: 'Question 3', state: 'pending', detail: 'Not yet reached' },
      { label: 'Assessment Complete', state: 'pending', detail: 'Pending completion' },
    ];
  }
  return [
    { label: 'Course Opened', state: 'stopped', detail: 'No app open recorded for this cycle' },
    { label: 'Safety Modules', state: 'pending', detail: 'Not started' },
    { label: 'Quiz Started', state: 'pending', detail: 'Not started' },
    { label: 'Question 3', state: 'pending', detail: 'Not yet reached' },
    { label: 'Assessment Complete', state: 'pending', detail: 'Pending completion' },
  ];
}

/**
 * 20 illustrative sample employee records mirroring the chain-wide proportions:
 * 8 Completed (40%), 4 Never Opened (20%), 1 Opened No Quiz (5%),
 * 5 Stopped at Question 3 (25%), 2 Stopped at Other Questions (10%).
 * Note: Individual names, IDs, dates, and store assignments are illustrative prototype data only.
 */
export const SAMPLE_EMPLOYEES: EmployeeRecord[] = [
  {
    id: 'EMP-1042',
    name: 'Elena Morales',
    role: 'Cook',
    location: 'Harbor Street #04 (Sample)',
    shift: 'Morning',
    status: 'In Progress',
    stage: 'stopped_q3',
    progressLabel: 'Stopped at Question 3',
    progressPercent: 55,
    lastActivity: 'Dec 28, 2026 · 2 days ago',
    lastActivityTimestamp: 20261228,
    device: 'Mobile App · Android',
    attempts: 2,
    inspectionReady: false,
    stoppedQuestion: 'Question 3',
    defaultNote: 'Tried twice during break on phone. Offer brief shift huddle check-in.',
    steps: buildSteps('stopped_q3'),
  },
  {
    id: 'EMP-1089',
    name: 'Marcus Chen',
    role: 'Server',
    location: 'Central Market #11 (Sample)',
    shift: 'Evening',
    status: 'Not Started',
    stage: 'never_opened',
    progressLabel: 'Never opened course',
    progressPercent: 0,
    lastActivity: 'No activity recorded',
    lastActivityTimestamp: 0,
    device: 'Not accessed',
    attempts: 0,
    inspectionReady: false,
    defaultNote: 'Confirm employee has current mobile login link during next evening shift.',
    steps: buildSteps('never_opened'),
  },
  {
    id: 'EMP-1104',
    name: 'Priya Nair',
    role: 'Cook',
    location: 'Harbor Street #04 (Sample)',
    shift: 'Afternoon',
    status: 'Completed',
    stage: 'completed',
    progressLabel: 'Completed on time',
    progressPercent: 100,
    lastActivity: 'Dec 18, 2026 · 12 days ago',
    lastActivityTimestamp: 20261218,
    device: 'Mobile App · iOS',
    attempts: 1,
    inspectionReady: true,
    defaultNote: 'Certificate recorded for annual food safety inspection file.',
    steps: buildSteps('completed'),
  },
  {
    id: 'EMP-1137',
    name: 'David Kowalski',
    role: 'Cleaner',
    location: 'Northgate Plaza #18 (Sample)',
    shift: 'Evening',
    status: 'In Progress',
    stage: 'stopped_q3',
    progressLabel: 'Stopped at Question 3',
    progressPercent: 55,
    lastActivity: 'Dec 27, 2026 · 3 days ago',
    lastActivityTimestamp: 20261227,
    device: 'Mobile App · Android',
    attempts: 1,
    inspectionReady: false,
    stoppedQuestion: 'Question 3',
    defaultNote: 'Stopped on Question 3; check if wording or mobile display caused confusion.',
    steps: buildSteps('stopped_q3'),
  },
  {
    id: 'EMP-1152',
    name: 'Hannah Lindstrom',
    role: 'Server',
    location: 'Riverside Commons #27 (Sample)',
    shift: 'Morning',
    status: 'Completed',
    stage: 'completed',
    progressLabel: 'Completed on time',
    progressPercent: 100,
    lastActivity: 'Dec 15, 2026 · 15 days ago',
    lastActivityTimestamp: 20261215,
    device: 'Mobile App · iOS',
    attempts: 1,
    inspectionReady: true,
    defaultNote: 'All modules and assessment completed on first attempt.',
    steps: buildSteps('completed'),
  },
  {
    id: 'EMP-1190',
    name: 'Carlos Mendoza',
    role: 'Cook',
    location: 'Westside Crossing #33 (Sample)',
    shift: 'Afternoon',
    status: 'In Progress',
    stage: 'stopped_q3',
    progressLabel: 'Stopped at Question 3',
    progressPercent: 55,
    lastActivity: 'Dec 29, 2026 · Yesterday',
    lastActivityTimestamp: 20261229,
    device: 'Mobile App · Android',
    attempts: 2,
    inspectionReady: false,
    stoppedQuestion: 'Question 3',
    defaultNote: 'Paused at Question 3 on both attempts. Allocate 10 min paid time before rush.',
    steps: buildSteps('stopped_q3'),
  },
  {
    id: 'EMP-1208',
    name: 'Aisha Mohammed',
    role: 'Cleaner',
    location: 'Central Market #11 (Sample)',
    shift: 'Morning',
    status: 'Not Started',
    stage: 'never_opened',
    progressLabel: 'Never opened course',
    progressPercent: 0,
    lastActivity: 'No activity recorded',
    lastActivityTimestamp: 0,
    device: 'Not accessed',
    attempts: 0,
    inspectionReady: false,
    defaultNote: 'Follow up at start of morning shift to verify course invitation received.',
    steps: buildSteps('never_opened'),
  },
  {
    id: 'EMP-1221',
    name: 'Tomás Rivera',
    role: 'Server',
    location: 'Harbor Street #04 (Sample)',
    shift: 'Evening',
    status: 'In Progress',
    stage: 'opened_no_quiz',
    progressLabel: "Opened, didn't start quiz",
    progressPercent: 20,
    lastActivity: 'Dec 26, 2026 · 4 days ago',
    lastActivityTimestamp: 20261226,
    device: 'Mobile App · iOS',
    attempts: 0,
    inspectionReady: false,
    defaultNote: 'Opened overview page but exited before starting quiz questions.',
    steps: buildSteps('opened_no_quiz'),
  },
  {
    id: 'EMP-1244',
    name: 'Rachel Kim',
    role: 'Server',
    location: 'Northgate Plaza #18 (Sample)',
    shift: 'Afternoon',
    status: 'Completed',
    stage: 'completed',
    progressLabel: 'Completed on time',
    progressPercent: 100,
    lastActivity: 'Dec 12, 2026 · 18 days ago',
    lastActivityTimestamp: 20261212,
    device: 'Mobile App · iOS',
    attempts: 1,
    inspectionReady: true,
    defaultNote: 'Completed early. Valid for annual cycle.',
    steps: buildSteps('completed'),
  },
  {
    id: 'EMP-1276',
    name: 'Jordan Brooks',
    role: 'Cook',
    location: 'Riverside Commons #27 (Sample)',
    shift: 'Morning',
    status: 'In Progress',
    stage: 'stopped_other',
    progressLabel: 'Stopped at Question 5',
    progressPercent: 78,
    lastActivity: 'Dec 28, 2026 · 2 days ago',
    lastActivityTimestamp: 20261228,
    device: 'Mobile App · Android',
    attempts: 1,
    inspectionReady: false,
    stoppedQuestion: 'Question 5',
    defaultNote: 'Only one step away from completion. Quick nudge should wrap this up.',
    steps: buildSteps('stopped_other', 'Question 5'),
  },
  {
    id: 'EMP-1302',
    name: 'Sofia Patel',
    role: 'Cleaner',
    location: 'Westside Crossing #33 (Sample)',
    shift: 'Evening',
    status: 'Completed',
    stage: 'completed',
    progressLabel: 'Completed on time',
    progressPercent: 100,
    lastActivity: 'Dec 19, 2026 · 11 days ago',
    lastActivityTimestamp: 20261219,
    device: 'Mobile App · Android',
    attempts: 1,
    inspectionReady: true,
    defaultNote: 'Record verified and inspection-ready.',
    steps: buildSteps('completed'),
  },
  {
    id: 'EMP-1319',
    name: 'Liam O’Connor',
    role: 'Server',
    location: 'Harbor Street #04 (Sample)',
    shift: 'Afternoon',
    status: 'Not Started',
    stage: 'never_opened',
    progressLabel: 'Never opened course',
    progressPercent: 0,
    lastActivity: 'No activity recorded',
    lastActivityTimestamp: 0,
    device: 'Not accessed',
    attempts: 0,
    inspectionReady: false,
    defaultNote: 'Part-time server scheduled Friday; remind in person before floor shift.',
    steps: buildSteps('never_opened'),
  },
  {
    id: 'EMP-1348',
    name: 'Mei-Ling Zhou',
    role: 'Cook',
    location: 'Central Market #11 (Sample)',
    shift: 'Morning',
    status: 'In Progress',
    stage: 'stopped_q3',
    progressLabel: 'Stopped at Question 3',
    progressPercent: 55,
    lastActivity: 'Dec 25, 2026 · 5 days ago',
    lastActivityTimestamp: 20261225,
    device: 'Mobile App · iOS',
    attempts: 1,
    inspectionReady: false,
    stoppedQuestion: 'Question 3',
    defaultNote: 'Reached Question 3 cleanly; has not resumed in 5 days.',
    steps: buildSteps('stopped_q3'),
  },
  {
    id: 'EMP-1371',
    name: 'Noah Bennett',
    role: 'Cleaner',
    location: 'Northgate Plaza #18 (Sample)',
    shift: 'Morning',
    status: 'Completed',
    stage: 'completed',
    progressLabel: 'Completed on time',
    progressPercent: 100,
    lastActivity: 'Dec 14, 2026 · 16 days ago',
    lastActivityTimestamp: 20261214,
    device: 'Mobile App · Android',
    attempts: 1,
    inspectionReady: true,
    defaultNote: 'Training complete.',
    steps: buildSteps('completed'),
  },
  {
    id: 'EMP-1395',
    name: 'Amara Okafor',
    role: 'Server',
    location: 'Riverside Commons #27 (Sample)',
    shift: 'Evening',
    status: 'In Progress',
    stage: 'stopped_q3',
    progressLabel: 'Stopped at Question 3',
    progressPercent: 55,
    lastActivity: 'Dec 29, 2026 · Yesterday',
    lastActivityTimestamp: 20261229,
    device: 'Mobile App · iOS',
    attempts: 1,
    inspectionReady: false,
    stoppedQuestion: 'Question 3',
    defaultNote: 'Stopped on Question 3 right before dinner service.',
    steps: buildSteps('stopped_q3'),
  },
  {
    id: 'EMP-1410',
    name: 'Mateo Alvarez',
    role: 'Cook',
    location: 'Westside Crossing #33 (Sample)',
    shift: 'Afternoon',
    status: 'Completed',
    stage: 'completed',
    progressLabel: 'Completed on time',
    progressPercent: 100,
    lastActivity: 'Dec 17, 2026 · 13 days ago',
    lastActivityTimestamp: 20261217,
    device: 'Mobile App · Android',
    attempts: 1,
    inspectionReady: true,
    defaultNote: 'Passed assessment on time.',
    steps: buildSteps('completed'),
  },
  {
    id: 'EMP-1433',
    name: 'Chloe Dubois',
    role: 'Server',
    location: 'Central Market #11 (Sample)',
    shift: 'Morning',
    status: 'In Progress',
    stage: 'stopped_other',
    progressLabel: 'Stopped at Question 2',
    progressPercent: 38,
    lastActivity: 'Dec 27, 2026 · 3 days ago',
    lastActivityTimestamp: 20261227,
    device: 'Mobile App · iOS',
    attempts: 1,
    inspectionReady: false,
    stoppedQuestion: 'Question 2',
    defaultNote: 'Stopped early in the quiz; check if she had time during break.',
    steps: [
      { label: 'Course Opened', state: 'done', detail: 'Opened via personal mobile app' },
      { label: 'Safety Modules', state: 'done', detail: 'Reviewed core food handling lessons' },
      { label: 'Quiz Started', state: 'done', detail: 'Answered Question 1' },
      { label: 'Question 2', state: 'stopped', detail: 'Exited session at Question 2' },
      { label: 'Question 3', state: 'pending', detail: 'Not yet reached' },
    ],
  },
  {
    id: 'EMP-1458',
    name: 'Daniel Park',
    role: 'Cook',
    location: 'Harbor Street #04 (Sample)',
    shift: 'Morning',
    status: 'Completed',
    stage: 'completed',
    progressLabel: 'Completed on time',
    progressPercent: 100,
    lastActivity: 'Dec 11, 2026 · 19 days ago',
    lastActivityTimestamp: 20261211,
    device: 'Mobile App · iOS',
    attempts: 1,
    inspectionReady: true,
    defaultNote: 'Certificate filed for inspection readiness.',
    steps: buildSteps('completed'),
  },
  {
    id: 'EMP-1482',
    name: 'Grace Mensah',
    role: 'Cleaner',
    location: 'Riverside Commons #27 (Sample)',
    shift: 'Evening',
    status: 'Not Started',
    stage: 'never_opened',
    progressLabel: 'Never opened course',
    progressPercent: 0,
    lastActivity: 'No activity recorded',
    lastActivityTimestamp: 0,
    device: 'Not accessed',
    attempts: 0,
    inspectionReady: false,
    defaultNote: 'Newer evening cleaner; verify email/phone access to training app.',
    steps: buildSteps('never_opened'),
  },
  {
    id: 'EMP-1506',
    name: 'Olivia Grant',
    role: 'Server',
    location: 'Westside Crossing #33 (Sample)',
    shift: 'Afternoon',
    status: 'Completed',
    stage: 'completed',
    progressLabel: 'Completed on time',
    progressPercent: 100,
    lastActivity: 'Dec 21, 2026 · 9 days ago',
    lastActivityTimestamp: 20261221,
    device: 'Mobile App · iOS',
    attempts: 1,
    inspectionReady: true,
    defaultNote: 'Completed annual food safety course ahead of deadline.',
    steps: buildSteps('completed'),
  },
];
