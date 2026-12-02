import { useFetch } from "../hooks/useFetch"
import MovieList from "../components/MovieList"
function homePage() {
    const key = import.meta.env.VITE_TMDB_KEY;
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${key}`
    const fetchValue = useFetch(url)
    console.log(fetchValue.data)
    return (
        <MovieList data={fetchValue.data} error={fetchValue.error} loading={fetchValue.loading} ></MovieList>
    )

}
export default homePage