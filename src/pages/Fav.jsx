import "../css/Fav.css"
import { useMovieContext } from "../componets/MovieContext";
import MovieCard from "../componets/MovieCard";

function Fav(){
    const {favorites} = useMovieContext();

    if (favorites){
        return (
            <div>
                <h2 className="Fav">You Favorites</h2>
            <div className="home-grid">
                {favorites.map((movie) => (         
                    <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
            </div>
        
        )
    }
    return(
        <div>

        <h1>Hare Krishna
        </h1>
        <p>
            Add your Movies here
        </p>
        </div>
    )
}

export default Fav;