import { useEffect, useState } from "react";
import { getStylists, createStylist, updateStylist, deleteStylist } from "../services/api.js";

function StylistManagement() {
    const [stylists, setStylists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    
    const [showForm, setShowForm] = useState(false);
    const [editingStylist, setEditingStylist] = useState(null);
    
    const [formData, setFormData] = useState({
        name: "",
        contact: "",
        skills: "",
        workingStartTime: "",
        workingEndTime: ""
    });
    const [formError, setFormError] = useState("");
    const [formLoading, setFormLoading] = useState(false);

    useEffect(() => {
        fetchStylists();
    }, []);

    const fetchStylists = async () => {
        try {
            const response = await getStylists();
            setStylists(response.data);
        } catch (err) {
            setError("Failed to load stylists.");
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        setFormError("");

        try {
            const stylistData = {
                name: formData.name,
                contact: formData.contact,
                skills: formData.skills.split(",").map(s => s.trim()).filter(s => s),
                workingStartTime: formData.workingStartTime || null,
                workingEndTime: formData.workingEndTime || null
            };

            if (editingStylist) {
                await updateStylist(editingStylist.id, stylistData);
            } else {
                await createStylist(stylistData);
            }

            setShowForm(false);
            setEditingStylist(null);
            setFormData({ name: "", contact: "", skills: "", workingStartTime: "", workingEndTime: "" });
            fetchStylists();
        } catch (err) {
            setFormError(
                err.response?.data?.message || 
                "Failed to save stylist. Please check your inputs."
            );
        } finally {
            setFormLoading(false);
        }
    };

    const handleEdit = (stylist) => {
        setEditingStylist(stylist);
        setFormData({
            name: stylist.name,
            contact: stylist.contact,
            skills: stylist.skills ? stylist.skills.join(", ") : "",
            workingStartTime: stylist.workStartTime || "",
            workingEndTime: stylist.workEndTime || ""
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this stylist?")) {
            return;
        }

        try {
            await deleteStylist(id);
            fetchStylists();
        } catch (err) {
            setError("Failed to delete stylist.");
            console.error("Error:", err);
        }
    };

    const handleCancelForm = () => {
        setShowForm(false);
        setEditingStylist(null);
        setFormData({ name: "", contact: "", skills: "", workingStartTime: "", workingEndTime: "" });
        setFormError("");
    };

    if (loading) {
        return (
            <div className="stylist-management">
                <h1>Stylist Management</h1>
                <p className="loading-message">Loading stylists...</p>
            </div>
        );
    }

    return (
        <div className="stylist-management">
            <h1>Stylist Management</h1>

            {error && <p className="error-message">{error}</p>}

            {!showForm && (
                <button 
                    className="primary-button"
                    onClick={() => setShowForm(true)}
                >
                    + Add New Stylist
                </button>
            )}

            {showForm && (
                <div className="form-container">
                    <h2>{editingStylist ? "Edit Stylist" : "Add New Stylist"}</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Contact Number *</label>
                            <input
                                type="text"
                                name="contact"
                                value={formData.contact}
                                onChange={handleInputChange}
                                pattern="[0-9]{10}"
                                title="Please enter a valid 10-digit contact number"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Skills (comma-separated)</label>
                            <input
                                type="text"
                                name="skills"
                                value={formData.skills}
                                onChange={handleInputChange}
                                placeholder="e.g., Haircut, Coloring, Beard Trim"
                            />
                        </div>

                        <div className="form-group">
                            <label>Work Start Time</label>
                            <input
                                type="time"
                                name="workingStartTime"
                                value={formData.workingStartTime}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Work End Time</label>
                            <input
                                type="time"
                                name="workingEndTime"
                                value={formData.workingEndTime}
                                onChange={handleInputChange}
                            />
                        </div>

                        {formError && <p className="error-message">{formError}</p>}

                        <div className="form-buttons">
                            <button 
                                type="button" 
                                onClick={handleCancelForm}
                                className="secondary-button"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                disabled={formLoading}
                                className="primary-button"
                            >
                                {formLoading ? "Saving..." : (editingStylist ? "Update" : "Create")}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="stylists-list">
                <h2>All Stylists</h2>
                {stylists.length === 0 ? (
                    <p className="empty-message">No stylists found. Add your first stylist!</p>
                ) : (
                    <div className="stylists-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Contact</th>
                                    <th>Skills</th>
                                    <th>Work Hours</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stylists.map(stylist => (
                                    <tr key={stylist.id}>
                                        <td>{stylist.name}</td>
                                        <td>{stylist.contact}</td>
                                        <td>{stylist.skills && stylist.skills.length > 0 ? stylist.skills.join(", ") : "-"}</td>
                                        <td>
                                            {stylist.workStartTime && stylist.workEndTime 
                                                ? `${stylist.workStartTime} - ${stylist.workEndTime}`
                                                : "Not set"}
                                        </td>
                                        <td>
                                            <button 
                                                onClick={() => handleEdit(stylist)}
                                                className="action-button edit"
                                            >
                                                Edit
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(stylist.id)}
                                                className="action-button delete"
                                            >
                                                Delete
                                            </button>
                                        </td>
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

export default StylistManagement;
