import React, { useState, useEffect } from "react";
import type { CarProduct, CarColor } from "../types/car";
import { useNavigate } from "react-router-dom";

interface CarCardProps {
  car: any; // Sử dụng any hoặc cập nhật lại interface để nhận dữ liệu thô từ Backend
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  const navigate = useNavigate();
  const handleGoToDetail = () => {
    navigate(`/car/${car.slug}`);
  };

  // 1. Tự động chuyển đổi dữ liệu thô từ Backend thành cấu trúc màu sắc có chứa ảnh
  const getAvailableColors = (): CarColor[] => {
    // Nếu dữ liệu đã có sẵn availableColors thì dùng luôn
    if (car.availableColors && car.availableColors.length > 0) {
      return car.availableColors;
    }

    // Nếu là dữ liệu thô từ Backend (tìm nhóm option màu ngoại thất)
    const colorGroup = car.optionGroups?.find(
      (group: any) =>
        group.name === "Màu ngoại thất" ||
        group.optionItems?.some((item: any) => item.colorHex),
    );

    if (!colorGroup || !car.images) {
      return [];
    }

    return colorGroup.optionItems.map((item: any) => {
      const matchedImage =
        car.images.find((img: any) => img.colorCode === item.name) ||
        car.images.find((img: any) => img.main); // Dự phòng lấy ảnh chính nếu không khớp tên

      return {
        colorCode: item.id,
        colorName: item.name,
        colorHex: item.colorHex || "#CCCCCC",
        priceModifier: item.priceModifier || 0,
        imageUrl: matchedImage ? matchedImage.url : "",
      };
    });
  };

  const availableColors = getAvailableColors();

  // Quản lý trạng thái màu sắc đang được chọn (mặc định lấy màu đầu tiên tìm thấy)
  const [selectedColor, setSelectedColor] = useState<CarColor | null>(
    availableColors.length > 0 ? availableColors[0] : null,
  );
  const [currentPrice, setCurrentPrice] = useState<number>(car.basePrice);

  // Đồng bộ lại màu sắc mặc định nếu danh sách màu thay đổi
  useEffect(() => {
    if (availableColors.length > 0) {
      setSelectedColor(availableColors[0]);
    }
  }, [car]);

  // Cập nhật giá dựa trên màu sắc được chọn
  useEffect(() => {
    if (selectedColor) {
      setCurrentPrice(car.basePrice + selectedColor.priceModifier);
    } else {
      setCurrentPrice(car.basePrice);
    }
  }, [selectedColor, car.basePrice]);

  // Tính toán tổng số lượng tồn kho từ các biến thể (variants) của Backend
  const totalStock =
    car.availableStockCount !== undefined
      ? car.availableStockCount
      : car.variants?.reduce(
          (sum: number, v: any) => sum + (v.stock || 0),
          0,
        ) || 0;

  // Định dạng hiển thị tiền tệ
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group h-full">
      {/* 1. Phần Ảnh xe (Chiều cao lớn hơn, hiệu ứng zoom mượt) */}
      <div className="relative h-64 sm:h-72 bg-slate-50 flex items-center justify-center p-8 overflow-hidden">
        {/* Vệt sáng trang trí phía sau */}
        <div className="absolute w-52 h-52 bg-blue-400/10 rounded-full filter blur-3xl -z-10 group-hover:scale-125 transition-transform duration-500"></div>

        {selectedColor?.imageUrl ? (
          <img
            src={selectedColor.imageUrl}
            alt={`${car.name} - ${selectedColor.colorName}`}
            className="w-full h-full object-contain transform group-hover:scale-105 transition-all duration-500 drop-shadow-[0_15px_25px_rgba(0,0,0,0.12)]"
          />
        ) : (
          <div className="text-slate-300 text-sm">Không tìm thấy ảnh xe</div>
        )}

        {/* Tag trạng thái kho hàng */}
        {totalStock === 0 && (
          <span className="absolute top-5 left-5 bg-amber-100 text-amber-800 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
            Liên hệ đặt hàng
          </span>
        )}
      </div>

      {/* 2. Thông tin xe (Chữ to, rõ ràng) */}
      <div className="p-8 flex-grow flex flex-col justify-between space-y-6">
        <div className="space-y-3">
          {/* Tên xe */}
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
            {car.name}
          </h3>

          {/* Giá xe */}
          <p className="text-xl sm:text-2xl font-black text-blue-600">
            {formatPrice(currentPrice)}
          </p>

          {/* Mô tả ngắn */}
          <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed">
            {car.description}
          </p>
        </div>

        {/* 3. Phần tùy chọn màu sắc & thông số */}
        <div className="space-y-5 pt-4 border-t border-slate-100">
          {/* Chấm tròn đổi màu sắc */}
          {availableColors.length > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400 font-semibold">
                Màu sắc ngoại thất:
              </span>
              <div className="flex space-x-2.5">
                {availableColors.map((color) => (
                  <button
                    key={color.colorCode}
                    onClick={() => setSelectedColor(color)}
                    title={color.colorName}
                    className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                      selectedColor?.colorCode === color.colorCode
                        ? "border-blue-500 scale-110 shadow-md"
                        : "border-slate-200 hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.colorHex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Các tính năng Specs nổi bật */}
          {car.highlightSpecs && car.highlightSpecs.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {car.highlightSpecs.map((spec: string, index: number) => (
                <span
                  key={index}
                  className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-lg"
                >
                  {spec}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 4. Các nút hành động */}
      <div className="p-8 bg-slate-50 border-t border-slate-100 grid grid-cols-2 gap-4">
        <button
          onClick={handleGoToDetail}
          className="text-sm font-bold text-slate-700 hover:text-blue-600 text-center py-3.5 px-4 rounded-xl bg-white border border-slate-200 hover:border-blue-200 transition-all shadow-sm cursor-pointer"
        >
          Xem chi tiết
        </button>
        <button className="text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 text-center py-3.5 px-4 rounded-xl transition-all shadow-sm cursor-pointer">
          Đăng ký lái thử
        </button>
      </div>
    </div>
  );
};

export default CarCard;

// https://res.cloudinary.com/tienanh/image/upload/v1784093442/bmw-i7-xdrive60-pure-excellence/uokia94jnfjvvanmdndo.avif
// https://res.cloudinary.com/tienanh/image/upload/v1784093494/bmw-i7-xdrive60-pure-excellence/rshjyfucb0tjmxcp11ly.webp
