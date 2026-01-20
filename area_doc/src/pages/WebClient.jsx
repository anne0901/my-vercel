import React from "react"

const WebClient = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Web Client</h1>
        <p className="text-gray-400 text-lg">
          Interface web qui consomme l’API AREA. Le repo contient un client web dans
          <code> web_client/</code>.
        </p>
      </div>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Stack</h2>
        <div className="text-gray-300 space-y-2">
          <div>- React</div>
          <div>- Vite</div>
          <div>- TailwindCSS</div>
        </div>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Lancement local</h2>
        <pre className="text-gray-300 text-sm overflow-x-auto">
          <code>{`cd web_client
npm install
npm run dev`}</code>
        </pre>
        <p className="text-gray-400">
          En Docker, le service <code>client_web</code> expose le site sur <code>8081</code>.
        </p>
      </section>
    </div>
  )
}

export default WebClient
