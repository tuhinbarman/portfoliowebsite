export const profile = {
  name: 'Tuhin Barman',
  role: 'Python Full Stack Developer',
  location: 'Pune, Maharashtra, India',
  email: 'tuhinbar2000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tuhinbarman',
  github: 'https://github.com/tuhinbarman',
}

export const highlights = [
  { value: '30+', label: 'REST APIs developed' },
  { value: '500+', label: 'users supported' },
  { value: '40%', label: 'lower API latency with Redis' },
]

export const projects = [
  {
    id: 'auto-part-numbering',
    visual: 'part-numbering',
    name: 'Auto Part Numbering System',
    system: 'BACKEND · INTEGRATIONS',
    summary: 'An enterprise application supporting automated part-number generation workflows for more than 500 users.',
    outcome: 'Developed 30+ REST APIs and integrated SAP SOAP services to transfer generated part numbers, removing manual re-entry between systems.',
    stack: ['Python', 'Django', 'REST APIs', 'AWS S3', 'SAP SOAP'],
  },
  {
    id: 'scrap-inwarding',
    visual: 'scrap-inwarding',
    name: 'Scrap Inwarding System',
    system: 'FULL STACK · PERFORMANCE',
    summary: 'A business application with reusable React interface components and connected backend workflows.',
    outcome: 'Introduced Redis caching on backend APIs, reducing response latency by 40%. Built reusable UI components and integrated REST APIs.',
    stack: ['React', 'Redux', 'Material UI', 'Redis', 'Axios'],
  },
]

export const personalProjects = [
  {
    id: 'youtube-trending',
    visual: 'youtube-pipeline',
    name: 'YouTube Trending Data Pipeline',
    system: 'DATA ENGINEERING · AWS',
    summary: 'I built a batch pipeline on AWS that turns CSV and JSON files about trending YouTube videos into datasets for analysis.',
    outcome: 'The pipeline uses a medallion architecture to organize processing stages, validate data quality and write partitioned Parquet files for queries in Athena.',
    stack: ['Python', 'PySpark', 'S3', 'Lambda', 'Glue', 'Athena', 'Step Functions', 'SNS', 'Parquet'],
    repository: 'https://github.com/tuhinbarman/youtube-datapipeline-proj',
  },
]

export const experience = [
  {
    title: 'Solution Developer',
    company: 'Tata Technologies',
    period: 'AUG 2023 — PRESENT',
    points: [
      'Contribute to enterprise applications for automotive clients across API development, frontend features, database changes, and integrations.',
      'Built file-upload APIs using AWS S3 and worked with SAP SOAP services to connect internal workflows with external systems.',
      'Collaborate on code reviews, deployments, and delivery within Agile teams and CI/CD pipelines.',
    ],
    tags: ['Django', 'FastAPI', 'React', 'AWS', 'SAP', 'PostgreSQL'],
  },
]

export const skills = [
  { name: 'Backend & APIs', items: ['Python', 'Django', 'Django REST Framework', 'FastAPI', 'REST APIs', 'SQLAlchemy'] },
  { name: 'Frontend', items: ['JavaScript', 'React', 'Redux Toolkit', 'Material UI', 'Bootstrap', 'Axios'] },
  { name: 'Data & storage', items: ['PostgreSQL', 'Oracle', 'Redis', 'SQLite', 'Django ORM'] },
  { name: 'Cloud & delivery', items: ['AWS S3', 'EC2', 'Lambda', 'RDS', 'Git', 'CI/CD', 'Agile / SDLC'] },
  { name: 'AI tools & techniques', items: ['GitHub Copilot', 'LLMs', 'Prompt Engineering', 'RAG', 'Fine-Tuning'] },
]

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Sikkim Manipal Institute of Technology',
  period: '2019 — 2023',
  cgpa: '8.05',
}

export const achievements = [
  {
    title: 'Champion of the Month',
    description: 'Tata Technologies · FY 2024–25',
  },
]
