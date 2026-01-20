import React from "react"

const Contributing = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Contributing</h1>
        <p className="text-gray-400 text-lg">
          Guidelines pour contribuer au projet (services, actions, réactions, endpoints).
        </p>
      </div>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Ajouter un nouveau service</h2>
        <div className="text-gray-300 space-y-2">
          <div>1. Créer un module de service dans le backend</div>
          <div>2. Définir actions et réactions</div>
          <div>3. Exposer les endpoints nécessaires</div>
          <div>4. Mettre à jour le frontend pour utiliser le nouveau service</div>
        </div>
        <p className="text-gray-400">
          Référence: <code>HOWTOCONTRIBUTE.md</code>
        </p>
      </section>
    </div>
  )
}

export default Contributing
