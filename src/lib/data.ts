export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  gradient: string;
  github: string;
  demo: string;
}

export interface Skill {
  name: string;
  level: number;
  emoji: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  color: string;
  bgColor: string;
  certUrl?: string;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  description: string;
  courses: string[];
}

export const education: Education[] = [
  {
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    institution: 'University of the Punjab',
    location: 'Lahore, Pakistan',
    period: '2019 – 2023',
    grade: '3.7 / 4.0 GPA',
    description: 'Focused on data science, machine learning, and software engineering. Completed final-year project on predictive modelling for e-commerce churn.',
    courses: ['Machine Learning', 'Data Mining', 'Probability & Statistics', 'Database Systems', 'Algorithms'],
  },
  {
    degree: 'Intermediate (FSc)',
    field: 'Pre-Engineering',
    institution: 'Government College University',
    location: 'Lahore, Pakistan',
    period: '2017 – 2019',
    grade: '89% Marks',
    description: 'Strong foundation in mathematics, physics, and computer fundamentals.',
    courses: ['Mathematics', 'Physics', 'Computer Science'],
  },
];

export interface BlogPost {
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  gradient: string;
  href: string;
}

export interface NavLink {
  name: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { name: 'About',          href: '/' },
  { name: 'Skills',         href: '/skills' },
  { name: 'Projects',       href: '/projects' },
  { name: 'Certifications', href: '/certifications' },
  { name: 'Blog',           href: '/blog' },
  { name: 'Contact',        href: '/contact' },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Customer Churn Prediction',
    description:
      'End-to-end ML pipeline predicting customer churn with 91% accuracy using ensemble methods, SHAP explainability, and a Tableau executive dashboard.',
    category: 'Machine Learning',
    tags: ['Python', 'Scikit-learn', 'Tableau', 'SHAP', 'XGBoost'],
    gradient: 'from-blue-500 to-cyan-500',
    github: '#',
    demo: '#',
  },
  {
    id: 2,
    title: 'Sales Performance Dashboard',
    description:
      'Interactive Power BI dashboard tracking $40M in sales across 12 regions with YoY comparisons, drill-through pages, and automated DAX measures.',
    category: 'Dashboard',
    tags: ['Power BI', 'SQL', 'DAX', 'Azure'],
    gradient: 'from-purple-500 to-pink-500',
    github: '#',
    demo: '#',
  },
  {
    id: 3,
    title: 'NLP Sentiment Analysis',
    description:
      'Fine-tuned transformer model classifying 1M+ customer reviews with 94% F1-score. Deployed as a Flask REST API with a React frontend.',
    category: 'NLP',
    tags: ['Python', 'HuggingFace', 'Flask', 'NLTK', 'Docker'],
    gradient: 'from-green-500 to-teal-500',
    github: '#',
    demo: '#',
  },
  {
    id: 4,
    title: 'COVID-19 Data Analysis',
    description:
      'Comprehensive epidemiological analysis of global COVID-19 data across 180 countries with interactive Plotly visualizations and statistical modeling.',
    category: 'Data Analysis',
    tags: ['Python', 'Pandas', 'Plotly', 'NumPy', 'SciPy'],
    gradient: 'from-orange-500 to-red-500',
    github: '#',
    demo: '#',
  },
  {
    id: 5,
    title: 'E-commerce Revenue Forecasting',
    description:
      'Time-series forecasting model using Facebook Prophet predicting 90-day revenue with 89% MAPE accuracy, deployed as a Streamlit app.',
    category: 'Machine Learning',
    tags: ['Prophet', 'Python', 'Streamlit', 'Pandas', 'Plotly'],
    gradient: 'from-yellow-500 to-orange-500',
    github: '#',
    demo: '#',
  },
  {
    id: 6,
    title: 'HR Analytics Dashboard',
    description:
      'People analytics dashboard visualizing workforce KPIs, attrition drivers, and compensation bands for 2,500 employees across 5 departments.',
    category: 'Dashboard',
    tags: ['Tableau', 'SQL', 'Excel', 'Python'],
    gradient: 'from-indigo-500 to-purple-500',
    github: '#',
    demo: '#',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: [
      { name: 'Python', level: 95, emoji: '🐍' },
      { name: 'SQL', level: 92, emoji: '🗄️' },
      { name: 'R', level: 78, emoji: '📊' },
      { name: 'Scala', level: 60, emoji: '⚡' },
    ],
  },
  {
    category: 'Libraries & ML',
    skills: [
      { name: 'Pandas', level: 94, emoji: '🐼' },
      { name: 'NumPy', level: 91, emoji: '🔢' },
      { name: 'Scikit-learn', level: 90, emoji: '🤖' },
      { name: 'TensorFlow', level: 75, emoji: '🧠' },
      { name: 'Matplotlib', level: 88, emoji: '📈' },
      { name: 'Plotly', level: 85, emoji: '📉' },
    ],
  },
  {
    category: 'BI & Visualization',
    skills: [
      { name: 'Power BI', level: 93, emoji: '📊' },
      { name: 'Tableau', level: 88, emoji: '🎨' },
      { name: 'Excel', level: 95, emoji: '📗' },
      { name: 'Looker', level: 70, emoji: '👁️' },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MySQL', level: 90, emoji: '🐬' },
      { name: 'PostgreSQL', level: 87, emoji: '🐘' },
      { name: 'MongoDB', level: 72, emoji: '🍃' },
      { name: 'Snowflake', level: 80, emoji: '❄️' },
    ],
  },
  {
    category: 'Cloud & MLOps',
    skills: [
      { name: 'AWS', level: 78, emoji: '☁️' },
      { name: 'GCP', level: 70, emoji: '🌐' },
      { name: 'Docker', level: 82, emoji: '🐳' },
      { name: 'Git', level: 91, emoji: '🔀' },
      { name: 'Airflow', level: 74, emoji: '🌀' },
      { name: 'dbt', level: 68, emoji: '🔧' },
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google',
    year: '2024',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    certUrl: '/certificates/google-foundations.pdf',
  },
  {
    name: 'IBM Data Analyst Professional Certificate',
    issuer: 'IBM',
    year: '2025',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    certUrl: '/certificates/IBM Data Analyst.pdf',
  },
  {
    name: 'Microsoft Power BI Data Analyst',
    issuer: 'Microsoft',
    year: '2024',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
  },
  {
    name: 'AWS Cloud Practitioner',
    issuer: 'Amazon',
    year: '2024',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
  },
  {
    name: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI',
    year: '2022',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
  },
  {
    name: 'Tableau Desktop Specialist',
    issuer: 'Tableau',
    year: '2023',
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: 'How I Built a Churn Prediction Model from Scratch',
    category: 'Machine Learning',
    excerpt:
      'A step-by-step walkthrough of building a production-ready churn prediction system, from raw data ingestion and feature engineering to model deployment and monitoring.',
    date: 'Apr 18, 2025',
    readTime: '8 min read',
    gradient: 'from-blue-500 to-cyan-500',
    href: '/blog/churn-prediction-model',
  },
  {
    title: 'SQL vs Python: What Analysts Should Learn First',
    category: 'Career',
    excerpt:
      'The eternal debate settled with data. I surveyed 200 hiring managers and analysed 1,000 job postings to find out which skill unlocks the most opportunities.',
    date: 'Mar 5, 2025',
    readTime: '5 min read',
    gradient: 'from-purple-500 to-pink-500',
    href: '/blog/sql-vs-python',
  },
  {
    title: '5 Power BI Tips That Saved Me Hours Every Week',
    category: 'BI Tools',
    excerpt:
      'From calculation groups to incremental refresh, these five underused Power BI features transformed my reporting workflow and cut dashboard build time in half.',
    date: 'Feb 12, 2025',
    readTime: '6 min read',
    gradient: 'from-green-500 to-teal-500',
    href: '/blog/power-bi-tips',
  },
];
