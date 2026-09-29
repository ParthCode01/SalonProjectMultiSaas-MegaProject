import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar";
import SalonDetails from "./pages/SalonDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import MyBookings from "./pages/MyBookings";
import Login from "./components/Login";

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
                path = "/my-bookings"

                element = {
                    <ProtectedRoute>
                        <MyBookings />
                    </ProtectedRoute>
                }
                />

            </Routes>
        </>
    );
}

export default App;