import type { Roadmap } from '../types/Roadmap'

export const roadmaps: Roadmap[] = [
  {
    id: 1,
    title: 'Frontend Development',
    description: 'Learn how to build modern web applications.',
    skills: [
      { id: 1, name: 'HTML', status: 'Completed' },
      { id: 2, name: 'CSS', status: 'Completed' },
      { id: 3, name: 'JavaScript', status: 'In Progress' },
      { id: 4, name: 'React', status: 'Not Started' },
    ],
  },
  {
    id: 2,
    title: 'Backend Development',
    description: 'Learn server-side programming and databases.',
    skills: [
      { id: 5, name: 'Node.js', status: 'Not Started' },
      { id: 6, name: 'Express', status: 'Not Started' },
      { id: 7, name: 'SQL', status: 'Not Started' },
    ],
  },
]