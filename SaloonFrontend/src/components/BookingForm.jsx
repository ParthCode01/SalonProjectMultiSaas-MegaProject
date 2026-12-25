import { useState } from "react";
import { createBooking } from "../services/api.js";

function BookingForm({ selectedService, stylists, isOwner, stylistsError, onCancel }) {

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

            setTimeout(() => {
                onCancel();
            }, 2000);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to create booking. Please check your inputs."
            );
        } finally {
            setLoading(false);
        }
    };

    const formatDateTimeForInput = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    };

    const minDateTime = formatDateTimeForInput(new Date());

    return (
        <div className="booking-form">
            <h3>Book {selectedService.name}</h3>
            <p>Price: ₹{selectedService.price} | Duration: {selectedService.durationMinutes} minutes</p>

            {success ? (
                <p className="success-message">{success}</p>
            ) : (
                <form onSubmit={handleSubmit}>
                    {stylists.length > 0 ? (
                        <>
                            <label>Select Stylist:</label>
                            <select
                                value={stylistId}
                                onChange={(e) => setStylistId(e.target.value)}
                                required
                            >
                                <option value="">Choose a stylist</option>
                                {stylists.map((stylist) => (
                                    <option key={stylist.id} value={stylist.id}>
                                        {stylist.name} {stylist.skills && `(${stylist.skills.join(', ')})`}
                                    </option>
                                ))}
                            </select>
                        </>
                    ) : stylistsError ? (
                        <p className="error-message">{stylistsError}</p>
                    ) : (
                        <>
                            <label>Stylist ID (ask salon for available stylists):</label>
                            <input
                                type="number"
                                placeholder="Enter stylist ID"
                                value={stylistId}
                                onChange={(e) => setStylistId(e.target.value)}
                                required
                            />
                        </>
                    )}

                    <label>Appointment Date & Time:</label>
                    <input
                        type="datetime-local"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        min={minDateTime}
                        required
                    />

                    <div className="booking-form-buttons">
                        <button type="button" onClick={onCancel}>
                            Cancel
                        </button>
                        <button type="submit" disabled={loading}>
                            {loading ? "Booking..." : "Confirm Booking"}
                        </button>
                    </div>

                    {error && <p className="error-message">{error}</p>}
                </form>
            )}
        </div>
    );
}

export default BookingForm;