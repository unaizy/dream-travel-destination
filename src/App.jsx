import React from 'react'
import Header from './components/header.jsx'
import About from './components/about.jsx'
import Destinations from './components/destination.jsx'
import Goals from './components/goals.jsx'
import Footer from './components/footer.jsx'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="container">
        <About />
        <Destinations />
        <Goals />
      </main>
      <Footer />
    </div>
  )
}
