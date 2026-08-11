import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { PresentationView } from './components/PresentationView';
import { LabView } from './components/LabView';
import { STEMProjectsCatalog } from './components/STEMProjectsCatalog';
import { AIAssistantChat } from './components/AIAssistantChat';
import { BOMCostView } from './components/BOMCostView';
import { UserManualView } from './components/UserManualView';
import { Sparkles, Heart, Award } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('presentation');
  const [lang, setLang] = useState<'vi' | 'en'>('vi');

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Top Main Navigation Header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} lang={lang} setLang={setLang} />

      {/* Main Content View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {activeTab === 'presentation' && (
          <PresentationView lang={lang} setActiveTab={setActiveTab} />
        )}

        {activeTab === 'lab' && (
          <LabView lang={lang} />
        )}

        {activeTab === 'projects' && (
          <STEMProjectsCatalog lang={lang} setActiveTab={setActiveTab} />
        )}

        {activeTab === 'ai-chat' && (
          <AIAssistantChat lang={lang} />
        )}

        {activeTab === 'bom' && (
          <BOMCostView lang={lang} />
        )}

        {activeTab === 'manual' && (
          <UserManualView lang={lang} setActiveTab={setActiveTab} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>AI SMART CONTROL - Dự thi Cuộc thi Sáng Tạo Thanh Thiếu Niên, Nhi Đồng TP. Cần Thơ 2026</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <span>Đội thi: Trường PTDTNT THCS Him Lam</span>
            <span>•</span>
            <span className="text-indigo-600 font-bold">Lớp 8A2 & 7A4</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
