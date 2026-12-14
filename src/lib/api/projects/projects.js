// For a project with a public GitHub repo: remove noGithub and set
// url: 'https://api.github.com/repos/CodewithMalhar/<repo-name>'

/** @type {import('./types').Project[]} */
export const initialProjects = [
  {
    id: 'codedeck',
    name: 'Codedeck: AI Powered Learning Platform',
    date: '2026-01-01',
    noGithub: true,
    url: '',
    description:
      'AI-powered learning platform with DSA practice, aptitude training and company-wise DSA questions. Includes AI-based hint generation and adaptive difficulty analysis, which reduced query response time by nearly 30%.',
    imageUrl: '/covers/codedeck.png',
    readmeUrl: '/readmes/codedeck.md',
    hasLivePreview: true,
    livePreviewUrl: 'https://codedeck-jade.vercel.app',
    tags: ['mern', 'typescript', 'react', 'mongodb', 'ai']
  },
  {
    id: 'ai-yoga-trainer',
    name: 'AI Yoga Trainer',
    date: '2025-12-01',
    noGithub: true,
    url: '',
    description:
      'Full-stack AI yoga coaching app with real-time pose detection using TensorFlow.js MoveNet and a custom-trained classifier for 7 yoga poses.',
    imageUrl: '/covers/ai-yoga-trainer.png',
    readmeUrl: '/readmes/ai-yoga-trainer.md',
    tags: ['react', 'nodejs', 'tensorflow', 'mongodb', 'ai']
  },
  {
    id: 'collision-prediction',
    name: 'Collision Prediction and Prevention System',
    date: '2025-03-01',
    noGithub: true,
    url: '',
    description:
      'Real-time collision prediction using trajectory analysis and Time-to-Collision (TTC) algorithms. Proposed for an ISRO problem statement and evaluated by ISRO experts in the final round.',
    imageUrl: '/covers/collision-prediction.png',
    readmeUrl: '/readmes/collision-prediction.md',
    tags: ['java', 'sql', 'opencv']
  },
  {
    id: 'library-management-system',
    name: 'Advanced Library Management System',
    date: '2022-07-01',
    noGithub: true,
    url: '',
    description:
      'Library management system built during a software development internship at Malleable Software, using Java, OOP and file handling, with authentication and data management modules.',
    imageUrl: '/covers/library-management-system.png',
    readmeUrl: '/readmes/library-management-system.md',
    tags: ['java', 'oop']
  }
];
