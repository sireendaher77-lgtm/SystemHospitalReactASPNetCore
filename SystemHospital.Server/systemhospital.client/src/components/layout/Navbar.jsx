import { Link, useNavigate } from "react-router-dom";
import TokenService from "../../auth/TokenService";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {
        TokenService.removeToken();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-dark bg-primary px-4 shadow-sm">

            <Link to="/dashboard" className="navbar-brand fw-bold">
                 Hospital System
            </Link>

            <div className="d-flex align-items-center gap-2">

                <span className="text-white small d-none d-md-block">
                    Admin Panel
                </span>

                <button
                    className="btn btn-outline-light btn-sm"
                    onClick={() => navigate("/dashboard")}
                >
                    Dashboard
                </button>

                <button
                    className="btn btn-danger btn-sm"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;