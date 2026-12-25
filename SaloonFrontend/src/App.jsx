import { Routes, Route } from "react-router-dom";
import Signup from "./components/Signup.jsx";
import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar";
import SalonDetails from "./pages/SalonDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import MyBookings from "./pages/MyBookings";
import Login from "./components/Login";
import OwnerDashboard from "./pages/OwnerDashboard";
import TreatmentManagement from "./pages/TreatmentManagement";
import StylistManagement from "./pages/StylistManagement";
import BookingManagement from "./pages/BookingManagement";

function App() {
    return (
        <>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<HomePage />}
                />

                <Route
                    path="/salon/:id"
                    element={<SalonDetails />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path ="/signup"
                    element={<Signup />}
                />

                <Route
                path = "/my-bookings"

                element = {
                    <ProtectedRoute>
                        <MyBookings />
                    </ProtectedRoute>
                }
                />

                <Route
                path = "/owner-dashboard"

                element = {
                    <ProtectedRoute>
                        <OwnerDashboard />
                    </ProtectedRoute>
                }
                />

                <Route
                path = "/treatments"

                element = {
                    <ProtectedRoute>
                        <TreatmentManagement />
                    </ProtectedRoute>
                }
                />

                <Route
                path = "/stylists"

                element = {
                    <ProtectedRoute>
                        <StylistManagement />
                    </ProtectedRoute>
                }
                />

                <Route
                path = "/bookings"

                element = {
                    <ProtectedRoute>
                        <BookingManagement />
                    </ProtectedRoute>
                }
                />

            </Routes>
        </>
    );
}

export default App;