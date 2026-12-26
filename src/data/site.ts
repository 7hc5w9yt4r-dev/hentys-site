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

// Seasonal message across the top of the homepage. It hides itself at the 'until' time
// (midnight UK time as Sunday 3 January 2027 ends). Set to null to remove it.
export const notice: { title: string; text: string; until: string } | null = {
  title: 'Happy New Year',
  text: 'Wishing you a happy and healthy 2027. Thank you for visiting.',
  until: '2027-01-04T00:00:00Z',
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
    link: { text: 'Visit the SmallCMS site', href: 'https://smallcms.hentys.uk' },
  },
  {
    title: 'My Motorcycle Maintenance',
    label: 'Mac, Windows, iPhone, iPad and Android',
    description:
      'Service schedules, reminders and records for every bike in the garage. The iPhone and iPad app syncs between your devices through iCloud, with or without a Mac, there’s an Android app you install from the website, and on Windows it’s a desktop app.',
    link: { text: 'Find out more', href: '/motorcycle-maintenance' },
  },
];

// In the news — public coverage, newest first.
export const news: { date: string; title: string; text: string; source: string; href: string }[] = [
  {
    date: 'Nov 2026',
    title: 'On ITV with Alan Titchmarsh',
    text: 'Took the collection’s 1935 Clements Talbot — London’s only known surviving Blitz ambulance — to Love Your Weekend for a Remembrance Sunday special.',
    source: 'London Ambulance Service',
    href: 'https://www.londonambulance.nhs.uk/2026/11/06/londons-only-known-surviving-wartime-ambulance-to-star-on-itv-this-remembrance-sunday/',
  },
  {
    date: 'Jul 2025',
    title: 'The Blitz ambulance runs again',
    text: 'With the Talbot Owners Club and public donations, the 90-year-old Talbot was brought back to running order — and I got to drive it. It also appeared on TV with Rob Rinder and Ruth Goodman.',
    source: 'London Ambulance Service',
    href: 'https://www.londonambulance.nhs.uk/2025/07/31/wartime-ambulance-on-the-road-again-and-back-on-telly-again/',
  },
  {
    date: 'May 2025',
    title: 'VE Day appeal for the Talbot',
    text: 'Launched an appeal to fund a new fuel system and electrical work so the wartime ambulance could be seen on the road again.',
    source: 'ianVisits',
    href: 'https://www.ianvisits.co.uk/articles/london-ambulance-that-survived-the-wwii-blitz-could-return-to-the-road-again-80828/',
  },
  {
    date: 'May 2023',
    title: 'A ride back to the sixties',
    text: 'Drove a 1967 Morris Wadhams ambulance, in period uniform, to visit Albert, a 98-year-old former London ambulanceman — with letters and photos from his career found in the collection.',
    source: 'London Ambulance Service',
    href: 'https://www.londonambulance.nhs.uk/2023/05/31/great-grandad-recalls-ambulance-career-as-paramedics-transport-him-back-to-the-sixties/',
  },
];

