import React from "react"

const Architecture = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Architecture</h1>
        <p className="text-gray-400 text-lg">
          Le projet AREA est organisé autour d’une API REST centrale utilisée par un client web et un
          client mobile.
        </p>
      </div>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Vue d’ensemble</h2>
        <pre className="text-gray-300 text-sm overflow-x-auto">
          <code>{`┌───────────────────────────┐
│        Web Client         │
│   React / Vite (web_client)│
└──────────────┬────────────┘
               │ HTTP/JSON
               ▼
┌───────────────────────────┐
│          Backend           │
│     NestJS (backend)       │
│  Auth / Recipes / Services │
└──────────────┬────────────┘
               │ SQL
               ▼
┌───────────────────────────┐
│        PostgreSQL          │
│            (db)            │
└───────────────────────────┘

┌───────────────────────────┐
│       Mobile Client        │
│        Flutter (client_mobile)│
└──────────────┬────────────┘
               │ HTTP/JSON
               └────────────► (Backend)`}</code>
        </pre>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-3">
        <h2 className="text-2xl font-bold text-primary">Objectifs</h2>
        <div className="text-gray-300 space-y-2">
          <div>- Architecture claire backend / frontend / mobile</div>
          <div>- Communication via HTTP / JSON</div>
          <div>- Services extensibles (actions + réactions)</div>
        </div>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-3">
        <h2 className="text-2xl font-bold text-primary">Concepts clés</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-dark border border-gray-600 rounded-lg p-4">
            <h3 className="font-bold mb-2">Services</h3>
            <p className="text-sm text-gray-400">
              Google, GitHub, Discord, Trello, Time… Chaque service expose des actions (triggers) et
              des réactions (outputs).
            </p>
          </div>
          <div className="bg-dark border border-gray-600 rounded-lg p-4">
            <h3 className="font-bold mb-2">Recipes (AREAs)</h3>
            <p className="text-sm text-gray-400">
              Une recipe lie une action à une réaction avec des configs validées côté backend.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Architecture
