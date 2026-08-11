import React, { useState, useRef } from 'react';
import { Sparkles, Play, Award, CheckCircle2, TrendingUp, Cpu, Shield, Users, Clock, Lightbulb, ArrowRight, FileText, ChevronRight, Layers, DollarSign, Download, Upload, Video, Image as ImageIcon, FileCheck } from 'lucide-react';
import { TEAM_MEMBERS, COST_COMPARISON } from '../data/stemData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

interface PresentationViewProps {
  lang: 'vi' | 'en';
  setActiveTab: (tab: string) => void;
}

export const PresentationView: React.FC<PresentationViewProps> = ({ lang, setActiveTab }) => {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoFileName, setVideoFileName] = useState<string>('');
  const [pptxFile, setPptxFile] = useState<{ name: string; size: string } | null>(null);
  const [customTeamAvatars, setCustomTeamAvatars] = useState<Record<string, string>>({});

  const videoInputRef = useRef<HTMLInputElement>(null);
  const pptxInputRef = useRef<HTMLInputElement>(null);

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.includes('video') || file.name.endsWith('.mp4') || file.name.endsWith('.webm') || file.name.endsWith('.mov')) {
        const url = URL.createObjectURL(file);
        setVideoSrc(url);
        setVideoFileName(file.name);
      } else {
        alert(lang === 'vi' ? 'Vui lòng chọn file video định dạng .mp4, .webm hoặc .mov!' : 'Please select a valid .mp4 video file!');
      }
    }
  };

  const handlePptxUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
      setPptxFile({ name: file.name, size: `${sizeMB} MB` });
    }
  };

  const handleAvatarUpload = (memberId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setCustomTeamAvatars((prev) => ({ ...prev, [memberId]: url }));
    }
  };

  const chartData = [
    { name: lang === 'vi' ? 'Hoàn thành DA' : 'Project Completion', Cu: 58, AISmartControl: 85 },
    { name: lang === 'vi' ? 'Tham gia chủ động' : 'Active Engagement', Cu: 60, AISmartControl: 88 },
    { name: lang === 'vi' ? 'Sản phẩm sáng tạo' : 'Creative Innovation', Cu: 40, AISmartControl: 65 },
  ];

  return (
    <div className="space-y-12 animate-fadeIn pb-12">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl shadow-indigo-100/60">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="bg-indigo-100 text-indigo-700 font-extrabold px-3.5 py-1 rounded-full text-xs uppercase tracking-wider">
              Cuộc Thi Sáng Tạo Thanh Thiếu Niên, Nhi Đồng TP. Cần Thơ 2026
            </span>
            <span className="bg-orange-100 text-orange-600 font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
              Lĩnh vực: Đồ dùng học tập
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-[1.15] tracking-tight mb-6">
            AI SMART CONTROL <br />
            <span className="text-indigo-600">"Bộ Điều Khiển Trí Tuệ Nhân Tạo - Nâng Tầm Trải Nghiệm STEM"</span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-3xl">
            {lang === 'vi'
              ? 'Nền tảng giúp học sinh THCS tiếp cận và ứng dụng AI Thị giác máy tính (YOLO) trực tiếp vào các dự án STEM thực tế qua Arduino, Relay & Servo với chi phí tối ưu chỉ 564.000 VNĐ.'
              : 'Empowering middle school students to easily connect Computer Vision AI with physical Arduino hardware, driving real-world STEM projects.'}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('lab')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-5 py-3.5 rounded-2xl shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 text-sm active:scale-95"
            >
              <Cpu className="w-5 h-5" />
              <span>{lang === 'vi' ? 'Trải Nghiệm Phòng Lab AI' : 'Try Interactive Lab'}</span>
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-5 py-3.5 rounded-2xl border border-slate-200 transition-all text-sm flex items-center gap-2"
            >
              <Layers className="w-5 h-5 text-indigo-600" />
              <span>{lang === 'vi' ? 'Xem 6 Dự Án Mẫu' : 'Explore Projects'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Video Presentation (.mp4) & PPTX Upload Section */}
      <section className="bg-slate-900 rounded-3xl p-6 md:p-8 text-white shadow-2xl border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest block mb-1">
              THUYẾT MINH VIDEO & BÁO CÁO TỰ CUNG CẤP
            </span>
            <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
              <Video className="w-6 h-6 text-indigo-400" />
              <span>Video Báo Cáo Đề Tài (.mp4) & Slide (.pptx)</span>
            </h2>
          </div>

          {/* Action Buttons to Upload local mp4 & pptx */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="file"
              ref={videoInputRef}
              onChange={handleVideoUpload}
              accept="video/mp4,video/webm,video/quicktime"
              className="hidden"
            />
            <button
              onClick={() => videoInputRef.current?.click()}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md shadow-indigo-600/30 transition-all"
            >
              <Upload className="w-4 h-4" />
              <span>{videoSrc ? 'Thay Video .mp4' : 'Tải Lên Video .mp4'}</span>
            </button>

            <input
              type="file"
              ref={pptxInputRef}
              onChange={handlePptxUpload}
              accept=".pptx,.ppt,.pdf"
              className="hidden"
            />
            <button
              onClick={() => pptxInputRef.current?.click()}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>{pptxFile ? 'Thay Slide .pptx' : 'Tải Lên Slide .pptx'}</span>
            </button>
          </div>
        </div>

        {/* Video Player Box */}
        <div className="relative aspect-video bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center shadow-inner group">
          {videoSrc ? (
            <video
              src={videoSrc}
              controls
              autoPlay
              className="w-full h-full object-contain bg-black"
            >
              Trình duyệt của bạn không hỗ trợ thẻ video HTML5.
            </video>
          ) : (
            <div className="p-8 text-center space-y-4 max-w-md">
              <div
                onClick={() => videoInputRef.current?.click()}
                className="w-20 h-20 bg-indigo-600/20 hover:bg-indigo-600/40 border-2 border-dashed border-indigo-400 rounded-3xl flex items-center justify-center mx-auto cursor-pointer transition-all group-hover:scale-105"
              >
                <Upload className="w-10 h-10 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Chưa chọn Video .mp4 thuyết minh</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Bấm nút <strong>"Tải Lên Video .mp4"</strong> ở trên để phát video thực tế do bạn cung cấp cho đề tài Cuộc thi Cần Thơ 2026.
                </p>
              </div>
              <button
                onClick={() => videoInputRef.current?.click()}
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs shadow-lg transition-all"
              >
                <Play className="w-4 h-4" />
                <span>Chọn File Video .mp4 từ máy tính</span>
              </button>
            </div>
          )}
        </div>

        {/* PPTX File Display Badge if uploaded */}
        {pptxFile && (
          <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/40 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-indigo-300 block">Đã nạp file báo cáo Slide đề tài:</span>
                <span className="text-sm font-extrabold text-white">{pptxFile.name} ({pptxFile.size})</span>
              </div>
            </div>
            <span className="bg-emerald-500/20 text-emerald-300 text-xs font-mono px-3 py-1 rounded-xl border border-emerald-500/30">
              ✓ Đã sẵn sàng trình chiếu
            </span>
          </div>
        )}
      </section>

      {/* Team Members Section */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="bg-indigo-100 text-indigo-700 font-extrabold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
            Tác giả thực hiện
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Đội Ngũ Học Sinh Sáng Tạo Cùng AI
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Trường Phổ thông Dân tộc Nội trú THCS Him Lam, TP. Cần Thơ
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => {
            const avatarUrl = customTeamAvatars[member.id] || member.avatar;
            return (
              <div
                key={member.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all space-y-4 text-center group relative"
              >
                {/* Custom Avatar Upload Button */}
                <label className="relative w-24 h-24 rounded-2xl overflow-hidden mx-auto border-2 border-indigo-100 shadow-md block cursor-pointer group-hover:scale-105 transition-transform bg-slate-100">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                      <ImageIcon className="w-8 h-8 mb-1" />
                      <span className="text-[9px] font-bold">Tải ảnh</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleAvatarUpload(member.id, e)}
                    className="hidden"
                  />
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[10px] font-bold transition-opacity">
                    Đổi ảnh
                  </div>
                </label>

                <div>
                  <h3 className="text-base font-extrabold text-slate-900">{member.name}</h3>
                  <span className="inline-block bg-indigo-50 text-indigo-600 font-bold px-2.5 py-0.5 rounded-full text-xs mt-1">
                    {member.class}
                  </span>
                  <p className="text-xs text-slate-500 mt-2 font-medium leading-relaxed">
                    {lang === 'vi' ? member.roleVi : member.roleEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Problem Statement & Research Gap */}
      <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md space-y-8">
        <div>
          <span className="bg-orange-100 text-orange-600 font-extrabold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
            Thực trạng & Lý do chọn đề tài
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            5 Thách Thức Khi Học AI STEM Tại THCS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { step: '01', title: 'Thị giác máy tính khó tiếp cận', desc: 'Cần kỹ năng lập trình Python, thư viện OpenCV nâng cao.' },
            { step: '02', title: 'Học sinh khó tự viết code', desc: 'Code Python & C/C++ phức tạp đối với lứa tuổi THCS.' },
            { step: '03', title: 'Xử lý lỗi gây mất thời gian', desc: 'Lỗi kết nối, nạp code khiến tiết học bị gián đoạn.' },
            { step: '04', title: 'Khó kết nối phần cứng thực', desc: 'Hiếm nền tảng nào nối AI máy tính thẳng sang Servo/Relay.' },
            { step: '05', title: 'Thầy cô khó hướng dẫn đồng đều', desc: 'Không đủ thời gian hỗ trợ trực tiếp nhiều nhóm học sinh.' },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
              <div>
                <span className="text-2xl font-extrabold text-indigo-600 font-mono block mb-2">{item.step}</span>
                <h3 className="font-extrabold text-sm text-slate-900 mb-1">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Research Gap Highlight */}
        <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-6 rounded-2xl border border-indigo-800 space-y-2">
          <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest block">
            KHOẢNG TRỐNG NGHIÊN CỨU & GIẢI PHÁP
          </span>
          <p className="text-sm sm:text-base leading-relaxed text-indigo-100">
            Hiện nay vẫn chưa có một nền tảng đơn giản, trực quan giúp học sinh THCS dễ dàng ứng dụng AI nhận diện hình ảnh (YOLO) vào các dự án STEM thực tế thông qua Arduino, ESP32, Relay và Servo. <strong>AI SMART CONTROL</strong> ra đời để lấp đầy khoảng trống đó!
          </p>
        </div>
      </section>

      {/* Effectiveness Charts & Social Impact */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 7 cols: Recharts Learning Performance */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
          <div>
            <span className="bg-emerald-100 text-emerald-700 font-extrabold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
              Kết quả thử nghiệm thực tế
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-2">
              Tăng Trưởng ~30% Hiệu Quả Học Tập Dự Án
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              So sánh giữa phương pháp truyền thống và khi áp dụng bộ kit AI Smart Control trong tiết học STEM.
            </p>
          </div>

          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis unit="%" domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', color: '#FFF' }}
                  formatter={(val: number) => [`${val}%`, '']}
                />
                <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
                <Bar dataKey="Cu" name="Phương pháp cũ" fill="#94A3B8" radius={[8, 8, 0, 0]} />
                <Bar dataKey="AISmartControl" name="Với AI Smart Control" fill="#4F46E5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 5 cols: Time Reduction & Social Benefits */}
        <div className="lg:col-span-5 bg-gradient-to-br from-indigo-600 to-indigo-800 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col justify-between space-y-6">
          <div>
            <span className="bg-white/20 text-white font-extrabold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
              Tiết kiệm thời gian
            </span>
            <h3 className="text-2xl font-extrabold text-white mt-3">
              Giảm Hơn 50% Thời Gian Triển Khai Tiết Học
            </h3>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                <span className="text-xs text-indigo-200 block">Phương pháp cũ</span>
                <span className="text-2xl font-extrabold text-white">25 ~ 30 phút</span>
                <p className="text-[10px] text-indigo-200 mt-1">Hướng dẫn nối dây, fix lỗi thủ công</p>
              </div>

              <div className="bg-amber-400 text-slate-900 p-4 rounded-2xl shadow-lg">
                <span className="text-xs font-extrabold block uppercase">AI Smart Control</span>
                <span className="text-2xl font-extrabold">~ 12 phút</span>
                <p className="text-[10px] font-semibold mt-1">Giao diện trực quan chuẩn hóa</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/20 text-xs text-indigo-100 space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>Giúp học sinh chuyển từ tư duy &quot;tiêu thụ&quot; sang &quot;sáng tạo&quot; AI.</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>Chạy hoàn toàn Offline, phù hợp các vùng nông thôn khó khăn.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

