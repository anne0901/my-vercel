import React from "react"

const GettingStarted = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Getting Started</h1>
        <p className="text-gray-400 text-lg">
          Démarrage rapide du projet AREA (backend, web client, mobile) et configuration des variables
          d’environnement.
        </p>
      </div>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Prérequis</h2>
        <div className="text-gray-300 space-y-2">
          <div>- Docker</div>
          <div>- Docker Compose</div>
          <div>- Node.js + npm (pour lancer les clients en local hors Docker)</div>
          <div>- Flutter (pour le client mobile)</div>
        </div>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Configuration .env</h2>
        <p className="text-gray-300">
          Le backend lit ses variables via <code>backend/.env</code>. Copie le template puis ajoute tes
          clés.
        </p>
        <pre className="text-gray-300 text-sm overflow-x-auto">
          <code>{`cp backend/.env.example backend/.env`}</code>
        </pre>
        <p className="text-gray-400">
          Les intégrations OAuth/API Key (Google, GitHub, Discord, Trello) nécessitent des valeurs
          propres à chaque développeur.
        </p>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Lancer avec Docker</h2>
        <p className="text-gray-300">
          La commande suivante lance le backend + la base PostgreSQL + le client web Dockerisé.
        </p>
        <pre className="text-gray-300 text-sm overflow-x-auto">
          <code>{`docker-compose up --build`}</code>
        </pre>
        <div className="text-gray-300 space-y-1">
          <div>
            <strong>Backend API</strong>: <code>http://localhost:3000</code>
          </div>
          <div>
            <strong>Web client</strong>: <code>http://localhost:8081</code>
          </div>
          <div>
            <strong>PostgreSQL</strong>: <code>localhost:5432</code>
          </div>
        </div>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Lancer les clients en local</h2>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold">Web client (Vite)</h3>
          <pre className="text-gray-300 text-sm overflow-x-auto">
            <code>{`cd web_client
npm install
npm run dev`}</code>
          </pre>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold">Mobile client (Flutter)</h3>
          <pre className="text-gray-300 text-sm overflow-x-auto">
            <code>{`cd client_mobile
flutter pub get
flutter run`}</code>
          </pre>
        </div>
      </section>
    </div>
  )
}

export default GettingStarted
