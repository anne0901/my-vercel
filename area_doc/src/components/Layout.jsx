import React, { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  Book,
  Boxes,
  Cloud,
  Cpu,
  Download,
  GitBranch,
  Home,
  KeyRound,
  Menu,
  Server,
  Smartphone,
  X,
} from "lucide-react"
import AnimatedBackground from "./AnimatedBackground"

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Getting Started", href: "/getting-started", icon: Book },
    { name: "Architecture", href: "/architecture", icon: Boxes },
    { name: "Backend (NestJS)", href: "/backend", icon: Server },
    { name: "Web Client", href: "/web-client", icon: Cpu },
    { name: "Mobile Client", href: "/mobile-client", icon: Smartphone },
    { name: "API & Services", href: "/api", icon: KeyRound },
    { name: "Deployment", href: "/deployment", icon: Cloud },
    { name: "Contributing", href: "/contributing", icon: GitBranch },
    { name: "Downloads", href: "/downloads", icon: Download },
  ]

  return (
    <div className="min-h-screen bg-dark relative">
      <AnimatedBackground />

      <header className="glass-card border-b border-gray-700 sticky top-0 z-50 backdrop-blur-md">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
              >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <h1 className="ml-4 text-2xl font-bold text-white">
                AREA <span className="gradient-text">Documentation</span>
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400">v1.0.0</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside
          className={`${sidebarOpen ? "w-64" : "w-0"} glass-card border-r border-gray-700 transition-all duration-300 overflow-hidden backdrop-blur-md`}
        >
          <nav className="p-4 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`}
                >
                  <Icon size={20} className="mr-3" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </aside>

        <main className="flex-1 overflow-y-auto relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
        </main>
      </div>
    </div>
  )
}

export default Layout
