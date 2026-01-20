import React from "react"

const MobileClient = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Mobile Client</h1>
        <p className="text-gray-400 text-lg">
          Application Flutter consommant l’API AREA (dossier <code>client_mobile/</code>).
        </p>
      </div>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Stack</h2>
        <div className="text-gray-300 space-y-2">
          <div>- Flutter</div>
          <div>- Dart</div>
        </div>
      </section>

      <section className="bg-dark-light border border-gray-700 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-primary">Lancement local</h2>
        <pre className="text-gray-300 text-sm overflow-x-auto">
          <code>{`cd client_mobile
flutter pub get
flutter run`}</code>
        </pre>
      </section>
    </div>
  )
}

export default MobileClient
