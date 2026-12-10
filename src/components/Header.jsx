import { NavLink, useSearchParams } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext"
function Header() {
    const { favorites } = useFavorites()
    const [searchParams] = useSearchParams();
    const isSearching = Boolean(searchParams.get("q"));
    console.log("URL query:", searchParams.toString(), "| q =", searchParams.get("q"), "| isSearching =", isSearching);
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
                    <NavLink to="/favorites" end >
                        Trang yêu thích ({favorites.length})
                    </NavLink>
                </nav>
            </div>
        </header >
    );
}

export default Header;