import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import filmsData from './data/films'
import Navbar from './components/Navbar'
import Accueil from './pages/Accueil'
import Films from './pages/Films'
import Ajouter from './pages/Ajouter'
import Favoris from './pages/Favoris'

function App() {

  const [films, setFilms] = useState(filmsData)
  const [favoris, setFavoris] = useState([])

  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Accueil />} />

        <Route
          path="/films"
          element={<Films films={films} />}
        />

        <Route
          path="/ajouter"
          element={<Ajouter />}
        />

        <Route
          path="/favoris"
          element={<Favoris />}
        />

      </Routes>
    </div>
  )
}

export default App