export interface SkillItem {
  name: string
  description: string
  evidence?: string
  verifiedRepo?: string
}

export interface SkillCategory {
  id: string
  index: string
  title: string
  subtitle: string
  accent: 'cyan' | 'indigo' | 'emerald' | 'amber'
  skills: SkillItem[]
}

/**
 * Intentionally contains NO fabricated proficiency percentages.
 * PostgreSQL and FastAPI are included because both were verified in the
 * cloned public repositories (`my_sql_journey` and `My_Machine_Learning_Journey`).
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    subtitle: 'Core scripting, data structures, and relational querying',
    accent: 'cyan',
    skills: [
      {
        name: 'Python',
        description: 'Data structures, functions, OOP, file handling, exception handling, and scripting.',
        evidence: 'my_python_journey (52 files)',
        verifiedRepo: 'https://github.com/venuthurlakamalbasha-nd/my_python_journey',
      },
      {
        name: 'SQL',
        description: 'Complex queries, joins, subqueries, CTEs, aggregations, window functions, and schema design.',
        evidence: 'my_sql_journey (179 scripts)',
        verifiedRepo: 'https://github.com/venuthurlakamalbasha-nd/my_sql_journey',
      },
    ],
  },
  {
    id: 'analytics',
    index: '02',
    title: 'Data Analytics',
    subtitle: 'Turning raw tabular datasets into honest, verifiable findings',
    accent: 'cyan',
    skills: [
      {
        name: 'NumPy',
        description: 'N-dimensional arrays, broadcasting, vectorized math, masks, and aggregations.',
        evidence: 'My_Numpy_Journey (105 files)',
        verifiedRepo: 'https://github.com/venuthurlakamalbasha-nd/My_Numpy_Journey',
      },
      {
        name: 'Pandas',
        description: 'Series/DataFrames, cleaning, merging, groupby analytics, and report exports.',
        evidence: 'my_pandas_journey (121 files)',
        verifiedRepo: 'https://github.com/venuthurlakamalbasha-nd/my_pandas_journey',
      },
      {
        name: 'Data Cleaning',
        description: 'Deduplication, null audits, principled imputation, and anomaly checks.',
      },
      {
        name: 'Exploratory Data Analysis',
        description: 'Distribution profiling, correlation inspection, and hypothesis-first data review.',
      },
      {
        name: 'Data Transformation',
        description: 'Schema shaping, feature scaling, derived business metrics, and type casting.',
      },
      {
        name: 'Data Visualization',
        description: 'Communicating trends, cluster separation, and model residuals clearly.',
      },
      {
        name: 'Statistical Analysis',
        description: 'Central tendency, variance, silhouette metrics, and correlation limits.',
      },
    ],
  },
  {
    id: 'visualization',
    index: '03',
    title: 'Data Visualization',
    subtitle: 'Analytical storytelling and business intelligence visuals',
    accent: 'emerald',
    skills: [
      {
        name: 'Power BI',
        description: 'Interactive business dashboards, KPI summaries, and executive reporting.',
      },
      {
        name: 'Matplotlib',
        description: 'Custom diagnostic charts, elbow curves, cluster scatter plots, and evaluation graphics.',
      },
      {
        name: 'Seaborn',
        description: 'Statistical distributions, heatmaps, and publication-clean analytical visuals.',
      },
    ],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    subtitle: 'Relational storage, integrity constraints, and SQL dialect fluency',
    accent: 'cyan',
    skills: [
      {
        name: 'MySQL',
        description: 'Primary tested SQL dialect (8.0) used across 4 normalized relational mini-projects.',
        evidence: 'my_sql_journey (tested on MySQL 8.0)',
        verifiedRepo: 'https://github.com/venuthurlakamalbasha-nd/my_sql_journey',
      },
      {
        name: 'Oracle SQL',
        description: 'Relational SQL concepts and syntax comparisons documented alongside core SQL.',
      },
      {
        name: 'SQLite',
        description: 'Lightweight embedded relational persistence with Python database connectivity.',
        evidence: 'my_python_journey/07_DATABASE_CONNECTIVITY',
        verifiedRepo: 'https://github.com/venuthurlakamalbasha-nd/my_python_journey/tree/main/07_DATABASE_CONNECTIVITY',
      },
      {
        name: 'PostgreSQL',
        description: 'Dialect differences & setup notes verified in repository SQL documentation.',
        evidence: 'Verified in my_sql_journey docs',
        verifiedRepo: 'https://github.com/venuthurlakamalbasha-nd/my_sql_journey/blob/main/DATABASE_SETUP_GUIDE.md',
      },
    ],
  },
  {
    id: 'ml',
    index: '05',
    title: 'Machine Learning',
    subtitle: 'Classical modeling with leak-free preprocessing and cross-validation',
    accent: 'indigo',
    skills: [
      {
        name: 'Scikit-learn',
        description: 'ColumnTransformer pipelines, estimators, CV splits, and model persistence.',
        evidence: 'My_Machine_Learning_Journey',
        verifiedRepo: 'https://github.com/venuthurlakamalbasha-nd/My_Machine_Learning_Journey',
      },
      {
        name: 'Regression',
        description: 'Linear, Ridge, Lasso, polynomial, tree, forest, SVR, and KNN regression.',
      },
      {
        name: 'Classification',
        description: 'Logistic regression, SVM, trees, random forest, Naive Bayes, and boosting.',
      },
      {
        name: 'Clustering',
        description: 'K-Means, elbow/silhouette selection, hierarchical clustering, DBSCAN, and PCA.',
      },
      {
        name: 'Feature Engineering',
        description: 'Encoding, scaling, feature creation, selection, and leakage prevention.',
      },
      {
        name: 'Model Evaluation',
        description: 'F1, precision/recall, R², MAE, cross-validation, and held-out testing.',
      },
    ],
  },
  {
    id: 'dl',
    index: '06',
    title: 'Deep Learning',
    subtitle: 'Neural architectures for vision, sequence modeling, and NLP',
    accent: 'indigo',
    skills: [
      { name: 'CNN', description: 'Convolutional networks for image recognition and candlestick pattern analysis.' },
      { name: 'RNN', description: 'Recurrent sequence modeling foundations for temporal data.' },
      { name: 'LSTM', description: 'Long short-term memory cells for extended sequence dependencies.' },
      { name: 'Transformers', description: 'Attention-based architectures powering modern NLP and FinBERT.' },
      { name: 'PyTorch', description: 'Flexible neural network training, tensors, and research workflows.' },
      { name: 'TensorFlow', description: 'Structured deep learning pipelines and model deployment ecosystems.' },
    ],
  },
  {
    id: 'genai',
    index: '07',
    title: 'Generative AI',
    subtitle: 'Grounded retrieval, orchestration, embeddings, and agent workflows',
    accent: 'cyan',
    skills: [
      { name: 'LLMs', description: 'Working with large language models for grounded synthesis and Q&A.' },
      { name: 'Prompt Engineering', description: 'Structured instructions, constraints, and grounded output formatting.' },
      { name: 'RAG', description: 'Retrieval-Augmented Generation pipelines connecting documents to LLM answers.' },
      { name: 'LangChain', description: 'Document loaders, chunking, retrievers, and LLM chain composition.' },
      { name: 'LangGraph', description: 'Stateful graph-based orchestration for multi-step AI workflows.' },
      { name: 'LlamaIndex', description: 'Data indexing and context retrieval frameworks for knowledge bases.' },
      { name: 'Embeddings', description: 'Dense vector representations capturing semantic similarity across text.' },
      { name: 'Vector Databases', description: 'Persistent semantic storage and similarity lookup architectures.' },
      { name: 'Vector Search', description: 'Nearest-neighbor retrieval to surface relevant context passages.' },
      { name: 'AI Agents', description: 'Tool-using reasoning flows designed for bounded real-world tasks.' },
    ],
  },
  {
    id: 'tools',
    index: '08',
    title: 'Developer Tools',
    subtitle: 'Version control, Linux workflows, and lightweight ML API serving',
    accent: 'amber',
    skills: [
      { name: 'Git', description: 'Branching, history management, and reproducible repository workflows.' },
      { name: 'GitHub', description: 'Open learning repositories, documentation, and portfolio hosting.' },
      { name: 'Linux', description: 'Command-line navigation, virtual environments, and automation basics.' },
      {
        name: 'Flask',
        description: 'Lightweight Python web apps and model prediction endpoints.',
        evidence: '14_Model_Deployment/examples/flask_app.py',
        verifiedRepo: 'https://github.com/venuthurlakamalbasha-nd/My_Machine_Learning_Journey/blob/main/14_Model_Deployment/examples/flask_app.py',
      },
      {
        name: 'FastAPI',
        description: 'Typed async model-serving API example verified in ML deployment module.',
        evidence: '14_Model_Deployment/examples/fastapi_app.py',
        verifiedRepo: 'https://github.com/venuthurlakamalbasha-nd/My_Machine_Learning_Journey/blob/main/14_Model_Deployment/examples/fastapi_app.py',
      },
    ],
  },
]
