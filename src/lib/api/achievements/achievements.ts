export interface Achievement {
  title: string;
  localTitle?: string;
  issuer: string;
  date?: string;
  description: string;
  icon: string;
  type?: 'competition' | 'course' | 'other';
  link?: string;
}

export const achievements: Achievement[] = [
  {
    title: 'Smart India Hackathon 2025 Finalist',
    issuer: 'Smart India Hackathon',
    date: '2025',
    description: 'Ranked among the top 4 teams out of 80.',
    icon: 'lucide:trophy',
    type: 'competition'
  },
  {
    title: 'MSBTE State Level Project Competition Finalist',
    issuer: 'MSBTE',
    description: 'Ranked among the top 15 teams out of 250 at Sanjay Ghodawat College, Kolhapur.',
    icon: 'lucide:medal',
    type: 'competition'
  },
  {
    title: 'Great Ninja Hack 2025 Finalist',
    issuer: 'DYPCET',
    date: '2025',
    description: 'Ranked among the top 10 teams out of 70 in a national hackathon.',
    icon: 'lucide:award',
    type: 'competition'
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    date: '2025',
    description: 'Foundation-level certification in Oracle Cloud Infrastructure.',
    icon: 'simple-icons:oracle',
    type: 'course',
    link: 'https://drive.google.com/file/d/1PUC9APKw8j0J4--wtc3WA_pev4IAl7LX/view?usp=sharing'
  },
  {
    title: 'Oracle AI Vector Search Certified Professional',
    issuer: 'Oracle',
    description: 'Professional certification in Oracle AI Vector Search.',
    icon: 'simple-icons:oracle',
    type: 'course',
    link: 'https://drive.google.com/file/d/1dOvzQU9YoL9iH9-i1uW8vRc7v3e6lj3-/view?usp=sharing'
  }
];
