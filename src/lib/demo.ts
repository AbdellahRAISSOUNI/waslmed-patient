// Sample patient used for the demo and the portfolio captures. Every name here is made up.
export const patient = {
  first: 'Salma',
  name: 'Salma Idrissi',
  initials: 'SI',
  record: 'WSL 0193 4471',
  born: '14 March 1991',
  city: 'Rabat',
  blood: 'O+',
  allergies: [{ name: 'Penicillin', level: 'Severe', reaction: 'Hives and swelling' }],
  conditions: [{ name: 'Asthma', note: 'Mild, since 2009' }],
};

export const nextVisit = {
  day: 'Mon', date: '21', month: 'Dec', time: '10:30',
  doctor: 'Dr. Nadia Tazi', role: 'Pulmonologist', place: 'CHU Ibn Sina, Rabat',
  reason: 'Asthma follow-up',
};

export const medicines = [
  { time: '07:00', name: 'Levothyroxine', dose: '50 µg', how: 'Before breakfast', state: 'taken', at: '07:04' },
  { time: '08:30', name: 'Vitamin D3', dose: '1,000 IU', how: 'With breakfast', state: 'taken', at: '08:41' },
  { time: '21:00', name: 'Budesonide inhaler', dose: '2 puffs', how: 'Rinse mouth after', state: 'due' },
  { time: 'As needed', name: 'Salbutamol inhaler', dose: '1 to 2 puffs', how: 'Used once today, 06:10', state: 'rescue' },
] as const;

// Morning peak flow, litres per minute, last 14 days. Personal best 460.
export const peakFlow = [418, 425, 431, 404, 389, 392, 412, 428, 436, 441, 433, 438, 446, 442];
export const personalBest = 460;

export const access = [
  { who: 'Dr. Youssef Benali', what: 'General practitioner, Clinique Agdal', scope: 'Full record', last: 'Opened today, 10:42', until: 'Ongoing', live: true },
  { who: 'Dr. Nadia Tazi', what: 'Pulmonologist, CHU Ibn Sina', scope: 'Asthma and medicines', last: 'Opened 2 Dec', until: 'Until 31 Dec', live: false },
  { who: 'Pharmacie Al Amal', what: 'Agdal, Rabat', scope: 'Prescriptions only', last: 'Opened 28 Nov', until: 'Until 15 Jan', live: false },
];

// A full sample record in the same shape the API returns, used when no database is connected.
export const demoRecord = {
  personalInfo: {
    dateOfBirth: '1991-03-14', gender: 'Female', bloodType: 'O+', height: 166, weight: 59,
    occupation: 'Architect',
    emergencyContact: { name: 'Karim Idrissi', relationship: 'Brother', phone: '+212 6 61 23 45 78' },
  },
  allergies: [
    { allergen: 'Penicillin', severity: 'Severe', reaction: 'Hives and swelling', diagnosedDate: '2017-05-02' },
    { allergen: 'Dust mites', severity: 'Mild', reaction: 'Sneezing, tight chest', diagnosedDate: '2009-10-11' },
  ],
  medications: [
    { name: 'Levothyroxine', dosage: '50 µg', frequency: 'Every morning, 07:00', startDate: '2021-02-01', endDate: '', prescribedBy: 'Dr. Youssef Benali', purpose: 'Thyroid', instructions: 'Before breakfast, with water', refillsRemaining: '2', status: 'Active' },
    { name: 'Vitamin D3', dosage: '1,000 IU', frequency: 'Every morning, 08:30', startDate: '2026-11-12', endDate: '2027-02-12', prescribedBy: 'Dr. Youssef Benali', purpose: 'Low vitamin D', instructions: 'With breakfast', refillsRemaining: '0', status: 'Active' },
    { name: 'Budesonide inhaler', dosage: '2 puffs', frequency: 'Every evening, 21:00', startDate: '2023-09-04', endDate: '', prescribedBy: 'Dr. Nadia Tazi', purpose: 'Asthma control', instructions: 'Rinse your mouth after', refillsRemaining: '1', status: 'Active' },
    { name: 'Salbutamol inhaler', dosage: '1 to 2 puffs', frequency: 'When needed', startDate: '2009-10-11', endDate: '', prescribedBy: 'Dr. Nadia Tazi', purpose: 'Asthma relief', instructions: 'Up to 4 times a day', refillsRemaining: '3', status: 'Active' },
    { name: 'Amoxicillin', dosage: '500 mg', frequency: 'Three times a day', startDate: '2017-05-01', endDate: '2017-05-02', prescribedBy: 'Clinique Hay Riad', purpose: 'Throat infection', instructions: 'Stopped after a reaction', refillsRemaining: '0', status: 'Stopped' },
  ],
  conditions: [
    { name: 'Asthma', diagnosedDate: '2009-10-11', status: 'Ongoing', treatedBy: 'Dr. Nadia Tazi', notes: 'Mild. Last attack March 2024.' },
    { name: 'Hypothyroidism', diagnosedDate: '2021-01-18', status: 'Ongoing', treatedBy: 'Dr. Youssef Benali', notes: 'Stable on levothyroxine.' },
    { name: 'Appendicitis', diagnosedDate: '2012-06-03', status: 'Resolved', treatedBy: 'CHU Ibn Sina', notes: 'Appendix removed.' },
  ],
  surgeries: [{ procedure: 'Appendectomy', date: '2012-06-04', hospital: 'CHU Ibn Sina, Rabat', surgeon: 'Dr. Omar Lahlou', outcome: 'Full recovery' }],
  immunizations: [
    { vaccine: 'Flu', date: '2026-10-20', administeredBy: 'Pharmacie Al Amal' },
    { vaccine: 'Tetanus booster', date: '2022-03-08', administeredBy: 'Clinique Agdal' },
    { vaccine: 'COVID-19 booster', date: '2022-01-14', administeredBy: 'Centre de santé Agdal' },
  ],
  familyHistory: [
    { condition: 'Type 2 diabetes', relationship: 'Father' },
    { condition: 'Asthma', relationship: 'Mother' },
  ],
  lifestyle: { smokingStatus: 'Never', alcoholConsumption: 'None', exerciseFrequency: 'Walks 4 times a week', sleepPattern: '7 hours' },
  labTests: [
    { testName: 'TSH', date: '2026-12-02', result: '2.1 mIU/L', normalRange: '0.4 to 4.0', orderedBy: 'Dr. Youssef Benali', laboratory: 'Laboratoire Agdal' },
    { testName: 'Vitamin D', date: '2026-12-02', result: '24 ng/mL', normalRange: '30 to 100', orderedBy: 'Dr. Youssef Benali', laboratory: 'Laboratoire Agdal' },
    { testName: 'Haemoglobin', date: '2026-12-02', result: '13.4 g/dL', normalRange: '12 to 15.5', orderedBy: 'Dr. Youssef Benali', laboratory: 'Laboratoire Agdal' },
    { testName: 'Eosinophils', date: '2026-11-18', result: '0.6 G/L', normalRange: '0.0 to 0.5', orderedBy: 'Dr. Nadia Tazi', laboratory: 'CHU Ibn Sina' },
    { testName: 'Spirometry FEV1', date: '2026-11-18', result: '86%', normalRange: 'Above 80%', orderedBy: 'Dr. Nadia Tazi', laboratory: 'CHU Ibn Sina' },
    { testName: 'TSH', date: '2026-06-10', result: '3.2 mIU/L', normalRange: '0.4 to 4.0', orderedBy: 'Dr. Youssef Benali', laboratory: 'Laboratoire Agdal' },
  ],
  visits: [
    { date: '2026-12-18', provider: 'Dr. Youssef Benali', reason: 'Thyroid check', diagnosis: 'Stable', treatment: 'Same dose', followUp: 'In 6 months' },
    { date: '2026-12-02', provider: 'Dr. Nadia Tazi', reason: 'Asthma review', diagnosis: 'Well controlled', treatment: 'Keep budesonide', followUp: '21 December' },
    { date: '2026-11-18', provider: 'Dr. Nadia Tazi', reason: 'Spirometry', diagnosis: 'FEV1 86%', treatment: 'None', followUp: '2 December' },
  ],
};

export type Rec = typeof demoRecord;

export const demoVisits = [
  { id: 'v1', date: '2026-12-21', time: '10:30', doctor: 'Dr. Nadia Tazi', role: 'Pulmonologist', place: 'CHU Ibn Sina, Rabat', type: 'Follow-up', reason: 'Asthma follow-up', status: 'scheduled' },
  { id: 'v2', date: '2027-01-14', time: '09:00', doctor: 'Dr. Youssef Benali', role: 'General practitioner', place: 'Clinique Agdal, Rabat', type: 'Check-up', reason: 'Blood test results', status: 'scheduled' },
  { id: 'v3', date: '2026-12-18', time: '10:40', doctor: 'Dr. Youssef Benali', role: 'General practitioner', place: 'Clinique Agdal, Rabat', type: 'Check-up', reason: 'Thyroid check', status: 'completed' },
  { id: 'v4', date: '2026-12-02', time: '15:15', doctor: 'Dr. Nadia Tazi', role: 'Pulmonologist', place: 'CHU Ibn Sina, Rabat', type: 'Follow-up', reason: 'Asthma review', status: 'completed' },
  { id: 'v5', date: '2026-11-05', time: '11:00', doctor: 'Dr. Leila Amrani', role: 'Dermatologist', place: 'Cabinet Amrani, Hassan', type: 'Consultation', reason: 'Skin rash', status: 'cancelled' },
];

export const demoDoctors = [
  { id: 'd1', name: 'Dr. Youssef Benali', role: 'General practitioner', place: 'Clinique Agdal, Rabat', since: 'March 2021', scope: 'Full record', until: 'Ongoing', last: 'Opened today, 10:42', status: 'approved', color: 'var(--leaf)' },
  { id: 'd2', name: 'Dr. Nadia Tazi', role: 'Pulmonologist', place: 'CHU Ibn Sina, Rabat', since: 'October 2023', scope: 'Asthma and medicines', until: 'Until 31 Dec', last: 'Opened 2 Dec', status: 'approved', color: 'var(--sky)' },
  { id: 'd3', name: 'Pharmacie Al Amal', role: 'Pharmacy', place: 'Agdal, Rabat', since: 'January 2024', scope: 'Prescriptions only', until: 'Until 15 Jan', last: 'Opened 28 Nov', status: 'approved', color: 'var(--sun)' },
  { id: 'd4', name: 'Dr. Leila Amrani', role: 'Dermatologist', place: 'Cabinet Amrani, Hassan', since: '', scope: 'Allergies and skin notes', until: '', last: '', status: 'pending', color: 'var(--grape)', reason: 'Follow-up on the rash seen in November' },
];

export const demoChats = [
  {
    id: 'c1', doctor: 'Dr. Nadia Tazi', role: 'Pulmonologist', color: 'var(--sky)', unread: 1, last: '09:12',
    messages: [
      { from: 'doctor', text: 'Good morning Salma. I looked at your peak flow log, the two low mornings were on cold days.', at: 'Thu 18:20' },
      { from: 'me', text: 'Yes, both were after walking to work early. No coughing at night though.', at: 'Thu 19:02' },
      { from: 'doctor', text: 'Good. Keep the budesonide every evening and bring the inhaler on Monday so I can check your technique.', at: '09:12' },
    ],
  },
  {
    id: 'c2', doctor: 'Dr. Youssef Benali', role: 'General practitioner', color: 'var(--leaf)', unread: 1, last: 'Yesterday',
    messages: [
      { from: 'doctor', text: 'Your TSH is 2.1, right where we want it. Same dose for now.', at: 'Yesterday' },
    ],
  },
  {
    id: 'c3', doctor: 'Pharmacie Al Amal', role: 'Pharmacy', color: 'var(--sun)', unread: 0, last: '28 Nov',
    messages: [
      { from: 'doctor', text: 'Your budesonide refill is ready to collect.', at: '28 Nov' },
      { from: 'me', text: 'Thank you, I will pass by on Saturday.', at: '28 Nov' },
    ],
  },
];
