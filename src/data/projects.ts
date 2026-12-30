import heroCore from '../assets/hero-neural-core.jpg'
import workmindImg from '../assets/project-workmind-ai.jpg'
import stockImg from '../assets/project-stock-sentiment.jpg'
import faceImg from '../assets/project-face-attendance.jpg'
import analyticsImg from '../assets/project-data-analytics.jpg'
import segElbowImg from '../assets/ml-segmentation-elbow.png'
import segClustersImg from '../assets/ml-segmentation-clusters.png'
import housePredImg from '../assets/ml-house-price-predictions.png'

export type ProjectCategory =
  | 'All Projects'
  | 'Generative AI'
  | 'Machine Learning'
  | 'Deep Learning'
  | 'Data Analytics'
  | 'SQL'
  | 'Python'
  | 'NumPy'
  | 'Pandas'

export const PROJECT_FILTERS: ProjectCategory[] = [
  'All Projects',
  'Generative AI',
  'Machine Learning',
  'Deep Learning',
  'Data Analytics',
  'SQL',
  'Python',
  'NumPy',
  'Pandas',
]

export interface ProjectChartConfig {
  type: 'bar' | 'area' | 'grouped-bar'
  title: string
  subtitle: string
  xKey: string
  series: { key: string; label: string; color: string }[]
  data: Record<string, string | number>[]
  sourceNote: string
}

export interface ProjectItem {
  id: string
  code: string
  title: string
  shortTitle: string
  categoryLabel: string
  categories: ProjectCategory[]
  group: 'flagship' | 'analytics' | 'ml' | 'numpy' | 'journey'
  featured?: boolean
  status: 'Verified Public Repo' | 'Project Showcase' | 'Learning Repository'
  summary: string
  problemStatement: string
  datasetOverview: string
  technologies: string[]
  techniques: string[]
  keyFeatures: string[]
  findings: string[]
  limitations?: string
  repoName?: string
  githubUrl?: string
  githubNote?: string
  liveDemoUrl?: string
  image: string
  imageAlt: string
  galleryImages?: { src: string; caption: string }[]
  metrics?: { label: string; value: string }[]
  chart?: ProjectChartConfig
  subTasks?: string[]
  sqlSchemaSummary?: { table: string; columns: string }[]
}

const GH = 'https://github.com/venuthurlakamalbasha-nd'

export const PROJECTS: ProjectItem[] = [
  // ===================== FLAGSHIP PROJECTS =====================
  {
    id: 'workmind-ai',
    code: 'PRJ-01',
    title: 'WorkMind AI',
    shortTitle: 'WorkMind AI',
    categoryLabel: 'Generative AI | RAG | LLM',
    categories: ['Generative AI', 'Python'],
    group: 'flagship',
    featured: true,
    status: 'Project Showcase',
    summary:
      'Flagship concept & architecture showcase for an intelligent employee/company knowledge assistant powered by Retrieval-Augmented Generation (RAG).',
    problemStatement:
      'Organizations scatter internal policies, SOPs, and engineering guides across long documents. Searching manually wastes time and increases inconsistent answers.',
    datasetOverview:
      'Designed for internal company knowledge documents (PDF, Markdown, structured docs) ingested into chunked vector embeddings.',
    technologies: ['Python', 'React', 'LLM', 'RAG', 'LangChain', 'LangGraph', 'Vector Database'],
    techniques: ['Document Chunking', 'Semantic Embeddings', 'Vector Similarity Search', 'Grounded Prompting'],
    keyFeatures: [
      'Planned / target RAG pipeline: document ingestion, embedding generation, and vector retrieval',
      'Context-aware question answering grounded in retrieved source passages',
      'Conversational web interface architecture built with React and Python',
      'Role-based access design target (repository source not yet published publicly for line-by-line verification)',
    ],
    findings: [
      'Structured as a flagship portfolio case study; individual implementation features will be marked Verified once the public GitHub repository is linked.',
    ],
    limitations:
      'Public GitHub source repository is not yet published under venuthurlakamalbasha-nd; feature completion status should be confirmed directly against the live codebase during review.',
    githubNote: 'Private or not yet published on GitHub — add repo URL in src/data/projects.ts once public.',
    image: workmindImg,
    imageAlt: 'WorkMind AI translucent document ingestion flowing into a cyan vector embedding lattice',
    metrics: [
      { label: 'Architecture', value: 'RAG Pipeline' },
      { label: 'Orchestration', value: 'LangChain / Graph' },
      { label: 'Verification', value: 'Repo Pending' },
    ],
  },
  {
    id: 'stock-market-sentiment-system',
    code: 'PRJ-02',
    title: 'AI-Based Stock Market Sentiment Analysis & Prediction System',
    shortTitle: 'Stock Sentiment AI',
    categoryLabel: 'Data Science | Machine Learning | NLP',
    categories: ['Machine Learning', 'Deep Learning', 'Python', 'Data Analytics', 'Pandas', 'NumPy'],
    group: 'flagship',
    featured: true,
    status: 'Project Showcase',
    summary:
      'Hybrid market analysis system combining technical indicators, FinBERT financial news sentiment, and CNN candlestick pattern recognition to produce BUY / SELL / HOLD research signals.',
    problemStatement:
      'Price-only models overlook market news narratives, while sentiment-only models ignore price momentum and chart structure. Combining all three modalities provides richer analytical context.',
    datasetOverview:
      'Historical OHLCV price series paired with financial news headlines and rendered candlestick chart windows stored locally in SQLite.',
    technologies: ['Python', 'Pandas', 'NumPy', 'FinBERT', 'CNN', 'PyTorch / TensorFlow', 'OpenCV', 'Flask', 'SQLite'],
    techniques: ['RSI, MACD & Bollinger Bands', 'Transformer Sentiment (FinBERT)', 'CNN Pattern Recognition', 'Weighted Scoring'],
    keyFeatures: [
      'Technical indicator module computing RSI, MACD, and Bollinger Bands',
      'FinBERT financial news sentiment classification pipeline',
      'CNN-based candlestick pattern recognition workflow using OpenCV',
      'Weighted multi-signal scoring approach outputting BUY / SELL / HOLD research signals',
      'Flask dashboard interface with SQLite storage and automated alert architecture',
    ],
    findings: [
      'Integrates quantitative indicators, NLP sentiment, and visual chart structure inside a single unified pipeline.',
      'Exact numeric signal weights are intentionally withheld until the project documentation/repository is published for verification.',
    ],
    limitations:
      'Educational research system only — signals are NOT guaranteed investment recommendations or financial advice. Market data carries inherent uncertainty.',
    githubNote: 'Repository not yet published publicly under venuthurlakamalbasha-nd.',
    image: stockImg,
    imageAlt: 'Translucent glass candlestick geometries with cyan and amber trend waveforms',
    metrics: [
      { label: 'Signal Inputs', value: 'Tech + NLP + CNN' },
      { label: 'Output Classes', value: 'BUY / SELL / HOLD' },
      { label: 'Disclaimer', value: 'Research Only' },
    ],
  },
  {
    id: 'face-recognition-attendance',
    code: 'PRJ-03',
    title: 'Face Recognition-Based Attendance System',
    shortTitle: 'Face Attendance CV',
    categoryLabel: 'Computer Vision | Deep Learning',
    categories: ['Deep Learning', 'Python', 'Pandas'],
    group: 'flagship',
    featured: true,
    status: 'Project Showcase',
    summary:
      'Real-time computer vision attendance workflow performing user registration, face detection, recognition, and automated Pandas-backed attendance logging.',
    problemStatement:
      'Manual roll-call and paper sign-in sheets are slow, error-prone, and difficult to summarize across classes or teams.',
    datasetOverview:
      'Webcam-captured facial image samples registered per user, generating structured CSV attendance records managed with Pandas.',
    technologies: ['Python', 'OpenCV', 'CNN', 'Pandas'],
    techniques: ['Face Detection', 'CNN Face Recognition', 'Real-Time Video Capture', 'Automated CSV Logging'],
    keyFeatures: [
      'User registration and multi-frame image capture workflow',
      'Real-time face detection using OpenCV video streams',
      'CNN-based face recognition matching registered identities',
      'Automatic attendance recording and structured record management with Pandas',
    ],
    findings: [
      'Replaces manual attendance entry with a repeatable registration-to-logging pipeline built on Python and OpenCV.',
    ],
    limitations:
      'Recognition accuracy depends on lighting conditions, camera quality, and sample coverage. Public GitHub source link is pending publication.',
    githubNote: 'Repository not yet published publicly under venuthurlakamalbasha-nd.',
    image: faceImg,
    imageAlt: 'Translucent geometric human mesh wireframe with fine cyan optical scanning rings',
    metrics: [
      { label: 'Domain', value: 'Computer Vision' },
      { label: 'Core Stack', value: 'OpenCV + CNN' },
      { label: 'Storage', value: 'Pandas CSV' },
    ],
  },

  // ===================== MACHINE LEARNING PROJECTS (VERIFIED PUBLIC REPO) =====================
  {
    id: 'customer-churn-prediction',
    code: 'ML-01',
    title: 'Customer Churn Prediction',
    shortTitle: 'Customer Churn',
    categoryLabel: 'Machine Learning | Classification',
    categories: ['Machine Learning', 'Python', 'Pandas', 'Data Analytics'],
    group: 'ml',
    featured: true,
    status: 'Verified Public Repo',
    summary:
      'End-to-end binary classification pipeline comparing Logistic Regression, Decision Tree, and Random Forest via cross-validation to identify customers likely to churn.',
    problemStatement:
      'Find customers likely to leave so retention efforts can focus on the highest-risk accounts.',
    datasetOverview:
      'Synthetic dataset (1,000 rows, 5 columns, 52.9% churn rate) generated reproducibly by main.py and saved as data.csv.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    techniques: ['Leak-Free Pipeline', 'Cross-Validation (F1)', 'Train/Test Holdout Split', 'Risk Probability Ranking'],
    keyFeatures: [
      'Preprocessing nested inside a Scikit-learn pipeline to avoid data leakage',
      'Model comparison using cross-validation F1: Logistic (0.728), Random Forest (0.715), Decision Tree (0.631)',
      'Held-out test classification report with precision, recall, F1-score, and accuracy',
      'Top highest-risk customer probability ranking table',
    ],
    findings: [
      'Logistic Regression won CV F1 at 0.728 (vs. Random Forest 0.715, Decision Tree 0.631).',
      'Held-out test accuracy: 0.776 across 250 samples (Class 1 churn recall: 0.818, F1: 0.794).',
      'Train accuracy was 0.729 vs. test 0.776 — solid generalization with no overfitting.',
    ],
    limitations:
      'Synthetic dataset generated for educational modeling; real telecom/SaaS churn requires richer behavioral features and temporal splits.',
    repoName: 'My_Machine_Learning_Journey',
    githubUrl: `${GH}/My_Machine_Learning_Journey/tree/main/16_ML_Projects/customer_churn`,
    image: analyticsImg,
    imageAlt: 'Structured smoked-glass predictive pipeline strata representing customer churn classification',
    metrics: [
      { label: 'Best CV F1', value: '0.728' },
      { label: 'Test Accuracy', value: '77.6%' },
      { label: 'Dataset', value: '1,000 Rows' },
    ],
    chart: {
      type: 'bar',
      title: 'Cross-Validation F1 Score by Model',
      subtitle: 'Verified output from customer_churn/README.md (synthetic 1,000-row dataset)',
      xKey: 'model',
      series: [{ key: 'cvF1', label: 'CV F1 Score', color: '#00e5ff' }],
      data: [
        { model: 'Logistic Regression', cvF1: 0.728 },
        { model: 'Random Forest', cvF1: 0.715 },
        { model: 'Decision Tree', cvF1: 0.631 },
      ],
      sourceNote: 'Source: My_Machine_Learning_Journey/16_ML_Projects/customer_churn/README.md',
    },
  },
  {
    id: 'customer-segmentation',
    code: 'ML-02',
    title: 'Customer Segmentation',
    shortTitle: 'Customer Segments',
    categoryLabel: 'Machine Learning | Clustering',
    categories: ['Machine Learning', 'Python', 'Pandas', 'NumPy', 'Data Analytics'],
    group: 'ml',
    featured: true,
    status: 'Verified Public Repo',
    summary:
      'Unsupervised K-Means clustering pipeline evaluating k = 2..7 with inertia (elbow curve) and silhouette score to partition customers into actionable marketing segments.',
    problemStatement:
      'Group customers based on income and spending behavior to support tailored marketing strategies.',
    datasetOverview:
      'Synthetic dataset generated by main.py (income mean 54.9, range 7.3–101.6; spending mean 52.4, range 10.7–107.0).',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    techniques: ['K-Means Clustering', 'Elbow Method (Inertia)', 'Silhouette Analysis', 'Segment Profiling'],
    keyFeatures: [
      'Evaluated k = 2 through k = 7 using inertia and silhouette metrics',
      'Includes verified repository plots: elbow.png and segments.png',
      'Clear 4-segment behavioral mapping for offers, bundles, reminders, and loyalty rewards',
    ],
    findings: [
      'k = 4 achieved the peak silhouette score (0.751) with inertia dropping sharply from 171.1 (k=3) to 37.7 (k=4).',
      'Segment 0 (income 80.5, spending 25.3): targeted offers; Segment 1 (30.5, 80.4): value bundles.',
      'Segment 2 (29.0, 24.9): low-cost reminders; Segment 3 (79.7, 78.9): loyalty rewards.',
    ],
    limitations:
      'As documented in the repo README, the groups were built into the synthetic data, so real-world clustering will be noisier.',
    repoName: 'My_Machine_Learning_Journey',
    githubUrl: `${GH}/My_Machine_Learning_Journey/tree/main/16_ML_Projects/customer_segmentation`,
    image: segClustersImg,
    imageAlt: 'Verified Matplotlib K-Means customer segmentation scatter plot from My_Machine_Learning_Journey',
    galleryImages: [
      { src: segClustersImg, caption: 'segments.png — Verified 4-cluster K-Means customer segmentation output' },
      { src: segElbowImg, caption: 'elbow.png — Verified inertia elbow plot showing inflection at k = 4' },
    ],
    metrics: [
      { label: 'Optimal k', value: '4 Clusters' },
      { label: 'Peak Silhouette', value: '0.751' },
      { label: 'k=4 Inertia', value: '37.7' },
    ],
    chart: {
      type: 'bar',
      title: 'Silhouette Score Across Cluster Counts (k = 2 to 7)',
      subtitle: 'Verified output from customer_segmentation/README.md',
      xKey: 'k',
      series: [{ key: 'silhouette', label: 'Silhouette Score', color: '#7c6cff' }],
      data: [
        { k: 'k=2', silhouette: 0.487 },
        { k: 'k=3', silhouette: 0.583 },
        { k: 'k=4', silhouette: 0.751 },
        { k: 'k=5', silhouette: 0.64 },
        { k: 'k=6', silhouette: 0.534 },
        { k: 'k=7', silhouette: 0.437 },
      ],
      sourceNote: 'Source: My_Machine_Learning_Journey/16_ML_Projects/customer_segmentation/README.md',
    },
  },
  {
    id: 'house-price-prediction',
    code: 'ML-03',
    title: 'House Price Prediction',
    shortTitle: 'House Price ML',
    categoryLabel: 'Machine Learning | Regression',
    categories: ['Machine Learning', 'Python', 'Pandas', 'NumPy', 'Data Analytics'],
    group: 'ml',
    status: 'Verified Public Repo',
    summary:
      'Regression benchmark comparing Linear Regression, Decision Tree, and Random Forest on housing features with missing-value handling inside a pipeline.',
    problemStatement:
      'Estimate a house price accurately from structural features such as area and property age.',
    datasetOverview:
      'Synthetic dataset (500 rows, 5 columns, 20 missing values) saved as data.csv. Mean area: 1,752.4; mean age: 19.8; mean price: 113.7.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    techniques: ['Missing-Value Imputation', 'Linear/Tree/Forest Regression', 'Cross-Validation R²', 'MAE Error Audit'],
    keyFeatures: [
      'Pipeline handles 20 missing values cleanly prior to model fitting',
      'Cross-validation R² comparison across Linear, Random Forest, and Decision Tree',
      'Verified actual-vs-predicted scatter visual (predictions.png)',
    ],
    findings: [
      'Linear Regression achieved the highest CV R² (0.936), ahead of Random Forest (0.897) and Decision Tree (0.831).',
      'Held-out Test R²: 0.944 (Train R²: 0.940) with MAE = 7.59.',
    ],
    limitations:
      'Synthetic dataset — results demonstrate regression pipeline craft and do not reflect real estate market pricing.',
    repoName: 'My_Machine_Learning_Journey',
    githubUrl: `${GH}/My_Machine_Learning_Journey/tree/main/16_ML_Projects/house_price`,
    image: housePredImg,
    imageAlt: 'Verified Matplotlib actual vs predicted house price scatter plot from My_Machine_Learning_Journey',
    galleryImages: [
      { src: housePredImg, caption: 'predictions.png — Verified actual vs. predicted house prices plot' },
    ],
    metrics: [
      { label: 'Best CV R²', value: '0.936' },
      { label: 'Test R²', value: '0.944' },
      { label: 'Test MAE', value: '7.59' },
    ],
    chart: {
      type: 'bar',
      title: 'Cross-Validation R² Comparison',
      subtitle: 'Verified output from house_price/README.md',
      xKey: 'model',
      series: [{ key: 'r2', label: 'CV R²', color: '#2ee59d' }],
      data: [
        { model: 'Linear', r2: 0.936 },
        { model: 'Random Forest', r2: 0.897 },
        { model: 'Decision Tree', r2: 0.831 },
      ],
      sourceNote: 'Source: My_Machine_Learning_Journey/16_ML_Projects/house_price/README.md',
    },
  },
  {
    id: 'diabetes-prediction',
    code: 'ML-04',
    title: 'Diabetes Prediction',
    shortTitle: 'Diabetes Classifier',
    categoryLabel: 'Machine Learning | Classification',
    categories: ['Machine Learning', 'Python', 'Pandas'],
    group: 'ml',
    status: 'Verified Public Repo',
    summary:
      'Educational classification pipeline designed for the OpenML Pima Indians Diabetes dataset using leak-free preprocessing and cross-validation.',
    problemStatement:
      'Classify diabetes status from clinical measurement columns inside an auditable ML pipeline.',
    datasetOverview:
      'Pima Indians Diabetes fetched from OpenML (`diabetes`, version 1) on first run, or supplied locally as data.csv.',
    technologies: ['Python', 'Scikit-learn', 'Pandas'],
    techniques: ['OpenML Dataset Ingestion', 'Pipeline Preprocessing', 'Cross-Validation', 'Responsible ML Caveats'],
    keyFeatures: [
      'Modular script supporting both OpenML fetch and local CSV fallback',
      'Explicit documentation noting zeros represent missing values in select columns',
      'Transparent disclaimer that no benchmark metrics are fabricated before real dataset execution',
    ],
    findings: [
      'Repository explicitly notes: results are not included until main.py is run against the real OpenML dataset (checked only with stand-in data).',
    ],
    limitations:
      'Educational project only — NOT a medical diagnostic tool. Small population-specific dataset (adult women of Pima heritage).',
    repoName: 'My_Machine_Learning_Journey',
    githubUrl: `${GH}/My_Machine_Learning_Journey/tree/main/16_ML_Projects/diabetes_prediction`,
    image: analyticsImg,
    imageAlt: 'Minimalist glass strata representing structured educational classification workflow',
    metrics: [
      { label: 'Source', value: 'OpenML v1' },
      { label: 'Metrics Status', value: 'Run Required' },
      { label: 'Scope', value: 'Educational' },
    ],
  },

  // ===================== DATA ANALYTICS: PANDAS =====================
  {
    id: 'pandas-sales-analysis',
    code: 'DA-01',
    title: 'Sales Data Analysis (Pandas)',
    shortTitle: 'Pandas Sales EDA',
    categoryLabel: 'Data Analytics | Pandas',
    categories: ['Data Analytics', 'Pandas', 'Python'],
    group: 'analytics',
    status: 'Verified Public Repo',
    summary:
      'End-to-end commercial sales analysis recovering missing order values algebraically, deduplicating orders, and exporting product, category, regional, and monthly reports.',
    problemStatement:
      'Audit raw order records with duplicates and missing fields to pinpoint top revenue drivers, regional strengths, and monthly trends.',
    datasetOverview:
      'sales.csv (fictional sample, 25 rows × 8 columns: Order_ID, Product, Category, Quantity, Price, Sales, Order_Date, Region). 1 duplicate removed; 1 missing each in Quantity, Price, Sales.',
    technologies: ['Python', 'Pandas'],
    techniques: ['Deduplication', 'Exact Missing-Value Recovery', 'GroupBy Aggregation', 'MoM Growth'],
    keyFeatures: [
      'Exact algebraic recovery where Sales = Quantity × Price (no guesswork)',
      'Product revenue share, unit velocity, category, and regional breakdowns',
      'Monthly sales growth tracking and automated report exports to output/',
    ],
    findings: [
      'Total revenue after cleaning: 1,067,500 across 6 products.',
      'Laptops generated 61.8% of revenue (660,000); Mice led unit volume (50 units) but contributed only 2.3% (25,000).',
      'Electronics accounted for 828,000 (~78% of revenue); South led regions (437,500) while West trailed (176,000).',
    ],
    limitations:
      'Assumes zero discounts or taxes during missing-value recovery; 6 months of fictional data cannot establish seasonality.',
    repoName: 'my_pandas_journey',
    githubUrl: `${GH}/my_pandas_journey/tree/main/15_Pandas_Mini_Projects/Sales_Data_Analysis`,
    image: analyticsImg,
    imageAlt: 'Structured analytics layers representing Pandas sales data analysis',
    metrics: [
      { label: 'Total Revenue', value: '1,067,500' },
      { label: 'Top Product', value: 'Laptop (61.8%)' },
      { label: 'Top Region', value: 'South (437.5k)' },
    ],
    chart: {
      type: 'bar',
      title: 'Revenue by Product (Cleaned sales.csv)',
      subtitle: 'Verified output from Sales_Data_Analysis/README.md',
      xKey: 'product',
      series: [{ key: 'revenue', label: 'Revenue', color: '#00e5ff' }],
      data: [
        { product: 'Laptop', revenue: 660000 },
        { product: 'Monitor', revenue: 168000 },
        { product: 'Chair', revenue: 103500 },
        { product: 'Desk', revenue: 63000 },
        { product: 'Keyboard', revenue: 48000 },
        { product: 'Mouse', revenue: 25000 },
      ],
      sourceNote: 'Source: my_pandas_journey/15_Pandas_Mini_Projects/Sales_Data_Analysis/README.md',
    },
  },
  {
    id: 'pandas-employee-analysis',
    code: 'DA-02',
    title: 'Employee Data Analysis (Pandas)',
    shortTitle: 'Employee EDA',
    categoryLabel: 'Data Analytics | Pandas',
    categories: ['Data Analytics', 'Pandas', 'Python'],
    group: 'analytics',
    status: 'Verified Public Repo',
    summary:
      'HR workforce analysis inspecting compensation skew, department salary averages, tenure distribution, and missing employee fields without guessing sensitive values.',
    problemStatement:
      'Deliver a clean department-level compensation and tenure overview from incomplete HR records.',
    datasetOverview:
      'employees.csv (fictional sample, 17 raw rows → 16 employees, 8 columns; 1 missing value each in Department, Age, Salary, Experience).',
    technologies: ['Python', 'Pandas'],
    techniques: ['Selective Imputation', 'Mean vs. Median Skew', 'Department Grouping', 'Tenure Filtering'],
    keyFeatures: [
      'Principled imputation: Age filled with median, Department with Unknown; Salary & Experience left unguessed',
      'Mean vs. median compensation check and department-wise experience comparison',
      'Gender, age, and joining-date distributions exported cleanly',
    ],
    findings: [
      'Average salary (65,066.67) exceeds median (61,000.0), showing upward skew from higher earners.',
      'Finance averaged highest salary (76,000; avg 11.0 yrs experience); HR averaged lowest (54,666.7).',
      '10 of 16 employees had more than 5 years of experience.',
    ],
    limitations:
      'Fictional small sample — groups are too small to draw pay-fairness conclusions.',
    repoName: 'my_pandas_journey',
    githubUrl: `${GH}/my_pandas_journey/tree/main/15_Pandas_Mini_Projects/Employee_Data_Analysis`,
    image: analyticsImg,
    imageAlt: 'Employee compensation and department analytics architecture',
    metrics: [
      { label: 'Employees', value: '16 Cleaned' },
      { label: 'Mean Salary', value: '65,067' },
      { label: 'Median Salary', value: '61,000' },
    ],
    chart: {
      type: 'bar',
      title: 'Average Salary by Department',
      subtitle: 'Verified output from Employee_Data_Analysis/README.md',
      xKey: 'department',
      series: [{ key: 'avgSalary', label: 'Avg Salary', color: '#7c6cff' }],
      data: [
        { department: 'Finance', avgSalary: 76000 },
        { department: 'IT', avgSalary: 70400 },
        { department: 'Sales', avgSalary: 59333.3 },
        { department: 'HR', avgSalary: 54666.7 },
      ],
      sourceNote: 'Source: my_pandas_journey/15_Pandas_Mini_Projects/Employee_Data_Analysis/README.md',
    },
  },
  {
    id: 'pandas-student-analysis',
    code: 'DA-03',
    title: 'Student Performance Analysis (Pandas)',
    shortTitle: 'Student Perf EDA',
    categoryLabel: 'Data Analytics | Pandas',
    categories: ['Data Analytics', 'Pandas', 'Python'],
    group: 'analytics',
    status: 'Verified Public Repo',
    summary:
      'Academic assessment pipeline identifying pass/fail/not-assessed status, department averages, and low-attendance correlations without fabricating missing grades.',
    problemStatement:
      'Summarize department academic outcomes and flag students needing academic or attendance follow-up.',
    datasetOverview:
      'students.csv (fictional sample, 17 raw rows, 1 duplicate, 7 columns; 1 missing value each in Marks and Attendance).',
    technologies: ['Python', 'Pandas'],
    techniques: ['Name Normalization', 'Status Categorization', 'Attendance Thresholding', 'Summary Export'],
    keyFeatures: [
      'Explicit Not Assessed category rather than guessing missing marks',
      'Pass (≥40), Fail, and attendance-below-75% follow-up lists',
      'Department summary report export',
    ],
    findings: [
      '12 of 15 assessed students passed (80% pass rate across all three departments); mean marks = 65.6.',
      'Highest scorer: Diya (Computer Science, 95.0); lowest: Vivaan (Mechanical, 29.0).',
      'Students below 75% attendance averaged 40.8 marks vs. 75.4 for others (association, not proof of causation).',
    ],
    limitations:
      'Each department studies a different subject, so department averages are not like-for-like comparisons.',
    repoName: 'my_pandas_journey',
    githubUrl: `${GH}/my_pandas_journey/tree/main/15_Pandas_Mini_Projects/Student_Performance_Analysis`,
    image: analyticsImg,
    imageAlt: 'Structured student performance analytics pipeline',
    metrics: [
      { label: 'Pass Rate', value: '80% (12/15)' },
      { label: 'Avg Marks', value: '65.6' },
      { label: 'Top Score', value: '95.0 (Diya)' },
    ],
  },

  // ===================== DATA ANALYTICS: SQL REAL-WORLD PROJECTS =====================
  {
    id: 'sql-banking-database',
    code: 'SQL-01',
    title: 'Banking Database Analysis',
    shortTitle: 'Banking SQL',
    categoryLabel: 'Data Analytics | SQL',
    categories: ['SQL', 'Data Analytics'],
    group: 'analytics',
    status: 'Verified Public Repo',
    summary:
      'Normalized MySQL 8.0 banking schema (`proj_bank`) deriving account balances directly from the transaction ledger across 7 analytical query tasks.',
    problemStatement:
      'A bank needs reliable account details, money movement logs, running balances, branch totals, and monthly transaction patterns.',
    datasetOverview:
      '4 normalized tables (branches, customers, accounts, transactions) with CHECK and FK constraints. All sample records are invented.',
    technologies: ['SQL', 'MySQL 8.0', 'Window Functions', 'Constraints'],
    techniques: ['Derived Ledger Balances', 'Running Balance Window Functions', 'JOIN & GROUP BY', 'Monthly Aggregations'],
    keyFeatures: [
      'Balances are derived (opening balance + deposits − withdrawals) to prevent drift from the transaction log',
      '7 documented analysis queries with expected outputs',
      'Includes ER diagram, DDL schema, and sample seed script',
    ],
    findings: [
      'Demonstrates ledger-safe balance computation, branch rollups, and running transaction balance queries in SQL.',
    ],
    limitations:
      'Invented sample data; a production core banking ledger would enforce stricter audit trails and locking.',
    repoName: 'my_sql_journey',
    githubUrl: `${GH}/my_sql_journey/tree/main/17_Real_World_Projects/Banking_Database`,
    image: analyticsImg,
    imageAlt: 'Interconnected glass relational database planes representing Banking SQL schema',
    metrics: [
      { label: 'Tables', value: '4 Normalized' },
      { label: 'SQL Tasks', value: '7 Queries' },
      { label: 'Dialect', value: 'MySQL 8.0' },
    ],
    subTasks: [
      'Task 01: Customer account details',
      'Task 02: Deposit and withdrawal analysis',
      'Task 03: Transaction history with running balance',
      'Task 04: Branch-wise account count',
      'Task 05: Highest account balance',
      'Task 06: Branch-wise total balance',
      'Task 07: Monthly transaction analysis',
    ],
  },
  {
    id: 'sql-ecommerce-analysis',
    code: 'SQL-02',
    title: 'E-Commerce Sales Analysis',
    shortTitle: 'E-Commerce SQL',
    categoryLabel: 'Data Analytics | SQL',
    categories: ['SQL', 'Data Analytics'],
    group: 'analytics',
    status: 'Verified Public Repo',
    summary:
      '5-table MySQL 8.0 commerce database (`proj_ecommerce`) answering 10 business queries across revenue, repeat buyers, monthly growth, and unpaid completed orders.',
    problemStatement:
      'An online shop wants to know what sells, who buys, how revenue moves month to month, and whether payments match completed orders.',
    datasetOverview:
      '5 normalized tables (customers, products, orders, order_details, payments) with historical unit_price preserved on order lines.',
    technologies: ['SQL', 'MySQL 8.0', 'CTEs', 'Window Functions'],
    techniques: ['Historical Price Snapshotting', 'Repeat-Buyer Queries', 'Revenue Ranking', 'Payment Reconciliation'],
    keyFeatures: [
      'Revenue strictly excludes Cancelled orders',
      'Preserves unit_price on order_details because catalog prices change over time',
      '10 business analysis queries verified with expected output tables',
    ],
    findings: [
      'Sample verified total revenue from Completed orders: 93,800 (cancelled orders excluded per Task 01).',
    ],
    repoName: 'my_sql_journey',
    githubUrl: `${GH}/my_sql_journey/tree/main/17_Real_World_Projects/ECommerce_Sales_Analysis`,
    image: analyticsImg,
    imageAlt: 'Relational commerce schema visualization',
    metrics: [
      { label: 'Tables', value: '5 Normalized' },
      { label: 'SQL Tasks', value: '10 Queries' },
      { label: 'Sample Rev', value: '93,800' },
    ],
    subTasks: [
      'Task 01: Total revenue',
      'Task 02: Top-selling products',
      'Task 03: Monthly sales',
      'Task 04: Customer purchase history',
      'Task 05: Repeat customers',
      'Task 06: Highest-value customers',
      'Task 07: Product category performance',
      'Task 08: Monthly growth',
      'Task 09: Revenue ranking',
      'Task 10: Unpaid completed orders',
    ],
  },
  {
    id: 'sql-employee-database',
    code: 'SQL-03',
    title: 'Employee Database Management',
    shortTitle: 'Employee SQL',
    categoryLabel: 'Data Analytics | SQL',
    categories: ['SQL', 'Data Analytics'],
    group: 'analytics',
    status: 'Verified Public Repo',
    summary:
      'HR relational schema (`proj_employee`) storing immutable salary history rows and exposing a `current_salaries` SQL view across 8 HR reporting tasks.',
    problemStatement:
      'HR needs one reliable view of who works where, what they earn today, and how compensation has changed over time.',
    datasetOverview:
      '4 normalized tables (departments, jobs, employees, salaries) plus the `current_salaries` view.',
    technologies: ['SQL', 'MySQL 8.0', 'SQL Views', 'Subqueries'],
    techniques: ['Temporal Salary History', 'Correlated Subqueries', 'Salary Ranking', 'Above-Average Filters'],
    keyFeatures: [
      'Salary stored as effective-dated history rather than destructive overwrites',
      'Reusable current_salaries view pulling each employee’s latest compensation record',
      '8 structured HR reporting queries',
    ],
    findings: [
      'Cleanly tracks latest salary raises per employee alongside department headcount and salary rankings.',
    ],
    repoName: 'my_sql_journey',
    githubUrl: `${GH}/my_sql_journey/tree/main/17_Real_World_Projects/Employee_Database`,
    image: analyticsImg,
    imageAlt: 'Employee database architecture diagram',
    metrics: [
      { label: 'Tables', value: '4 + 1 View' },
      { label: 'SQL Tasks', value: '8 Queries' },
      { label: 'Pattern', value: 'Salary History' },
    ],
    subTasks: [
      'Task 01: Employee information',
      'Task 02: Department-wise employee count',
      'Task 03: Highest-paid employee',
      'Task 04: Average salary by department',
      'Task 05: Employees joining in 2023',
      'Task 06: Salary ranking',
      'Task 07: Employees earning above average',
      'Task 08: Latest salary raise per employee',
    ],
  },
  {
    id: 'sql-student-management',
    code: 'SQL-04',
    title: 'Student Management Database',
    shortTitle: 'Student SQL',
    categoryLabel: 'Data Analytics | SQL',
    categories: ['SQL', 'Data Analytics'],
    group: 'analytics',
    status: 'Verified Public Repo',
    summary:
      'Normalized academic database (`proj_student`) modeling departments, courses, enrollments, and flexible exam-type marks across 8 analysis tasks.',
    problemStatement:
      'A college needs to register students, manage course enrollments and multi-exam marks, rank learners, and surface students needing support.',
    datasetOverview:
      '5 normalized tables (departments, students, courses, enrollments, marks) with UNIQUE enrollment constraints.',
    technologies: ['SQL', 'MySQL 8.0', 'Transactions', 'Ranking'],
    techniques: ['Normalized Exam Schema', 'Rollback-Safe Registration', 'Course Toppers', 'Support Flagging'],
    keyFeatures: [
      'marks table holds one row per enrollment per exam_type so new exam types need no schema change',
      'Demonstrates transaction rollback for repeatable registration testing',
      '8 analysis tasks from enrollment to ranking',
    ],
    findings: [
      'Supports scalable exam tracking and immediate identification of top performers and at-risk students.',
    ],
    repoName: 'my_sql_journey',
    githubUrl: `${GH}/my_sql_journey/tree/main/17_Real_World_Projects/Student_Management`,
    image: analyticsImg,
    imageAlt: 'Normalized academic database layers',
    metrics: [
      { label: 'Tables', value: '5 Normalized' },
      { label: 'SQL Tasks', value: '8 Queries' },
      { label: 'Design', value: 'Flexible Marks' },
    ],
    subTasks: [
      'Task 01: Student registration',
      'Task 02: Course enrollment',
      'Task 03: Student-wise marks',
      'Task 04: Department-wise student count',
      'Task 05: Highest-scoring student per course',
      'Task 06: Average marks per course',
      'Task 07: Ranking students',
      'Task 08: Students needing support',
    ],
  },

  // ===================== NUMPY MINI PROJECTS =====================
  {
    id: 'numpy-sales-analysis',
    code: 'NP-01',
    title: 'NumPy Sales Data Analysis',
    shortTitle: 'NumPy Sales',
    categoryLabel: 'Data Analytics | NumPy',
    categories: ['NumPy', 'Python', 'Data Analytics'],
    group: 'numpy',
    status: 'Verified Public Repo',
    summary:
      'Pure vectorized NumPy analysis of 12-month sales across three products (Laptop, Mobile, Tablet) using axis aggregations, np.diff, reshaping, and Boolean masks.',
    problemStatement:
      'Compute yearly totals, monthly deltas, quarter rollups, and threshold performance using pure array operations without Python loops.',
    datasetOverview:
      '12 × 3 array of invented monthly unit sales for Laptop, Mobile, and Tablet (total yearly units: 2,501).',
    technologies: ['Python', 'NumPy'],
    techniques: ['axis Aggregation', 'np.diff', 'argmax / argmin', 'Boolean Masks', 'reshape'],
    keyFeatures: [
      'Month-on-month comparison via np.diff highlighting peak rise (+57 in Oct) and drop (-60 in Dec)',
      'Quarterly rollup via array reshaping (best quarter: Q4 at 825)',
      'Threshold filtering identifying 6 of 12 months exceeding 200',
    ],
    findings: [
      'Total yearly sales: 2,501 (average 208.42/month). Highest month: Nov (305); lowest: Jun (163).',
      'Product mix: Laptop 1,095 (43.8%), Mobile 997 (39.9%), Tablet 409 (16.4%).',
    ],
    limitations: 'Invented sample figures for practicing NumPy array computing.',
    repoName: 'My_Numpy_Journey',
    githubUrl: `${GH}/My_Numpy_Journey/tree/main/10_NumPy_Mini_Projects/Sales_Data_Analysis`,
    image: analyticsImg,
    imageAlt: 'Monthly vectorized sales analysis visualization',
    metrics: [
      { label: 'Yearly Total', value: '2,501' },
      { label: 'Best Month', value: 'Nov (305)' },
      { label: 'Best Quarter', value: 'Q4 (825)' },
    ],
    chart: {
      type: 'area',
      title: 'Monthly Sales Trend (Jan – Dec)',
      subtitle: 'Verified output from My_Numpy_Journey/10_NumPy_Mini_Projects/Sales_Data_Analysis/README.md',
      xKey: 'month',
      series: [{ key: 'sales', label: 'Monthly Sales', color: '#00e5ff' }],
      data: [
        { month: 'Jan', sales: 170 },
        { month: 'Feb', sales: 168 },
        { month: 'Mar', sales: 195 },
        { month: 'Apr', sales: 187 },
        { month: 'May', sales: 207 },
        { month: 'Jun', sales: 163 },
        { month: 'Jul', sales: 167 },
        { month: 'Aug', sales: 201 },
        { month: 'Sep', sales: 218 },
        { month: 'Oct', sales: 275 },
        { month: 'Nov', sales: 305 },
        { month: 'Dec', sales: 245 },
      ],
      sourceNote: 'Source: My_Numpy_Journey/10_NumPy_Mini_Projects/Sales_Data_Analysis/README.md',
    },
  },
  {
    id: 'numpy-student-marks',
    code: 'NP-02',
    title: 'NumPy Student Marks Analysis',
    shortTitle: 'NumPy Marks',
    categoryLabel: 'Data Analytics | NumPy',
    categories: ['NumPy', 'Python', 'Data Analytics'],
    group: 'numpy',
    status: 'Verified Public Repo',
    summary:
      'Vectorized academic grading report ranking six students across Maths, Science, and English using argsort, np.all pass checks, and subject-wise extrema.',
    problemStatement:
      'Produce ranked student totals, pass/fail status across all subjects, and per-subject statistics purely with NumPy.',
    datasetOverview:
      '6 × 3 matrix of invented student marks across Maths, Science, and English.',
    technologies: ['Python', 'NumPy'],
    techniques: ['argsort Ranking', 'np.all Conditions', 'Subject Axis Reductions', 'Boolean Filtering'],
    keyFeatures: [
      'Automatic ranking by total score with pass/fail check via np.all',
      'Subject-wise average, highest scorer, and lowest scorer extraction',
      'Class topper and overall pass percentage summary',
    ],
    findings: [
      'Class topper: Charu (total 275, avg 91.67); class average: 64.17; pass percentage: 66.7% (4/6 passed).',
      'Subject averages: English 66.83, Science 63.17, Maths 62.50.',
    ],
    limitations: 'Invented sample marks for numerical computing practice.',
    repoName: 'My_Numpy_Journey',
    githubUrl: `${GH}/My_Numpy_Journey/tree/main/10_NumPy_Mini_Projects/Student_Marks_Analysis`,
    image: analyticsImg,
    imageAlt: 'Vectorized student subject score analysis',
    metrics: [
      { label: 'Class Avg', value: '64.17' },
      { label: 'Pass Rate', value: '66.7%' },
      { label: 'Topper', value: 'Charu (275)' },
    ],
    chart: {
      type: 'bar',
      title: 'Subject-Wise Class Averages',
      subtitle: 'Verified output from Student_Marks_Analysis/README.md',
      xKey: 'subject',
      series: [{ key: 'average', label: 'Average Marks', color: '#f5b951' }],
      data: [
        { subject: 'Maths', average: 62.5 },
        { subject: 'Science', average: 63.17 },
        { subject: 'English', average: 66.83 },
      ],
      sourceNote: 'Source: My_Numpy_Journey/10_NumPy_Mini_Projects/Student_Marks_Analysis/README.md',
    },
  },

  // ===================== LEARNING JOURNEY REPOSITORIES =====================
  {
    id: 'journey-python',
    code: 'REP-01',
    title: 'Python Learning Journey',
    shortTitle: 'Python Journey',
    categoryLabel: 'Python | Core Foundations',
    categories: ['Python'],
    group: 'journey',
    status: 'Learning Repository',
    summary:
      'Structured repository documenting Python mastery across 7 modules: basics, data structures, loops, functions, file handling, exception handling, and SQLite database connectivity.',
    problemStatement: 'Build a clean, well-documented, revisable engineering foundation in Python 3.',
    datasetOverview: '52 Python scripts and 52 Markdown study guides organized across 7 progressive topic folders.',
    technologies: ['Python', 'SQLite', 'CSV', 'JSON'],
    techniques: ['Data Structures', 'Functions & Decorators', 'File I/O', 'Custom Exceptions', 'CRUD via SQLite'],
    keyFeatures: [
      '7 progressive modules with README notes and interview preparation guides',
      'Covers CSV/JSON file handling, context managers, and exception hierarchies',
      'Includes SQLite database connectivity module bridging Python into SQL',
    ],
    findings: ['52 verified Python files + 52 Markdown guides on branch `main`.'],
    repoName: 'my_python_journey',
    githubUrl: `${GH}/my_python_journey`,
    image: heroCore,
    imageAlt: 'Structured Python engineering knowledge lattice',
    metrics: [
      { label: 'Modules', value: '7' },
      { label: 'Python Files', value: '52' },
      { label: 'Markdown Docs', value: '52' },
    ],
  },
  {
    id: 'journey-sql',
    code: 'REP-02',
    title: 'SQL Learning Journey',
    shortTitle: 'SQL Journey',
    categoryLabel: 'SQL | Database Querying',
    categories: ['SQL', 'Data Analytics'],
    group: 'journey',
    status: 'Learning Repository',
    summary:
      'Comprehensive 17-module MySQL 8.0 repository with 179 SQL scripts covering fundamentals, joins, subqueries, CTEs, window functions, optimization, and 4 real-world projects.',
    problemStatement: 'Master relational database design and analytical SQL from first SELECT to interview-grade window functions.',
    datasetOverview: '179 SQL scripts, 111 Markdown guides, and sample databases (customers, orders, products, employees, students).',
    technologies: ['SQL', 'MySQL 8.0', 'SQLite Notes', 'PostgreSQL Notes', 'Oracle SQL Notes'],
    techniques: ['Joins', 'Subqueries', 'CTEs', 'Window Functions', 'Normalization', 'Indexing'],
    keyFeatures: [
      '17 progressive modules + SQL cheat sheet + interview question bank',
      '4 real-world multi-table database projects with ER diagrams',
      'Database setup guide comparing MySQL 8.0/8.4, SQLite, and PostgreSQL',
    ],
    findings: ['179 verified SQL scripts + 111 Markdown docs on branch `main`.'],
    repoName: 'my_sql_journey',
    githubUrl: `${GH}/my_sql_journey`,
    image: analyticsImg,
    imageAlt: 'SQL relational architecture strata',
    metrics: [
      { label: 'Modules', value: '17' },
      { label: 'SQL Scripts', value: '179' },
      { label: 'Mini Projects', value: '4' },
    ],
  },
  {
    id: 'journey-pandas',
    code: 'REP-03',
    title: 'Pandas Learning Journey',
    shortTitle: 'Pandas Journey',
    categoryLabel: 'Pandas | Data Analytics',
    categories: ['Pandas', 'Python', 'Data Analytics'],
    group: 'journey',
    status: 'Learning Repository',
    summary:
      '15-module data wrangling repository with 121 Python files, 42 worked examples, 50 main practice programs, and 3 complete business analysis mini-projects.',
    problemStatement: 'Develop repeatable Pandas fluency for cleaning, transforming, and summarizing real-world tabular datasets.',
    datasetOverview: '121 Python files, 19 Markdown docs, and 6 CSV datasets including employees.csv, sales.csv, and students.csv.',
    technologies: ['Python', 'Pandas'],
    techniques: ['Data Cleaning', 'Filtering', 'Grouping', 'Merging', 'Date/String Ops', 'EDA'],
    keyFeatures: [
      '42 worked examples + 26 topic drills + 50 main practice programs',
      'Expected outputs documented directly against Pandas 3.0',
      '3 end-to-end mini-projects with honest assumptions and limits',
    ],
    findings: ['121 verified Python files + 6 CSV datasets on branch `main`.'],
    repoName: 'my_pandas_journey',
    githubUrl: `${GH}/my_pandas_journey`,
    image: analyticsImg,
    imageAlt: 'Pandas DataFrame transformation architecture',
    metrics: [
      { label: 'Modules', value: '15' },
      { label: 'Python Files', value: '121' },
      { label: 'Mini Projects', value: '3' },
    ],
  },
  {
    id: 'journey-ml',
    code: 'REP-04',
    title: 'Machine Learning Learning Journey',
    shortTitle: 'ML Journey',
    categoryLabel: 'Machine Learning | End-to-End',
    categories: ['Machine Learning', 'Python', 'Pandas', 'NumPy'],
    group: 'journey',
    status: 'Learning Repository',
    summary:
      '17-module machine learning repository spanning theory, leak-free preprocessing, 20+ algorithms, 42 practice programs, Flask/FastAPI deployment examples, and 4 ML projects.',
    problemStatement: 'Bridge ML theory into reproducible, evaluated, and API-servable Scikit-learn workflows.',
    datasetOverview: '111 Python files, 40 Markdown notes, 4 CSVs, and 3 generated evaluation plots (elbow, segments, predictions).',
    technologies: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Flask', 'FastAPI'],
    techniques: ['Leak-Free Pipelines', 'Cross-Validation', 'Grid/Random Search', 'Ensembles', 'API Serving'],
    keyFeatures: [
      'Complete workflow: Problem → Cleaning → Split → Preprocess → Train → Evaluate → Tune → Deploy',
      'Verified deployment examples using Flask, FastAPI, and Streamlit',
      '4 portfolio projects + interview prep questions + metrics from scratch',
    ],
    findings: ['111 verified Python files + 3 real Matplotlib output charts on branch `main`.'],
    repoName: 'My_Machine_Learning_Journey',
    githubUrl: `${GH}/My_Machine_Learning_Journey`,
    image: segClustersImg,
    imageAlt: 'Verified ML cluster segmentation visualization from My_Machine_Learning_Journey',
    metrics: [
      { label: 'Modules', value: '17' },
      { label: 'Python Files', value: '111' },
      { label: 'ML Projects', value: '4' },
    ],
  },
]

export function getProjectById(id: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.id === id)
}
