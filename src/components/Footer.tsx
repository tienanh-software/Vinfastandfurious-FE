import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm">
          © {new Date().getFullYear()} VINFAST & FURIOUS Project. Thiết kế dựa
          theo tiêu chuẩn hiện đại.
        </p>
        <div className="flex space-x-6 text-xs font-medium">
          <a href="#privacy" className="hover:text-white transition-colors">
            Chính sách bảo mật
          </a>
          <a href="#terms" className="hover:text-white transition-colors">
            Điều khoản dịch vụ
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Liên hệ
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
