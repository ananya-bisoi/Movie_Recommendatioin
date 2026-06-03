import { useState } from 'react'

import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import SearchBar from '../components/SearchBar'
import MovieList from '../components/MovieList'
import Footer from '../components/Footer'
import Loader from '../components/Loader'

import API from '../api'

function Home() {

  const [movie, setMovie] = useState('')

  const [movies, setMovies] = useState([])

  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {

    if (!movie) return

    try {

      setLoading(true)

      const response = await API.get(`/recommend/${movie}`)

      const movieNames = response.data.movies
      const posters = response.data.posters

      const combined = movieNames.map((title, index) => ({
        title,
        poster: posters[index]
      }))

      setMovies(combined)

    }

    catch (error) {

      console.log(error)

    }

    finally {

      setLoading(false)

    }
  }

  return (

    <div className="bg-black min-h-screen text-white overflow-x-hidden">

      <Navbar />

      <div className="pt-16 sm:pt-20">
        <Hero />
      </div>

      <SearchBar
        movie={movie}
        setMovie={setMovie}
        handleSearch={handleSearch}
      />

      {
        loading ? (
          <Loader />
        ) : (
          <MovieList movies={movies} />
        )
      }

      <Footer />

    </div>

  )
}

export default Home