import React, { useEffect, useState } from "react";
import axios from "axios";
import axiosIntance from "../configs/axios.config";
import moviesStyle from "../styles/Movies.module.css";
import { ChevronRight, ChevronLeft, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";

const Movies = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    async function getImages() {
      const apiLink = await axiosIntance.get("/movies").then((res) => {
        setImages(res.data);
      });
    }

    getImages();
  }, []);

  const posters =
    images.length > 0 ? [images[images.length - 1], ...images, images[0]] : [];
  const [index, setIndex] = useState(1);
  const [transition, setTransition] = useState(true);

  const nextSlideHandler = () => {
    setIndex((prev) => prev + 1);
    setTransition(true);
  };

  const prevSlideHandler = () => {
    setIndex((prev) => prev - 1);
    setTransition(true);
  };

  const handleTransitionEnd = () => {
    if (index === posters.length - 1) {
      setTransition(false);
      setIndex(1);
    }

    if (index === 0) {
      setTransition(false);
      setIndex(images.length);
    }
  };

  const [movies, setMovies] = useState([]);
  const [count, setCount] = useState(20);
  const [movieError, setMovieError] = useState(null);
  const [movieLoading, setMovieLoading] = useState(true);

  useEffect(() => {
    async function getMovies() {
      try {
        const apiLink = await axios
          .get("https://api.tvmaze.com/shows")
          .then((res) => {
            setMovies(res.data);
          });
      } catch (error) {
        setMovieError("Failed to fetch movies");
      } finally {
        setTimeout(() => {
          setMovieLoading(false);
        }, 4000);
      }
    }

    getMovies();
  }, []);

  const loadMoreHandler = () => {
    setCount((prev) => prev + 20);
  };

  const [favorite, setFavorite] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites")

    return savedFavorites ? JSON.parse(savedFavorites) : []
  });

  const addFavoriteHandler = (movieId) => {
    setFavorite((prev) => {
      
      if (prev.includes(movieId)) {
        return prev.filter((id) => id !== movieId);
      }

      return [...prev, movieId];
    });
  };

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorite));    
  }, [favorite]);



  return (
    <div className={moviesStyle.container}>
      <div className={moviesStyle.sliderContainer}>
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`${moviesStyle.slider} 
        ${transition ? moviesStyle.transitionOn : moviesStyle.transitionOff}`}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {posters.map((poster, i) => (
            <div key={i} className={moviesStyle.imgTitle}>
              <img src={poster.image} alt={poster.name} />
              <div className={moviesStyle.titleBtn}>
                <h3>{poster.name}</h3>
                <button>Watch Now</button>
              </div>
            </div>
          ))}
        </div>
        <div onClick={nextSlideHandler} className={moviesStyle.nextBtn}>
          <ChevronRight size={40} />
        </div>

        <div onClick={prevSlideHandler} className={moviesStyle.prevBtn}>
          <ChevronLeft size={40} />
        </div>
      </div>

      <Link to="/favorites">
      <div className={moviesStyle.favorite}>
        <span>Favorites</span>
        <Heart color="#853953" fill="#853953" />
      </div>
      </Link>

      <div
        className={
          movieLoading ? moviesStyle.moviesLoading : moviesStyle.movieList
        }
      >
        {movieLoading ? (
          <Loading />
        ) : movieError ? (
          <h1 className="text-2xl text-center">{movieError}</h1>
        ) : (
          movies.slice(0, count).map((movie) => (
            <div className={moviesStyle.movieCard} key={movie.id}>
              <Link to={`/movie/${movie.id}`}>
                <img src={movie.image.original} alt={movie.name} />
                <h1>{movie.name}</h1>
              </Link>
              <h4>Rating : {movie.rating.average}</h4>
              <Heart
                onClick={() => addFavoriteHandler(movie.id)}
                color="#853953"
                fill={favorite.includes(movie.id) ? "#853953" : "none"}
              />
            </div>
          ))
        )}
        <button
          className={
            movieLoading ? "hidden" : "flex justify-center items-center"
          }
          onClick={loadMoreHandler}
        >
          Load More
        </button>
      </div>
    </div>
  );
};

export default Movies;
