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
    const p = parseInt(searchParams.get("p"), 10) || 1;
    useEffect(() => {
        if (debounceValue === q) return;
        setSearchParams(debounceValue ? { q: debounceValue, p: 1 } : {});
    }, [debounceValue]);
    useEffect(() => setText(q), [q])
    function setPage(newPage) {
        if (debounceValue) {
            setSearchParams({ q: debounceValue, p: newPage })
        }
        else { setSearchParams({ p: newPage }) }
    }
    const searchKey = encodeURIComponent(debounceValue.trim())
    const url = !searchKey ? `https://api.themoviedb.org/3/movie/popular?api_key=${key}&page=${p}` : `https://api.themoviedb.org/3/search/movie?query=${searchKey}&page=${p}&api_key=${key}`
    const fetchValue = useFetch(url)
    return (<>
        <div className="search-bar">
            <input className="search-input" type="search" value={text} onChange={(event) => setText(event.target.value)} placeholder="🔍 Tìm kiếm tại đây"></input>
        </div>
        <MovieList data={fetchValue.data?.results || []} error={fetchValue.error} loading={fetchValue.loading} p={p} totalPages={Math.max(fetchValue.data?.total_pages || 1, p)} onChange={setPage} ></MovieList>
    </>
    )

}
export default homePage