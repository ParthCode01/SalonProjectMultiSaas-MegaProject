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

export const getMyTenantBookings = () => {
    return api.get("/api/bookings/tenant");
};

export const createBooking = (bookingData) => {
    return api.post("/api/bookings", bookingData);
};


export const login = (loginData) => {
    return api.post("/api/auth/login", loginData);
};

export const ownerSignup = (signupData) => {
    return api.post("/api/auth/signup", signupData);
};

export const customerSignup = (signupData) => {
    return api.post("/api/auth/customer-signup", signupData);
};

export const getStylists = () => {
    return api.get("/api/stylists");
};

export const getStylistsByTenantId = (tenantId) => {
    return api.get(`/api/stylists/tenant/${tenantId}`);
};

export const getDashboardStats = () => {
    return api.get("/api/bookings/dashboard/stats");
};

export const getTreatments = () => {
    return api.get("/api/treatments");
};

export const createTreatment = (treatmentData) => {
    return api.post("/api/treatments/create", treatmentData);
};

export const updateTreatment = (id, treatmentData) => {
    return api.put(`/api/treatments/${id}`, treatmentData);
};

export const deleteTreatment = (id) => {
    return api.delete(`/api/treatments/${id}`);
};

export const createStylist = (stylistData) => {
    return api.post("/api/stylists", stylistData);
};

export const updateStylist = (id, stylistData) => {
    return api.put(`/api/stylists/${id}`, stylistData);
};

export const deleteStylist = (id) => {
    return api.delete(`/api/stylists/${id}`);
};

export const confirmBooking = (id) => {
    return api.patch(`/api/bookings/${id}/confirm`);
};

export const completeBooking = (id) => {
    return api.patch(`/api/bookings/${id}/completed`);
};

export const cancelBooking = (id) => {
    return api.patch(`/api/bookings/${id}/cancel`);
};

export default api;