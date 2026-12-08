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

// "What I do" — keep these short and plain.
export const doing: string[] = [
  'Look after the collection: storing it, caring for it and keeping track of what we have.',
  'Catalogue it properly, and work towards Museum Accreditation.',
  'Answer questions from staff, families and researchers about the service’s past.',
  'Build simple software to make all that easier, and share it with other small museums.',
];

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
