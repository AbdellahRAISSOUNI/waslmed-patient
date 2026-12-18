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
  day: 'Mon', date: '22', month: 'Dec', time: '10:30',
  doctor: 'Dr. Nadia Tazi', role: 'Pulmonologist', place: 'CHU Ibn Sina, Rabat',
  reason: 'Asthma follow-up',
};

export const medicines = [
  { time: '07:00', name: 'Levothyroxine', dose: '50 µg', how: 'Before breakfast', state: 'taken', at: '07:04' },
  { time: '08:30', name: 'Vitamin D3', dose: '1,000 IU', how: 'With breakfast', state: 'taken', at: '08:41' },
  { time: '21:00', name: 'Budesonide inhaler', dose: '2 puffs', how: 'Rinse mouth after', state: 'due' },
  { time: 'As needed', name: 'Salbutamol inhaler', dose: '1 to 2 puffs', how: 'Used once today, 06:40', state: 'rescue' },
] as const;

// Morning peak flow, litres per minute, last 14 days. Personal best 460.
export const peakFlow = [418, 425, 431, 404, 389, 396, 412, 428, 436, 441, 433, 438, 446, 442];
export const personalBest = 460;

export const access = [
  { who: 'Dr. Youssef Benali', what: 'General practitioner, Clinique Agdal', scope: 'Full record', last: 'Opened today, 10:42', until: 'Ongoing', live: true },
  { who: 'Dr. Nadia Tazi', what: 'Pulmonologist, CHU Ibn Sina', scope: 'Asthma, medicines, allergies', last: 'Opened 2 Dec', until: 'Until 31 Dec', live: false },
  { who: 'Pharmacie Al Amal', what: 'Agdal, Rabat', scope: 'Prescriptions only', last: 'Opened 28 Nov', until: 'Until 15 Jan', live: false },
];
