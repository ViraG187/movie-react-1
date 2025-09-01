import MovieCard from "../componets/MovieCard";
import {useState, useEffect} from "react";
import "../css/Home.css"
import "../css/Searchbar.css"
import { getPopularMovies, SearchMovies } from "../services/api.js";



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
                setError("Check Internet connection Loading not successful..!")
            }
            setLoading(false)
        }
        loadPopularMovies();

    },[]
) 
    // since i have to render this 1st time only so i will not give any dependency by which useeffect will re-render it again on change associated with dependency
    // This is a placeholder for the movies array, replace with actual data fetching logic

    const handleSearch = async (e) => {
        e.preventDefault(); //stop page reload
        if(!searchTerm.trim()) { 
            const popMovies = await getPopularMovies();
            setMovies(popMovies);
            return;
        }
        try{
            const searchResult = await SearchMovies(searchTerm);
            setMovies(searchResult);

        }
        catch(error){
            console.log(error)
            setError("Error hit..")
        }
    }
    return (
        <div className="home">
            
            <form onSubmit={handleSearch} className="search-bar">
                <div className="search-input"> 
                <input 
                type="text" 
                placeholder="Search for a movie..."
                className="search-input-1"
                value={searchTerm}
                onChange={ (e) => setSearchTerm(e.target.value) }
                />
                <button type="submit" className="search-btn">Search</button>
                </div>
                
            </form>
            <div className="error">{error}</div>
            <div className="home-grid">
                {movies.map((movie) => (         
                    <MovieCard movie={movie} key={movie.id} />
            ))}
            </div>
        
        </div>
    )
}

export default Home;