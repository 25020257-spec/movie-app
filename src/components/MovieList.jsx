import { Link, useLocation } from "react-router-dom"
import { useFavorites } from "../context/FavoritesContext"
function MovieList({ data, loading, error }) {

    if (loading) return <p className="state">Đang tải...</p>;
    if (error) return <p className="state error">Lỗi: {error}</p>;
    if (!data || data.length === 0) return <p className="state">Không có bộ phim nào</p>;
    const location = useLocation();
    const { toggleFavorite, isFavorite } = useFavorites();
    return (
        <div className="container">

            <div className="grid">
                {data.map((movie) => (
                    <Link to={`/movie/${movie.id}`} state={{ from: location.pathname + location.search }} className="card" key={movie.id}>
                        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                        <button
                            type="button"
                            className={`heart ${isFavorite(movie.id) ? "active" : ""}`}
                            onClick={(event) => {
                                event.preventDefault();
                                event.stopPropagation();
                                toggleFavorite(movie);
                            }}
                            aria-label={isFavorite(movie.id) ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
                        >
                            {isFavorite(movie.id) ? "♥" : "♡"}
                        </button>
                        <div className="card-body">
                            <h3 className="card-title">{movie.title}</h3>
                            <p className="card-meta">{movie.release_date}</p>
                            <span className="badge">⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "Chưa có"}</span>

                        </div>

                    </Link>
                ))}
            </div>
        </div >
    );
}

export default MovieList;