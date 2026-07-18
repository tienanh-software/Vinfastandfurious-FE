import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import HomePage from "../pages/Home";
import CarDetailPage from "../pages/CarDetailPage";
const AppRoutes: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Trang chủ */}
        <Route path="/" element={<HomePage />} />

        {/* Trang chi tiết dòng xe dựa trên tham số :slug */}
        <Route path="/car/:slug" element={<CarDetailPage />} />

        {/* Chuyển hướng các đường dẫn không hợp lệ về Trang chủ */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;