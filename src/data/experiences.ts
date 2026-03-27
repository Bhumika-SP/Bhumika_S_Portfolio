import { Experience } from '../types';

export const experiences: Experience[] = [
  {
    id: 'hal-intern',
    company: 'Hindustan Aeronautics Limited (HAL)',
    position: 'Software Development Intern',
    location: 'Bengaluru, India',
    startDate: 'May 2025',
    endDate: 'June 2025',
    responsibilities: [
      'Developed a digital documentation automation system reducing manual reporting time by 25%',
      'Built RESTful APIs for secure document retrieval and integrated data analytics dashboards',
      'Collaborated closely with cross-functional teams to integrate software requirements',
      'Documented code and APIs comprehensively for future scaling'
    ],
    technologies: [
      'REST APIs', 'Data Analytics Dashboards', 'JavaScript', 'Python'
    ],
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/91/Hindustan_Aeronautics_Limited_Logo.svg/1200px-Hindustan_Aeronautics_Limited_Logo.svg.png'
  }
];
