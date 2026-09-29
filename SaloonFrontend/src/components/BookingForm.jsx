import { useState } from "react";
import { createBooking } from "../services/api.js";

function BookingForm({ selectedService }) {

    const [stylistId, setStylistId] = useState("");
    const [startTime, setStartTime] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (event) => {

        event.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {

            const bookingData = {
                stylistId: Number(stylistId),
                treatmentId: selectedService.id,
                startTime
            };

            await createBooking(bookingData);

            setSuccess("Booking created successfully!");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to create booking."
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            <h3>Book {selectedService.name}</h3>

            <p>₹{selectedService.price}</p>

            <input
                type="text"
                placeholder="Stylist ID"
                value={stylistId}
                onChange={(e) => setStylistId(e.target.value)}
            />

            <input
                type="datetime-local"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
            />

            <button type="submit" disabled={loading}>
                {loading ? "Booking..." : "Confirm Booking"}
            </button>

            {error && <p>{error}</p>}
            {success && <p>{success}</p>}

        </form>
    );
}

export default BookingForm;