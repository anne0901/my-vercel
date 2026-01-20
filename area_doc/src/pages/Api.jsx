import React from "react"

const Api = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">API & Services</h1>
        <p className="text-gray-400 text-lg">
          Le backend expose une API REST utilisée par le client web et le client mobile.
        </p>
      </div>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Endpoints (exemples)</h2>
        <pre className="text-gray-300 text-sm overflow-x-auto">
          <code>{`POST /auth/login
POST /auth/signup
GET  /users/me
GET  /services/list
GET  /services/actions
GET  /services/reactions
POST /recipes
GET  /recipes`}</code>
        </pre>
        <p className="text-gray-400">
          Une documentation détaillée est disponible dans <code>API_DOCUMENTATION.md</code> à la racine du
          repo.
        </p>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Services</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-dark border border-gray-600 rounded-lg p-4">
            <h3 className="font-bold mb-2">Google</h3>
            <p className="text-sm text-gray-400">OAuth, actions Gmail, réactions email.</p>
          </div>
          <div className="bg-dark border border-gray-600 rounded-lg p-4">
            <h3 className="font-bold mb-2">GitHub</h3>
            <p className="text-sm text-gray-400">OAuth, webhooks (ex: push).</p>
          </div>
          <div className="bg-dark border border-gray-600 rounded-lg p-4">
            <h3 className="font-bold mb-2">Discord</h3>
            <p className="text-sm text-gray-400">OAuth, réactions (post message).</p>
          </div>
          <div className="bg-dark border border-gray-600 rounded-lg p-4">
            <h3 className="font-bold mb-2">Trello</h3>
            <p className="text-sm text-gray-400">API Key + Token, actions/réactions.</p>
          </div>
        </div>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Auth</h2>
        <p className="text-gray-300">
          Les routes protégées nécessitent l’en-tête <code>Authorization: Bearer &lt;jwt&gt;</code>.
        </p>
      </section>
    </div>
  )
}

export default Api
