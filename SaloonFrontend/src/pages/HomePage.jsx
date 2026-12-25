import { useState, useEffect } from "react";
import { getTenants } from "../services/api.js";
import SalonCard from "../components/SalonCard";

function HomePage() {

    const [salons, setSalons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchSalons = async () => {
            try {
                const response = await getTenants();
                setSalons(response.data);
            } catch (err) {
                setError("Failed to load salons. Please try again later.");
                console.error("Error fetching salons:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSalons();
    }, []);

    const filteredSalons = salons.filter(salon =>
        salon.address?.toLowerCase().includes(search.toLowerCase()) ||
        salon.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="home-page">
            <h1>Find Your Perfect Salon</h1>
            <p>Browse and book appointments at the best salons near you</p>

            <input
                type="text"
                className="search-input"
                placeholder="Search by salon name or address..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <p className="loading-message">Loading salons...</p>}

            {error && (
                <div className="error-container">
                    <p className="error-message">{error}</p>
                    <button onClick={() => window.location.reload()}>Retry</button>
                </div>
            )}

            {!loading && !error && salons.length === 0 && (
                <p className="empty-message">No salons available at the moment.</p>
            )}

            {!loading && !error && salons.length > 0 && filteredSalons.length === 0 && (
                <p className="empty-message">No salons match your search.</p>
            )}

            {!loading && !error && filteredSalons.length > 0 && (
                <div className="salon-grid">
                    {filteredSalons.map(salon => (
                        <SalonCard
                            key={salon.id}
                            salon={salon}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default HomePage;