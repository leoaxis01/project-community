// AI & Machine Learning - Complete Resource Collection

export const aimlResources = [
  {
    id: 'aiml-note-1',
    title: '🤖 AI & ML Fundamentals',
    content: `# AI & Machine Learning Introduction

## What is AI? 🧠
Artificial Intelligence - machines that simulate human intelligence!

## What is Machine Learning? 📊
Subset of AI where systems learn from data without explicit programming.

## Types of ML 🎯
- **Supervised Learning**: Learn from labeled data
- **Unsupervised Learning**: Find patterns in unlabeled data
- **Reinforcement Learning**: Learn through trial and error

## ML Workflow 🔄
1. Collect Data
2. Clean & Prepare
3. Choose Algorithm
4. Train Model
5. Evaluate
6. Deploy

## Popular Algorithms 🔥
- Linear Regression
- Logistic Regression
- Decision Trees
- Random Forest
- Neural Networks`,
    type: 'notes',
    topic: 'AI & ML',
    status: 'approved',
    upvotes: 1123,
    downvotes: 26,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '15 min',
    tags: ['ai', 'ml', 'fundamentals']
  },

  {
    id: 'aiml-lab-1',
    title: '🧪 Build ML Model with Scikit-learn',
    content: `# Simple Classification Model

## Complete Example
\`\`\`python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# Load data
iris = load_iris()
X, y = iris.data, iris.target

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model
model = RandomForestClassifier(n_estimators=100)
model.fit(X_train, y_train)

# Predict
predictions = model.predict(X_test)

# Evaluate
accuracy = accuracy_score(y_test, predictions)
print(f"Accuracy: {accuracy:.2f}")

# Make prediction
new_flower = [[5.1, 3.5, 1.4, 0.2]]
prediction = model.predict(new_flower)
print(f"Predicted: {iris.target_names[prediction[0]]}")
\`\`\``,
    type: 'labs',
    topic: 'AI & ML',
    status: 'approved',
    upvotes: 956,
    downvotes: 22,
    created_at: '2024-01-19',
    difficulty: 'beginner',
    readTime: '25 min',
    tags: ['ml', 'sklearn', 'classification']
  },

  {
    id: 'aiml-quiz-1',
    title: '🎯 ML Fundamentals Quiz',
    content: `Test your ML knowledge!

**Q1: What type of learning uses labeled data?**
a) Unsupervised
b) Supervised ✓
c) Reinforcement
d) Transfer

**Q2: What is overfitting?**
a) Model too simple
b) Model memorizes training data ✓
c) Too much data
d) Fast training

**Q3: What is a feature?**
a) Bug
b) Input variable ✓
c) Output
d) Algorithm

**Q4: What does accuracy measure?**
a) Speed
b) Correct predictions / Total predictions ✓
c) Memory usage
d) Code quality

**Q5: Which is supervised learning?**
a) K-Means
b) Linear Regression ✓
c) PCA
d) DBSCAN

**Score: 5/5 = ML Expert! 🎓**`,
    type: 'quizzes',
    topic: 'AI & ML',
    status: 'approved',
    upvotes: 823,
    downvotes: 19,
    created_at: '2024-01-18',
    difficulty: 'beginner',
    readTime: '5 min',
    tags: ['quiz', 'ml', 'concepts']
  }
];
