export interface TimelineEntry {
  id: string
  period: string
  kind: 'Education' | 'Training' | 'Internship' | 'Achievement' | 'Milestone'
  title: string
  organization: string
  location?: string
  description: string
  highlights: string[]
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'qspiders-training',
    period: 'Feb 2026 – Dec 2026',
    kind: 'Training',
    title: 'Data Science Trainee',
    organization: 'QSpiders',
    location: 'Bengaluru, Karnataka',
    description:
      'Intensive structured training building practical foundations across Python programming, SQL querying, data analytics workflows, statistical thinking, and machine learning.',
    highlights: [
      'Hands-on SQL querying, joins, subqueries, CTEs, and window functions',
      'Data cleaning, transformation, and exploratory analysis with NumPy and Pandas',
      'Structured ML pipelines, model evaluation, and applied problem solving',
    ],
  },
  {
    id: 'btech-cse',
    period: '2023 – 2026',
    kind: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'SKU College of Engineering & Technology',
    description:
      'Undergraduate degree focused on computer science fundamentals, databases, machine learning, deep learning, and generative AI applications.',
    highlights: [
      'Applied coursework across programming, data structures, DBMS, and AI/ML',
      'Built academic and independent projects spanning RAG, NLP, Computer Vision, and Analytics',
    ],
  },
  {
    id: 'infineez-internship',
    period: 'Jun 2025 – Aug 2025',
    kind: 'Internship',
    title: 'Data Science & Machine Learning Intern',
    organization: 'Infineez Solutions',
    description:
      'Practical internship applying data science and machine learning workflows to structured problem solving and model experimentation.',
    highlights: [
      'Exposure to end-to-end data preparation and machine learning workflows',
      'Strengthened Python, Pandas, and Scikit-learn evaluation practices',
    ],
  },
  {
    id: 'presto-award',
    period: '2025',
    kind: 'Achievement',
    title: '2nd Prize — Paper Presentation',
    organization: 'PRESTO 2K25, National Level Technical Symposium',
    description:
      'Awarded second prize in the paper presentation track at a national-level technical symposium.',
    highlights: [
      'Recognized for clear technical presentation and structured research communication',
    ],
  },
  {
    id: 'diploma-ce',
    period: '2020 – 2023',
    kind: 'Education',
    title: 'Diploma in Computer Engineering',
    organization: 'Government Polytechnic',
    description:
      'Technical foundation in computer engineering, programming logic, relational databases, and systems fundamentals.',
    highlights: [
      'Established core engineering habits before advancing into B.Tech CSE',
    ],
  },
]

export const LEARNING_PROGRESSION = [
  {
    step: '01',
    phase: 'Foundations',
    title: 'Python & SQL Core',
    detail: '52 Python scripts & 179 SQL queries covering data structures, relational schemas, joins, CTEs, and window functions.',
    repoUrl: 'https://github.com/venuthurlakamalbasha-nd/my_python_journey',
  },
  {
    step: '02',
    phase: 'Data Analytics',
    title: 'NumPy & Pandas EDA',
    detail: 'Vectorized computing, missing-data recovery, grouping, statistical summaries, and 5 structured mini-projects.',
    repoUrl: 'https://github.com/venuthurlakamalbasha-nd/my_pandas_journey',
  },
  {
    step: '03',
    phase: 'Machine Learning',
    title: 'Pipelines & Evaluation',
    detail: 'Leak-free Scikit-learn preprocessing, cross-validation, regression, classification, K-Means clustering, and API deployment.',
    repoUrl: 'https://github.com/venuthurlakamalbasha-nd/My_Machine_Learning_Journey',
  },
  {
    step: '04',
    phase: 'Intelligent AI',
    title: 'Deep Learning & GenAI',
    detail: 'CNN, LSTM, Transformers, FinBERT sentiment analysis, RAG architectures, LangChain/LangGraph, vector search, and AI agents.',
    repoUrl: 'https://github.com/venuthurlakamalbasha-nd',
  },
] as const
