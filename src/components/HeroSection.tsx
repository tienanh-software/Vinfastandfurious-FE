import React, { useState, useEffect, useRef } from "react";
import type { CarProduct, CarColor } from "../types/car";

interface HeroSectionProps {
  cars: CarProduct[];
}

// Bộ nhận diện thương hiệu và màu sắc động cao cấp
const getCarTheme = (carName: string) => {
  const name = carName.toLowerCase();

  if (name.includes("vinfast")) {
    return {
      bgGradient: "from-blue-50 via-white to-blue-100/40",
      accentText: "text-blue-600",
      accentBg: "bg-blue-600",
      accentHoverBg: "hover:bg-blue-700",
      badgeBg: "bg-blue-100 text-blue-800",
      glow: "bg-blue-400/20",
      brandLabel: "VinFast"
    };
  }
  if (name.includes("porsche")) {
    return {
      bgGradient: "from-rose-50 via-white to-purple-100/40",
      accentText: "text-rose-600",
      accentBg: "bg-rose-600",
      accentHoverBg: "hover:bg-rose-700",
      badgeBg: "bg-rose-100 text-rose-800",
      glow: "bg-rose-400/20",
      brandLabel: "Porsche"
    };
  }
  if (name.includes("bmw")) {
    return {
      bgGradient: "from-slate-200/60 via-white to-zinc-200/50",
      accentText: "text-slate-900",
      accentBg: "bg-slate-900",
      accentHoverBg: "hover:bg-black",
      badgeBg: "bg-slate-200 text-slate-800",
      glow: "bg-slate-400/20",
      brandLabel: "BMW"
    };
  }
  if (name.includes("tesla")) {
    return {
      bgGradient: "from-red-50 via-white to-slate-100",
      accentText: "text-red-600",
      accentBg: "bg-red-600",
      accentHoverBg: "hover:bg-red-700",
      badgeBg: "bg-red-100 text-red-800",
      glow: "bg-red-400/20",
      brandLabel: "Tesla"
    };
  }

  return {
    bgGradient: "from-indigo-50 via-white to-slate-100",
    accentText: "text-indigo-600",
    accentBg: "bg-indigo-600",
    accentHoverBg: "hover:bg-indigo-700",
    badgeBg: "bg-indigo-100 text-indigo-800",
    glow: "bg-indigo-400/20",
    brandLabel: "EV Showcase"
  };
};

const HeroSection: React.FC<HeroSectionProps> = ({ cars }) => {
  const spotlightCars = cars.slice(0, 3);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedColor, setSelectedColor] = useState<any>(null);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  
  const autoPlayTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (spotlightCars.length > 0 && spotlightCars[activeIndex]) {
      const colors = spotlightCars[activeIndex].availableColors;
      if (colors && colors.length > 0) {
        setSelectedColor(colors[0]);
      }
    }
  }, [activeIndex, cars]);

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayTimer.current = setInterval(() => {
      handleNextSlide();
    }, 8000); 
  };

  const stopAutoPlay = () => {
    if (autoPlayTimer.current) {
      clearInterval(autoPlayTimer.current);
    }
  };

  useEffect(() => {
    if (spotlightCars.length > 0) {
      startAutoPlay();
    }
    return () => stopAutoPlay();
  }, [activeIndex, cars]);

  if (spotlightCars.length === 0) {
    return (
      <div className="pt-16 bg-slate-50 min-h-[70vh] flex items-center justify-center">
        <div className="animate-pulse space-y-4 text-center">
          <div className="h-8 bg-slate-200 rounded w-48 mx-auto"></div>
          <div className="h-4 bg-slate-200 rounded w-64 mx-auto"></div>
        </div>
      </div>
    );
  }

  const currentCar = spotlightCars[activeIndex];
  const theme = getCarTheme(currentCar.name);

  // Hàm lùi Slide (Thủ công)
  const handlePrevSlide = () => {
    stopAutoPlay();
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev - 1 + spotlightCars.length) % spotlightCars.length);
      setIsTransitioning(false);
      startAutoPlay();
    }, 350);
  };

  // Hàm tiến Slide (Tự động)
  const handleNextSlide = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % spotlightCars.length);
      setIsTransitioning(false);
    }, 350);
  };

  // Hàm tiến Slide (Thủ công)
  const handleManualNextSlide = () => {
    stopAutoPlay();
    setIsTransitioning(true);
    setTimeout(() => {
      handleNextSlide();
      startAutoPlay();
    }, 350);
  };

  const handleColorSelect = (color: any) => {
    stopAutoPlay();
    setSelectedColor(color);
    startAutoPlay();
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(value);
  };

  return (
    <div className={`relative pt-16 pb-12 overflow-hidden bg-gradient-to-br ${theme.bgGradient} min-h-[92vh] flex items-center transition-all duration-1000`}>
      
      {/* Họa tiết lưới trang trí mờ phía sau */}
      <div className="absolute top-0 right-0 -z-10 w-2/3 h-full opacity-20 bg-[radial-gradient(#3b82f6_1.5px,transparent_1px)] [background-size:24px_24px]"></div>

      {/* NÚT LÙI SLIDE TRÁI (Ẩn trên điện thoại - Chỉ hiện từ màn hình sm trở lên) */}
      <button
        onClick={handlePrevSlide}
        className="hidden sm:flex absolute left-3 md:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-10 lg:w-14 lg:h-14 rounded-full bg-white/30 hover:bg-white/70 border border-white/30 backdrop-blur-md shadow-md hover:scale-105 active:scale-95 transition-all items-center justify-center cursor-pointer group"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5 text-slate-800 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* NÚT TIẾN SLIDE PHẢI (Ẩn trên điện thoại - Chỉ hiện từ màn hình sm trở lên) */}
      <button
        onClick={handleManualNextSlide}
        className="hidden sm:flex absolute right-3 md:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-10 lg:w-14 lg:h-14 rounded-full bg-white/30 hover:bg-white/70 border border-white/30 backdrop-blur-md shadow-md hover:scale-105 active:scale-95 transition-all items-center justify-center cursor-pointer group"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5 text-slate-800 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Đã sửa độ rộng padding của container: px-6 trên điện thoại và px-16 trên desktop */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 w-full">
        
        {/* Grid layout hỗ trợ sắp xếp thứ tự hiển thị bằng order-x */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* CỘT HÌNH ẢNH XE KHỔNG LỒ (Lên đầu tiên trên Mobile: order-1) */}
          <div className="relative lg:col-span-7 flex justify-center items-center w-full min-h-[220px] sm:min-h-[400px] lg:min-h-[580px] xl:min-h-[660px] order-1 lg:order-2">
            
            {/* Vệt phát quang lớn */}
            <div className={`absolute w-56 h-56 sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px] ${theme.glow} rounded-full filter blur-3xl -z-10 transition-all duration-1000`}></div>
            
            {/* Ảnh xe chính (Giới hạn max-h-[30vh] vừa vặn trên Mobile) */}
            <div className={`w-full max-w-sm sm:max-w-2xl md:max-w-3xl xl:max-w-4xl transform transition-all duration-700 ${isTransitioning ? "opacity-0 scale-95 translate-x-8" : "opacity-100 scale-100 translate-x-0"}`}>
              <img
                src={selectedColor?.imageUrl || currentCar.heroImageUrl}
                alt={currentCar.name}
                className="w-full h-auto max-h-[30vh] sm:max-h-[40vh] lg:max-h-[66vh] object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.12)] filter saturate-105 transform hover:scale-[1.01] transition-transform duration-500"
              />
            </div>
          </div>

          {/* CỘT NỘI DUNG CHỮ (Nằm dưới trên Mobile: order-2) */}
          <div className={`space-y-5 sm:space-y-6 text-left lg:col-span-5 order-2 lg:order-1 transition-all duration-300 transform ${isTransitioning ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"}`}>
            
            {/* Nhãn chương trình */}
            <span className={`inline-block ${theme.badgeBg} text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm`}>
              {theme.brandLabel === "VinFast" ? "Ưu đãi đặc quyền" : theme.brandLabel === "Porsche" ? "Tuyệt tác tốc độ" : "Biểu tượng sang trọng"}
            </span>

            {/* Tên dòng xe vừa vặn */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tight text-slate-950 leading-[1.1] uppercase">
              {currentCar.name}
            </h1>

            {/* Giá xe */}
            <div className="space-y-0.5">
              <span className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-widest block">Giá khởi điểm từ</span>
              <p className={`text-xl sm:text-3xl font-black ${theme.accentText}`}>
                {formatCurrency(currentCar.basePrice)}
              </p>
            </div>

            {/* Đoạn mô tả xe */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-xl leading-relaxed line-clamp-3">
              {currentCar.description}
            </p>

            {/* BỘ CHỌN MÀU SƠN TRỰC TIẾP */}
            {currentCar.availableColors && currentCar.availableColors.length > 0 && (
              <div className="space-y-2.5 pt-1">
                <div className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Màu ngoại thất: <span className="text-slate-800 normal-case font-bold ml-1">{selectedColor?.colorName}</span>
                </div>
                <div className="flex space-x-2.5">
                  {currentCar.availableColors.map((color: CarColor) => (
                    <button
                      key={color.colorCode}
                      onClick={() => handleColorSelect(color)}
                      title={color.colorName}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 transition-all cursor-pointer shadow-md ${
                        selectedColor?.colorCode === color.colorCode
                          ? "border-blue-500 scale-110 ring-2 ring-blue-100"
                          : "border-slate-200 hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.colorHex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* HỆ THỐNG NÚT BẤM CTA KÍCH THƯỚC LỚN (Đồng bộ w-full sang sm:w-auto) */}
            <div className="flex flex-col sm:flex-row gap-3 pt-3 w-full">
              <button className={`w-full sm:w-auto text-center ${theme.accentBg} ${theme.accentHoverBg} text-white px-10 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition-all shadow-lg hover:-translate-y-0.5 cursor-pointer`}>
                Cấu hình & Đặt xe
              </button>
              <button className="w-full sm:w-auto text-center border border-slate-300 hover:border-slate-400 bg-white/60 text-slate-700 px-10 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition-all hover:bg-white cursor-pointer">
                Đăng ký lái thử
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default HeroSection;