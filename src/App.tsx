import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Resources from './pages/Resources'
import TopicsPage from './pages/TopicsPage'
import Practice from './pages/Practice'
import Projects from './pages/Projects'
import Interview from './pages/Interview'
import Jobs from './pages/Jobs'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import Login from './pages/Login'
import { AuthProvider } from './contexts/AuthContext'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="topics" element={<TopicsPage />} />
          <Route path="resources" element={<Resources />} />
          <Route path="practice" element={<Practice />} />
          <Route path="projects" element={<Projects />} />
          <Route path="interview" element={<Interview />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
