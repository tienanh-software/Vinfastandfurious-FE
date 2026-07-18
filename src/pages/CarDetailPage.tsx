import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import CarDetail from "../components/CarDetail";
import Footer from "../components/Footer";

const CarDetailPage: React.FC = () => {
  // Lấy giá trị slug từ URL (ví dụ: "porsche-taycan-4s")
  const { slug } = useParams<{ slug: string }>();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Navbar />
      {/* Chỉ hiển thị chi tiết xe khi slug tồn tại */}
      {slug && <CarDetail slug={slug} />}
      <Footer />
    </div>
  );
};

export default CarDetailPage;
