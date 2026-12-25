import { useEffect, useState } from "react";
import { getMyTenantBookings, confirmBooking, completeBooking, cancelBooking } from "../services/api.js";

function BookingManagement() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState("ALL");

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await getMyTenantBookings();
            setBookings(response.data);
        } catch (err) {
            setError("Failed to load bookings.");
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleConfirm = async (id) => {
        if (!window.confirm("Confirm this booking?")) return;
        
        try {
            await confirmBooking(id);
            fetchBookings();
        } catch (err) {
            setError("Failed to confirm booking.");
            console.error("Error:", err);
        }
    };

    const handleComplete = async (id) => {
        if (!window.confirm("Mark this booking as completed?")) return;
        
        try {
            await completeBooking(id);
            fetchBookings();
        } catch (err) {
            setError("Failed to complete booking.");
            console.error("Error:", err);
        }
    };

    const handleCancel = async (id) => {
        if (!window.confirm("Cancel this booking?")) return;
        
        try {
            await cancelBooking(id);
            fetchBookings();
        } catch (err) {
            setError("Failed to cancel booking.");
            console.error("Error:", err);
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
            case 'CONFIRMED': return '#22c55e';
            case 'CANCELLED': return '#ef4444';
            case 'COMPLETED': return '#3b82f6';
            case 'PENDING': default: return '#f59e0b';
        }
    };

    const filteredBookings = filter === "ALL" 
        ? bookings 
        : bookings.filter(b => b.status === filter);

    if (loading) {
        return (
            <div className="booking-management">
                <h1>Booking Management</h1>
                <p className="loading-message">Loading bookings...</p>
            </div>
        );
    }

    return (
        <div className="booking-management">
            <h1>Booking Management</h1>

            {error && <p className="error-message">{error}</p>}

            <div className="filter-section">
                <label>Filter by Status:</label>
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="ALL">All</option>
                    <option value="PENDING">Pending</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>
            </div>

            {filteredBookings.length === 0 ? (
                <p className="empty-message">No bookings found.</p>
            ) : (
                <div className="bookings-table">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Treatment</th>
                                <th>Stylist</th>
                                <th>Status</th>
                                <th>Start Time</th>
                                <th>End Time</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBookings.map(booking => (
                                <tr key={booking.id}>
                                    <td>{booking.id}</td>
                                    <td>{booking.treatmentName}</td>
                                    <td>{booking.stylistName}</td>
                                    <td>
                                        <span 
                                            style={{ 
                                                color: getStatusColor(booking.status),
                                                fontWeight: 'bold',
                                                padding: '4px 8px',
                                                borderRadius: '4px',
                                                backgroundColor: getStatusColor(booking.status) + '20'
                                            }}
                                        >
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td>{formatDateTime(booking.startTime)}</td>
                                    <td>{formatDateTime(booking.endTime)}</td>
                                    <td>
                                        {booking.status === 'PENDING' && (
                                            <>
                                                <button 
                                                    onClick={() => handleConfirm(booking.id)}
                                                    className="action-button confirm"
                                                >
                                                    Confirm
                                                </button>
                                                <button 
                                                    onClick={() => handleCancel(booking.id)}
                                                    className="action-button cancel"
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                        {booking.status === 'CONFIRMED' && (
                                            <>
                                                <button 
                                                    onClick={() => handleComplete(booking.id)}
                                                    className="action-button complete"
                                                >
                                                    Complete
                                                </button>
                                                <button 
                                                    onClick={() => handleCancel(booking.id)}
                                                    className="action-button cancel"
                                                >
                                                    Cancel
                                                </button>
                                            </>
                                        )}
                                        {booking.status === 'COMPLETED' && (
                                            <span className="action-text">Completed</span>
                                        )}
                                        {booking.status === 'CANCELLED' && (
                                            <span className="action-text">Cancelled</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default BookingManagement;
