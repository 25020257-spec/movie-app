import { NavLink, Link, useSearchParams } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext"
import { useFetch } from "../hooks/useFetch"
import { useState } from "react"
function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const { favorites } = useFavorites()
    const [searchParams] = useSearchParams();
    const isSearching = Boolean(searchParams.get("q"));
    const key = import.meta.env.VITE_TMDB_KEY;
    const url = `https://api.themoviedb.org/3/genre/movie/list?api_key=${key}`
    const genresList = useFetch(url)
    const genres = genresList?.data?.genres || []
    return (
        <header className="header">
            <div className="container">
                <NavLink to="/" className="logo">
                    🎬 Movie Explorer
                </NavLink>

                <nav className="nav">
                    <NavLink to="/" end className={({ isActive }) => (isActive && !isSearching ? "active" : "")}>
                        Trang chủ
                    </NavLink>
                    <div
                        className="dropdown-container"
                        onMouseEnter={() => setIsOpen(true)}
                        onMouseLeave={() => setIsOpen(false)}
                    >

                        <button
                            className={`dropdown-btn ${isOpen ? "active" : ""}`}
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            Thể Loại ▾
                        </button>
                        {isOpen && (
                            <div className="dropdown-menu">
                                {genres.map((genre) => (
                                    <Link
                                        key={genre.id}
                                        to={`/genre/${genre.id}/${encodeURIComponent(genre.name)}`}
                                        className="dropdown-item"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {genre.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                    <NavLink to="/favorites" end >
                        Trang yêu thích ({favorites.length})
                    </NavLink>
                </nav>
            </div>
        </header >
    );
}

export default Header;