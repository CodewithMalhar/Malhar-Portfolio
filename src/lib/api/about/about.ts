export interface PhotoCard {
  title: string;
  description: string;
  imgSrc?: string;
  bgClass: string;
  transformClass: string;
  cardSizeClass: string;
  imgClass: string;
  halftone?: boolean;
  baseZ: number;
}

// To add a photo: put the file in static/ and set imgSrc: 'file-name.jpg' on a card.
export const photoCards: PhotoCard[] = (
  [
    {
      title: 'Random Photo',
      description: 'Clicked when I was just starting to flex.',
      imgSrc: '/random-photo.png',
      bgClass: 'bg-emerald-200 dark:bg-emerald-400',
      transformClass: 'rotate-2 -bottom-16 sm:-bottom-12 -right-4 sm:right-4',
      cardSizeClass: 'w-80',
      imgClass: 'aspect-4/3 [&_img]:object-[center_62%]'
    },
    {
      title: 'Built Different',
      description: 'This trophy cost me 3 AMs and my sanity.',
      imgSrc: '/sih-2025-card-square.jpg',
      bgClass: 'bg-red-200 dark:bg-red-400',
      transformClass: '-rotate-4 -bottom-2 sm:bottom-2 lg:-bottom-12 -left-4 sm:-left-3',
      cardSizeClass: 'w-72',
      imgClass: 'aspect-square'
    },
    {
      title: '@ Campus',
      description: 'Gharda Institute of Technology, Khed.',
      bgClass: 'bg-amber-200 dark:bg-amber-400',
      transformClass: 'rotate-[-3deg] right-1',
      cardSizeClass: 'w-72',
      imgClass: 'aspect-3/4'
    },
    {
      title: 'POV of cooking',
      description: 'Opening my laptop to vibe code bugs',
      imgSrc: '/pov-of-cooking.jpg',
      bgClass: 'bg-fuchsia-300 dark:bg-fuchsia-400',
      transformClass: 'rotate-1 -top-2 sm:top-2 lg:-top-12 -right-8 sm:-right-4',
      cardSizeClass: 'w-96',
      imgClass: 'aspect-video'
    },
    {
      title: 'Hacker Mode',
      description: "Looks like I'm breaking into NASA. It's `app.get('/home')`.",
      imgSrc: '/hacker-mode.png',
      bgClass: 'bg-cyan-200 dark:bg-cyan-400',
      transformClass: 'rotate-[-3deg] -bottom-10 sm:bottom-6 left-1/2 -translate-x-1/2',
      cardSizeClass: 'w-72',
      imgClass: 'aspect-square [&_img]:object-[center_82%]'
    },
    {
      title: 'Me',
      description: 'Always curious, running on coffee and half-finished projects.',
      imgSrc: '/home-portrait.jpg',
      bgClass: 'bg-violet-300 dark:bg-violet-400',
      transformClass: 'rotate-[-1.5deg] -top-2 sm:top-0 lg:-top-3 -left-8 sm:left-0',
      cardSizeClass: 'w-72',
      imgClass: 'aspect-3/4'
    }
  ] satisfies Omit<PhotoCard, 'baseZ'>[]
).map((card, index) => ({ ...card, baseZ: index + 1 }));

export const aboutTexts = [
  `Computer Engineering graduate skilled in Java, Spring Boot, SQL, and the MERN stack, with hands-on experience building full-stack and AI-driven applications.`,
  `Currently a Java Full Stack Trainee at QSpiders, working on Core Java, JDBC, SQL, Servlets, and backend-driven applications with Oracle SQL.`,
  `Previously a Software Development Intern at Malleable Software Pvt. Ltd., where I built a Library Management System using Java, OOP, and file handling.`,
  `Reached multiple national hackathon finals, including Smart India Hackathon 2025.`,
  `A quick learner who adapts easily to new domains, tech stacks, and work environments.`
];
