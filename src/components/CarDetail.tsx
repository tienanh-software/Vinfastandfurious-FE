import React, { useState, useEffect } from "react";

interface CarDetailProps {
  slug: string;
}

const CarDetail: React.FC<CarDetailProps> = ({ slug }) => {
  const [car, setCar] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string }>({});
  const [activeImageUrl, setActiveImageUrl] = useState<string>("");

  useEffect(() => {
    const fetchCarDetail = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch(`http://localhost:9999/api/v2/slug/${slug}`);
        if (!response.ok) {
          throw new Error("Không thể kết nối dữ liệu dòng xe này.");
        }
        const data = await response.json();
        setCar(data);

        const defaultSelections: { [key: string]: string } = {};
        data.optionGroups.forEach((group: any) => {
          if (group.optionItems && group.optionItems.length > 0) {
            defaultSelections[group.id] = group.optionItems[0].id;
          }
        });
        setSelectedOptions(defaultSelections);

        const mainImg = data.images.find((img: any) => img.main) || data.images[0];
        setActiveImageUrl(mainImg ? mainImg.url : "");

      } catch (err: any) {
        console.error(err);
        setError(err.message || "Đã xảy ra sự cố kết nối Server.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCarDetail();
  }, [slug]);

  const getSelectedColorItem = () => {
    if (!car) return null;
    const colorGroup = car.optionGroups.find((g: any) => g.name === "Màu ngoại thất" || g.optionItems.some((i: any) => i.colorHex));
    if (!colorGroup) return null;
    const selectedColorId = selectedOptions[colorGroup.id];
    return colorGroup.optionItems.find((i: any) => i.id === selectedColorId);
  };

  const calculateConfiguredPrice = () => {
    if (!car) return 0;
    let price = car.basePrice;
    Object.entries(selectedOptions).forEach(([groupId, itemId]) => {
      const group = car.optionGroups.find((g: any) => g.id === groupId);
      if (group) {
        const item = group.optionItems.find((i: any) => i.id === itemId);
        if (item) {
          price += item.priceModifier;
        }
      }
    });
    return price;
  };

  const handleSelectOption = (groupId: string, optionItem: any) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [groupId]: optionItem.id
    }));

    if (optionItem.colorHex) {
      const matchedImage = car.images.find((img: any) => img.colorCode === optionItem.name);
      if (matchedImage) {
        setActiveImageUrl(matchedImage.url);
      }
    }
  };

  const handleThumbnailClick = (imageObj: any) => {
    setActiveImageUrl(imageObj.url);
    const colorGroup = car.optionGroups.find((g: any) => g.name === "Màu ngoại thất" || g.optionItems.some((i: any) => i.colorHex));
    if (colorGroup) {
      const matchedColorOption = colorGroup.optionItems.find((item: any) => item.name === imageObj.colorCode);
      if (matchedColorOption) {
        setSelectedOptions((prev) => ({
          ...prev,
          [colorGroup.id]: matchedColorOption.id
        }));
      }
    }
  };

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(value);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-slate-400 text-sm font-semibold">Đang tải cấu hình...</p>
        </div>
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center p-8 bg-slate-50 border border-slate-100 rounded-3xl max-w-sm">
          <p className="text-red-500 text-4xl">⚠️</p>
          <h3 className="font-black text-slate-800 text-lg mt-3">Lỗi tải dữ liệu</h3>
          <p className="text-xs text-slate-500 mt-1">{error}</p>
        </div>
      </div>
    );
  }

  const configuredPrice = calculateConfiguredPrice();
  const depositAmount = Math.round(configuredPrice * 0.1);
  const selectedColor = getSelectedColorItem();
  const watermarkText = car.name.split(" ").slice(-2).join(" ");

  return (
    /* THAY ĐỔI 1: Container cha sử dụng chiều cao tự nhiên min-h-screen thay vì khóa cứng h-screen */
    <div className="min-h-screen w-full bg-white pt-16 flex flex-col xl:flex-row font-sans">
      
      {/* THAY ĐỔI 2: Cột Trái (Showcase) sử dụng sticky định vị theo viewport của máy tính (xl:sticky xl:top-16 xl:h-[calc(100vh-4rem)]) */}
      <div className="w-full xl:w-[70%] bg-[#f8f9fa] xl:sticky xl:top-16 xl:h-[calc(100vh-4rem)] flex flex-col justify-between p-4 sm:p-6 overflow-hidden">
        
        {/* Chữ mờ Watermark phía sau xe */}
        <h1 className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12vw] sm:text-[10vw] font-black text-slate-200/40 tracking-widest select-none pointer-events-none z-0 uppercase whitespace-nowrap">
          {watermarkText}
        </h1>

        {/* Khung chứa ảnh xe & Dải Thumbnail */}
        <div className="flex flex-col xl:flex-row flex-grow items-center z-10 w-full my-auto overflow-hidden">
          
          {/* Ảnh xe chính */}
          <div className="flex-grow flex justify-center items-center py-2 max-h-[50vh] xl:max-h-[65vh] overflow-hidden order-1 xl:order-2 w-full">
            <img
              src={activeImageUrl}
              alt={car.name}
              className="w-full h-auto max-h-[45vh] xl:max-h-[60vh] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.12)] transition-all duration-500 transform hover:scale-101 filter saturate-105"
            />
          </div>

          {/* Dải Thumbnail bên trái ảnh xe */}
          <div className="flex flex-row xl:flex-col space-x-4 xl:space-x-0 xl:space-y-4 pr-0 xl:pr-6 border-b xl:border-b-0 xl:border-r border-slate-200/60 pb-3 xl:pb-0 my-auto order-2 xl:order-1 w-full xl:w-auto overflow-x-auto overflow-y-hidden xl:overflow-visible scrollbar-none snap-x">
            {car.images?.map((img: any) => {
              const isActive = img.url === activeImageUrl;
              return (
                <button
                  key={img.id}
                  onClick={() => handleThumbnailClick(img)}
                  className={`w-28 h-20 sm:w-32 sm:h-24 rounded-2xl bg-white p-2 border-2 transition-all flex items-center justify-center cursor-pointer overflow-hidden flex-shrink-0 snap-start ${
                    isActive 
                      ? "border-blue-600 scale-105 shadow-lg ring-2 ring-blue-100" 
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <img 
                    src={img.url} 
                    alt={img.colorCode} 
                    className="w-full h-full object-contain filter saturate-105 transform transition-transform duration-300 hover:scale-105" 
                  />
                </button>
              );
            })}
          </div>

        </div>

        {/* Cột thông số kỹ thuật chân trang */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 border-t border-slate-200/50 z-10 text-center max-w-4xl mx-auto w-full mt-2 xl:mt-0">
          <div>
            <span className="text-[10px] sm:text-xs text-slate-400 font-extrabold uppercase tracking-widest block">Vận tốc lên tới</span>
            <p className="text-lg sm:text-2xl font-black text-slate-900 mt-1">
              {slug.includes("porsche") ? "250 km/h" : slug.includes("bmw") ? "240 km/h" : "200 km/h"}
            </p>
          </div>
          <div>
            <span className="text-[10px] sm:text-xs text-slate-400 font-extrabold uppercase tracking-widest block">Quãng đường 1 sạc</span>
            <p className="text-lg sm:text-2xl font-black text-slate-900 mt-1">
              {slug.includes("porsche") ? "412 km" : slug.includes("bmw") ? "625 km" : "438 km"}
            </p>
          </div>
          <div>
            <span className="text-[10px] sm:text-xs text-slate-400 font-extrabold uppercase tracking-widest block">Công suất tối đa</span>
            <p className="text-lg sm:text-2xl font-black text-slate-900 mt-1">
              {slug.includes("porsche") ? "320 kW" : slug.includes("bmw") ? "400 kW" : "300 kW"}
            </p>
          </div>
        </div>

      </div>

      {/* THAY ĐỔI 3: Cột Phải (Configurator) loại bỏ hoàn toàn khóa cứng overflow-y-auto và chiều cao cố định h-full trên desktop */}
      <div className="w-full xl:w-[30%] bg-white border-l border-slate-100 p-6 sm:p-8 flex flex-col justify-between">
        
        <div className="space-y-6">
          
          {/* Thanh Tiến trình */}
          <div className="flex items-center justify-between bg-slate-50 p-1.5 rounded-xl border border-slate-200/60">
            <span className="flex-1 text-center bg-blue-600 text-white text-[11px] sm:text-xs font-black py-2.5 px-3 rounded-lg shadow-sm">
              Lựa chọn xe
            </span>
            <span className="w-6 text-center text-slate-300 text-xs font-bold">➔</span>
            <span className="flex-1 text-center text-slate-400 text-[11px] sm:text-xs font-black py-2.5">
              Thông tin
            </span>
            <span className="w-6 text-center text-slate-300 text-xs font-bold">➔</span>
            <span className="flex-1 text-center text-slate-400 text-[11px] sm:text-xs font-black py-2.5">
              Thanh toán
            </span>
          </div>

          {/* Tiêu đề & mô tả */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">Pure Electric Vehicle</span>
            <h1 className="text-3xl font-black text-slate-950 leading-none">{car.name}</h1>
            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{car.description}</p>
          </div>

          {/* CẤU HÌNH CÁC TÙY CHỌN */}
          <div className="space-y-6 pt-2">
            {car.optionGroups?.map((group: any) => {
              const isColorGroup = group.optionItems.some((item: any) => item.colorHex);
              const activeItemId = selectedOptions[group.id];

              return (
                <div key={group.id} className="space-y-3">
                  
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs sm:text-sm font-black text-slate-950 uppercase tracking-wide">{group.name}</span>
                    {isColorGroup && selectedColor && (
                      <span className="text-xs text-slate-400 font-semibold">{selectedColor.colorName}</span>
                    )}
                  </div>

                  {/* Chọn màu swatches */}
                  {isColorGroup ? (
                    <div className="flex flex-wrap gap-3">
                      {group.optionItems.map((item: any) => {
                        const isSelected = activeItemId === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => handleSelectOption(group.id, item)}
                            className={`w-10 h-10 rounded-xl border-2 transition-all cursor-pointer relative shadow-sm ${
                              isSelected ? "border-blue-600 scale-105 ring-2 ring-blue-50" : "border-slate-200 hover:scale-105"
                            }`}
                            style={{ backgroundColor: item.colorHex }}
                          />
                        );
                      })}
                    </div>
                  ) : (
                    /* Các option khác dạng danh sách */
                    <div className="space-y-2">
                      {group.optionItems.map((item: any) => {
                        const isSelected = activeItemId === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => handleSelectOption(group.id, item)}
                            className={`w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center cursor-pointer ${
                              isSelected
                                ? "border-blue-600 bg-blue-50/10 shadow-sm"
                                : "border-slate-200 hover:border-slate-300 bg-white"
                            }`}
                          >
                            <div>
                              <p className="font-extrabold text-xs text-slate-900">{item.name}</p>
                              <p className="text-[10px] text-slate-400 mt-0.5">Trang bị cao cấp chuẩn hãng</p>
                            </div>
                            <span className="text-xs font-bold text-slate-700 ml-3">
                              {item.priceModifier === 0 ? "Mặc định" : `+ ${formatPrice(item.priceModifier)}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* THÔNG TIN BẢNG GIÁ & NÚT TIẾP THEO (Tự cuộn theo cột bên phải) */}
        <div className="pt-4 border-t border-slate-100 mt-8 space-y-4">
          
          <div className="flex justify-between items-center">
            <span className="text-xs sm:text-sm font-extrabold text-slate-800">Giá xe</span>
            <span className="text-xl sm:text-2xl font-black text-slate-950">{formatPrice(configuredPrice)}</span>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-slate-100/50">
            <span className="text-xs sm:text-sm font-extrabold text-slate-800">Đặt cọc dự kiến (10%)</span>
            <span className="text-base sm:text-lg font-black text-blue-600">{formatPrice(depositAmount)}</span>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3.5 rounded-xl text-sm uppercase tracking-wider transition-all shadow-lg cursor-pointer hover:-translate-y-0.5">
            Tiếp theo
          </button>
        </div>

      </div>

    </div>
  );
};

export default CarDetail;