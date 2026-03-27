import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'finance-intelligence',
    title: 'Advanced Personal Finance Intelligence System',
    description: 'Engineered a full-stack AI-driven personal finance system for expense tracking, analytics, and budget optimization. Integrated Gemini API for predictive spending insights and personalized savings recommendations. Implemented secure JWT-based authentication and responsive React dashboards.',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['React.js', 'Node.js', 'MongoDB', 'AI', 'Finance'],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Gemini API', 'JWT Authentication'],
    features: [
      'AI-driven expense tracking and analytics',
      'Predictive spending insights powered by Gemini API',
      'Personalized savings recommendations',
      'Secure JWT-based user authentication',
      'Responsive React frontend dashboards'
    ],
    challenges: [
      'Integrating external AI APIs with custom financial logic',
      'Ensuring strict data security for personal finance info',
      'Building performant interactive dashboards'
    ],
    solutions: [
      'Implemented secure robust JWT flow for all protected endpoints',
      'Optimized React rendering for real-time data charts',
      'Structured MongoDB schemas for efficient aggregation of user transactions'
    ],
    githubUrl: 'https://github.com/Bhumika-SP/Advanced-Personal-Finance-Intelligence-System',
    liveUrl: 'https://advanced-personal-finance-intellige.vercel.app/',
    date: '2025',
    detailImages: []
  },
  {
    id: 'campus-interaction-hub',
    title: 'Integrated Campus Interaction Hub',
    description: 'Developed modular REST APIs for scalable communication across campus services. Built a mobile-responsive interface to keep students, faculty, and administration connected.',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['MERN', 'REST APIs', 'Tailwind CSS', 'Campus Communication'],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
    features: [
      'Modular REST APIs for scalable interaction',
      'Real-time announcements and notifications',
      'Responsive interface using React and Tailwind CSS'
    ],
    challenges: [
      'Designing robust APIs modular enough for different campus services',
      'Ensuring low latency in mass notifications',
      'Building a unified UI that fits all user requirements elegantly'
    ],
    solutions: [
      'Used Express.js routing to tightly couple domain-specific handlers',
      'Implemented modern Tailwind utility classes for cross-device compatibility'
    ],
    githubUrl: 'https://github.com/Bhumika-SP/Integrated-Campus-Interaction-Hub',
    liveUrl: '#',
    date: '2024',
    detailImages: []
  },
  {
    id: 'thought-detection',
    title: 'Thought Detection System for Coma Patients',
    description: 'Developed a deep learning model to classify EEG signals and predict brain activity patterns with 90% accuracy. Optimized preprocessing, noise reduction, and model tuning. Deployed a Flask-based interface for real-time EEG visualization and prediction.',
    image: 'https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['Deep Learning', 'EEG', 'Healthcare', 'AI'],
    technologies: ['TensorFlow', 'Keras', 'Scikit-learn', 'Flask', 'Python', 'Pandas'],
    features: [
      'EEG signal classification and brain activity prediction',
      'Achieved 90% classification accuracy',
      'Real-time visualization of EEG data',
      'Flask-based end-user interface'
    ],
    challenges: [
      'Handling noisy datasets from raw EEG data',
      'Tuning the model to achieve acceptable medical accuracy thresholds'
    ],
    solutions: [
      'Applied advanced noise reduction and feature scaling techniques using Scikit-learn',
      'Tuned hyperparameters aggressively for the Keras sequential models'
    ],
    githubUrl: 'https://github.com/Bhumika-SP/-Thought-Detection-System-for-Coma-Patients',
    liveUrl: '#',
    date: '2024',
    detailImages: []
  }
];
