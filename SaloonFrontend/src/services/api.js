import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080"
});


// REQUEST INTERCEPTOR
api.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});


// RESPONSE INTERCEPTOR
api.interceptors.response.use(
    (response) => {
        return response;
    },

    (error) => {

        if (error.response?.status === 401) {
            window.dispatchEvent(new Event("unauthorized"));
        }

        return Promise.reject(error);
    }
);


export const getTenants = () => {
    return api.get("/api/tenants");
};

export const getTenantById = (id) => {
    return api.get(`/api/tenants/${id}`);
};

export const getTreatmentsByTenantId = (tenantId) => {
    return api.get(`/api/tenants/${tenantId}/treatments`);
};

export const getMyBookings = () => {
    return api.get("/api/bookings/my");
};

export const createBooking = (bookingData) => {
    return api.post("/api/bookings", bookingData);
};

export default api;