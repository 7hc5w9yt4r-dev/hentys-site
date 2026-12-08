// Everything you'll want to change lives in this one file.
// Edit it on GitHub (pencil icon), commit, and the site rebuilds itself.

export const site = {
  name: 'Craig Henty',
  role: 'Head of Historic Collections',
  tagline:
    'I look after the history of London’s ambulance service — and build practical tools that help small museums look after theirs.',
  email: 'craig@craighenty.com',
  about: [
    'I run the historic collection at London Ambulance Service NHS Trust: the objects, vehicles, photographs and records that tell the story of emergency care in the capital.',
    'Working as a team of one has taught me to make the most of simple tools. Along the way I’ve built software, publications and learning resources — some for my own work, some to share with others in the heritage sector.',
  ],
  // Views are my own — handy line if you mention your employer.
  disclaimer: 'Views expressed here are my own.',
};

export type Project = {
  title: string;
  label: string; // small tag above the title
  description: string;
  link?: { text: string; href: string };
};

export const projects: Project[] = [
  {
    title: 'SmallCMS',
    label: 'Free museum software',
    description:
      'A collection management system for small museums, created with Luke Grey. It runs on the computers you already have — Mac or Windows, from a network drive, the cloud or a USB stick — with training and manuals in one place.',
    link: { text: 'Download SmallCMS', href: 'https://github.com/7hc5w9yt4r-dev/smallcms' },
  },
  {
    title: 'Escape the Ambulance Archive',
    label: 'Coming soon',
    description:
      'An escape room puzzle book drawn from the history of London’s ambulance service, for anyone aged 10 and up.',
  },
  {
    title: 'Motorcycle tools',
    label: 'Personal projects',
    description:
      'Apps I’ve built for my own BMW R 1250 GS Adventure: a maintenance tracker and an interactive wiring diagram viewer.',
  },
];
