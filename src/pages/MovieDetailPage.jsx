import { Link, useParams, useLocation } from "react-router-dom";
import { useFetch } from "../hooks/useFetch.jsx";
import { useFavorites } from "../context/FavoritesContext"
const IMG = "https://image.tmdb.org/t/p";

function formatRuntime(minutes) {
    if (!minutes) return "Chưa có";
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

function MovieDetailPage() {
    const location = useLocation();
    const { toggleFavorite, isFavorite } = useFavorites();
    const { id } = useParams();
    const key = import.meta.env.VITE_TMDB_KEY;
    const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${key}`;

    const { data: movie, loading, error } = useFetch(url);

    if (loading) return <p className="state">Đang tải...</p>;
    if (error) return <p className="state error">Lỗi: {error}</p>;
    if (!movie) return <p className="state">Không tìm thấy phim</p>;

    const poster = movie.poster_path
        ? `${IMG}/w500${movie.poster_path}`
        : "/no-poster.png";
    const backdrop = movie.backdrop_path
        ? `${IMG}/w1280${movie.backdrop_path}`
        : null;
    return (
        <div className="container">
            <Link to={location.state?.from || "/"} className="btn btn-outline">← Quay lại</Link>

            {backdrop && <img className="detail-backdrop" src={backdrop} alt="" />}

            <div className="detail">
                <img className="detail-poster" src={poster} alt={movie.title} />
                <button type="button" className={`heart ${isFavorite(movie.id) ? "active" : ""}`} onClick={() => toggleFavorite(movie)}>
                    {isFavorite(movie.id) ? "♥" : "♡"}
                </button>
                <div className="detail-info">
                    <h1>{movie.title}</h1>
                    {movie.tagline && <p className="card-meta">{movie.tagline}</p>}

                    <p className="card-meta">
                        {movie.release_date || "Chưa có ngày"} · {formatRuntime(movie.runtime)}
                    </p>

                    <span className="badge">
                        ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "Chưa có"}
                    </span>

                    <ul className="genres">
                        {movie.genres?.map((g) => (
                            <li key={g.id} className="badge">{g.name}</li>
                        ))}
                    </ul>

                    <h3>Nội dung</h3>
                    <p>{movie.overview || "Chưa có mô tả."}</p>
                </div>
            </div>
        </div >
    );
}

export default MovieDetailPage;