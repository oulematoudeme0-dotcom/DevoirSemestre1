function FilmCard({ film }) {
  return (
    <div className="card h-100 shadow-sm">

      <img
        src={film.image}
        className="card-img-top"
        alt={film.titre}
        style={{ height: '300px', objectFit: 'cover' }}
      />

      <div className="card-body">

        <h5 className="card-title">{film.titre}</h5>

        <p className="card-text">
          <strong>Réalisateur :</strong> {film.realisateur}
        </p>

        <p className="card-text">
          <strong>Année :</strong> {film.annee}
        </p>

        <p className="card-text">
          <strong>Genre :</strong> {film.genre}
        </p>

        <p className="card-text">
          <strong>Note :</strong> {film.note}/10
        </p>

      </div>
    </div>
  )
}

export default FilmCard