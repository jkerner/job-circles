export interface PathwayStep {
  title: string;
  description: string;
}

export interface Employer {
  name: string;
  type: string;
}

export interface Pathway {
  id: string;
  fromRole: string;
  toRole: string;
  toRoleDescription: string;
  skillOverlap: number;
  wagePremium: number;   // percent increase
  medianSalaryNYC: string;
  employers: Employer[];
  whyItWorks: string;
  skills: string[];       // skills from current role that transfer
  newSkills: string[];    // skills to develop
  steps: PathwayStep[];
  timeEstimate: string;
  connectedMember?: {
    name: string;
    from: string;
    to: string;
    quote: string;
    initials: string;
    color: string;
  };
}

export const PATHWAYS: Pathway[] = [
  {
    id: 'cs-to-ai-trainer',
    fromRole: 'Customer service rep',
    toRole: 'AI training data specialist',
    toRoleDescription:
      'You review and improve AI-generated responses to customer questions — the same conversations you\'ve been having for years, now used to teach AI systems what good looks like.',
    skillOverlap: 68,
    wagePremium: 22,
    medianSalaryNYC: '$58,000–$74,000',
    employers: [
      { name: 'Scale AI', type: 'AI data company' },
      { name: 'Appen', type: 'AI data company' },
      { name: 'Surge AI', type: 'AI data company' },
      { name: 'Remotasks', type: 'AI data company' },
      { name: 'Large tech companies', type: 'Internal teams' },
    ],
    whyItWorks:
      'Customer service reps know exactly what a helpful answer looks and sounds like — and what makes a response miss the mark. That instinct is exactly what AI training teams are hiring for.',
    skills: [
      'Reading and interpreting customer intent',
      'Knowing what "good" sounds like in a response',
      'Spotting tone, clarity, and accuracy issues',
      'Written communication',
    ],
    newSkills: [
      'Annotation tools and interfaces',
      'Basic prompt writing and evaluation',
      'Quality rubrics for AI outputs',
    ],
    steps: [
      {
        title: 'Build a small portfolio',
        description:
          'Complete 2–3 free annotation projects on Surge AI or Remotasks to get reps and something to show.',
      },
      {
        title: 'Get one paid project',
        description:
          'Apply for freelance data annotation contracts on Appen or Scale AI. Pay is modest at first — treat it as paid training.',
      },
      {
        title: 'Move toward quality roles',
        description:
          'Once you have 3+ months of annotation work, apply for QA specialist or team lead roles at data companies. These pay significantly more.',
      },
    ],
    timeEstimate: '3–6 months to first paid work',
    connectedMember: {
      name: 'Tanya A.',
      from: 'Inbound customer service, 4 years',
      to: 'AI data quality specialist',
      quote:
        'It clicked when I realized I was already doing the job — just for humans instead of machines. The annotation work felt natural immediately.',
      initials: 'TA',
      color: '#43B1E8',
    },
  },
  {
    id: 'ea-to-ops',
    fromRole: 'Executive assistant',
    toRole: 'Operations / chief of staff',
    toRoleDescription:
      'You move from supporting one executive to running the operating system for a whole team — owning processes, keeping projects on track, and making sure information flows to the right places.',
    skillOverlap: 74,
    wagePremium: 35,
    medianSalaryNYC: '$75,000–$110,000',
    employers: [
      { name: 'Series A–C startups', type: 'Startups' },
      { name: 'Nonprofit orgs', type: 'Nonprofit' },
      { name: 'Healthcare systems', type: 'Healthcare' },
      { name: 'Media companies', type: 'Media' },
      { name: 'Professional services', type: 'Services' },
    ],
    whyItWorks:
      'The best EAs already do half of what a chief of staff does — they just don\'t get the title or the pay. The shift is about claiming the strategic layer and being explicit about the scope of what you manage.',
    skills: [
      'Cross-functional coordination',
      'Calendar and priority management',
      'Institutional knowledge and relationships',
      'Judgment about what the executive needs',
      'Written and verbal communication',
    ],
    newSkills: [
      'Project management frameworks (OKRs, Kanban)',
      'Basic financial literacy (budgets, burn)',
      'Facilitation and meeting design',
    ],
    steps: [
      {
        title: 'Reframe your current work',
        description:
          'Document the strategic decisions you already influence — what you track, what you filter, what you flag. This becomes your CoS portfolio.',
      },
      {
        title: 'Take on one ops project',
        description:
          'Propose owning a process improvement at your current company, or find a part-time ops advisory role at a nonprofit to build scope.',
      },
      {
        title: 'Position yourself for the title',
        description:
          'Chief of Staff and Operations Manager roles at startups actively recruit strong EAs. Apply with explicit framing around what you own, not just what you support.',
      },
    ],
    timeEstimate: '6–12 months',
    connectedMember: {
      name: 'Priya S.',
      from: 'Executive assistant at a law firm, 6 years',
      to: 'Head of Operations, Series B startup',
      quote:
        'I had to stop describing myself as "supporting" things and start describing myself as "owning" them. The work was the same. The framing was everything.',
      initials: 'PS',
      color: '#AAA8D6',
    },
  },
  {
    id: 'paralegal-to-legalops',
    fromRole: 'Paralegal',
    toRole: 'Legal operations with AI tools',
    toRoleDescription:
      'You work at the intersection of legal and technology — implementing AI tools for document review and contract management, training attorneys to use them, and making sure legal workflows run efficiently.',
    skillOverlap: 71,
    wagePremium: 28,
    medianSalaryNYC: '$72,000–$95,000',
    employers: [
      { name: 'Ironclad', type: 'Legal tech' },
      { name: 'Clio', type: 'Legal tech' },
      { name: 'BigLaw firms (legal ops teams)', type: 'Law firm' },
      { name: 'In-house legal departments', type: 'Corporate' },
      { name: 'Axiom', type: 'Legal services' },
    ],
    whyItWorks:
      'Paralegals understand legal documents, workflow, and attorney needs in ways that pure technologists don\'t. Legal ops roles are specifically looking for people who can bridge that gap.',
    skills: [
      'Legal document structure and terminology',
      'Workflow and process knowledge',
      'Attorney communication and expectations',
      'Research and citation accuracy',
    ],
    newSkills: [
      'Contract lifecycle management (CLM) tools',
      'Basic prompt engineering for legal AI',
      'Project management for legal teams',
    ],
    steps: [
      {
        title: 'Get familiar with legal AI tools',
        description:
          'Sign up for free trials of Harvey, Clio Duo, or Contract Express. Document how they handle the kinds of work you do now.',
      },
      {
        title: 'Find legal ops communities',
        description:
          'Join Corporate Legal Operations Consortium (CLOC) or Legal Operators community. Many members hire directly from these networks.',
      },
      {
        title: 'Target legal tech and in-house roles',
        description:
          'Legal tech companies actively hire paralegals as implementation specialists, trainers, and customer success managers — often at significantly higher pay.',
      },
    ],
    timeEstimate: '4–8 months',
    connectedMember: {
      name: 'Marcus D.',
      from: 'Paralegal at mid-size firm, 5 years',
      to: 'Legal ops specialist, tech company',
      quote:
        'The legal knowledge I built over five years is exactly what makes me valuable in this role. I help attorneys use AI tools without making expensive mistakes.',
      initials: 'MD',
      color: '#F59E0B',
    },
  },
  {
    id: 'data-entry-to-qa',
    fromRole: 'Data entry clerk',
    toRole: 'Quality assurance for AI systems',
    toRoleDescription:
      'You test and audit AI outputs — checking that what the system produces is accurate, fair, and actually useful. Your precision and eye for errors is the product.',
    skillOverlap: 62,
    wagePremium: 18,
    medianSalaryNYC: '$52,000–$68,000',
    employers: [
      { name: 'Scale AI', type: 'AI data company' },
      { name: 'Amazon (Mechanical Turk quality teams)', type: 'Tech' },
      { name: 'Surge AI', type: 'AI data company' },
      { name: 'DataAnnotation.tech', type: 'AI data company' },
      { name: 'Major AI labs', type: 'AI research' },
    ],
    whyItWorks:
      'Data entry clerks have something rare: a trained eye for what\'s correct, a tolerance for repetitive checking, and no patience for errors. Those qualities are in high demand as AI output quality becomes a business-critical problem.',
    skills: [
      'Precision and systematic checking',
      'Process compliance',
      'Spotting inconsistencies and anomalies',
      'High-volume, low-error work',
    ],
    newSkills: [
      'Annotation and labeling tools',
      'Basic understanding of ML accuracy metrics',
      'Quality rubric design',
    ],
    steps: [
      {
        title: 'Start with annotation work',
        description:
          'Platforms like Scale AI and DataAnnotation.tech are hiring now. Start with straightforward labeling tasks to build a track record.',
      },
      {
        title: 'Specialize in a domain',
        description:
          'Medical, legal, or financial data quality pays more. Your existing work domain knowledge is a differentiator.',
      },
      {
        title: 'Apply for QA team leads',
        description:
          'After 6+ months of annotation work, QA lead and team manager roles open up at data companies. These roles pay significantly more.',
      },
    ],
    timeEstimate: '3–6 months to first paid work',
    connectedMember: {
      name: 'Fatima O.',
      from: 'Data entry, insurance company, 3 years',
      to: 'AI quality reviewer, Scale AI',
      quote:
        'I was nervous about the tech side, but the job is really about accuracy — which I\'ve been doing for years. The annotation interface took about a day to learn.',
      initials: 'FO',
      color: '#7999C1',
    },
  },
  {
    id: 'claims-to-insurance-tech',
    fromRole: 'Claims processor',
    toRole: 'Insurance tech operations',
    toRoleDescription:
      'You help insurance technology companies build and maintain the tools that are changing your old role — training AI models on claims decisions, testing workflow automations, and supporting operations teams.',
    skillOverlap: 65,
    wagePremium: 25,
    medianSalaryNYC: '$62,000–$82,000',
    employers: [
      { name: 'Lemonade', type: 'Insurance tech' },
      { name: 'Next Insurance', type: 'Insurance tech' },
      { name: 'Openly', type: 'Insurance tech' },
      { name: 'Traditional insurers (digital teams)', type: 'Insurance' },
      { name: 'Verisk Analytics', type: 'Analytics' },
    ],
    whyItWorks:
      'Insurance tech companies are automating claims — and they need people who actually know how claims work to build those systems correctly. Your domain knowledge is their hiring bottleneck.',
    skills: [
      'Claims workflow and decision criteria',
      'Policy interpretation',
      'Regulatory and compliance awareness',
      'Documentation and audit trails',
    ],
    newSkills: [
      'Process documentation for engineering teams',
      'Basic QA and testing practices',
      'Customer success or implementation fundamentals',
    ],
    steps: [
      {
        title: 'Map what you know',
        description:
          'Document the claims processes you know deeply — edge cases, common errors, how decisions are made. This is your subject matter expertise, and it\'s what insurtechs will pay for.',
      },
      {
        title: 'Target implementation roles',
        description:
          'InsurTech companies hire "implementation specialists" and "operations analysts" who onboard customers to their claims software. Your claims knowledge makes you a strong candidate.',
      },
      {
        title: 'Consider vendor roles',
        description:
          'Companies like Verisk and ISO sell data and analytics to insurers. They hire claims specialists as product experts and client consultants.',
      },
    ],
    timeEstimate: '4–9 months',
  },
  {
    id: 'care-to-community-health',
    fromRole: 'Home health aide / caregiver',
    toRole: 'Community Health Worker',
    toRoleDescription:
      'You work directly with families and individuals in your community — connecting them to health services, helping them navigate insurance and appointments, and being the trusted person who actually shows up. It builds directly on what you already do.',
    skillOverlap: 72,
    wagePremium: 28,
    medianSalaryNYC: '$45,000–$60,000',
    employers: [
      { name: 'NYC Health + Hospitals', type: 'Public health' },
      { name: 'Bronx Health REACH', type: 'Community health' },
      { name: 'Community healthcare centers', type: 'FQHCs' },
      { name: 'NYC Department of Health', type: 'Government' },
      { name: 'Home care agencies', type: 'Care services' },
    ],
    whyItWorks:
      'You already do this work — you just don\'t have the title. Community health workers are hired for their relationships and trust in a community, not their degrees. The care and navigation skills you\'ve built caring for a family member transfer directly.',
    skills: [
      'Building trust with people going through hard things',
      'Navigating healthcare and benefits systems',
      'Coordinating care across multiple providers',
      'Showing up consistently for someone who depends on you',
    ],
    newSkills: [
      'CHW certificate (free at CUNY or through NYC DOHMH)',
      'Care coordination documentation',
      'Health literacy communication',
    ],
    steps: [
      {
        title: 'Get your CHW certificate',
        description:
          'CUNY School of Professional Studies offers a free or low-cost Community Health Worker certificate program. NYC DOHMH also funds CHW training through community organizations — ask at your local community health center.',
      },
      {
        title: 'Connect with the HOPE Program',
        description:
          'HOPE Program in Brooklyn and the Bronx offers job readiness support and direct referrals to community health and care coordination roles. They have employer partnerships and can connect you faster than applying cold.',
      },
      {
        title: 'Apply to NYC Health + Hospitals',
        description:
          'NYC H+H actively hires CHWs across all five boroughs and offers career ladder programs that move from CHW → care coordinator → supervisor. Your PPL or home care experience is valued.',
      },
    ],
    timeEstimate: '3–6 months',
    connectedMember: {
      name: 'Daphne R.',
      from: 'PPL caregiver for family member, 4 years',
      to: 'Community Health Worker, NYC Health + Hospitals',
      quote:
        "I'd been doing this work my whole life — just never had a name for it. The certificate took three months and my PPL experience basically counted as a portfolio.",
      initials: 'DR',
      color: '#43B1E8',
    },
  },
  {
    id: 'childcare-to-program-director',
    fromRole: 'Childcare / after-school worker',
    toRole: 'Youth Program Director',
    toRoleDescription:
      'You run the room — planning activities, managing staff, coordinating with families, and making sure kids are safe and supported. Youth program director roles take exactly what you do as a teacher or after-school worker and pay you to own the whole operation.',
    skillOverlap: 78,
    wagePremium: 35,
    medianSalaryNYC: '$52,000–$72,000',
    employers: [
      { name: 'NYC Department of Education (after-school)', type: 'Public school' },
      { name: 'YMCA of Greater New York', type: 'Nonprofit' },
      { name: 'Children\'s Aid Society', type: 'Nonprofit' },
      { name: 'Boys and Girls Club of America', type: 'Nonprofit' },
      { name: 'Head Start / Early Head Start programs', type: 'Federal program' },
    ],
    whyItWorks:
      'After-school programs and childcare centers are constantly promoting from within — they know the best directors are the people who already know the kids, families, and community. Your years in the room are your credential.',
    skills: [
      'Managing a group of kids with different needs simultaneously',
      'Communicating with parents and families',
      'Creating structure that feels safe and fun',
      'De-escalating conflict before it starts',
    ],
    newSkills: [
      'Child Development Associate (CDA) credential or NYC DOE Group Leader certification',
      'Program budgeting basics',
      'Staff supervision and scheduling',
    ],
    steps: [
      {
        title: 'Get your CDA or Group Leader credential',
        description:
          'The Child Development Associate (CDA) is the standard credential for moving into director roles. NYC also has its own Group Teacher/Director certification pathway. Many employers will pay for this once you\'re on staff.',
      },
      {
        title: 'Apply internally first',
        description:
          'If you\'re already working at an after-school or childcare program, ask your director about the pathway to Group Leader or Program Coordinator. Most NYC programs are required to promote from within when possible.',
      },
      {
        title: 'Target DOE and large nonprofit programs',
        description:
          'NYC DOE after-school programs (SONYC, COMPASS) and orgs like Children\'s Aid and YMCA post Group Leader and Program Director roles regularly. Your classroom experience puts you ahead of outside applicants.',
      },
    ],
    timeEstimate: '6–12 months',
    connectedMember: {
      name: 'Tanisha W.',
      from: 'After-school aide, Bronx public school, 3 years',
      to: 'Youth Program Coordinator, Children\'s Aid Society',
      quote:
        "My director told me I was already doing the job, I just needed the title. She helped me get the CDA and I applied internally six months later.",
      initials: 'TW',
      color: '#AAA8D6',
    },
  },
];
