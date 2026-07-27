export const author = {
  name: 'Nelly Amewu',
  studentId: '22104665',
};

export const initialProfile = {
  name: author.name,
  indexNumber: author.studentId,
  programme: 'BSc Computer Science',
  level: '300',
  bio: 'Massive Formula 1 fan. Loves Maths and Suffering, but those are the same thing, aren\'t they?',
};

export const announcements = [
  {
    id: 'a1',
    title: 'Semester Registration Now Open',
    date: '2026-01-12',
    text: 'Register your courses on the student portal before the deadline.',
  },
  {
    id: 'a2',
    title: 'Library Extended Hours',
    date: '2026-01-15',
    text: 'The Balme Library will stay open until midnight during exams.',
  },
  {
    id: 'a3',
    title: 'Mid-Sem Exams Timetable Released',
    date: '2026-01-20',
    text: 'Check the notice board and portal for your exam schedule.',
  },
  {
    id: 'a4',
    title: 'Career Fair 2026',
    date: '2026-02-03',
    text: 'Meet top employers at the Great Hall from 9am to 4pm.',
  },
  {
    id: 'a5',
    title: 'Fees Payment Reminder',
    date: '2026-02-10',
    text: 'Kindly clear all outstanding fees to avoid deregistration.',
  },
];

// --- Courses tab --------------------------------------------------------------
export const courses = [
  { id: 'c1', code: 'STAT 400', title: 'Probability Theory', credits: 3 },
  { id: 'c2', code: 'STAT 402', title: 'Statistical Inference', credits: 3 },
  { id: 'c3', code: 'STAT 434', title: 'Regression Analysis', credits: 3 },
  { id: 'c4', code: 'STAT 464', title: 'Time Series Analysis', credits: 3 },
  { id: 'c5', code: 'MATH 355', title: 'Numerical Methods', credits: 2 },
];

// --- Timetable tab ------------------------------------------------------------
export const timetable = [
  { id: 't1', day: 'Monday', time: '08:30 - 10:30', course: 'STAT 400', venue: 'JQB 08' },
  { id: 't2', day: 'Tuesday', time: '10:30 - 12:30', course: 'STAT 402', venue: 'NNB 12' },
  { id: 't3', day: 'Wednesday', time: '13:30 - 15:30', course: 'STAT 434', venue: 'CBAS 3' },
  { id: 't4', day: 'Thursday', time: '08:30 - 10:30', course: 'STAT 464', venue: 'JQB 08' },
  { id: 't5', day: 'Friday', time: '10:30 - 12:30', course: 'MATH 355', venue: 'Math Dept 2' },
];

export const feedEvents = [
  {
    id: 'e1',
    title: 'SRC Week Celebrations',
    date: '2026-01-18',
    description:
      'A full week of activities including a health walk, games night and a grand dinner at the forecourt of the Great Hall.',
  },
  {
    id: 'e2',
    title: 'Statistics Dept Seminar',
    date: '2026-01-22',
    description:
      'Guest lecture on "Machine Learning for Public Health" by a visiting professor. All levels welcome.',
  },
  {
    id: 'e3',
    title: 'Hall Week: Commonwealth',
    date: '2026-01-27',
    description:
      'Commonwealth Hall marks its annual hall week with a float, jama and cultural night.',
  },
  {
    id: 'e4',
    title: 'Inter-Hall Sports Finals',
    date: '2026-02-05',
    description:
      'Cheer on your hall in the football, basketball and athletics finals at the sports stadium.',
  },
  {
    id: 'e5',
    title: 'Tech Bootcamp Registration',
    date: '2026-02-08',
    description:
      'Free weekend bootcamp on mobile app development with React Native. Limited slots available.',
  },
];

export const faqs = [
  {
    id: 'f1',
    question: 'How do I register my courses?',
    answer: 'Log into the student portal, go to "Course Registration", select your courses and submit.',
  },
  {
    id: 'f2',
    question: 'I forgot my portal password. What do I do?',
    answer: 'Use the "Forgot Password" link on the portal, or visit the ICT help desk with your ID card.',
  },
  {
    id: 'f3',
    question: 'How do I check my results?',
    answer: 'Results are published on the portal under "Academic Records" at the end of each semester.',
  },
  {
    id: 'f4',
    question: 'Where can I get my student ID card?',
    answer: 'Freshly admitted students collect ID cards from the Students Records Office after registration.',
  },
];
