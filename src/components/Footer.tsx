import React from 'react';
import { Cpu, ShieldCheck, Heart, ExternalLink } from 'lucide-react';

interface FooterProps {
  lang: 'vi' | 'en';
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, setActiveTab }) => {
  return (
    <footer className="bg-slate-900 text-white border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                AI SMART CONTROL
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              {lang === 'vi'
                ? 'Đề tài dự thi Cuộc thi Sáng tạo Thanh thiếu niên, Nhi đồng TP. Cần Thơ năm 2026. Giải pháp kết nối AI thị giác máy tính YOLOv8/v10 với Arduino, Relay & PCA9685 Servo nhằm bình dân hóa giáo dục STEM cho học sinh THCS.'
                : 'Project for Can Tho Youth Innovation Contest 2026. Connecting YOLO Computer Vision AI with Arduino, 4-ch Relay & PCA9685 Servo driver for accessible STEM education.'}
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 bg-indigo-950/60 p-2.5 rounded-xl border border-indigo-800/50 w-fit">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span>
                {lang === 'vi'
                  ? 'Đơn vị: Trường PTDTNT THCS Him Lam, TP. Cần Thơ'
                  : 'School: Him Lam Ethnic Boarding Secondary School'}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">
              {lang === 'vi' ? 'Lối tắt Nhanh' : 'Quick Navigation'}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
              <li>
                <button onClick={() => setActiveTab('presentation')} className="hover:text-indigo-400 transition-colors">
                  {lang === 'vi' ? 'Bản thuyết minh & Video' : 'Research Pitch & Video'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('lab')} className="hover:text-indigo-400 transition-colors">
                  {lang === 'vi' ? 'Phòng Lab AI Simulator' : 'Interactive AI Simulator'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('projects')} className="hover:text-indigo-400 transition-colors">
                  {lang === 'vi' ? 'Mẫu dự án STEM Arduino' : 'STEM Projects Catalog'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('assistant')} className="hover:text-indigo-400 transition-colors">
                  {lang === 'vi' ? 'Hỏi Trợ lý AI Gemini' : 'Gemini AI Assistant'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('bom')} className="hover:text-indigo-400 transition-colors">
                  {lang === 'vi' ? 'Bảng giá linh kiện 564K' : 'BOM & Cost Breakdown'}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact / Team Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">
              {lang === 'vi' ? 'Tác giả & Liên hệ' : 'Team & Contact'}
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p><strong className="text-slate-200">1. Nguyễn Nhật Hào (8A2)</strong> - Nhóm trưởng</p>
              <p><strong className="text-slate-200">2. Nguyễn Phương Vy (8A2)</strong> - Phó nhóm</p>
              <p><strong className="text-slate-200">3. Trần Ngọc Thảo Hạnh (8A2)</strong> - Thành viên</p>
              <p><strong className="text-slate-200">4. Huỳnh Minh Quân (7A4)</strong> - Thành viên</p>
              <p className="pt-2 text-slate-500 font-mono">Email: lethitruclinh04012021@gmail.com</p>
              <p className="text-slate-500 font-mono">SĐT: 0767 920 489</p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>AI Smart Control v3.0 • Cần Thơ 07/2026</span>
          </div>
          <p className="flex items-center gap-1">
            <span>{lang === 'vi' ? 'Thiết kế với niềm đam mê STEM' : 'Built with STEM passion'}</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};
