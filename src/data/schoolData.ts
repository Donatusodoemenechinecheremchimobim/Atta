export const SCHOOL_INFO = {
  officialName: 'Atta High School, Atta Ikeduru',
  shortName: 'Atta High School',
  popularName: 'Atta High Secondary School, Atta Ikeduru',
  formerName: "Atta Girls' Secondary School, Atta Ikeduru",
  foundedYear: '1965',
  coedYear: '2015',
  location: 'Atta, Ikeduru, Imo State, Nigeria',
  proprietor: 'Church of Nigeria (Anglican Communion), Diocese of Ikeduru',
  foundingBody: 'Atta Anglican Christian Association',
  classesAdmitted: 'JSS 1 to SS 3',
  certification: 'WAEC & NECO Certified School',
  principal: {
    name: 'Rev. Canon Nnaemeka Nwanna',
    role: 'Principal',
    tenure: '2015 – Present',
    email: 'revnwannannaemeka@attahighschool.com',
    photo: '/assets/aistudio/IMG-20261214-WA0003_16b2af9c.jpg',
  },
  images: {
    campusHero: '/src/assets/images/campus_hero_courtyard_1797281978042.jpg',
    coedLearning: '/src/assets/images/students_coed_learning_1797281974744.jpg',
    scienceLab: '/src/assets/images/science_library_study_1797281976336.jpg',
    heritageChapel: '/src/assets/images/heritage_chapel_hall_1797281978956.jpg',
  },
} as const;

export interface HistoricalMilestone {
  id: string;
  year: string;
  shortYear: string;
  eraLabel: string;
  title: string;
  summary: string;
  detail: string;
  keyFigures: string;
}

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    id: 'founding-1965',
    year: '1965',
    shortYear: '1965',
    eraLabel: 'Foundation',
    title: "Established as Atta Girls' Secondary School",
    summary:
      'Founded by the Atta Anglican Christian Association to expand secondary education for girls in Atta and surrounding communities.',
    detail:
      "The institution began its mission in 1965 under the Atta Anglican Christian Association—today known as the Church of Nigeria (Anglican Communion), Diocese of Ikeduru. Built on Christian discipline and academic purpose, it opened vital doors of secondary schooling for young women across Atta Ikeduru and its environs.",
    keyFigures: 'Atta Anglican Christian Association (now Anglican Diocese of Ikeduru)',
  },
  {
    id: 'government-1970',
    year: '1970',
    shortYear: '1970',
    eraLabel: 'Public Stewardship',
    title: 'Post-Civil War Government Takeover',
    summary:
      'Following the Nigerian Civil War, the school transitioned into government management for four decades.',
    detail:
      'In 1970, in the immediate aftermath of the Nigerian Civil War, the school was taken over by the government. Throughout the decades that followed under state administration, the school continued to serve generations of students from Atta and neighboring communities, maintaining its deep local roots.',
    keyFigures: 'State Government Management (1970 – 2010)',
  },
  {
    id: 'return-2010',
    year: '2010',
    shortYear: '2010',
    eraLabel: 'Restoration',
    title: 'Returned to the Anglican Diocese of Ikeduru',
    summary:
      'Handed back to its founding church body during the administration of Governor Ikedi Ohakim, restoring Anglican leadership.',
    detail:
      'A landmark moment arrived in 2010 when the school was formally returned to the Anglican Diocese of Ikeduru under Governor Ikedi Ohakim. Upon its return, the Diocese entrusted the school to dedicated pioneer restoration leaders: Mrs Constance Amaechi as Principal and Sir Emma Ukonu as Education Secretary.',
    keyFigures:
      'Governor Ikedi Ohakim · Mrs Constance Amaechi (Principal) · Sir Emma Ukonu (Education Secretary)',
  },
  {
    id: 'coed-2015',
    year: '2015 – Present',
    shortYear: '2015+',
    eraLabel: 'Co-Educational Era',
    title: 'Renamed Atta High School, Admitting Boys & Girls',
    summary:
      'Converted to a co-educational institution under Rev. Canon Nnaemeka Nwanna to broaden access to quality secondary education.',
    detail:
      'Recognizing the challenge of growing student enrollment as a single-sex school—and committed to wider educational opportunity—the Anglican Diocese of Ikeduru converted the school into a co-educational institution in 2015. Officially renamed Atta High School, Atta Ikeduru (and still affectionately called Atta High Secondary School, Atta Ikeduru), the transition has been guided by Principal Rev. Canon Nnaemeka Nwanna from 2015 to date.',
    keyFigures:
      'Rev. Canon Nnaemeka Nwanna (Principal, 2015 – Present) · Anglican Diocese of Ikeduru',
  },
];

export type SubjectTrackId = 'science' | 'arts' | 'junior';

export interface SubjectTrack {
  id: SubjectTrackId;
  tabLabel: string;
  shortRange: string;
  heading: string;
  overview: string;
  compulsorySubjects: string[];
  specializedSubjects: string[];
  examFocus: string;
  careerPathways: string[];
  imageKey: 'scienceLab' | 'coedLearning';
  imageCaption: string;
}

export const SUBJECT_TRACKS: Record<SubjectTrackId, SubjectTrack> = {
  science: {
    id: 'science',
    tabLabel: 'Science Track',
    shortRange: 'SS 1 – SS 3 · Science Choice',
    heading: 'Science Department: Practical Discovery & Analytical Rigour',
    overview:
      'Designed for Senior Secondary students (SS 1 – SS 3) with strengths in mathematics, experimentation, and technical problem-solving. Students combine core national requirements with laboratory-based sciences to prepare thoroughly for WAEC, NECO, and university admission.',
    compulsorySubjects: [
      'English Language',
      'General Mathematics',
      'Civic Education',
      'Trade / Entrepreneurship Subject',
    ],
    specializedSubjects: [
      'Physics',
      'Chemistry',
      'Biology',
      'Agricultural Science',
      'Further Mathematics',
      'Geography / Technical Drawing',
    ],
    examFocus:
      'Full WAEC (WASSCE) & NECO Senior School Certificate practical and theory preparation.',
    careerPathways: [
      'Medicine, Nursing & Pharmacy',
      'Civil, Electrical & Mechanical Engineering',
      'Computer Science & Information Technology',
      'Agriculture, Architecture & Environmental Sciences',
    ],
    imageKey: 'scienceLab',
    imageCaption:
      'Science track students performing laboratory practicals in preparation for WAEC and NECO examinations.',
  },
  arts: {
    id: 'arts',
    tabLabel: 'Arts Track',
    shortRange: 'SS 1 – SS 3 · Arts & Humanities Choice',
    heading: 'Arts Department: Critical Expression, Law, Faith & Leadership',
    overview:
      'Tailored for Senior Secondary students (SS 1 – SS 3) passionate about literature, governance, history, Christian heritage, languages, and communication. Students build strong analytical writing and oral skills for WAEC, NECO, and leading humanities faculties.',
    compulsorySubjects: [
      'English Language',
      'General Mathematics',
      'Civic Education',
      'Trade / Entrepreneurship Subject',
    ],
    specializedSubjects: [
      'Literature-in-English',
      'Government',
      'Christian Religious Studies (CRS)',
      'History',
      'Igbo Language',
      'Economics / Commerce',
    ],
    examFocus:
      'Structured essay mastery and textual analysis aligned with WAEC (WASSCE) and NECO syllabuses.',
    careerPathways: [
      'Law, Public Policy & Diplomacy',
      'Mass Communication & Journalism',
      'Education, Theology & Pastoral Ministry',
      'Public Administration, Languages & Social Sciences',
    ],
    imageKey: 'coedLearning',
    imageCaption:
      'Arts and Humanities students engaging in collaborative seminar study and literature discussions.',
  },
  junior: {
    id: 'junior',
    tabLabel: 'Junior (JSS 1–3)',
    shortRange: 'JSS 1 – JSS 3 · Foundation Before Track Choice',
    heading: 'Junior Secondary Foundation: Preparing for Science or Arts',
    overview:
      'Before choosing Science or Arts in SS 1, every boy and girl from JSS 1 to JSS 3 completes a broad, balanced curriculum. Teachers guide students to discover their academic strengths while preparing them for the Basic Education Certificate Examination (BECE / Junior WAEC).',
    compulsorySubjects: [
      'English Studies & Literature',
      'Mathematics',
      'Basic Science & Basic Technology',
      'Christian Religious Studies (CRS)',
    ],
    specializedSubjects: [
      'Civic Education & Social Studies',
      'Igbo Language',
      'Agricultural Science',
      'Business Studies',
      'Computer Studies / ICT',
      'Cultural & Creative Arts',
    ],
    examFocus:
      'Guided continuous assessment and BECE (Junior WAEC) readiness leading smoothly into SS 1 Science or Arts.',
    careerPathways: [
      'Diagnostic guidance into SS 1 Science or Arts',
      'Strong reading, writing, and numeracy mastery',
      'Christian moral formation and personal discipline',
      'Smooth transition for new JSS 1 and JSS 2–3 transfer students',
    ],
    imageKey: 'coedLearning',
    imageCaption:
      'Junior Secondary boys and girls building foundational mastery before selecting Science or Arts in SS 1.',
  },
};

export const EXAM_CERTIFICATIONS = [
  {
    code: 'WAEC',
    fullName: 'West African Examinations Council',
    description:
      'Certified and approved centre preparing SS 3 candidates for the West African Senior School Certificate Examination (WASSCE) across Science and Arts subjects.',
  },
  {
    code: 'NECO',
    fullName: 'National Examinations Council',
    description:
      'Recognized NECO examination school guiding senior students through both internal practical assessments and national Senior School Certificate papers.',
  },
  {
    code: 'BECE',
    fullName: 'Basic Education Certificate Examination',
    description:
      'Comprehensive Junior Secondary preparation for JSS 3 students, building strong academic foundations prior to Senior Secondary specialization.',
  },
] as const;

export const ADMISSION_CLASSES = [
  'JSS 1',
  'JSS 2',
  'JSS 3',
  'SS 1 (Science)',
  'SS 1 (Arts)',
  'SS 2 (Science)',
  'SS 2 (Arts)',
  'SS 3 (Science)',
  'SS 3 (Arts)',
] as const;

export const ADMISSION_STEPS = [
  {
    number: '01',
    title: 'Submit an Admission Inquiry',
    description:
      'Complete the inquiry form or reach out via our Contact section, letting us know if your child is entering JSS 1 or transferring into JSS 2 – SS 3 (Science or Arts).',
  },
  {
    number: '02',
    title: 'Placement Assessment & Transcript Review',
    description:
      'Incoming JSS 1 candidates sit a placement assessment, while transfer applicants for JSS 2 to SS 3 present prior school records for Science or Arts placement.',
  },
  {
    number: '03',
    title: 'Admission Confirmation & Enrollment',
    description:
      'Successful boys and girls receive formal admission approval from the Principal’s Office and join our campus community in Atta, Ikeduru.',
  },
];
