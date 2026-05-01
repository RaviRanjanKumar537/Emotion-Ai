import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Brain, LayoutDashboard, MessageSquare, Camera } from 'lucide-react'

const Navbar = () => {
  const location = useLocation()

  const navItems = [
    { name: 'Home', path: '/', icon: <Brain size={20} /> },
    { name: 'Detection', path: '/detection', icon: <Camera size={20} /> },
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Chat', path: '/chat', icon: <MessageSquare size={20} /> },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full glass border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary transition-transform group-hover:scale-110">
            <Brain className="text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            EmotionAI
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-2 text-sm font-medium transition-all hover:text-primary ${
                location.pathname === item.path ? 'text-primary' : 'text-gray-400'
              }`}
            >
              {item.icon}
              {item.name}
              {location.pathname === item.path && (
                <div className="absolute -bottom-4 left-0 w-full h-0.5 bg-primary glow-primary rounded-full" />
              )}
            </Link>
          ))}
        </div>

        <button className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-all active:scale-95">
          Login
        </button>
      </div>
    </nav>
  )
}

export default Navbar
