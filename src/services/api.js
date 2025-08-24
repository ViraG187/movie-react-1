const API_key = "ec1c4e0ef5a31af3ab8d5bd744d547df";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_key}`);
    const data = await response.json();
    return data.results;
}
export const getSearchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_key}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
}