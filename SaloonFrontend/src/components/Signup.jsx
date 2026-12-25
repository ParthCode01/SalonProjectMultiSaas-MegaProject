import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { customerSignup, ownerSignup, getTenants } from "../services/api.js";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Signup() {

    const [signupType, setSignupType] = useState("customer");
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [contact, setContact] = useState("");
    const [tenantId, setTenantId] = useState("");
    
    const [tenantName, setTenantName] = useState("");
    const [tenantAddress, setTenantAddress] = useState("");

    const [tenants, setTenants] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (signupType === "customer") {
            const fetchTenants = async () => {
                try {
                    const response = await getTenants();
                    setTenants(response.data);
                } catch (error) {
                    setError("Failed to load salons.");
                }
            };
            fetchTenants();
        }
    }, [signupType]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            let response;
            
            if (signupType === "owner") {
                const ownerData = {
                    name,
                    email,
                    password,
                    contact,
                    tenantName,
                    tenantAddress
                };
                response = await ownerSignup(ownerData);
            } else {
                const customerData = {
                    name,
                    email,
                    password,
                    tenantId: Number(tenantId),
                    contact
                };
                response = await customerSignup(customerData);
            }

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
                "Failed to create account."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-form" onSubmit={handleSubmit}>

                <h2>Sign Up for SalonIQ</h2>

                <div className="signup-type-toggle">
                    <button
                        type="button"
                        className={signupType === "customer" ? "active" : ""}
                        onClick={() => setSignupType("customer")}
                    >
                        Customer
                    </button>
                    <button
                        type="button"
                        className={signupType === "owner" ? "active" : ""}
                        onClick={() => setSignupType("owner")}
                    >
                        Salon Owner
                    </button>
                </div>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Contact (10 digits)"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    required
                />

                {signupType === "customer" ? (
                    <select
                        value={tenantId}
                        onChange={(e) => setTenantId(e.target.value)}
                        required
                    >
                        <option value="">Select Salon</option>
                        {tenants.map((tenant) => (
                            <option key={tenant.id} value={tenant.id}>
                                {tenant.name}
                            </option>
                        ))}
                    </select>
                ) : (
                    <>
                        <input
                            type="text"
                            placeholder="Salon Name"
                            value={tenantName}
                            onChange={(e) => setTenantName(e.target.value)}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Salon Address"
                            value={tenantAddress}
                            onChange={(e) => setTenantAddress(e.target.value)}
                            required
                        />
                    </>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? "Creating Account..." : "Sign Up"}
                </button>

                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">{success}</p>}

                <p>
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>

            </form>
        </div>
    );
}

export default Signup;