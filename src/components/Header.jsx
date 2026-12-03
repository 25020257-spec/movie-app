import { NavLink } from "react-router-dom";

function Header() {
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
                </nav>
            </div>
        </header>
    );
}

export default Header;