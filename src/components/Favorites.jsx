import axios from 'axios'
import React, { useEffect, useState } from 'react'
import favoritesStyle from "../styles/Favorites.module.css"

const Favorites = () => {
  
  const [favoriteMovie , setfavoriteMovie] = useState([])

  const [favoriteMovieId , setfavoriteMovieId] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites")

    return savedFavorites ? JSON.parse(savedFavorites) : [] 
  })

  useEffect(() => {
    async function getMovies() {
      try {
        const apiLink = await axios.get("https://api.tvmaze.com/shows")

        const movies = apiLink.data;

        const filteredMovies = movies.filter((movie) => (
          favoriteMovieId.includes(movie.id)
        ))

        setfavoriteMovie(filteredMovies)

      } catch (err) {

        console.log(err);
      }
    }

    getMovies()
  } , [favoriteMovieId])

  return (
    <div className={favoritesStyle.container}>
      {favoriteMovie.map((movie) => (
        <div key={movie.id} className={favoritesStyle.movieCard}>
          <img src={movie.image.original} alt={movie.name} />
          <h2>{movie.name}</h2>
          
        </div>
      ))}
    </div>
  )
}

export default Favorites