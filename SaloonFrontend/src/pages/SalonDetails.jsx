import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useContext } from "react";
import BookingForm from "../components/BookingForm";
import ServiceCard from "../components/ServiceCard";
import {
    getTenantById,
    getTreatmentsByTenantId,
    getStylistsByTenantId
} from "../services/api.js";
import { AuthContext } from "../context/AuthContext";

function SalonDetails() {

    const { id } = useParams();
    const { user } = useContext(AuthContext);

    const [salon, setSalon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [treatments, setTreatments] = useState([]);
    const [treatmentsError, setTreatmentsError] = useState("");
    const [treatmentsLoading, setTreatmentsLoading] = useState(true);

    const [stylists, setStylists] = useState([]);
    const [stylistsError, setStylistsError] = useState("");

    const [selectedService, setSelectedService] = useState(null);
    const [showBookingForm, setShowBookingForm] = useState(false);

    const isOwner = user?.role === "ROLE_OWNER";

    useEffect(() => {
        const fetchSalon = async () => {
            try {
                const response = await getTenantById(id);
                if (response.data) {
                    setSalon(response.data);
                } else {
                    setError("Salon not found");
                }
            } catch {
                setError("Failed to load salon.");
            } finally {
                setLoading(false);
            }
        };

        fetchSalon();
    }, [id]);

    useEffect(() => {
        const fetchTreatments = async () => {
            setTreatmentsLoading(true);
            try {
                const response = await getTreatmentsByTenantId(id);
                setTreatments(response.data);
            } catch {
                setTreatmentsError("Failed to load services.");
            } finally {
                setTreatmentsLoading(false);
            }
        };

        fetchTreatments();
    }, [id]);

    useEffect(() => {
        const fetchStylists = async () => {
            try {
                const response = await getStylistsByTenantId(id);
                setStylists(response.data);
            } catch {
                setStylistsError("Failed to load stylists.");
            }
        };
        fetchStylists();
    }, [id]);

    if (loading) {
        return <div className="salon-details"><p>Loading salon...</p></div>;
    }

    if (error) {
        return <div className="salon-details"><p className="error-message">{error}</p></div>;
    }

    if (!salon) {
        return <div className="salon-details"><p>Salon not found</p></div>;
    }

    return (
        <div className="salon-details">
            <h1>{salon.name}</h1>
            <p>{salon.address}</p>
            <p>{salon.contact}</p>

            <h2>Services</h2>

            {treatmentsLoading && <p>Loading services...</p>}
            {treatmentsError && <p className="error-message">{treatmentsError}</p>}

            {!treatmentsLoading && !treatmentsError && treatments.length === 0 && (
                <p className="empty-message">No services available for this salon.</p>
            )}

            {!treatmentsLoading && !treatmentsError && treatments.length > 0 && (
                <div className="services-grid">
                    {treatments.map(treatment => (
                        <ServiceCard
                            key={treatment.id}
                            service={treatment}
                            onSelect={(treatment) => {
                                setSelectedService(treatment);
                                setShowBookingForm(true);
                            }}
                        />
                    ))}
                </div>
            )}

            {selectedService && showBookingForm && (
                <BookingForm 
                    selectedService={selectedService} 
                    stylists={stylists}
                    isOwner={isOwner}
                    stylistsError={stylistsError}
                    onCancel={() => {
                        setShowBookingForm(false);
                        setSelectedService(null);
                    }}
                />
            )}
        </div>
    );
}

export default SalonDetails;