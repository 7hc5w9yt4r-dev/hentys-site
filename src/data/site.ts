// Everything you'll want to change lives in this one file.
// Edit it on GitHub (pencil icon), commit, and the site rebuilds itself.

export const site = {
  name: 'Craig Henty',
  role: 'Head of Historic Collections',
  organisation: 'London Ambulance Service',
  tagline: 'Thirty-odd years in emergency care. Now I look after the ambulance service’s history.',
  email: 'craig@craighenty.com',
  // A photo in /public. Set to null to hide it.
  photo: '/portrait.jpg' as string | null,
  about: [
    'I look after the historic collection at London Ambulance Service: the vehicles, equipment, photographs and paperwork that show how the service has worked over the years.',
    'I came to it from the road. I spent eight years as an army medic, then 26 years as an EMT on London’s 999 ambulances, so I know the job the collection is about.',
    'I run the collection on my own, which means doing a bit of everything — and building my own tools when the right ones don’t exist.',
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
    title: '999 at 90',
    label: 'Exhibition · June 2027',
    description: 'An exhibition for the 90th anniversary of the 999 emergency number.',
  },
  {
    title: 'Escape the Ambulance Archive',
    label: 'Book · Coming soon',
    description: 'A puzzle book based on ambulance history, for ages 10 and up.',
  },
];
