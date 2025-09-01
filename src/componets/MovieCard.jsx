
import "../css/MovieCard.css"
import {getPopularMovies, SearchMovies } from "../services/api"
import { useMovieContext } from "./MovieContext"

function MovieCard ({movie}){
    const {isFav, addToFav, removeFromFav} = useMovieContext() //grab all state from movie context

    const favorite = isFav(movie.id) // calling isFav and need to turn red when it is true 

    function onClickFav(e) {
        e.preventDefault()
        if (favorite) {
            removeFromFav(movie.id)
            alert("removed from favorites")
        }  
        else {
            addToFav(movie)
            alert("Added to favorites")
        }

    }

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`} alt={movie.title} />
                <div className="movie-overlay">
                    <button className={`overlay-btn ${favorite ? "active" : ""}`} onClick={onClickFav}> @ </button>
            </div>
        </div>
        <div className="movie-poster">
            <div className="movie-overlay">
             <h3 className="movie-overlay-title">{movie.title}</h3>
             <div className="movie-overlay">
                <p className="movie-overlay-year">
                Lang: {movie.original_language}<br>
                </br>
                Fame: {movie.popularity}<br></br>
                {movie.release_date?.split("-")[0]}
                </p>
             </div>
            </div>
        </div>
        
        </div>
    )    
}

export default MovieCard;