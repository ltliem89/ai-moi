import React, { useState, useRef } from 'react';
import { STEM_PROJECTS } from '../data/stemData';
import { STEMProject } from '../types';
import { DoorClosed, Trash2, ShieldAlert, Users, Boxes, Car, Code, CheckCircle, Copy, Cpu, Wrench, ArrowRight, Play, Upload, Image as ImageIcon } from 'lucide-react';

interface STEMProjectsCatalogProps {
  lang: 'vi' | 'en';
  setActiveTab: (tab: string) => void;
}

export const STEMProjectsCatalog: React.FC<STEMProjectsCatalogProps> = ({ lang, setActiveTab }) => {
  const [selectedProject, setSelectedProject] = useState<STEMProject>(STEM_PROJECTS[0]);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [projectImages, setProjectImages] = useState<Record<string, string>>({});

  const imageInputRef = useRef<HTMLInputElement>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'DoorClosed': return <DoorClosed className="w-6 h-6 text-indigo-600" />;
      case 'Trash2': return <Trash2 className="w-6 h-6 text-emerald-600" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-rose-600" />;
      case 'Users': return <Users className="w-6 h-6 text-blue-600" />;
      case 'Boxes': return <Boxes className="w-6 h-6 text-amber-600" />;
      case 'Car': return <Car className="w-6 h-6 text-purple-600" />;
      default: return <Cpu className="w-6 h-6 text-indigo-600" />;
    }
  };

  const copySnippet = () => {
    navigator.clipboard.writeText(selectedProject.arduinoSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleProjectImageUpload = (projectId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setProjectImages((prev) => ({ ...prev, [projectId]: url }));
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-md">
        <span className="bg-indigo-100 text-indigo-700 font-extrabold px-3.5 py-1 rounded-full text-xs uppercase tracking-wider">
          KHO BÁU DỰ ÁN STEM THỰC TẾ
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
          6 Mô Hình STEM AI Thông Minh Học Sinh Có Thể Tự Làm
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Tích hợp sẵn hướng dẫn từng bước, sơ đồ đấu nối phần cứng và mã nguồn Arduino C/C++ chuẩn hóa.
        </p>
      </div>

      {/* Grid of 6 Projects Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {STEM_PROJECTS.map((project) => {
          const isSelected = selectedProject.id === project.id;
          const customImg = projectImages[project.id];
          return (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`p-6 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                isSelected
                  ? 'bg-white border-indigo-600 shadow-xl shadow-indigo-100 ring-2 ring-indigo-500/20 scale-[1.02]'
                  : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-3 bg-slate-100 rounded-2xl">
                    {getIcon(project.icon)}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-mono">
                    {project.category}
                  </span>
                </div>

                {/* Custom Image Preview or Default Badge */}
                {customImg ? (
                  <div className="h-32 rounded-2xl overflow-hidden mb-3 border border-slate-200">
                    <img src={customImg} alt={project.titleVi} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="h-28 bg-slate-50 rounded-2xl border border-dashed border-slate-200 mb-3 flex flex-col items-center justify-center text-slate-400">
                    <ImageIcon className="w-6 h-6 mb-1 text-slate-300" />
                    <span className="text-[10px] font-bold">Chưa chọn ảnh thiết bị thực tế</span>
                  </div>
                )}

                <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                  {lang === 'vi' ? project.titleVi : project.titleEn}
                </h3>

                <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-3">
                  {lang === 'vi' ? project.descriptionVi : project.descriptionEn}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                <span>{isSelected ? 'Đang chọn xem chi tiết' : 'Bấm để xem chi tiết'}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Project Instruction Sheet */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-800 space-y-8">
        
        {/* Title & Action Buttons */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-indigo-600 rounded-2xl shadow-lg">
              {getIcon(selectedProject.icon)}
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                HƯỚNG DẪN CHI TIẾT SẢN PHẨM MẪU
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                {lang === 'vi' ? selectedProject.titleVi : selectedProject.titleEn}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="file"
              ref={imageInputRef}
              onChange={(e) => handleProjectImageUpload(selectedProject.id, e)}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={() => imageInputRef.current?.click()}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border border-slate-700 transition-all"
            >
              <Upload className="w-4 h-4 text-indigo-400" />
              <span>Nạp ảnh thiết bị ({selectedProject.id})</span>
            </button>

            <button
              onClick={() => setActiveTab('lab')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"
            >
              <Play className="w-4 h-4" />
              <span>Mô Phỏng Trực Tiếp Trong Lab</span>
            </button>
          </div>
        </div>

        {/* 2 Column Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 6 cols: Assembly Steps & Hardware Needed */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Hardware list */}
            <div>
              <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Wrench className="w-4 h-4" />
                <span>Linh Kiện Cần Thiết</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.hardwareNeeded.map((hw, idx) => (
                  <span
                    key={idx}
                    className="bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold px-3 py-1.5 rounded-xl"
                  >
                    ✓ {hw}
                  </span>
                ))}
              </div>
            </div>

            {/* Steps List */}
            <div>
              <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Các Bước Thực Hiện Triển Khai</span>
              </h4>
              <div className="space-y-2.5">
                {(lang === 'vi' ? selectedProject.stepsVi : selectedProject.stepsEn).map((step, idx) => (
                  <div key={idx} className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-300 leading-relaxed">
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 6 cols: Arduino C Code Snippet */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                <Code className="w-4 h-4" />
                <span>Mã Nguồn Arduino C/C++ (.ino)</span>
              </h4>

              <button
                onClick={copySnippet}
                className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors border border-slate-700 flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5 text-emerald-400" />
                <span>{copiedCode ? 'Đã sao chép!' : 'Sao chép Code'}</span>
              </button>
            </div>

            <pre className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto h-80 overflow-y-auto leading-relaxed shadow-inner">
              <code>{selectedProject.arduinoSnippet}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

