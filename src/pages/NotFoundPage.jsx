import { Link } from "react-router-dom";

function NotFoundPage() {
    return (
        <div className="state">
            <h2>404</h2>
            <p>Không tìm thấy trang.</p>
            <br />
            <Link to="/" className="btn">Về trang chủ</Link>
        </div>
    );
}

export default NotFoundPage;