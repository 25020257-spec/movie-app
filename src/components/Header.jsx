import { NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext"
function Header() {
    const { favorites } = useFavorites()
    return (
        <header className="header">
            <div className="container">
                <NavLink to="/" className="logo">
                    🎬 Movie Explorer
                </NavLink>

                <nav className="nav">
                    <NavLink to="/" end>
                        Trang chủ
                    </NavLink>
                    <NavLink to="/favorites" end>
                        Trang yêu thích ({favorites.length})
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}

export default Header;