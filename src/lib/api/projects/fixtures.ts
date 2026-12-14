// Sample projects (GitHub-backed and local) for tests, independent of the real project list.
import type { Project } from './types';

const sample = (id: string, name: string): Project => ({
  id,
  name,
  url: `https://api.github.com/repos/user/${id}`,
  date: '2024-01-01',
  readmeUrl: `https://raw.githubusercontent.com/user/${id}/main/README.md`,
  tags: ['java']
});

export const initialProjects: Project[] = [
  sample('sample-one', 'SampleOne'),
  sample('sample-two', 'SampleTwo'),
  sample('sample-three', 'SampleThree'),
  { id: 'local', name: 'Local', url: '', date: '2024-01-01', noGithub: true, tags: ['java'] }
];
