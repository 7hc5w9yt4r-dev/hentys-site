// Everything you'll want to change lives in this one file.
// Edit it on GitHub (pencil icon), commit, and the site rebuilds itself.

export const site = {
  name: 'Craig Henty',
  role: 'Head of Historic Collections',
  organisation: 'London Ambulance Service NHS Trust',
  tagline:
    'Caring for the history of London’s ambulance service, and building practical tools that help small museums care for theirs.',
  email: 'craig@craighenty.com',
  // Put a photo called portrait.jpg in the /public folder, then set this to '/portrait.jpg'.
  // It is shown in black and white automatically.
  photo: '/portrait.jpg' as string | null,
  about: [
    'I lead the historic collection at London Ambulance Service NHS Trust — the vehicles, equipment, photographs and records that tell the story of emergency care in the capital.',
    'Running the collection single-handed has shaped how I work: clear documentation, simple systems that last, and a focus on getting the collection seen and used. Alongside my role I develop software, publications and learning resources for the wider heritage sector.',
  ],
  disclaimer: 'Views expressed here are my own.',
};

export const expertise: { title: string; text: string }[] = [
  {
    title: 'Collections management',
    text: 'Care, storage and documentation of a working-history collection, from small objects to historic vehicles.',
  },
  {
    title: 'Documentation & standards',
    text: 'Spectrum-based procedures, numbering and cataloguing, and the policies that underpin Museum Accreditation.',
  },
  {
    title: 'Exhibitions & interpretation',
    text: 'Turning archives and objects into stories that public audiences understand and remember.',
  },
  {
    title: 'Digital tools',
    text: 'Designing catalogues, trackers and software that let small teams do more with what they already have.',
  },
  {
    title: 'Learning & engagement',
    text: 'Puzzle-based and hands-on resources that bring history to new audiences, including young people.',
  },
  {
    title: 'Governance',
    text: 'Building the policies, plans and reporting that give a collection a secure long-term future.',
  },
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
    label: 'Free software · 2026',
    description:
      'A collection management system for small museums, co-created with Luke Grey. It runs on the computers a museum already has — Mac or Windows, from a network drive, the cloud or a USB stick — with training and manuals in one place.',
    link: { text: 'View SmallCMS', href: 'https://github.com/7hc5w9yt4r-dev/smallcms' },
  },
  {
    title: '999 at 90',
    label: 'Exhibition · 2027',
    description:
      'An exhibition marking ninety years of the 999 emergency number on 30 June 2027, told through the facts and figures of London’s ambulance service.',
  },
  {
    title: 'Escape the Ambulance Archive',
    label: 'Publication · Coming soon',
    description:
      'An escape room puzzle book drawn from the history of London’s ambulance service, for anyone aged 10 and up.',
  },
];
