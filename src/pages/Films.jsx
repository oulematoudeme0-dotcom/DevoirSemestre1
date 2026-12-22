import FilmCard from '../components/FilmCard'

function Films({ films }) {

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        Notre collection de films
      </h2>

      <div className="row">

        {films.map((film) => (
          <div className="col-md-4 col-lg-3 mb-4" key={film.id}>
            <FilmCard film={film} />
          </div>
        ))}

      </div>

    </div>
  )
}

export default Films