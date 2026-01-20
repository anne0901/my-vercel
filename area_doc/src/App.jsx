import React from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import GettingStarted from "./pages/GettingStarted"
import Architecture from "./pages/Architecture"
import Backend from "./pages/Backend"
import WebClient from "./pages/WebClient"
import MobileClient from "./pages/MobileClient"
import Api from "./pages/Api"
import Deployment from "./pages/Deployment"
import Contributing from "./pages/Contributing"
import Downloads from "./pages/Downloads"

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/getting-started" element={<GettingStarted />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/backend" element={<Backend />} />
          <Route path="/web-client" element={<WebClient />} />
          <Route path="/mobile-client" element={<MobileClient />} />
          <Route path="/api" element={<Api />} />
          <Route path="/deployment" element={<Deployment />} />
          <Route path="/contributing" element={<Contributing />} />
          <Route path="/downloads" element={<Downloads />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
