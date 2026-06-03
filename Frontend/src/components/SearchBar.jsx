function SearchBar({
  movie,
  setMovie,
  handleSearch,
}) {

  return (

    <div className="
      flex
      justify-center
      gap-3 sm:gap-4
      px-4
      py-6 sm:py-8 md:py-10
      flex-wrap
    ">

      <input
        type="text"
        placeholder="Search movie..."
        value={movie}
        onChange={(e) => setMovie(e.target.value)}
        className="
          w-full
          sm:w-[90%]
          md:w-[500px]
          px-4 sm:px-5
          py-2 sm:py-3
          rounded
          bg-gray-900
          border border-gray-700
          outline-none
          text-sm sm:text-base
        "
      />

      <button
        onClick={handleSearch}
        className="
          bg-red-600
          px-5 sm:px-6
          py-2 sm:py-3
          rounded
          hover:bg-red-700
          text-sm sm:text-base
          w-full sm:w-auto
        "
      >
        Search
      </button>

    </div>

  )
}

export default SearchBar