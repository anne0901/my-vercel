import React from "react"

const Backend = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Backend (NestJS)</h1>
        <p className="text-gray-400 text-lg">
          API REST centrale du projet AREA (auth, services connectés, recipes, monitoring).
        </p>
      </div>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Technos</h2>
        <div className="text-gray-300 space-y-2">
          <div>- Node.js</div>
          <div>- NestJS</div>
          <div>- TypeScript</div>
          <div>- Prisma + PostgreSQL (via Docker)</div>
        </div>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Développement</h2>
        <p className="text-gray-300">
          En environnement docker-compose, le backend est lancé avec un watch mode.
        </p>
        <pre className="text-gray-300 text-sm overflow-x-auto">
          <code>{`docker-compose up --build`}</code>
        </pre>
        <p className="text-gray-400">
          Hors Docker, tu peux installer et lancer le backend depuis <code>backend/</code>.
        </p>
        <pre className="text-gray-300 text-sm overflow-x-auto">
          <code>{`cd backend
npm install
npm run start:dev`}</code>
        </pre>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-3">
        <h2 className="text-2xl font-bold text-primary">Structure (high-level)</h2>
        <pre className="text-gray-300 text-sm overflow-x-auto">
          <code>{`backend/
├── src/
│   ├── auth/
│   ├── users/
│   ├── services/
│   ├── recipes/
│   └── main.ts
└── prisma/`}</code>
        </pre>
      </section>
    </div>
  )
}

export default Backend
