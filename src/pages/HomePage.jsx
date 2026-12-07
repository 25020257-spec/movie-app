import { useFetch } from "../hooks/useFetch"
import MovieList from "../components/MovieList"
import { useDebounce } from "../hooks/useDebounce"
import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
function homePage() {
    const key = import.meta.env.VITE_TMDB_KEY;
    //sửa địa chỉ sau dấu ?
    const [searchParams, setSearchParams] = useSearchParams();
    const q = searchParams.get("q") || "";
    const [text, setText] = useState(q)
    const debounceValue = useDebounce(text, 500)
    useEffect(() => {
        if (debounceValue === q) return;
        setSearchParams(debounceValue ? { q: debounceValue } : {}, { replace: true });
    }, [debounceValue]);
    const searchKey = encodeURIComponent(debounceValue.trim())
    const url = !searchKey ? `https://api.themoviedb.org/3/movie/popular?api_key=${key}` : `https://api.themoviedb.org/3/search/movie?query=${searchKey}&api_key=${key}`
    const fetchValue = useFetch(url)
    return (<>
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="🔍 Tìm kiếm tại đây"></input>
        <MovieList data={fetchValue.data} error={fetchValue.error} loading={fetchValue.loading} ></MovieList>
    </>
    )

}
export default homePage