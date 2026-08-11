import React, { useState } from 'react';
import { HelpCircle, AlertTriangle, Wrench, CheckCircle2, ShieldAlert, Cpu, Power, Zap, ExternalLink } from 'lucide-react';

interface UserManualViewProps {
  lang: 'vi' | 'en';
  setActiveTab: (tab: string) => void;
}

export const UserManualView: React.FC<UserManualViewProps> = ({ lang, setActiveTab }) => {
  const [activeFaq, setActiveAccordion] = useState<number | null>(0);

  const softwareSteps = [
    { step: 1, title: 'BƯỚC 1: Khởi Động Phần Mềm', desc: 'Mở ứng dụng AI SMART CONTROL. Màn hình tự động nạp mô hình AI YOLOv10.' },
    { step: 2, title: 'BƯỚC 2: Chọn Cổng COM Kết Nối', desc: 'Chọn đúng cổng Serial (ví dụ: COM3 hoặc COM4) của mạch Arduino UNO cắm trên máy tính.' },
    { step: 3, title: 'BƯỚC 3: Nhấp Nút "Kết Nối"', desc: 'Nhấn nút [KẾT NỐI] để kích hoạt luồng truyền tín hiệu Serial USB 115200 baud.' },
    { step: 4, title: 'BƯỚC 4: Kích Hoạt Kênh Điều Khiển', desc: 'Bật công tắc KÍCH HOẠT trên Kênh 1 - 4 mà bạn muốn điều khiển ngoại vi.' },
    { step: 5, title: 'BƯỚC 5: Chọn Đối Tượng & Góc Servo', desc: 'Chọn đối tượng nhận diện trong 80 lớp YOLO (người, chai, xe...), đặt Ngưỡng số lượng và Góc Servo (0 - 180°).' },
  ];

  const hardwareSteps = [
    { step: 1, title: 'Gắn Servo SG92R vào mạch PCA9685', desc: 'Cắm chân Servo vào vị trí kênh 1 - 16 trên mạch PCA9685 (Đúng màu: Đen/Nâu = GND, Đỏ = VCC, Vàng/Cam = Signal).' },
    { step: 2, title: 'Cấp Nguồn Adapter 12V 2A', desc: 'Gắn bộ nguồn Adapter 12V 2A vào giắc nguồn DC của mạch AI CONTROL để cấp điện ổn định cho dàn Servo.' },
    { step: 3, title: 'Cắm Cáp USB Kết Nối Máy Tính', desc: 'Cắm cổng USB từ Arduino UNO sang cổng USB của Laptop / Máy tính chạy phần mềm AI SMART.' },
  ];

  const troubleshootList = [
    {
      issue: '1. Không kết nối được cổng COM',
      fix: 'Kiểm tra cáp USB cắm chặt chưa, kiểm tra Driver CH340 / FTDI trong Device Manager của Windows.',
    },
    {
      issue: '2. Không hiển thị hình ảnh Camera',
      fix: 'Kiểm tra quyền truy cập Camera trong Cài đặt Windows / Trình duyệt. Thử chọn lại Camera 0 hoặc Camera 1.',
    },
    {
      issue: '3. AI nhận diện sai hoặc bị chập chờn',
      fix: 'Tăng cường độ ánh sáng góc quay, điều chỉnh thanh trượt Độ Tin Cậy (Confidence) lên 85% - 90%.',
    },
    {
      issue: '4. Module Relay không nhảy đóng/ngắt',
      fix: 'Kiểm tra dây nối chân Digital (D2, D4, D7, D8) giữa Arduino và Module Relay, kiểm tra nguồn 5V cấp cho Relay.',
    },
    {
      issue: '5. Động cơ Servo không quay góc',
      fix: 'Kiểm tra mạch hạ áp LM2596 xem nguồn 5V đã có chưa, cắm đúng chiều dây Servo (Signal - VCC - GND).',
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-md">
        <span className="bg-indigo-100 text-indigo-700 font-extrabold px-3.5 py-1 rounded-full text-xs uppercase tracking-wider">
          TÀI LIỆU HƯỚNG DẪN & KHẮC PHỤC SỰ CỐ
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
          Cẩm Nang Vận Hành AI SMART CONTROL
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Quy trình chuẩn hóa 5 bước phần mềm, 3 bước phần cứng & bảng xử lý sự cố nhanh cho Giáo viên và Học sinh.
        </p>
      </div>

      {/* 2 Column: Software Guide + Hardware Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Software Setup Steps */}
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-indigo-600 uppercase">MODUL 1: PHẦN MỀM</span>
              <h3 className="text-lg font-extrabold text-slate-900">5 Bước Thiết Lập AI SMART</h3>
            </div>
          </div>

          <div className="space-y-3">
            {softwareSteps.map((item) => (
              <div key={item.step} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-mono font-bold text-xs flex items-center justify-center">
                    {item.step}
                  </span>
                  <h4 className="font-extrabold text-sm text-slate-900">{item.title}</h4>
                </div>
                <p className="text-xs text-slate-500 pl-8 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Hardware Setup Steps */}
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="p-3 bg-orange-50 rounded-2xl text-orange-600">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-orange-600 uppercase">MODUL 2: PHẦN CỨNG</span>
              <h3 className="text-lg font-extrabold text-slate-900">3 Bước Đấu Nối AI CONTROL</h3>
            </div>
          </div>

          <div className="space-y-3">
            {hardwareSteps.map((item) => (
              <div key={item.step} className="p-4 rounded-2xl bg-orange-50/50 border border-orange-200/80 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-orange-500 text-white font-mono font-bold text-xs flex items-center justify-center">
                    {item.step}
                  </span>
                  <h4 className="font-extrabold text-sm text-slate-900">{item.title}</h4>
                </div>
                <p className="text-xs text-slate-600 pl-8 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Safety Warning */}
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-1">
            <div className="flex items-center gap-2 font-bold text-rose-900">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>LƯU Ý AN TOÀN KHI SỬ DỤNG:</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-rose-700">
              <li>Cấp nguồn đúng chuẩn DC 12V - 2A cho thiết bị.</li>
              <li>Hãy cắm Servo SG92R vào mạch trước khi bật công tắc cấp nguồn.</li>
              <li>Ngắt kết nối USB và tắt nguồn Adapter trước khi tháo gỡ linh kiện.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Troubleshooting Accordions */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 border border-slate-800 shadow-2xl space-y-6">
        <div>
          <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest block mb-1">
            HƯỚNG DẪN SỬA LỖI TRỰC TIẾP
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Khắc Phục Nhanh 5 Sự Cố Thường Gặp
          </h2>
        </div>

        <div className="space-y-3">
          {troubleshootList.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2"
            >
              <h4 className="text-sm font-extrabold text-indigo-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{item.issue}</span>
              </h4>
              <p className="text-xs text-slate-300 pl-6 leading-relaxed">
                👉 <strong className="text-emerald-400">Cách xử lý:</strong> {item.fix}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
