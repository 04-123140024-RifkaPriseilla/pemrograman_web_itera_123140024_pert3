import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Stats from './pages/Stats'

export default function App(){
  return (
    <div className="app">
      <header className="app-header">
        <h1>Aplikasi Buku Pribadi</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/stats">Stats</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/stats" element={<Stats/>} />
        </Routes>
      </main>
      <footer className="app-footer">Rifka Priseilla Br Silitonga</footer>
    </div>
  )
}
