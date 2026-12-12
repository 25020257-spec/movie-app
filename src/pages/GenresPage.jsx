import MovieList from "../components/MovieList"
import { useFetch } from "../hooks/useFetch"
import { useParams } from "react-router-dom";
import Pagination from "../components/Pagination.jsx";
import { useSearchParams } from "react-router-dom"
function GenresPage() {
    const { id } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const p = parseInt(searchParams.get("p"), 10) || 1;
    function setPage(newPage) {
        setSearchParams({ p: newPage })
    }
    const key = import.meta.env.VITE_TMDB_KEY;
    const url = `https://api.themoviedb.org/3/discover/movie?api_key=${key}&with_genres=${id}&page=${p}`
    const fetchValue = useFetch(url)

    return (
        <>
            <MovieList data={fetchValue.data?.results || []} error={fetchValue.error} loading={fetchValue.loading} ></MovieList>
            <Pagination page={p} totalPages={fetchValue.data?.total_pages || 10} onChange={setPage}  ></Pagination >
        </>

    )

}
export default GenresPage