export const PROFILE = {
  name: 'Venuthurla Kamal Basha',
  shortName: 'KAMAL',
  monogram: 'VKB',
  brandTag: 'DIGITAL INTELLIGENCE LAB',
  headline: 'Data Analyst | Data Scientist | AI & GenAI Developer',
  heroLines: ['DATA MINDS.', 'INTELLIGENT SOLUTIONS.'],
  heroGreeting: "HELLO, I'M KAMAL.",
  heroDescription:
    'Exploring the intersection of data analytics, machine learning, and generative AI to turn complex problems into intelligent solutions.',
  introduction:
    'I am a Computer Science and Engineering graduate passionate about Data Analytics, Machine Learning, and Generative AI. I enjoy transforming raw data into meaningful insights and developing intelligent applications that solve real-world problems.',
  statement: 'Transforming Data Into Insights. Building Intelligence Through AI.',
  status: 'OPEN TO ENTRY-LEVEL OPPORTUNITIES',
  location: 'Bengaluru, Karnataka, India',
  email: 'venuthurlakamalbasha@gmail.com',
  githubUsername: 'venuthurlakamalbasha-nd',
  githubUrl: 'https://github.com/venuthurlakamalbasha-nd',
  // Set your exact LinkedIn profile URL here once ready:
  linkedinUrl: '',
  linkedinPlaceholderNote: 'LinkedIn profile link can be added in src/data/profile.ts',
  // Contact form endpoint (e.g., Formspree URL). Leave empty to use direct mailto client fallback.
  contactFormEndpoint: '',
  resumePdfPath: '/Venuthurla_Kamal_Basha_Resume.pdf',
  resumeFileName: 'Venuthurla_Kamal_Basha_Resume.pdf',
  careerGoals: [
    'Contribute as a Data Analyst, Junior Data Scientist, or AI/ML Engineer building reliable, data-grounded systems.',
    'Strengthen production engineering across SQL, Python analytics pipelines, classical ML evaluation, and Generative AI / RAG workflows.',
    'Deliver clear, honest analytical reporting that avoids overfitting, data leakage, and unsupported claims.',
  ],
  technicalInterests: [
    'Retrieval-Augmented Generation (RAG) & Grounded LLM Applications',
    'Exploratory Data Analysis & Decision-Ready SQL Reporting',
    'Classical Machine Learning & Leak-Free Model Pipelines',
    'Computer Vision & Multi-Signal Predictive Modeling',
  ],
} as const

export interface VerifiedRepo {
  name: string
  url: string
  branch: string
  focus: string
  modules: number
  primaryLanguage: 'Python' | 'SQL'
  stats: { label: string; value: number }[]
  summary: string
}

/**
 * All counts below were directly verified from the public GitHub repositories
 * at https://github.com/venuthurlakamalbasha-nd on branch `main`.
 */
export const VERIFIED_REPOS: VerifiedRepo[] = [
  {
    name: 'my_python_journey',
    url: 'https://github.com/venuthurlakamalbasha-nd/my_python_journey',
    branch: 'main',
    focus: 'Core Python & Database Connectivity',
    modules: 7,
    primaryLanguage: 'Python',
    stats: [
      { label: 'Python Files', value: 52 },
      { label: 'Markdown Notes', value: 52 },
    ],
    summary:
      'Structured hands-on repository covering Python basics, data structures, loops, functions, file handling, exception handling, and SQLite connectivity.',
  },
  {
    name: 'my_sql_journey',
    url: 'https://github.com/venuthurlakamalbasha-nd/my_sql_journey',
    branch: 'main',
    focus: 'Relational SQL & Analytics Projects',
    modules: 17,
    primaryLanguage: 'SQL',
    stats: [
      { label: 'SQL Scripts', value: 179 },
      { label: 'Markdown Notes', value: 111 },
    ],
    summary:
      'MySQL 8.0 curriculum from SELECT and constraints through joins, subqueries, CTEs, window functions, and 4 real-world database projects.',
  },
  {
    name: 'my_pandas_journey',
    url: 'https://github.com/venuthurlakamalbasha-nd/my_pandas_journey',
    branch: 'main',
    focus: 'Data Cleaning & Exploratory Analysis',
    modules: 15,
    primaryLanguage: 'Python',
    stats: [
      { label: 'Python Files', value: 121 },
      { label: 'CSV Datasets', value: 6 },
    ],
    summary:
      'Series, DataFrames, cleaning, grouping, merging, EDA, 50 main practice programs, and 3 business analysis mini-projects.',
  },
  {
    name: 'My_Numpy_Journey',
    url: 'https://github.com/venuthurlakamalbasha-nd/My_Numpy_Journey',
    branch: 'main',
    focus: 'Vectorized Numerical Computing',
    modules: 10,
    primaryLanguage: 'Python',
    stats: [
      { label: 'Python Files', value: 105 },
      { label: 'Markdown Notes', value: 47 },
    ],
    summary:
      'Arrays, indexing, slicing, broadcasting, statistics, Boolean masks, manipulation, and 2 NumPy mini-projects.',
  },
  {
    name: 'My_Machine_Learning_Journey',
    url: 'https://github.com/venuthurlakamalbasha-nd/My_Machine_Learning_Journey',
    branch: 'main',
    focus: 'ML Pipelines, Evaluation & Deployment',
    modules: 17,
    primaryLanguage: 'Python',
    stats: [
      { label: 'Python Files', value: 111 },
      { label: 'CSV Datasets', value: 4 },
    ],
    summary:
      'End-to-end Scikit-learn workflows, preprocessing without leakage, regression, classification, clustering, tuning, Flask/FastAPI examples, and 4 ML projects.',
  },
]
