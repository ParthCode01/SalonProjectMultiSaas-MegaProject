import { useEffect, useState } from "react";
import { getMyBookings, cancelBooking } from "../services/api.js";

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
                setError("Failed to load bookings. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    const handleCancel = async (id) => {
        if (!window.confirm("Are you sure you want to cancel this booking?")) {
            return;
        }

        try {
            await cancelBooking(id);
            // Refresh bookings
            const response = await getMyBookings();
            setBookings(response.data);
        } catch (error) {
            setError("Failed to cancel booking. Please try again.");
            console.error("Error:", error);
        }
    };

    const formatDateTime = (dateTimeString) => {
        if (!dateTimeString) return "N/A";
        const date = new Date(dateTimeString);
        return date.toLocaleString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'CONFIRMED':
                return '#22c55e';
            case 'CANCELLED':
                return '#ef4444';
            case 'COMPLETED':
                return '#3b82f6';
            case 'PENDING':
            default:
                return '#f59e0b';
        }
    };

    const canCancel = (status) => {
        return status === 'PENDING' || status === 'CONFIRMED';
    };

    if (loading) {
        return (
            <div className="my-bookings-page">
                <h1>My Bookings</h1>
                <p className="loading-message">Loading bookings...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="my-bookings-page">
                <h1>My Bookings</h1>
                <p className="error-message">{error}</p>
            </div>
        );
    }

    return (
        <div className="my-bookings-page">
            <h1>My Bookings</h1>

            {bookings.length === 0 ? (
                <p className="empty-message">No bookings yet. Book your first appointment today!</p>
            ) : (
                <div className="bookings-grid">
                    {bookings.map(booking => (
                        <div key={booking.id} className="booking-card">
                            <h3>{booking.treatmentName || booking.treatment?.name}</h3>
                            <p>Stylist: {booking.stylistName || booking.stylist?.name}</p>
                            
                            <div className="booking-details">
                                <p><strong>Booking ID:</strong> {booking.id}</p>
                                <p>
                                    <strong>Status:</strong>{" "}
                                    <span style={{ color: getStatusColor(booking.status), fontWeight: 'bold' }}>
                                        {booking.status}
                                    </span>
                                </p>
                                <p><strong>Start:</strong> {formatDateTime(booking.startTime)}</p>
                                <p><strong>End:</strong> {formatDateTime(booking.endTime)}</p>
                            </div>

                            {canCancel(booking.status) && (
                                <button 
                                    onClick={() => handleCancel(booking.id)}
                                    className="cancel-button"
                                >
                                    Cancel Booking
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyBookings;