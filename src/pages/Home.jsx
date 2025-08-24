import MovieCard from "../componets/MovieCard";
import {useState, useEffect} from "react";
import "../css/Home.css"
import "../css/Searchbar.css"
import { getPopularMovies, getSearchMovies } from "../services/api.js";



function Home() {
    const [searchTerm, setSearchTerm] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {

            try{
                
                const popMovies = await getPopularMovies()
                setMovies(popMovies)
            }
            catch(err){
                console.log(err)
                setError("Loading not successful..!")
            }
            setLoading(false)
        }
        loadPopularMovies();

    },[] // since i have to render this 1st time only so i will not give any dependency by which useeffect will re-render it again on change associated with dependency
)
    // const movies = [
    //     {id: 1, title: "Inception", year: 2010},
    //     {id: 2, title: "Terminator", year: 2012},
    //     {id: 3, title: "stone", year: 2011},
    //     {id: 4, title: "Matrix", year: 1998},
    // ] //movies array with movie objects
    // This is a placeholder for the movies array, replace with actual data fetching logic

    const handleSearch = (e) => {
        e.preventDefault(); //stop page reload
        alert(searchTerm);
    }
    return (
        <div className="home">
            
            <form onSubmit={handleSearch} className="search-bar">
                <input 
                type="text" 
                placeholder="Search for a movie..."
                className="search-input"
                value={searchTerm}
                onChange={ (e) => setSearchTerm(e.target.value) }
                 />
                <button type="submit" className="search-btn">Search</button>
                
            </form>
            
            <div className="home-grid">
                {movies.map(movie_parameter => (
                    movie_parameter.title.toLowerCase().startsWith(searchTerm) &&
                    <MovieCard movie={movie_parameter} key={movie_parameter.id}/>
            ))}
            </div>
            

        </div>
    )
}

export default Home;