function MovieCard({ title, poster }) {

  return (

    <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition duration-300 shadow-lg">

      <img
        src={
          poster ||
          "https://via.placeholder.com/300x450?text=No+Poster"
        }
        alt={title}
        className="
          w-full
          h-[250px] sm:h-[300px] md:h-[350px]
          object-cover
        "
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/300x450?text=No+Poster"
        }}
      />

      <div className="p-3 sm:p-4">

        <h2 className="text-base sm:text-lg font-semibold text-center">
          {title}
        </h2>

      </div>

    </div>

  )
}

export default MovieCard