import React from 'react';
import { Cpu, Presentation, Layers, Bot, DollarSign, HelpCircle, Sparkles, Globe } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: 'vi' | 'en';
  setLang: (lang: 'vi' | 'en') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, lang, setLang }) => {
  const navItems = [
    { id: 'presentation', labelVi: 'Báo Cáo Dự Thi', labelEn: 'Presentation', icon: Presentation },
    { id: 'lab', labelVi: 'Phòng Lab AI YOLO', labelEn: 'Interactive Lab', icon: Cpu },
    { id: 'projects', labelVi: '6 Dự Án Mẫu', labelEn: 'STEM Projects', icon: Layers },
    { id: 'ai-chat', labelVi: 'Trợ Lý Gemini', labelEn: 'AI STEM Tutor', icon: Bot },
    { id: 'bom', labelVi: 'Dự Toán 564k', labelEn: 'BOM & Cost', icon: DollarSign },
    { id: 'manual', labelVi: 'Hướng Dẫn & Lỗi', labelEn: 'User Manual', icon: HelpCircle },
  ];

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <div
          onClick={() => setActiveTab('presentation')}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-11 h-11 bg-gradient-to-tr from-indigo-600 via-indigo-700 to-indigo-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
            <Cpu className="w-6 h-6" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-slate-900 tracking-tight text-lg sm:text-xl font-sans">
                AI SMART CONTROL
              </span>
              <span className="bg-orange-100 text-orange-600 font-extrabold text-[10px] px-2 py-0.5 rounded-full uppercase border border-orange-200">
                2026
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium line-clamp-1">
              Trường PTDTNT THCS Him Lam • Cần Thơ
            </p>
          </div>
        </div>

        {/* Desktop Nav Pills */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/80">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                  isActive
                    ? 'bg-white text-indigo-600 shadow-md shadow-slate-200/80 scale-[1.02]'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span>{lang === 'vi' ? item.labelVi : item.labelEn}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Controls: Lang Switcher */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-2 rounded-xl text-xs border border-slate-200 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-indigo-600" />
            <span>{lang === 'vi' ? 'VIE 🇻🇳' : 'ENG 🇺🇸'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Scrollable Nav Bar */}
      <div className="lg:hidden flex items-center gap-1 px-4 py-2 bg-slate-50 border-t border-slate-200 overflow-x-auto no-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{lang === 'vi' ? item.labelVi : item.labelEn}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
