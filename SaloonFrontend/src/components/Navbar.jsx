import {useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Navbar() {

    const { isAuthenticated, logout } = useContext(AuthContext);

    return (
        <nav>
            <h2>SalonIQ</h2>

            <Link to="/">Home</Link>

            {isAuthenticated ? (
                <>
                    <Link to="/my-bookings">
                        My Bookings
                    </Link>

                    <button onClick={logout}>
                        Logout
                    </button>
                </>
            ) : (
                <Link to="/login">
                    Login
                </Link>
            )}
        </nav>
    );
}
export default Navbar;
