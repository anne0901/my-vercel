import React from "react"

const Deployment = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Deployment</h1>
        <p className="text-gray-400 text-lg">
          Déploiement et orchestration locale via Docker Compose.
        </p>
      </div>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">docker-compose.yml</h2>
        <p className="text-gray-300">Le repo définit 3 services principaux :</p>
        <div className="text-gray-300 space-y-2">
          <div>- <code>backend</code> (NestJS) sur <code>3000</code></div>
          <div>- <code>db</code> (PostgreSQL) sur <code>5432</code></div>
          <div>- <code>client_web</code> (Nginx) sur <code>8081</code></div>
        </div>
        <pre className="text-gray-300 text-sm overflow-x-auto">
          <code>{`docker-compose up --build`}</code>
        </pre>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Variables d’environnement</h2>
        <p className="text-gray-300">
          Assure-toi d’avoir <code>backend/.env</code> (à partir de <code>backend/.env.example</code>).
        </p>
      </section>
    </div>
  )
}

export default Deployment
