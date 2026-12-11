// Everything you'll want to change lives in this one file.
// Edit it on GitHub (pencil icon), commit, and the site rebuilds itself.

export const site = {
  name: 'Craig Henty',
  role: 'Head of Historic Collections',
  organisation: 'London Ambulance Service',
  tagline: 'Thirty years in emergency care. Now I look after the ambulance service’s history.',
  email: 'craig@hentys.uk',
  // A photo in /public. Set to null to hide it.
  photo: '/portrait.jpg' as string | null,
  about: [
    'I look after the historic collection at London Ambulance Service: the vehicles, equipment, photographs and paperwork that show how the service has worked over the years.',
    'I came to it from the road. I spent eight years as an army medic, then 26 years as an EMT on London’s 999 ambulances, so I know the job the collection is about.',
    'I report to an executive director, manage the collection’s budget, lead a team of 21 volunteers and work with outside partners and funders. I also design the collection’s display and digital media in InDesign and Photoshop, and build my own tools when the right ones don’t exist.',
    'Away from work I’m a competent mechanic, happy using an oscilloscope to diagnose engine and control faults, particularly on motorcycles.',
  ],
  stats: [
    { value: '21', label: 'volunteers managed' },
    { value: '2,600', label: 'of ~7,000 items catalogued' },
    { value: '~20', label: 'historic vehicles' },
    { value: '~30', label: 'research enquiries a year' },
  ],
  disclaimer: 'Views expressed here are my own.',
};

// Career, most recent first.
export const experience: { years: string; role: string; where: string }[] = [
  { years: '2022 – now', role: 'Head of Historic Collections', where: 'London Ambulance Service' },
  { years: '1996 – 2022', role: 'Emergency Medical Technician, 999 frontline and first response car', where: 'London Ambulance Service' },
  { years: '1995 – 1996', role: 'Security', where: 'Selfridges' },
  { years: '1987 – 1995', role: 'Combat Medic, then Environmental Health Technician', where: 'Royal Army Medical Corps' },
];

// Put your CV in /public as craig-henty-cv.pdf, then set this to '/craig-henty-cv.pdf'.
export const cv: string | null = null;

export type Project = {
  title: string;
  label: string;
  description: string;
  link?: { text: string; href: string };
};

export const work: Project[] = [
  {
    title: 'SmallCMS',
    label: 'Free software',
    description:
      'Software for small museums to catalogue their collections, built with Luke Grey. It runs on ordinary computers, even from a USB stick.',
    link: { text: 'Have a look', href: 'https://github.com/7hc5w9yt4r-dev/smallcms' },
  },
  {
    title: 'My Motorcycle Maintenance',
    label: 'Mac, Windows and iPhone',
    description:
      'Service schedules, reminders and records for every bike in the garage. On the Mac it pairs with an iPhone app through iCloud; on Windows it’s a desktop app.',
    link: { text: 'Find out more', href: '/motorcycle-maintenance' },
  },
];
