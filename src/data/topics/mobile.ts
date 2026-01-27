// Mobile Development - Complete Resource Collection

export const mobileResources = [
  // ========== NOTES (6) ==========
  {
    id: 'mobile-note-1',
    title: '📱 React Native Fundamentals - Build Native Apps',
    content: `# React Native Complete Guide

## What is React Native? 🤔
Build real native mobile apps using JavaScript and React!

## Why React Native? 💡
- **One codebase** → iOS + Android
- **Hot reload** → See changes instantly
- **Native performance** → Real native components
- **Huge community** → Tons of libraries
- **Cost effective** → Hire one team, not two

## Setup with Expo 🚀
\`\`\`bash
# Install Expo CLI
npm install -g expo-cli

# Create new project
npx create-expo-app MyApp
cd MyApp

# Start development server
npx expo start
\`\`\`

## Your First Component 📱
\`\`\`jsx
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello Mobile! 📱</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
\`\`\`

## Practice Project 💪
Build a Todo App with add/delete todos, mark as complete, persist with AsyncStorage, beautiful UI, and smooth animations.`,
    type: 'notes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 678,
    downvotes: 19,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '15 min',
    tags: ['react-native', 'mobile', 'expo']
  },

  {
    id: 'mobile-note-2',
    title: '🎨 Flutter - Beautiful Native Apps',
    content: `# Flutter Complete Guide

## What is Flutter? 🦋
Google's UI toolkit for building beautiful, natively compiled applications!

## Why Flutter? 💙
- **Fast development** → Hot reload
- **Beautiful UI** → Material & Cupertino widgets
- **Native performance** → Compiled to native code
- **Single codebase** → iOS, Android, Web, Desktop

## Your First Widget 🎯
\`\`\`dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: Text('Hello Flutter')),
        body: Center(child: Text('Hello World! 🦋')),
      ),
    );
  }
}
\`\`\``,
    type: 'notes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 589,
    downvotes: 17,
    created_at: '2024-01-19',
    difficulty: 'beginner',
    readTime: '16 min',
    tags: ['flutter', 'dart', 'mobile']
  },

  {
    id: 'mobile-note-3',
    title: '🔥 Mobile App Architecture - Build Scalable Apps',
    content: `# Mobile App Architecture Patterns

## Why Architecture Matters 🏗️
Good architecture = maintainable, testable, scalable apps!

## MVVM Pattern (Recommended) ⭐
Model-View-ViewModel separates business logic from UI for better testability.

## Clean Architecture 🎯
Presentation Layer → Business Logic Layer → Data Layer

## Best Practices ✅
- Separate business logic from UI
- Use dependency injection
- Write testable code
- Keep components small
- Use TypeScript
- Handle errors gracefully`,
    type: 'notes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 445,
    downvotes: 12,
    created_at: '2024-01-18',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['architecture', 'patterns', 'mobile']
  },

  {
    id: 'mobile-note-4',
    title: '🚀 Mobile Performance Optimization',
    content: `# Mobile Performance Guide

## Why Performance Matters ⚡
Slow apps = angry users = bad reviews = no downloads!

## React Native Performance 🎯
- Use FlatList, not ScrollView for long lists
- Optimize images with appropriate sizes
- Avoid inline functions in render
- Use React.memo for expensive components
- Debounce user input

## Flutter Performance 🦋
- Use const constructors
- Avoid unnecessary rebuilds
- Implement lazy loading
- Profile regularly

## General Tips 💡
- Minimize app size
- Reduce network calls
- Cache data locally
- Test on real devices`,
    type: 'notes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 523,
    downvotes: 15,
    created_at: '2024-01-17',
    difficulty: 'intermediate',
    readTime: '14 min',
    tags: ['performance', 'optimization', 'mobile']
  },

  {
    id: 'mobile-note-5',
    title: '🔐 Mobile App Security Best Practices',
    content: `# Mobile Security Guide

## Security Threats 🚨
- Data breaches
- Man-in-the-middle attacks
- Insecure storage
- Code injection
- Reverse engineering

## Secure Data Storage 🔒
Use react-native-keychain or flutter_secure_storage for sensitive data.

## API Security 🌐
- Always use HTTPS
- Add authentication headers
- Validate SSL certificates

## Security Checklist ✅
- [ ] Use HTTPS only
- [ ] Encrypt sensitive data
- [ ] Implement certificate pinning
- [ ] Validate all inputs
- [ ] Use secure storage
- [ ] Enable biometrics
- [ ] Obfuscate code`,
    type: 'notes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 498,
    downvotes: 11,
    created_at: '2024-01-16',
    difficulty: 'advanced',
    readTime: '13 min',
    tags: ['security', 'authentication', 'mobile']
  },

  {
    id: 'mobile-note-6',
    title: '📲 Push Notifications & Deep Linking',
    content: `# Notifications & Deep Linking

## Push Notifications 🔔
Setup Firebase Cloud Messaging for cross-platform notifications.

## Local Notifications 📱
Schedule notifications locally without server.

## Deep Linking 🔗
Handle incoming links and navigate to specific screens.

## Best Practices 💡
- Request permission at right time
- Personalize notifications
- Don't spam users
- Handle notification taps
- Test deep links thoroughly`,
    type: 'notes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 412,
    downvotes: 9,
    created_at: '2024-01-15',
    difficulty: 'intermediate',
    readTime: '11 min',
    tags: ['notifications', 'deep-linking', 'firebase']
  },

  // ========== LABS (5) ==========
  {
    id: 'mobile-lab-1',
    title: '🧪 Build a Weather App with API Integration',
    content: `# Weather App Lab

## What You'll Build 🌤️
A beautiful weather app that fetches real-time data from OpenWeatherMap API!

## Features
- Search cities
- Display temperature, humidity, wind
- Beautiful UI with icons
- Error handling

## Tech Stack
- React Native / Expo
- Axios for API calls
- OpenWeatherMap API`,
    type: 'labs',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 567,
    downvotes: 14,
    created_at: '2024-01-14',
    difficulty: 'beginner',
    readTime: '25 min',
    tags: ['api', 'react-native', 'project']
  },

  {
    id: 'mobile-lab-2',
    title: '🧪 Todo App with Local Storage',
    content: `# Todo App Lab

## What You'll Build ✅
Full-featured todo app with persistence!

## Features
- Add/edit/delete todos
- Mark as complete
- Categories and filters
- AsyncStorage persistence
- Beautiful animations

## Learning Goals
- CRUD operations
- Local storage
- State management
- UI/UX design`,
    type: 'labs',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 489,
    downvotes: 12,
    created_at: '2024-01-13',
    difficulty: 'beginner',
    readTime: '30 min',
    tags: ['storage', 'crud', 'react-native']
  },

  {
    id: 'mobile-lab-3',
    title: '🧪 Chat App with Firebase Realtime',
    content: `# Real-time Chat App Lab

## What You'll Build 💬
A real-time chat application with Firebase!

## Features
- User authentication
- Real-time messaging
- User presence
- Message history
- Push notifications

## Tech Stack
- React Native
- Firebase Authentication
- Firebase Realtime Database
- Firebase Cloud Messaging`,
    type: 'labs',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 623,
    downvotes: 18,
    created_at: '2024-01-12',
    difficulty: 'intermediate',
    readTime: '45 min',
    tags: ['firebase', 'realtime', 'chat']
  },

  {
    id: 'mobile-lab-4',
    title: '🧪 E-commerce Product Catalog',
    content: `# E-commerce App Lab

## What You'll Build 🛍️
Product catalog with shopping cart!

## Features
- Product listing with images
- Search and filters
- Product details
- Shopping cart
- Checkout flow
- Order history

## Learning Goals
- Navigation
- State management
- API integration
- Complex UI`,
    type: 'labs',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 534,
    downvotes: 15,
    created_at: '2024-01-11',
    difficulty: 'intermediate',
    readTime: '50 min',
    tags: ['ecommerce', 'navigation', 'state']
  },

  {
    id: 'mobile-lab-5',
    title: '🧪 Camera & Image Upload App',
    content: `# Camera App Lab

## What You'll Build 📸
App with camera access and cloud upload!

## Features
- Take photos with camera
- Pick from gallery
- Image preview and editing
- Upload to cloud storage
- Image compression

## Tech Stack
- expo-camera
- expo-image-picker
- Firebase Storage
- Image manipulation`,
    type: 'labs',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 445,
    downvotes: 11,
    created_at: '2024-01-10',
    difficulty: 'advanced',
    readTime: '40 min',
    tags: ['camera', 'media', 'upload']
  },

  // ========== QUIZZES (5) ==========
  {
    id: 'mobile-quiz-1',
    title: '📝 React Native Fundamentals Quiz',
    content: `Test your knowledge of React Native basics, components, and styling.`,
    type: 'quizzes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 378,
    downvotes: 8,
    created_at: '2024-01-09',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['react-native', 'quiz', 'basics']
  },

  {
    id: 'mobile-quiz-2',
    title: '📝 Flutter Widgets Challenge',
    content: `Quiz on Flutter widgets, state management, and navigation patterns.`,
    type: 'quizzes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 356,
    downvotes: 9,
    created_at: '2024-01-08',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['flutter', 'widgets', 'quiz']
  },

  {
    id: 'mobile-quiz-3',
    title: '📝 Mobile Performance Quiz',
    content: `Test your understanding of mobile app optimization and performance best practices.`,
    type: 'quizzes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 312,
    downvotes: 7,
    created_at: '2024-01-07',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['performance', 'optimization', 'quiz']
  },

  {
    id: 'mobile-quiz-4',
    title: '📝 Mobile Security Assessment',
    content: `Quiz on mobile security, authentication, and data protection strategies.`,
    type: 'quizzes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 289,
    downvotes: 6,
    created_at: '2024-01-06',
    difficulty: 'advanced',
    readTime: '15 min',
    tags: ['security', 'authentication', 'quiz']
  },

  {
    id: 'mobile-quiz-5',
    title: '📝 Mobile Architecture Patterns',
    content: `Test your knowledge of MVC, MVVM, Clean Architecture, and design patterns.`,
    type: 'quizzes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 334,
    downvotes: 8,
    created_at: '2024-01-05',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['architecture', 'patterns', 'quiz']
  },

  // ========== GAMES (5) ==========
  {
    id: 'mobile-game-1',
    title: '🎮 Component Matcher Game',
    content: `Match React Native/Flutter components with their descriptions in this fast-paced game!`,
    type: 'games',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 445,
    downvotes: 12,
    created_at: '2024-01-04',
    difficulty: 'beginner',
    readTime: '8 min',
    tags: ['game', 'components', 'learning']
  },

  {
    id: 'mobile-game-2',
    title: '🎮 Debug the Mobile App',
    content: `Find and fix bugs in mobile app code snippets. Race against time!`,
    type: 'games',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 512,
    downvotes: 15,
    created_at: '2024-01-03',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['debugging', 'game', 'practice']
  },

  {
    id: 'mobile-game-3',
    title: '🎮 Performance Optimizer Challenge',
    content: `Optimize slow mobile apps by identifying performance bottlenecks!`,
    type: 'games',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 423,
    downvotes: 11,
    created_at: '2024-01-02',
    difficulty: 'advanced',
    readTime: '20 min',
    tags: ['performance', 'game', 'optimization']
  },

  {
    id: 'mobile-game-4',
    title: '🎮 UI Layout Builder',
    content: `Build mobile UI layouts by dragging and dropping components. Match the design!`,
    type: 'games',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 489,
    downvotes: 13,
    created_at: '2024-01-01',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['ui', 'layout', 'game']
  },

  {
    id: 'mobile-game-5',
    title: '🎮 API Integration Race',
    content: `Connect mobile apps to APIs correctly. Fastest time wins!`,
    type: 'games',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 398,
    downvotes: 10,
    created_at: '2023-12-31',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['api', 'game', 'integration']
  },

  // ========== PRESENTATIONS (5) ==========
  {
    id: 'mobile-pres-1',
    title: '📊 Mobile Development Roadmap 2024',
    content: `Complete learning path from beginner to advanced mobile developer.`,
    type: 'presentations',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 567,
    downvotes: 14,
    created_at: '2023-12-30',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['roadmap', 'career', 'learning']
  },

  {
    id: 'mobile-pres-2',
    title: '📊 React Native vs Flutter Comparison',
    content: `Detailed comparison of features, performance, ecosystem, and use cases.`,
    type: 'presentations',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 623,
    downvotes: 18,
    created_at: '2023-12-29',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['comparison', 'react-native', 'flutter']
  },

  {
    id: 'mobile-pres-3',
    title: '📊 Mobile App Deployment Guide',
    content: `Step-by-step guide to publishing apps on App Store and Play Store.`,
    type: 'presentations',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 534,
    downvotes: 15,
    created_at: '2023-12-28',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['deployment', 'app-store', 'play-store']
  },

  {
    id: 'mobile-pres-4',
    title: '📊 Mobile UI/UX Best Practices',
    content: `Design principles, patterns, and guidelines for beautiful mobile apps.`,
    type: 'presentations',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 489,
    downvotes: 12,
    created_at: '2023-12-27',
    difficulty: 'intermediate',
    readTime: '14 min',
    tags: ['ui', 'ux', 'design']
  },

  {
    id: 'mobile-pres-5',
    title: '📊 Mobile Testing Strategies',
    content: `Unit testing, integration testing, E2E testing, and CI/CD for mobile apps.`,
    type: 'presentations',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 445,
    downvotes: 11,
    created_at: '2023-12-26',
    difficulty: 'advanced',
    readTime: '16 min',
    tags: ['testing', 'qa', 'ci-cd']
  },
];

export default mobileResources;
