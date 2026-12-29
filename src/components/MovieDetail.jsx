import axios from 'axios'
import React, { useState } from 'react'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Loading from './Loading'
import MovieStyle from "../styles/MovieDetail.module.css"
import { LigatureIcon } from 'lucide-react'

const MovieDetail = () => {

    const { id } = useParams()
    const [movie , setMovie] = useState()
    const [loading , setLoading] = useState(true)
    const [error , setError] = useState(null)

    useEffect(() => {
        async function getMovie() {
            try {
            const movieLink = await axios.get(`https://api.tvmaze.com/shows/${id}`).then((res) => {
            setMovie(res.data)
        })

        } catch (err) {
            setError("Failed to fetch data")

        } finally {
            setTimeout(() => {
                setLoading(false)
            }, 1000);
        }
        }

        getMovie()
    } , [])

    const removeHtmlTags = (html) => {
        return html?.replace(/<[^>]*>/g, "");
    };

  return (
    <div className={MovieStyle.container}>
        {loading ? (
            <Loading/>
        ) : error ? (
            <h1>{error}</h1>
        ) : (
            <div className={MovieStyle.movieCard}>
                <img src={movie.image.original} alt={movie.name} />

                <h1>{movie.name}</h1>

                <ul>
                    {movie.genres.map((genre , index) => (
                        <li key={index}>{genre}</li>
                    ))}
                </ul>

                <h3>Rating : {movie.rating.average}</h3>

                <p>{removeHtmlTags(movie.summary)}</p>
            </div>
        ) }
    </div>
  )
}

export default MovieDetail