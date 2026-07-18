import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-xl font-black tracking-widest text-blue-600">
              VINFAST{" "}
              <span className="text-slate-500 font-normal">& FURIOUS</span>
            </span>
          </div>

          {/* Menu điều hướng */}
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#intro" className="hover:text-blue-600 transition-colors">
              Giới thiệu
            </a>
            <a href="#cars" className="hover:text-blue-600 transition-colors">
              Ô tô điện
            </a>
            <a
              href="#service"
              className="hover:text-blue-600 transition-colors"
            >
              Dịch vụ hậu mãi
            </a>
            <a
              href="#charging"
              className="hover:text-blue-600 transition-colors"
            >
              Trạm sạc
            </a>
          </div>

          {/* Nút hành động */}
          <div className="flex items-center space-x-4">
            <button className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
              TÀI KHOẢN
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md text-xs font-bold tracking-wider uppercase transition-all shadow-md hover:shadow-lg">
              Đăng ký lái thử
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
