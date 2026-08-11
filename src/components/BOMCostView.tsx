import React, { useState } from 'react';
import { BOM_ITEMS, COST_COMPARISON } from '../data/stemData';
import { DollarSign, ExternalLink, ShoppingCart, ShieldCheck, CheckCircle2, Award, Zap } from 'lucide-react';

interface BOMCostViewProps {
  lang: 'vi' | 'en';
}

export const BOMCostView: React.FC<BOMCostViewProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredItems = activeCategory === 'all'
    ? BOM_ITEMS
    : BOM_ITEMS.filter((i) => i.category === activeCategory);

  const totalCost = BOM_ITEMS.reduce((sum, item) => sum + item.priceVND, 0);

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="bg-emerald-100 text-emerald-700 font-extrabold px-3.5 py-1 rounded-full text-xs uppercase tracking-wider">
            TÍNH BÌNH DÂN HÓA GIÁO DỤC STEM
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Dự Toán Bảng Giá Linh Kiện AI SMART CONTROL
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Tổng chi phí chế tạo chỉ <strong>564.000 VNĐ (~0,577 triệu đồng)</strong> - Rẻ hơn 20 lần so với các bộ LEGO/VEX nhập khẩu!
          </p>
        </div>

        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-5 rounded-2xl shadow-lg shadow-emerald-200 flex flex-col items-center justify-center shrink-0">
          <span className="text-xs uppercase font-extrabold tracking-wider opacity-90">Tổng Chi Phí Toàn Bộ</span>
          <span className="text-2xl font-black font-mono mt-0.5">564.000 VNĐ</span>
        </div>
      </div>

      {/* Comparison Cards with Commercial STEM Kits */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 border border-slate-800 shadow-2xl space-y-6">
        <div>
          <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest block mb-1">
            BẢNG SO SÁNH GIÁ THÀNH & TÍNH NĂNG
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Vì Sao AI SMART CONTROL Phù Hợp Đại Trà Với Học Sinh THCS?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              name: 'AI Smart Control',
              price: '0,577 Triệu VNĐ',
              highlight: true,
              ai: 'Thời gian thực (YOLO)',
              fit: 'Rất Phù Hợp',
              replace: 'Đầy đủ, dễ mua chợ',
            },
            {
              name: 'LEGO SPIKE Prime',
              price: '10 - 13 Triệu VNĐ',
              highlight: false,
              ai: 'Hạn chế (Block coding)',
              fit: 'Phù hợp',
              replace: 'Phụ thuộc hãng',
            },
            {
              name: 'VEX Robotics',
              price: '8 - 15 Triệu VNĐ',
              highlight: false,
              ai: 'Hạn chế (Cơ khí cao)',
              fit: 'Khá khó',
              replace: 'Phụ thuộc hãng',
            },
            {
              name: 'Raspberry Pi AI Kit',
              price: '2 - 4 Triệu VNĐ',
              highlight: false,
              ai: 'Thời gian thực (Linux)',
              fit: 'Khó (Cần Python/Linux)',
              replace: 'Tương đối dễ',
            },
          ].map((kit, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 ${
                kit.highlight
                  ? 'bg-gradient-to-b from-indigo-900 to-slate-900 border-indigo-500 shadow-xl ring-2 ring-indigo-400/30'
                  : 'bg-slate-950 border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold font-mono text-slate-300">{kit.name}</span>
                  {kit.highlight && (
                    <span className="bg-amber-400 text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                      ĐỀ TÀI DỰ THI
                    </span>
                  )}
                </div>

                <div className="mt-3">
                  <span className={`text-xl font-black font-mono ${kit.highlight ? 'text-amber-400' : 'text-slate-100'}`}>
                    {kit.price}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between border-b border-slate-800/80 pb-1">
                    <span className="text-slate-500">AI Xử lý:</span>
                    <span className="font-semibold">{kit.ai}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/80 pb-1">
                    <span className="text-slate-500">Mức độ THCS:</span>
                    <span className="font-semibold">{kit.fit}</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-slate-500">Linh kiện thay:</span>
                    <span className="font-semibold">{kit.replace}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOM Filter Tabs & Detailed Table */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-md space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <h2 className="text-lg font-extrabold text-slate-900">Danh Mục Chi Tiết 11 Vật Tư Chế Tạo</h2>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs font-bold">
            {[
              { id: 'all', label: 'Tất cả (11)' },
              { id: 'main', label: 'Mạch chính & Cam' },
              { id: 'actuator', label: 'Relay & Servo' },
              { id: 'power', label: 'Nguồn & Dây' },
              { id: 'structure', label: 'Khung Mica' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  activeCategory === tab.id
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 bg-slate-50/50">
                <th className="p-3">STT</th>
                <th className="p-3">Tên Thiết Bị / Vật Liệu</th>
                <th className="p-3">Công Dụng Thực Tế</th>
                <th className="p-3 text-center">ĐVT</th>
                <th className="p-3 text-center">SL</th>
                <th className="p-3 text-right">Đơn Giá (VND)</th>
                <th className="p-3 text-center">Nguồn Mua</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
              {filteredItems.map((item, index) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3 font-mono font-bold text-slate-400 text-center">{index + 1}</td>
                  <td className="p-3 font-bold text-slate-900">{item.nameVi}</td>
                  <td className="p-3 text-slate-500 max-w-xs">{item.purposeVi}</td>
                  <td className="p-3 text-center font-mono">{item.unit}</td>
                  <td className="p-3 text-center font-mono font-bold">{item.quantity}</td>
                  <td className="p-3 text-right font-mono font-bold text-emerald-600">
                    {item.priceVND === 0 ? 'Có sẵn' : `${item.priceVND.toLocaleString('vi-VN')} đ`}
                  </td>
                  <td className="p-3 text-center">
                    {item.buyLink.startsWith('http') ? (
                      <a
                        href={item.buyLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-bold underline"
                      >
                        <span>Link Mua</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-slate-400">{item.buyLink}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
