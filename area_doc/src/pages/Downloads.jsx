import React from "react"

const Downloads = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Downloads</h1>
        <p className="text-gray-400 text-lg">
          Liens vers les documents présents dans le repo (références, PDF, documentation API).
        </p>
      </div>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-3">
        <h2 className="text-2xl font-bold text-primary">Fichiers utiles</h2>
        <div className="text-gray-300 space-y-2">
          <div>
            <code>README.md</code> (racine): présentation globale et commandes
          </div>
          <div>
            <code>API_DOCUMENTATION.md</code>: guide d’intégration frontend
          </div>
          <div>
            <code>Docs/</code>: études et PDFs
          </div>
          <div>
            <code>POST-MORTEM.md</code>
          </div>
        </div>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-3">
        <h2 className="text-2xl font-bold text-primary">Note</h2>
        <p className="text-gray-300">
          Cette page référence les fichiers du repo. Si tu veux les rendre téléchargeables directement
          depuis ce site, il faudra les copier dans <code>area_doc/public/</code>.
        </p>
      </section>
    </div>
  )
}

export default Downloads
