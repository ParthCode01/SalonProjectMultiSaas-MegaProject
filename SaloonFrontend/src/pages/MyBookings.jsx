import { useEffect, useState } from "react";
import { getMyBookings } from "../services/api.js";

function MyBookings() {

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchBookings = async () => {
            try {
                const response = await getMyBookings();
                setBookings(response.data);
            } catch (error) {
                setError("Failed to load bookings.");
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();

    }, []);

    if (loading) {
        return <p>Loading bookings...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1>My Bookings</h1>

            {bookings.length === 0 ? (
                <p>No bookings yet.</p>
            ) : (
                bookings.map(booking => (
                    <div key={booking.id}>
                        <p>Booking ID: {booking.id}</p>
                        <p>Status: {booking.status}</p>
                        <p>Start: {booking.startTime}</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default MyBookings;