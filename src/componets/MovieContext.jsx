import {createContext, useState, useContext, useEffect} from "react"
//making wrapper
const MovieContext = createContext() //creating local storage as global for accesomg from children

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {
    const [favorites, setFavorites] = useState([])
    //using local strorage

    useEffect( () => {
        const storedFavs = localStorage.getItem("favorites") //here we are reading favorites item

        if (storedFavs) setFavorites(JSON.parse(storedFavs)) //local storage can only store strings
    },[])
    useEffect( () =>{
        localStorage.setItem('favorites',JSON.stringify(favorites)) // we are updating only when favourites changed useEffect optimizes

    },[favorites])

    const addToFav = (movie) => {
        setFavorites(prev => [...prev, movie]) //adding value to array
    }
    const removeFromFav = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId ))
    }
    const isFav = (movieId) =>{
        return favorites.some(movie => movie.id === movieId)
    }
    const value = {
        favorites,
        addToFav,
        removeFromFav,
        isFav

    }
    return <MovieContext.Provider value={value}>
        {children}          
         {/* property (props) of parent wrapper can be used by chidren */}
    </MovieContext.Provider>
}