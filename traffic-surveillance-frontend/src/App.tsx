import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import ImageDetection from "./pages/ImageDetection";
import VideoDetection from "./pages/VideoDetection";
import History from "./pages/History";
import VehicleLookup from "./pages/VehicleLookup";

import Layout from "./components/Layout";

function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Dashboard />} />

                <Route
                    path="/image"
                    element={<ImageDetection />}
                />

                <Route
                    path="/video"
                    element={<VideoDetection />}
                />

                <Route
                    path="/history"
                    element={<History />}
                />
                <Route path="/vehicle-lookup" element={<VehicleLookup />} />
            </Routes>
        </Layout>
    );
}

export default App;