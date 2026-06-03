import MovieCard from './MovieCard'

function MovieList({ movies }) {

  return (

    <div className="
      grid
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-5
      gap-4 sm:gap-6 md:gap-8
      px-4 sm:px-6 md:px-10
      pb-12 sm:pb-16 md:pb-20
    ">

      {movies.map((movie, index) => (

        <MovieCard
          key={index}
          title={movie.title}
          poster={movie.poster}
        />

      ))}

    </div>

  )
}

export default MovieList