
import "../css/MovieCard.css"
import {getPopularMovies, getSearchMovies } from "../services/api"

function MovieCard ({movie}){

    function onClickFav() {
        alert("Clicked")

    }

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`} alt={movie.title} />
                <div className="movie-overlay">
                    <button className="overlay-btn" onClick={onClickFav}> @ </button>
            </div>
        </div>
        <div className="movie-poster">
            <div className="movie-overlay">
             <h3 className="movie-overlay-title">{movie.title}</h3>
             <p className="movie-overlay-year">Lang: {movie.original_language.getCap}</p>
             <p className="movie-overlay-year">{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
        
        </div>
    )    
}

export default MovieCard;