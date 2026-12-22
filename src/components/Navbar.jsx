import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          CINÉMA
        </Link>

        <div className="navbar-nav ms-auto">
          <Link className="nav-link" to="/">Accueil</Link>
          <Link className="nav-link" to="/films">Films</Link>
          <Link className="nav-link" to="/ajouter">Ajouter</Link>
          <Link className="nav-link" to="/favoris">Favoris</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar