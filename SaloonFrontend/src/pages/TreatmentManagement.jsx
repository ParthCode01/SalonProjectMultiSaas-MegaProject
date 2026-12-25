import { useEffect, useState } from "react";
import { getTreatments, createTreatment, updateTreatment, deleteTreatment } from "../services/api.js";

function TreatmentManagement() {
    const [treatments, setTreatments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    
    const [showForm, setShowForm] = useState(false);
    const [editingTreatment, setEditingTreatment] = useState(null);
    
    const [formData, setFormData] = useState({
        name: "",
        durationMinutes: "",
        price: "",
        description: ""
    });
    const [formError, setFormError] = useState("");
    const [formLoading, setFormLoading] = useState(false);

    useEffect(() => {
        fetchTreatments();
    }, []);

    const fetchTreatments = async () => {
        try {
            const response = await getTreatments();
            setTreatments(response.data);
        } catch (err) {
            setError("Failed to load treatments.");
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
            const treatmentData = {
                name: formData.name,
                durationMinutes: parseInt(formData.durationMinutes),
                price: parseFloat(formData.price),
                description: formData.description
            };

            if (editingTreatment) {
                await updateTreatment(editingTreatment.id, treatmentData);
            } else {
                await createTreatment(treatmentData);
            }

            setShowForm(false);
            setEditingTreatment(null);
            setFormData({ name: "", durationMinutes: "", price: "", description: "" });
            fetchTreatments();
        } catch (err) {
            setFormError(
                err.response?.data?.message || 
                "Failed to save treatment. Please check your inputs."
            );
        } finally {
            setFormLoading(false);
        }
    };

    const handleEdit = (treatment) => {
        setEditingTreatment(treatment);
        setFormData({
            name: treatment.name,
            durationMinutes: treatment.durationMinutes,
            price: treatment.price,
            description: treatment.description || ""
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this treatment?")) {
            return;
        }

        try {
            await deleteTreatment(id);
            fetchTreatments();
        } catch (err) {
            setError("Failed to delete treatment.");
            console.error("Error:", err);
        }
    };

    const handleCancelForm = () => {
        setShowForm(false);
        setEditingTreatment(null);
        setFormData({ name: "", durationMinutes: "", price: "", description: "" });
        setFormError("");
    };

    if (loading) {
        return (
            <div className="treatment-management">
                <h1>Treatment Management</h1>
                <p className="loading-message">Loading treatments...</p>
            </div>
        );
    }

    return (
        <div className="treatment-management">
            <h1>Treatment Management</h1>

            {error && <p className="error-message">{error}</p>}

            {!showForm && (
                <button 
                    className="primary-button"
                    onClick={() => setShowForm(true)}
                >
                    + Add New Treatment
                </button>
            )}

            {showForm && (
                <div className="form-container">
                    <h2>{editingTreatment ? "Edit Treatment" : "Add New Treatment"}</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Treatment Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Duration (minutes) *</label>
                            <input
                                type="number"
                                name="durationMinutes"
                                value={formData.durationMinutes}
                                onChange={handleInputChange}
                                min="1"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Price (₹) *</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleInputChange}
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows="3"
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
                                {formLoading ? "Saving..." : (editingTreatment ? "Update" : "Create")}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="treatments-list">
                <h2>All Treatments</h2>
                {treatments.length === 0 ? (
                    <p className="empty-message">No treatments found. Add your first treatment!</p>
                ) : (
                    <div className="treatments-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Duration</th>
                                    <th>Price</th>
                                    <th>Description</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {treatments.map(treatment => (
                                    <tr key={treatment.id}>
                                        <td>{treatment.name}</td>
                                        <td>{treatment.durationMinutes} min</td>
                                        <td>₹{treatment.price}</td>
                                        <td>{treatment.description || "-"}</td>
                                        <td>
                                            <button 
                                                onClick={() => handleEdit(treatment)}
                                                className="action-button edit"
                                            >
                                                Edit
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(treatment.id)}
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

export default TreatmentManagement;
