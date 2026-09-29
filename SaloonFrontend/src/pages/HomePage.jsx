import {useState, useEffect} from "react";
import {getTenants} from "../services/api.js";
import SalonCard from "../components/SalonCard";

function HomePage(){

    const [salons, setSalons] = useState([]);
    const [loading , setLoading] = useState(true);
    const [error , setError] = useState("");
    const [search , setSearch] = useState("");


    useEffect(() => {

        const fetchSalons = async () => {
            try {
                const response = await getTenants();
                setSalons(response.data);
            } catch (err) {
                setError("Failed to load salons");
                console.error("Error fetching salons:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSalons();
    }, []);

    const filteredSalons = salons.filter(salon =>
        salon.address.toLowerCase().includes(search.toLowerCase()) ||
        salon.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <h1>HomePage</h1>

            <input
            type ="text"
            placeholder={"Search"}

            onChange ={(e) => setSearch(e.target.value)}
            />

            {loading && <p>Loading salons...</p>}
            {error && <p style={{color: 'red'}}>{error}</p>}

            {!loading && !error && filteredSalons.map(salon => (
                <SalonCard
                    key={salon.id}
                    salon={salon}
                />
            ))}
        </div>
    )
}

export default HomePage;