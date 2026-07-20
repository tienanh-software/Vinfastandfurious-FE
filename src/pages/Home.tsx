import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import CarCard from "../components/CarCard";
import Footer from "../components/Footer";
import { fetchHomeCars } from "../services/carService";
import type { CarProduct } from "../types/car";

const HomePage: React.FC = () => {
  const [cars, setCars] = useState<CarProduct[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Gọi API tự động khi component được mount
  useEffect(() => {
    const getCarsData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchHomeCars();
        setCars(data);
      } catch (err) {
        console.error("Lỗi khi kết nối với Backend:", err);
        setError("Không thể kết nối tới máy chủ. Vui lòng kiểm tra lại Backend (Port 9999) nhé!");
      } finally {
        setIsLoading(false);
      }
    };

    getCarsData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Navbar />
      <HeroSection cars={cars} />

      {/* Danh sách xe điện */}
      <div id="cars" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-24">
        
        {/* Header danh sách */}
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            THẾ HỆ XE ĐIỆN THÔNG MINH
          </h2>
          <p className="max-w-3xl mx-auto text-slate-500 text-sm sm:text-base leading-relaxed">
            Khám phá các dòng xe ô tô điện hiện đại nhất, dẫn đầu xu thế, thân thiện với môi trường.
          </p>
        </div>

        {/* 1. TRẠNG THÁI ĐANG TẢI (Loading Skeletons lớn, mượt mà) */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-3xl p-8 border border-slate-100 space-y-6 animate-pulse">
                <div className="h-56 bg-slate-200 rounded-2xl w-full"></div>
                <div className="space-y-4">
                  <div className="h-5 bg-slate-200 rounded w-1/3"></div>
                  <div className="h-8 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-5 bg-slate-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. TRẠNG THÁI LỖI KẾT NỐI (Giao diện lỗi bo tròn, dễ nhìn) */}
        {error && !isLoading && (
          <div className="max-w-xl mx-auto text-center p-10 bg-red-50 rounded-3xl border border-red-100 space-y-4">
            <div className="text-red-500 text-5xl">⚠️</div>
            <h3 className="text-lg font-bold text-red-800">Lỗi nạp dữ liệu</h3>
            <p className="text-sm text-red-600 leading-relaxed">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-2 inline-flex items-center px-6 py-3 border border-transparent text-sm font-bold rounded-xl text-white bg-red-600 hover:bg-red-700 transition-colors cursor-pointer"
            >
              Thử tải lại trang
            </button>
          </div>
        )}

        {/* 3. TRẠNG THÁI HIỂN THỊ DỮ LIỆU THÀNH CÔNG */}
        {!isLoading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}

        {/* Nếu thành công nhưng danh sách trống */}
        {!isLoading && !error && cars.length === 0 && (
          <div className="text-center py-16 text-slate-400 text-base">
            Hiện không có chiếc xe nào khả dụng trong cơ sở dữ liệu.
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;