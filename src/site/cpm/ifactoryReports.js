// iFactory monthly activity reports (C4i4 / iFactory Network) — shown on /cpm/ifactory/activities.
//
// HOW TO ADD A NEW MONTH
// 1. Copy the newest object in `reports`, put it at the TOP, and change id / label / period.
// 2. Fill `summary` with the numbers from the "Monthly Impact Report" page of the PDF.
// 3. Add one entry per row of the "iFactory Training" and "iFactory visit" tables.
//    `id` must be unique; `drive` is the Google Drive folder link from the PDF.
// 4. Photos: put 2–4 .webp files in src/assets/site/ifactory-activities/<entry id>/
//    (01.webp, 02.webp …). They show up automatically; entries without photos still work.
// 5. Planned sessions go in `upcoming`; move them into the month's report once they happen.
//
// Entry fields: id, date (YYYY-MM-DD), org, people (names / designations), participants,
// sector ('Academia' | 'Industry' | 'Government' | 'Defence'), drive (optional), note (optional).

import sizes from '../ifactory-activity-sizes.json';

const files = import.meta.glob('../../assets/site/ifactory-activities/*/*.webp', { eager: true, import: 'default' });

export const photosFor = (id, caption) =>
  Object.entries(files)
    .filter(([file]) => file.includes(`/ifactory-activities/${id}/`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([file, src]) => {
      const name = file.match(/\/([^/]+)\.webp$/)[1];
      const [width, height] = sizes[`${id}/${name}`] || [4, 3];
      return { src, width, height, caption };
    });

const drive = (folderId) => `https://drive.google.com/drive/folders/${folderId}?usp=sharing`;

export const reports = [
  {
    id: '2026-11',
    label: 'November 2026',
    short: 'Nov 2026',
    summary: { trainings: 2, visitors: 95, industries: 4, institutes: 3, assessments: 0 },
    achievements: [
      'Hands-on training for 35 participants from Haryana School Shiksha Pariyojna Parishad',
      'A delegation from Tata Steel toured the smart factory line',
      'Visit by Prof. (Dr.) Harlal Singh Mali, Head of Mechanical Engineering, MNIT Jaipur',
      'Team from the Army Skilling Centre of Excellence, Raiwala visited the iFactory',
    ],
    trainings: [
      {
        id: 'nov-iitr-training',
        date: '2026-11-05',
        org: 'IIT Roorkee',
        people: ['Student cohort'],
        participants: 40,
        sector: 'Academia',
        drive: drive('1FJMq13PNdMw9kUyo7lgLKrKmMTJMYfkO'),
      },
      {
        id: 'nov-haryana-training',
        date: '2026-11-19',
        org: 'Haryana School Shiksha Pariyojna Parishad',
        people: ['Training delegation'],
        participants: 35,
        sector: 'Government',
        drive: drive('1avs54PUiYo6BBFj2Pj4ojhY4ZOgCeiPU'),
      },
    ],
    visits: [
      {
        id: 'nov-mnit-jaipur',
        date: '2026-11-03',
        org: 'MNIT Jaipur',
        people: ['Prof. (Dr.) Harlal Singh Mali — Head of Department, Mechanical Engineering'],
        participants: 1,
        sector: 'Academia',
        drive: drive('1ddqEQo1o-G45R1QLAy2KFmj-unUTmaSs'),
      },
      {
        id: 'nov-precision-products',
        date: '2026-11-12',
        org: 'Precision Products Marketing Pvt. Ltd.',
        people: ['Company delegation'],
        participants: 4,
        sector: 'Industry',
        drive: drive('1ybEDX0wOU52VKzCLgZg2e6kz4-7pzKKd'),
      },
      {
        id: 'nov-navnera',
        date: '2026-11-18',
        org: 'Rajasthan Water Grid Corporation Limited (RWGCL), Govt. of Rajasthan',
        people: ['Dr. Vinay Chandwani — General Manager (Technical)'],
        participants: 2,
        sector: 'Government',
        drive: drive('1OX6sNUt6K2SnyPwuj0Adu0UFpqwnmu5i'),
      },
      {
        id: 'nov-tata-steel',
        date: '2026-11-20',
        org: 'Tata Steel',
        people: ['Company delegation'],
        participants: 10,
        sector: 'Industry',
        drive: drive('1ZIALSD9vwBuTg4xqMW94TN5t-S3W2JUX'),
      },
      {
        id: 'nov-army-raiwala',
        date: '2026-11-20',
        org: 'Army Skilling Centre of Excellence, Raiwala (Uttarakhand)',
        people: ['Subedar Ravinder Kumar', 'Havildar Mohan Gurung'],
        participants: 3,
        sector: 'Defence',
        drive: drive('1weBMtQk9HA953MPbjSh06e83-pS2QVUZ'),
      },
    ],
  },
  {
    id: '2026-10',
    label: 'October 2026',
    short: 'Oct 2026',
    summary: { trainings: 2, visitors: 70, industries: 7, institutes: 1, assessments: 0 },
    achievements: [
      'Two training sessions for 60 participants — BEG Roorkee and IIT Roorkee students',
      'Visit by Mr. Manoj Singh, Managing Director, HELLA India Lighting Ltd., with his team',
      'Tata Motors’ Head – HR and DGM visited the iFactory',
      'Visit by Paresh Adavani, CEO, Adoni Tech, Pune',
    ],
    trainings: [
      {
        id: 'oct-beg-training',
        date: '2026-10-19',
        org: 'BEG Roorkee',
        people: ['Training cohort'],
        participants: 20,
        sector: 'Defence',
        drive: drive('18hAn3cz0t7K7BKanTQ6bBpEI3p31-K4r'),
      },
      {
        id: 'oct-iitr-training',
        date: '2026-10-20',
        org: 'IIT Roorkee',
        people: ['Student cohort'],
        participants: 40,
        sector: 'Academia',
        drive: drive('1FJMq13PNdMw9kUyo7lgLKrKmMTJMYfkO'),
      },
    ],
    visits: [
      {
        id: 'oct-adoni-tech',
        date: '2026-10-01',
        org: 'Adoni Tech, Pune',
        people: ['Paresh Adavani — CEO'],
        participants: 1,
        sector: 'Industry',
        drive: drive('1QcsoofHGxINzGOmIr5DEw4QlWoucdx4_'),
      },
      {
        id: 'oct-hella-india',
        date: '2026-10-24',
        org: 'HELLA India Lighting Ltd.',
        people: ['Mr. Manoj Singh — Managing Director', 'Himanshu', 'Amit Kumar Sharma — Head, Controlling'],
        participants: 3,
        sector: 'Industry',
      },
      {
        id: 'oct-tata-motors',
        date: '2026-10-26',
        org: 'Tata Motors Ltd.',
        people: ['Marcel — Head, HR', 'Kalpesh Thacker — DGM'],
        participants: 2,
        sector: 'Industry',
        drive: drive('1-_uTHB_1Qg8BqSqNcO0e_RP-dnUtiazE'),
      },
      {
        id: 'oct-omron',
        date: '2026-10-27',
        org: 'Omron',
        people: ['Omron team'],
        participants: 3,
        sector: 'Industry',
        drive: drive('13vC3JQm1u2kZm1lAa7WcmKVMOWx8Puiu'),
      },
      {
        id: 'oct-pantech',
        date: '2026-10-28',
        org: 'Pantech Solutions',
        people: ['Malaiyappan M.'],
        participants: 1,
        sector: 'Industry',
        drive: drive('1pFOqwwgoEO0RSjqm3df1DsagVuNtZQlz'),
      },
    ],
  },
  {
    id: '2026-09',
    label: 'September 2026',
    short: 'Sep 2026',
    summary: { trainings: 1, visitors: 58, industries: 4, institutes: 1, assessments: 0 },
    achievements: [
      'Visit by Mr. Harshavardhan Chitale, Chief Executive Officer, Hero MotoCorp',
      'Visit by the Director of Omron India',
      'Hands-on training for 50 students from Haridwar University',
    ],
    trainings: [
      {
        id: 'sep-haridwar-university',
        date: '2026-09-05',
        org: 'Haridwar University',
        people: ['Student cohort'],
        participants: 50,
        sector: 'Academia',
        drive: drive('1dn6q5PIkZtAnTsfm2Y-9vmFJ82IpLh4g'),
      },
    ],
    visits: [
      {
        id: 'sep-hero-motocorp',
        date: '2026-09-20',
        org: 'Hero MotoCorp',
        people: ['Mr. Harshavardhan Chitale — Chief Executive Officer'],
        participants: 1,
        sector: 'Industry',
        drive: drive('1fb-WS1AtXWVh9zsv1-Qy7HRUp9kFg4ER'),
      },
      {
        id: 'sep-omron',
        date: '2026-09-22',
        org: 'Omron India',
        people: ['Director, Omron India, with team'],
        participants: 3,
        sector: 'Industry',
        drive: drive('1MxcGTZ6HKog1rJXC_N66OlyWzeiDOUqz'),
      },
      {
        id: 'sep-kimbale',
        date: '2026-09-22',
        org: 'Kimbale Solution, Pune',
        people: ['Company delegation'],
        participants: 2,
        sector: 'Industry',
        drive: drive('1mmRh9qX5XB77Vn80qn17asII-kPVyRcF'),
      },
      {
        id: 'sep-svr-robotics',
        date: '2026-09-23',
        org: 'SVR Robotics Pvt. Ltd., Pune',
        people: ['Company delegation'],
        participants: 2,
        sector: 'Industry',
      },
    ],
  },
  {
    id: '2026-08',
    label: 'August 2026',
    short: 'Aug 2026',
    summary: { trainings: 0, visitors: 4, industries: 1, institutes: 1, assessments: 0 },
    achievements: ['Visit by professors from IIT Guwahati', 'Visit by Entuple Technologies'],
    trainings: [],
    visits: [
      {
        id: 'aug-entuple',
        date: '2026-08-25',
        org: 'Entuple Technologies',
        people: ['Company delegation'],
        participants: 2,
        sector: 'Industry',
        drive: drive('1kEa7zyh1QCD3QRUd27J2Eu-f7agSDwkp'),
      },
      {
        id: 'aug-iit-guwahati',
        date: '2026-08-25',
        org: 'IIT Guwahati',
        people: ['Professors, IIT Guwahati'],
        participants: 2,
        sector: 'Academia',
        drive: drive('1ENoGc48wAybkaunkDNnLnm_HkN8vVwnh'),
      },
    ],
  },
];

// Key achievements featured on the AARTI home page (first one is shown large).
// `entry` is the id of a training/visit above — its photos and date are used.
export const highlights = [
  {
    entry: 'sep-hero-motocorp',
    title: 'Hero MotoCorp’s CEO at the iFactory',
    name: 'Mr. Harshavardhan Chitale',
    role: 'Chief Executive Officer, Hero MotoCorp',
  },
  {
    entry: 'sep-omron',
    title: 'Omron India leadership visit',
    name: 'Director, Omron India',
    role: 'with the Omron team',
  },
  {
    entry: 'nov-tata-steel',
    title: 'Tata Steel delegation visit',
    name: 'Tata Steel',
    role: 'Industry delegation',
  },
  {
    entry: 'oct-tata-motors',
    title: 'Tata Motors leadership visit',
    name: 'Marcel · Kalpesh Thacker',
    role: 'Head – HR and DGM, Tata Motors Ltd.',
  },
];

// Planned trainings, events, visits and maturity assessments.
// e.g. { id: 'dec-xyz', date: '2026-12-10', type: 'Training', title: 'Industry 4.0 training — XYZ College', participants: 30 }
export const upcoming = [];

export const totals = reports.reduce(
  (t, r) => ({
    trainings: t.trainings + r.summary.trainings,
    visitors: t.visitors + r.summary.visitors,
    industries: t.industries + r.summary.industries,
    institutes: t.institutes + r.summary.institutes,
    assessments: t.assessments + r.summary.assessments,
  }),
  { trainings: 0, visitors: 0, industries: 0, institutes: 0, assessments: 0 }
);

export const latestReport = reports[0];

const allEntries = reports.flatMap((r) => [...r.trainings, ...r.visits]);
export const entryById = (id) => allEntries.find((e) => e.id === id);

// Every organisation that has trained at or visited the iFactory, newest first, without repeats.
export const organisations = [...new Set(allEntries.map((e) => e.org))];
