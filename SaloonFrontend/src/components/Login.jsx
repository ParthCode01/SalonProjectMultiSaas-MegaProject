import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as apiLogin } from "../services/api.js";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await apiLogin({ email, password });
            
            const userData = {
                email: response.data.email,
                role: response.data.role,
                tenantId: response.data.tenantId
            };
            
            login(response.data.token, userData);

            // Role-based redirect
            if (userData.role === "ROLE_OWNER") {
                navigate("/owner-dashboard");
            } else if (userData.role === "ROLE_STYLIST") {
                navigate("/my-bookings");
            } else {
                navigate("/");
            }

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed. Please check your credentials."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-page">
            <form className="auth-form" onSubmit={handleSubmit}>

                <h2>SalonIQ Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

                {error && <p className="error-message">{error}</p>}

                <p>
                    Don't have an account?{" "}
                    <Link to="/signup">Sign up</Link>
                </p>

            </form>
        </div>
    );
}

export default Login;