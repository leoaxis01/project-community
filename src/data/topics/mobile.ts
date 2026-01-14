// Mobile Development - Complete Resource Collection

export const mobileResources = [
  // ========== NOTES (6) ==========
  {
    id: 'mobile-note-1',
    title: 'ðŸ“± React Native Fundamentals - Build Native Apps',
    content: `# React Native Complete Guide

## What is React Native? ðŸ¤”
Build real native mobile apps using JavaScript and React!

## Why React Native? ðŸ’¡
- **One codebase** â†’ iOS + Android
- **Hot reload** â†’ See changes instantly
- **Native performance** â†’ Real native components
- **Huge community** â†’ Tons of libraries
- **Cost effective** â†’ Hire one team, not two

## Setup with Expo ðŸš€
\`\`\`bash
# Install Expo CLI
npm install -g expo-cli

# Create new project
npx create-expo-app MyApp
cd MyApp

# Start development server
npx expo start
\`\`\`

## Your First Component ðŸ“±
\`\`\`jsx
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello Mobile! ðŸ“±</Text>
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

## Core Components ðŸ§©
\`\`\`jsx
import {
  View,        // Like <div>
  Text,        // Like <p> or <span>
  Image,       // For images
  ScrollView,  // Scrollable container
  TextInput,   // Input field
  Button,      // Basic button
  TouchableOpacity, // Touchable button
  FlatList,    // Efficient list
  SafeAreaView // Safe area for notches
} from 'react-native';
\`\`\`

## Styling in React Native ðŸŽ¨
\`\`\`jsx
// Flexbox by default!
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column', // or 'row'
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  text: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
    marginBottom: 10,
  }
});
\`\`\`

## Handling User Input ðŸ“
\`\`\`jsx
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    console.log({ email, password });
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
\`\`\`

## Lists & Performance ðŸ“‹
\`\`\`jsx
// Use FlatList for long lists (virtualized!)
<FlatList
  data={items}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <View style={styles.item}>
      <Text>{item.title}</Text>
    </View>
  )}
/>
\`\`\`

## Navigation ðŸ§­
\`\`\`bash
npm install @react-navigation/native
npm install @react-navigation/native-stack
\`\`\`

\`\`\`jsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
\`\`\`

## Practice Project ðŸ’ª
Build a Todo App with:
- Add/delete todos
- Mark as complete
- Persist with AsyncStorage
- Beautiful UI
- Smooth animations`,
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
    title: 'ðŸŽ¨ Flutter - Beautiful Native Apps',
    content: `# Flutter Complete Guide

## What is Flutter? ðŸ¦‹
Google's UI toolkit for building beautiful, natively compiled applications!

## Why Flutter? ðŸ’™
- **Fast development** â†’ Hot reload
- **Beautiful UI** â†’ Material & Cupertino widgets
- **Native performance** â†’ Compiled to native code
- **Single codebase** â†’ iOS, Android, Web, Desktop
- **Dart language** â†’ Easy to learn

## Setup ðŸš€
\`\`\`bash
# Install Flutter SDK
# Download from flutter.dev

# Check installation
flutter doctor

# Create new project
flutter create my_app
cd my_app

# Run app
flutter run
\`\`\`

## Your First Widget ðŸŽ¯
\`\`\`dart
import 'package:flutter/material.dart';

void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(
          title: Text('Hello Flutter'),
        ),
        body: Center(
          child: Text(
            'Hello World! ðŸ¦‹',
            style: TextStyle(fontSize: 24),
          ),
        ),
      ),
    );
  }
}
\`\`\`

## Stateful vs Stateless ðŸ”„
\`\`\`dart
// Stateless (doesn't change)
class MyWidget extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Text('Static content');
  }
}

// Stateful (can change)
class Counter extends StatefulWidget {
  @override
  _CounterState createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text('Count: $count'),
        ElevatedButton(
          onPressed: () {
            setState(() {
              count++;
            });
          },
          child: Text('Increment'),
        ),
      ],
    );
  }
}
\`\`\`

## Common Widgets ðŸ§©
\`\`\`dart
// Layout
Container, Row, Column, Stack, Expanded, Padding

// Input
TextField, Checkbox, Radio, Switch, Slider

// Display
Text, Image, Icon, Card, ListTile

// Navigation
Navigator, BottomNavigationBar, Drawer

// Scrolling
ListView, GridView, SingleChildScrollView
\`\`\`

## Beautiful Layouts ðŸŽ¨
\`\`\`dart
Container(
  padding: EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.blue,
    borderRadius: BorderRadius.circular(12),
    boxShadow: [
      BoxShadow(
        color: Colors.black26,
        blurRadius: 10,
        offset: Offset(0, 5),
      ),
    ],
  ),
  child: Text('Beautiful Card'),
)
\`\`\`

## Navigation ðŸ§­
\`\`\`dart
// Navigate to new screen
Navigator.push(
  context,
  MaterialPageRoute(builder: (context) => SecondScreen()),
);

// Go back
Navigator.pop(context);

// Named routes
Navigator.pushNamed(context, '/details');
\`\`\`

## State Management ðŸ“Š
\`\`\`dart
// Provider (recommended)
import 'package:provider/provider.dart';

class Counter with ChangeNotifier {
  int _count = 0;
  int get count => _count;

  void increment() {
    _count++;
    notifyListeners();
  }
}

// Usage
Consumer<Counter>(
  builder: (context, counter, child) {
    return Text('\${counter.count}');
  },
)
\`\`\`

## Project Ideas ðŸ’¡
1. Weather app
2. Chat application
3. E-commerce app
4. Fitness tracker
5. Recipe app`,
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

  // Add 4 more notes, 5 labs, 5 quizzes, 5 games, 5 presentations...
  // (Similar comprehensive structure as frontend/backend/database)
]

export default mobileResources

