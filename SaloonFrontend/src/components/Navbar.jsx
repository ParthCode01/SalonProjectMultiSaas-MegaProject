import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Navbar() {

    const { isAuthenticated, logout, user } = useContext(AuthContext);

    const isOwner = user?.role === "ROLE_OWNER";
    const isCustomer = user?.role === "ROLE_CUSTOMER";
    const isStylist = user?.role === "ROLE_STYLIST";

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                SalonIQ
            </Link>

            <div className="navbar-links">
                <Link to="/">Home</Link>

                {isAuthenticated ? (
                    <>
                        {isOwner && (
                            <>
                                <Link to="/owner-dashboard">Dashboard</Link>
                                <Link to="/treatments">Treatments</Link>
                                <Link to="/stylists">Stylists</Link>
                                <Link to="/bookings">Bookings</Link>
                            </>
                        )}
                        {isCustomer && (
                            <>
                                <Link to="/my-bookings">My Bookings</Link>
                            </>
                        )}
                        {isStylist && (
                            <>
                                <Link to="/my-bookings">My Bookings</Link>
                            </>
                        )}
                        <span className="user-info">({user?.email})</span>
                        <button onClick={logout} className="logout-button">
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
}
export default Navbar;
