import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import {Link} from "react-router-dom";

function Navbar() {

    const { isAuthenticated, logout } = useContext(AuthContext);

    return (
        <nav>
            <h2>SalonIQ</h2>

            <a href="/">Home</a>

            {isAuthenticated ? (
                <button onClick={logout}>Logout</button>
            ) : (
                <Link to="/login">Login</Link>
            )}
        </nav>
    );
}

export default Navbar;