// Data Science - Complete Resource Collection

export const dataScienceResources = [
  {
    id: 'ds-note-1',
    title: '📊 Data Science Fundamentals',
    content: `# Data Science Introduction

## What is Data Science? 🎯
Extracting insights and knowledge from data using scientific methods!

## Data Science Workflow 🔄
1. **Define Problem**: What question to answer?
2. **Collect Data**: Gather relevant data
3. **Clean Data**: Handle missing values, outliers
4. **Explore Data**: Visualize and understand patterns
5. **Model Data**: Apply ML algorithms
6. **Evaluate**: Test model performance
7. **Deploy**: Put model into production
8. **Monitor**: Track performance over time

## Key Skills 💪
- **Programming**: Python, R, SQL
- **Statistics**: Probability, hypothesis testing
- **Machine Learning**: Algorithms, model selection
- **Data Visualization**: Matplotlib, Seaborn, Tableau
- **Big Data**: Spark, Hadoop
- **Domain Knowledge**: Understand the business

## Python Libraries 🐍
\`\`\`python
import pandas as pd          # Data manipulation
import numpy as np           # Numerical computing
import matplotlib.pyplot as plt  # Visualization
import seaborn as sns        # Statistical visualization
from sklearn import *        # Machine learning
\`\`\`

## Common Tasks 📋
- Exploratory Data Analysis (EDA)
- Predictive modeling
- Classification
- Clustering
- Time series analysis
- A/B testing`,
    type: 'notes',
    topic: 'Data Science',
    status: 'approved',
    upvotes: 1034,
    downvotes: 24,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '15 min',
    tags: ['data-science', 'python', 'fundamentals']
  },

  {
    id: 'ds-lab-1',
    title: '🧪 Exploratory Data Analysis',
    content: `# EDA with Pandas & Matplotlib

## Load and Inspect Data 📊
\`\`\`python
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load data
df = pd.read_csv('data.csv')

# Basic info
print(df.head())
print(df.info())
print(df.describe())
print(df.shape)

# Check missing values
print(df.isnull().sum())

# Data types
print(df.dtypes)
\`\`\`

## Data Cleaning 🧹
\`\`\`python
# Handle missing values
df.dropna()  # Remove rows with NaN
df.fillna(0)  # Fill with 0
df.fillna(df.mean())  # Fill with mean

# Remove duplicates
df.drop_duplicates()

# Convert types
df['date'] = pd.to_datetime(df['date'])
df['price'] = df['price'].astype(float)
\`\`\`

## Visualization 📈
\`\`\`python
# Distribution
df['age'].hist(bins=20)
plt.title('Age Distribution')
plt.show()

# Correlation heatmap
sns.heatmap(df.corr(), annot=True)
plt.show()

# Scatter plot
plt.scatter(df['age'], df['salary'])
plt.xlabel('Age')
plt.ylabel('Salary')
plt.show()

# Box plot
df.boxplot(column='salary', by='department')
plt.show()
\`\`\`

## Statistical Analysis 📊
\`\`\`python
# Group by and aggregate
df.groupby('category')['sales'].mean()

# Correlation
df['age'].corr(df['salary'])

# Value counts
df['category'].value_counts()
\`\`\``,
    type: 'labs',
    topic: 'Data Science',
    status: 'approved',
    upvotes: 912,
    downvotes: 21,
    created_at: '2024-01-19',
    difficulty: 'beginner',
    readTime: '30 min',
    tags: ['eda', 'pandas', 'visualization']
  },

  {
    id: 'ds-quiz-1',
    title: '🎯 Data Science Quiz',
    content: `Test your data science knowledge!

**Q1: What is EDA?**
a) Error Data Analysis
b) Exploratory Data Analysis ✓
c) Efficient Data Algorithm
d) External Data Access

**Q2: What does pandas do?**
a) Image processing
b) Data manipulation ✓
c) Web scraping
d) Game development

**Q3: What is a DataFrame?**
a) Image frame
b) 2D labeled data structure ✓
c) Video frame
d) HTML frame

**Q4: What is correlation?**
a) Causation
b) Relationship between variables ✓
c) Data cleaning
d) Visualization

**Q5: What is overfitting?**
a) Model too simple
b) Model too complex, memorizes training data ✓
c) Too much data
d) Fast training

**Score: 5/5 = Data Scientist! 📊**`,
    type: 'quizzes',
    topic: 'Data Science',
    status: 'approved',
    upvotes: 734,
    downvotes: 17,
    created_at: '2024-01-18',
    difficulty: 'beginner',
    readTime: '5 min',
    tags: ['quiz', 'data-science', 'concepts']
  }
];
