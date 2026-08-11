import React from 'react';
import { Cpu, Sparkles, BookOpen, Layers, Bot, DollarSign, HelpCircle, Code2 } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: 'vi' | 'en';
  setLang: (lang: 'vi' | 'en') => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, lang, setLang }) => {
  const navItems = [
    { id: 'presentation', labelVi: 'Giới thiệu & Thuyết minh', labelEn: 'Overview & Pitch', icon: Sparkles },
    { id: 'lab', labelVi: 'Phòng Lab AI Simulator', labelEn: 'AI Lab Simulator', icon: Cpu, badge: 'HOT' },
    { id: 'projects', labelVi: 'Kho Dự án STEM', labelEn: 'STEM Projects', icon: Layers },
    { id: 'assistant', labelVi: 'Trợ lý AI Tutor', labelEn: 'AI Assistant', icon: Bot },
    { id: 'bom', labelVi: 'Dự toán Linh kiện', labelEn: 'BOM & Cost', icon: DollarSign },
    { id: 'manual', labelVi: 'Hướng dẫn & Lỗi', labelEn: 'User Manual', icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('presentation')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-105 transition-all">
            <div className="w-5 h-5 border-2 border-white rounded-full flex items-center justify-center relative">
              <div className="w-2 h-2 bg-white rounded-full animate-ping absolute opacity-75"></div>
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                AI Smart Control
              </span>
              <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                STEM 4.0
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium hidden sm:block">
              {lang === 'vi' ? 'Bộ điều khiển Trí Tuệ Nhân Tạo THCS' : 'Middle School AI Controller Platform'}
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/60">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all relative ${
                  isActive
                    ? 'bg-white text-indigo-600 shadow-md shadow-indigo-100'
                    : 'text-slate-600 hover:text-indigo-600 hover:bg-white/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span>{lang === 'vi' ? item.labelVi : item.labelEn}</span>
                {item.badge && (
                  <span className="bg-gradient-to-r from-amber-500 to-red-500 text-white text-[9px] font-extrabold px-1.5 py-0.2 rounded-full uppercase animate-pulse">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA & Lang Switch */}
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold transition-colors border border-slate-200 flex items-center gap-1.5"
            title="Đổi ngôn ngữ / Switch Language"
          >
            <span className="text-sm">{lang === 'vi' ? '🇻🇳' : '🇬🇧'}</span>
            <span>{lang === 'vi' ? 'VI' : 'EN'}</span>
          </button>

          {/* Quick Lab Action */}
          <button
            onClick={() => setActiveTab('lab')}
            className="hidden sm:flex items-center gap-2 bg-slate-900 text-white hover:bg-slate-800 px-4 py-2.5 rounded-full text-xs font-bold shadow-md transition-all active:scale-95"
          >
            <Cpu className="w-4 h-4 text-indigo-400" />
            <span>{lang === 'vi' ? 'Vào Phòng Lab' : 'Launch Lab'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Tab Scroll Bar */}
      <div className="lg:hidden flex items-center gap-2 overflow-x-auto px-4 py-2 border-t border-slate-200 bg-slate-50 no-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200'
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
