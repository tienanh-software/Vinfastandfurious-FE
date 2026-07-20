import React, { useState } from "react";

const Navbar: React.FC = () => {
  // Trạng thái đóng/mở của menu trên mobile
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo (Đã thêm thẻ <a> để click quay về trang chủ) */}
          <div className="flex-shrink-0 flex items-center">
            <a 
              href="/" 
              className="text-xl font-black tracking-widest text-blue-600 hover:opacity-90 transition-opacity select-none"
            >
              VINFAST{" "}
              <span className="text-slate-500 font-normal">& FURIOUS</span>
            </a>
          </div>

          {/* Menu điều hướng (Chỉ hiển thị từ màn hình md trở lên) */}
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#intro" className="hover:text-blue-600 transition-colors">
              Giới thiệu
            </a>
            <a href="#cars" className="hover:text-blue-600 transition-colors">
              Ô tô điện
            </a>
            <a href="#service" className="hover:text-blue-600 transition-colors">
              Dịch vụ hậu mãi
            </a>
            <a href="#charging" className="hover:text-blue-600 transition-colors">
              Trạm sạc
            </a>
          </div>

          {/* Nút hành động (Chỉ hiển thị từ màn hình md trở lên) */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
              TÀI KHOẢN
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md text-xs font-bold tracking-wider uppercase transition-all shadow-md hover:shadow-lg">
              Đăng ký lái thử
            </button>
          </div>

          {/* Nút Hamburger (Chỉ hiển thị trên thiết bị di động dưới màn hình md) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-blue-600 focus:outline-none p-2"
              aria-label="Toggle Menu"
            >
              {/* Cấu trúc 3 thanh ngang tự động xoay thành dấu X khi mở */}
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span
                  className={`w-full h-[2px] bg-slate-700 rounded-full transition-all duration-300 origin-left ${
                    isOpen ? "rotate-45 translate-x-[2px] -translate-y-[1px]" : ""
                  }`}
                />
                <span
                  className={`w-full h-[2px] bg-slate-700 rounded-full transition-all duration-200 ${
                    isOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-full h-[2px] bg-slate-700 rounded-full transition-all duration-300 origin-left ${
                    isOpen ? "-rotate-45 translate-x-[2px] translate-y-[1px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Menu xổ xuống trên Mobile */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-slate-50 ${
          isOpen ? "max-h-[380px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-3 pb-6 space-y-4">
          <a
            href="#intro"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-600 hover:text-blue-600 py-1.5 transition-colors"
          >
            Giới thiệu
          </a>
          <a
            href="#cars"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-600 hover:text-blue-600 py-1.5 transition-colors"
          >
            Ô tô điện
          </a>
          <a
            href="#service"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-600 hover:text-blue-600 py-1.5 transition-colors"
          >
            Dịch vụ hậu mãi
          </a>
          <a
            href="#charging"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-600 hover:text-blue-600 py-1.5 transition-colors"
          >
            Trạm sạc
          </a>

          {/* Các nút hành động đưa vào trong menu mobile */}
          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
            <button className="w-full text-center text-sm font-semibold text-slate-600 hover:text-blue-600 py-2.5 rounded-md hover:bg-slate-50 transition-all">
              TÀI KHOẢN
            </button>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md text-xs font-bold tracking-wider uppercase transition-all shadow-md">
              Đăng ký lái thử
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;