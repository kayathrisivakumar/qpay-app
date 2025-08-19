import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import QR from "./pages/QR";
import History from "./pages/History";
import Profile from "./pages/Profile";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/qr" element={<QR />} />
      <Route path="/history" element={<History />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default AppRoutes;
