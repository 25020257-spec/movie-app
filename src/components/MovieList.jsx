import { Link, useLocation } from "react-router-dom"

function MovieList({ data, loading, error }) {

    if (loading) return <p className="state">Đang tải...</p>;
    if (error) return <p className="state error">Lỗi: {error}</p>;
    if (!data || data.results.length === 0) return <p className="state">Không tìm thấy bộ phim yêu cầu</p>;
    const location = useLocation();

    return (
        <div className="container">

            <div className="grid">
                {data.results.map((p) => (
                    <Link to={`/movie/${p.id}`} state={{ from: location.pathname + location.search }} className="card" key={p.id}>
                        <img src={`https://image.tmdb.org/t/p/w500${p.poster_path}`} alt={p.title} />
                        <div className="card-body">
                            <h3 className="card-title">{p.title}</h3>
                            <p className="card-meta">{p.release_date}</p>
                            <span className="badge">⭐ {p.vote_average ? p.vote_average.toFixed(1) : "Chưa có"}</span>

                        </div>

                    </Link>
                ))}
            </div>
        </div >
    );
}

export default MovieList;