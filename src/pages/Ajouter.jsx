import { useState } from 'react'

function Ajouter({ setFilms }) {

  const [titre, setTitre] = useState('')
  const [realisateur, setRealisateur] = useState('')
  const [annee, setAnnee] = useState('')
  const [genre, setGenre] = useState('')
  const [note, setNote] = useState('')
  const [image, setImage] = useState('')

  function ajouterFilm(e) {
    e.preventDefault()

    const nouveauFilm = {
      id: Date.now(),
      titre: titre,
      realisateur: realisateur,
      annee: Number(annee),
      genre: genre,
      note: Number(note),
      image: image
    }

    setFilms((anciensFilms) => [...anciensFilms, nouveauFilm])

    setTitre('')
    setRealisateur('')
    setAnnee('')
    setGenre('')
    setNote('')
    setImage('')
  }

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">Ajouter un film</h2>

      <form onSubmit={ajouterFilm} className="col-md-6 mx-auto">

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Titre du film"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          required
        />

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Réalisateur"
          value={realisateur}
          onChange={(e) => setRealisateur(e.target.value)}
          required
        />

        <input
          type="number"
          className="form-control mb-3"
          placeholder="Année"
          value={annee}
          onChange={(e) => setAnnee(e.target.value)}
          required
        />

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        />

        <input
          type="number"
          className="form-control mb-3"
          placeholder="Note sur 10"
          min="0"
          max="10"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          required
        />

        <input
          type="url"
          className="form-control mb-3"
          placeholder="URL de l'image"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />

        <button type="submit" className="btn btn-primary w-100">
          Ajouter le film
        </button>

      </form>

    </div>
  )
}

export default Ajouter