function MovieList({ data, loading, error }) {

    if (loading) return <p className="state">Đang tải...</p>;
    if (error) return <p className="state error">Lỗi: {error}</p>;
    if (!data || data.results.length === 0) return <p className="state">Không tìm thấy sản phẩm</p>;

    return (
        <div className="container">

            <ul className="grid">
                {data.results.map((p) => (
                    <li key={p.id} className="card">
                        <img src={`https://image.tmdb.org/t/p/w500${p.poster_path}`} alt={p.title} />
                        <div className="card-body">
                            <h3 className="card-title">{p.title}</h3>

                            <p className="card-meta">{p.release_date}</p>
                            <span className="badge">⭐ {p.vote_average ? p.vote_average.toFixed(1) : "Chưa có"}</span>

                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default MovieList;