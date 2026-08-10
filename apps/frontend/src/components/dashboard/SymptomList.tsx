'use client';

import React from 'react';
import { Activity, AlertTriangle, ShieldCheck, FileCheck, Stethoscope, BarChart3, ChevronRight } from 'lucide-react';
import { useChatStore } from '../../store/chatStore';

export const SymptomList: React.FC = () => {
  const { currentAnalysis } = useChatStore();

  if (!currentAnalysis) {
    return (
      <div className="p-5 text-center text-xs text-slate-400 italic border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
        Chưa có dữ liệu phân tích triệu chứng. Hãy bắt đầu nhắn tin với Chatbot.
      </div>
    );
  }

  const getRiskBadge = (level: string) => {
    switch (level) {
      case 'CRITICAL':
        return { color: 'bg-rose-50 border-rose-200 text-rose-700', icon: AlertTriangle, text: 'CRITICAL (Cấp Cứu Nhanh)' };
      case 'HIGH':
        return { color: 'bg-amber-50 border-amber-200 text-amber-700', icon: AlertTriangle, text: 'HIGH (Rủi Ro Cao)' };
      case 'MEDIUM':
        return { color: 'bg-yellow-50 border-yellow-200 text-yellow-700', icon: Activity, text: 'MEDIUM (Trung Bình)' };
      default:
        return { color: 'bg-emerald-50 border-emerald-200 text-emerald-700', icon: ShieldCheck, text: 'LOW (An Toàn / Nhẹ)' };
    }
  };

  const riskInfo = getRiskBadge(currentAnalysis.riskLevel);
  const RiskIcon = riskInfo.icon;

  return (
    <div className="space-y-5 text-sm">
      {/* Risk Indicator Card */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4.5 shadow-md shadow-slate-200/40 space-y-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-sky-600" /> Cảnh Báo Mức Độ Rủi Ro
        </span>
        <div className={`flex items-center gap-2.5 p-3.5 rounded-xl border font-extrabold text-xs shadow-2xs ${riskInfo.color}`}>
          <RiskIcon className="w-5 h-5 shrink-0" />
          <span>{riskInfo.text}</span>
        </div>
      </div>

      {/* Extracted Symptoms */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4.5 shadow-md shadow-slate-200/40 space-y-3">
        <h3 className="text-xs font-bold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
          <Stethoscope className="w-4 h-4 text-emerald-600" /> Triệu Chứng Đã Trích Xuất (PhoBERT)
        </h3>
        <div className="flex flex-wrap gap-2">
          {currentAnalysis.symptoms.map((sym, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-sky-50 border border-sky-200/70 text-sky-800 text-xs font-semibold rounded-xl shadow-2xs flex items-center gap-1"
            >
              <ChevronRight className="w-3 h-3 text-sky-500" />
              {sym}
            </span>
          ))}
        </div>
      </div>

      {/* ICD-10 Codes */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4.5 shadow-md shadow-slate-200/40 space-y-3">
        <h3 className="text-xs font-bold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
          <FileCheck className="w-4 h-4 text-sky-600" /> Danh Mục Mã Y Tế ICD-10
        </h3>
        <div className="space-y-2">
          {currentAnalysis.matchedICD10.map((icd, idx) => (
            <div key={idx} className="flex items-start gap-2.5 p-2.5 bg-slate-50/80 border border-slate-200/60 rounded-xl text-xs">
              <span className="px-2 py-0.5 bg-sky-600 text-white font-mono font-bold rounded-lg shadow-2xs shrink-0">
                {icd.code}
              </span>
              <span className="text-slate-700 font-medium leading-relaxed">{icd.description}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Disease Probability List */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4.5 shadow-md shadow-slate-200/40 space-y-3.5">
        <h3 className="text-xs font-bold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
          <BarChart3 className="w-4 h-4 text-amber-500" /> Dự Đoán Xác Suất Nhóm Bệnh (Hybrid Model)
        </h3>
        <div className="space-y-3">
          {currentAnalysis.diseaseProbabilities.map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-700">{item.disease}</span>
                <span className="text-sky-600 font-mono font-extrabold">{item.probability}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
                <div
                  className="h-full bg-gradient-to-r from-sky-500 via-teal-400 to-emerald-400 rounded-full transition-all duration-500"
                  style={{ width: `${item.probability}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
