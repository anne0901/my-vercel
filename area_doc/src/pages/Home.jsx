import React from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Cloud, KeyRound, Server, Smartphone } from "lucide-react"

const Home = () => {
  const features = [
    {
      icon: Server,
      title: "Backend NestJS",
      description: "API REST centrale, authentification, recipes, services, monitoring.",
      link: "/backend",
    },
    {
      icon: Cloud,
      title: "Docker Compose",
      description: "Orchestration backend + database + web client.",
      link: "/deployment",
    },
    {
      icon: KeyRound,
      title: "OAuth & Integrations",
      description: "Google, GitHub, Discord, Trello et Time.",
      link: "/api",
    },
    {
      icon: Smartphone,
      title: "Multi-clients",
      description: "Client web et client mobile consommant la même API.",
      link: "/web-client",
    },
  ]

  return (
    <div className="space-y-12">
      <div className="text-center space-y-6 py-12 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-3xl -z-10"></div>
        <h1 className="text-6xl font-bold float-animation">
          AREA <span className="gradient-text">Platform</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Documentation technique du projet Epitech AREA : architecture, configuration, API, services
          et déploiement.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link
            to="/getting-started"
            className="px-6 py-3 bg-primary hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            Get Started <ArrowRight size={20} />
          </Link>
          <Link
            to="/api"
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
          >
            API Overview
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <Link key={index} to={feature.link} className="p-6 glass-card rounded-lg group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Icon size={24} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      <div className="glass-card rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-6">Quick Navigation</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <h3 className="font-semibold text-primary mb-3">Essentiels</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/getting-started" className="hover:text-white">
                  Getting Started
                </Link>
              </li>
              <li>
                <Link to="/architecture" className="hover:text-white">
                  Architecture
                </Link>
              </li>
              <li>
                <Link to="/deployment" className="hover:text-white">
                  Docker / Déploiement
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-primary mb-3">API</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/api" className="hover:text-white">
                  Services & Routes
                </Link>
              </li>
              <li>
                <Link to="/backend" className="hover:text-white">
                  Backend modules
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-primary mb-3">Clients</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/web-client" className="hover:text-white">
                  Web client
                </Link>
              </li>
              <li>
                <Link to="/mobile-client" className="hover:text-white">
                  Mobile client
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
