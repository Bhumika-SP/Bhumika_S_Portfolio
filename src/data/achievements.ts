import { Achievement } from '../types';

export const achievements: Achievement[] = [
  {
    id: 'udemy-fullstack',
    title: 'Full-Stack Web Development',
    issuer: 'Udemy',
    date: '2024',
    description: 'Comprehensive certification in full-stack web development covering frontend layouts, backend APIs, and database management.',
    image: '/imgs/udemy.png',
    url: '/imgs/udemy.png'
  },
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL',
    date: '2023',
    description: 'In-depth certification from NPTEL focusing on core Java programming principles, Object-Oriented design patterns, and robust software development.',
    image: '/imgs/nptel.png',
    url: '/imgs/nptel.png'
  },
  {
    id: 'infosys-python',
    title: 'Python Fundamentals',
    issuer: 'Infosys Springboard',
    date: '2024',
    description: 'Successfully completed the Python Fundamentals course, demonstrating strong proficiency in logic building, data structures, and Python programming basics.',
    image: '/imgs/infosys.png',
    url: '/imgs/infosys.png'
  }
];
