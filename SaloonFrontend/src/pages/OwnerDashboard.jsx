import { useEffect, useState } from "react";
import { getDashboardStats, getMyTenantBookings } from "../services/api.js";

function OwnerDashboard() {
    const [stats, setStats] = useState(null);
    const [recentBookings, setRecentBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [statsResponse, bookingsResponse] = await Promise.all([
                    getDashboardStats(),
                    getMyTenantBookings()
                ]);
                setStats(statsResponse.data);
                setRecentBookings(bookingsResponse.data.slice(0, 5)); // Show last 5 bookings
            } catch (err) {
                setError("Failed to load dashboard data.");
                console.error("Error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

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

    if (loading) {
        return (
            <div className="owner-dashboard">
                <h1>Owner Dashboard</h1>
                <p className="loading-message">Loading dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="owner-dashboard">
                <h1>Owner Dashboard</h1>
                <p className="error-message">{error}</p>
            </div>
        );
    }

    return (
        <div className="owner-dashboard">
            <h1>Owner Dashboard</h1>

            {/* Statistics Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Total Bookings</h3>
                    <p className="stat-value">{stats?.totalBookings || 0}</p>
                </div>
                <div className="stat-card pending">
                    <h3>Pending</h3>
                    <p className="stat-value">{stats?.pendingBookings || 0}</p>
                </div>
                <div className="stat-card confirmed">
                    <h3>Confirmed</h3>
                    <p className="stat-value">{stats?.confirmedBookings || 0}</p>
                </div>
                <div className="stat-card completed">
                    <h3>Completed</h3>
                    <p className="stat-value">{stats?.completedBookings || 0}</p>
                </div>
                <div className="stat-card cancelled">
                    <h3>Cancelled</h3>
                    <p className="stat-value">{stats?.cancelledBookings || 0}</p>
                </div>
                <div className="stat-card revenue">
                    <h3>Total Revenue</h3>
                    <p className="stat-value">₹{stats?.totalRevenue || 0}</p>
                </div>
                <div className="stat-card upcoming">
                    <h3>Upcoming Appointments</h3>
                    <p className="stat-value">{stats?.upcomingAppointments || 0}</p>
                </div>
            </div>

            {/* Recent Bookings */}
            <div className="recent-bookings-section">
                <h2>Recent Bookings</h2>
                {recentBookings.length === 0 ? (
                    <p className="empty-message">No recent bookings.</p>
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
                                </tr>
                            </thead>
                            <tbody>
                                {recentBookings.map(booking => (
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
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default OwnerDashboard;
