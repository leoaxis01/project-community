import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from './ui/button'
import { BookOpen, Code, Briefcase, MessageSquare, FolderGit2, LayoutDashboard, LogOut, Menu } from 'lucide-react'
import { useState } from 'react'

export default function Layout() {
  const { user, role, signOut } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  const navItems = [
    { to: '/topics', label: 'Topics', icon: BookOpen },
    { to: '/resources', label: 'Resources', icon: BookOpen },
    { to: '/practice', label: 'Practice', icon: Code },
    { to: '/projects', label: 'Projects', icon: FolderGit2 },
    { to: '/interview', label: 'Interview', icon: MessageSquare },
    { to: '/jobs', label: 'Jobs', icon: Briefcase },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
      <nav className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg" />
              <span className="font-heading font-bold text-xl bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Leoaxis Technologies
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-1">
              {navItems.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to}>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {label}
                  </Button>
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {user ? (
                <>
                  <Link to={role === 'admin' ? '/admin' : '/dashboard'}>
                    <Button variant="outline" size="sm" className="hidden md:flex items-center gap-2">
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={handleSignOut} className="hidden md:flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <Link to="/login">
                  <Button size="sm" className="bg-gradient-to-r from-blue-600 to-cyan-500">
                    Sign In
                  </Button>
                </Link>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              {navItems.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to} onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start gap-2">
                    <Icon className="w-4 h-4" />
                    {label}
                  </Button>
                </Link>
              ))}
              {user && (
                <>
                  <Link to={role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Button>
                  </Link>
                  <Button variant="ghost" className="w-full justify-start gap-2" onClick={handleSignOut}>
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-white/80 backdrop-blur-md border-t mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg" />
              <span className="font-heading font-semibold">Leoaxis Technologies Pvt Ltd</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
