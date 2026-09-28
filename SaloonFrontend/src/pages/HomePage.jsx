import {useState, useEffect} from "react";
import {getTenants} from "../services/api.js";
import SalonCard from "../components/SalonCard.jsx";

function HomePage(){

    const [salons, setSalons] = useState([]);
    const [loading , setLoading] = useState(true);
    const [error , setError] = useState("");
    const [search , setSearch] = useState("");


    useEffect(() => {

        const fetchSalons = async () => {
        const response = await getTenants();
        setSalons(response.data);
    };
        fetchSalons();
    }, []);


    return (
        <div>
            <h1>HomePage</h1>

            <input
            type ="text"
            placeholder={"Search"}

            onChange ={(e) => setSearch(e.target.value)}
            />


            const filteredSalons = salons.filter(salon =>

            salon.address.toLowerCase().includes(search.toLowerCase()) ||
            salon.name.toLowerCase().includes(search.toLowerCase())

            );

            {filteredSalons.map(salon => (
                <SalonCard
                    key={salon.id}
                    salon={salon}
                />
            ))}
        </div>
    )
}