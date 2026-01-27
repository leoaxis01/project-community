import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import TopicsPage from './pages/TopicsPage'
import Projects from './pages/Projects'
import Interview from './pages/Interview'
import Jobs from './pages/Jobs'
import Resume from './pages/Resume'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import Login from './pages/Login'
import DSAContentViewer from './components/DSAContentViewer'
import { AuthProvider } from './contexts/AuthContext'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="topics" element={<TopicsPage />} />
          <Route path="projects" element={<Projects />} />
          <Route path="interview" element={<Interview />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="resume" element={<Resume />} />
          <Route path="dsa-content" element={<DSAContentViewer />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
