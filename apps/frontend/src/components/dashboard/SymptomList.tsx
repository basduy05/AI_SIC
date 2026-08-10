'use client';

import React from 'react';
import { Activity, AlertTriangle, ShieldCheck, FileCheck, Stethoscope, BarChart3 } from 'lucide-react';
import { useChatStore } from '../../store/chatStore';

export const SymptomList: React.FC = () => {
  const { currentAnalysis } = useChatStore();

  if (!currentAnalysis) {
    return (
      <div className="p-4 text-center text-xs text-slate-500 italic border border-dashed border-slate-800 rounded-xl">
        Chưa có dữ liệu phân tích triệu chứng. Hãy bắt đầu nhắn tin với Chatbot.
      </div>
    );
  }

  const getRiskBadge = (level: string) => {
    switch (level) {
      case 'CRITICAL':
        return { color: 'bg-rose-950/80 border-rose-600 text-rose-300', icon: AlertTriangle, text: 'CRITICAL (Cấp Cứu)' };
      case 'HIGH':
        return { color: 'bg-amber-950/80 border-amber-500 text-amber-300', icon: AlertTriangle, text: 'HIGH (Cao)' };
      case 'MEDIUM':
        return { color: 'bg-yellow-950/80 border-yellow-500 text-yellow-300', icon: Activity, text: 'MEDIUM (Trung Bình)' };
      default:
        return { color: 'bg-emerald-950/80 border-emerald-500 text-emerald-300', icon: ShieldCheck, text: 'LOW (Thấp)' };
    }
  };

  const riskInfo = getRiskBadge(currentAnalysis.riskLevel);
  const RiskIcon = riskInfo.icon;

  return (
    <div className="space-y-5 text-sm">
      {/* Risk Indicator Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-sky-400" /> Cảnh Báo Mức Độ Rủi Ro
          </span>
        </div>
        <div className={`flex items-center gap-2 p-3 rounded-lg border font-semibold ${riskInfo.color}`}>
          <RiskIcon className="w-5 h-5 shrink-0" />
          <span>{riskInfo.text}</span>
        </div>
      </div>

      {/* Extracted Symptoms */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-lg space-y-2.5">
        <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
          <Stethoscope className="w-4 h-4 text-emerald-400" /> Triệu Chứng Đã Trích Xuất (PhoBERT)
        </h3>
        <div className="flex flex-wrap gap-2">
          {currentAnalysis.symptoms.map((sym, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 bg-slate-800/80 border border-slate-700/80 text-sky-300 text-xs font-medium rounded-lg"
            >
              {sym}
            </span>
          ))}
        </div>
      </div>

      {/* ICD-10 Codes */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-lg space-y-2.5">
        <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
          <FileCheck className="w-4 h-4 text-sky-400" /> Tra Cứu Danh Mục Mã ICD-10
        </h3>
        <div className="space-y-2">
          {currentAnalysis.matchedICD10.map((icd, idx) => (
            <div key={idx} className="flex items-start gap-2 p-2 bg-slate-950/80 border border-slate-800 rounded-lg text-xs">
              <span className="px-1.5 py-0.5 bg-sky-950 text-sky-400 border border-sky-800 font-mono font-bold rounded">
                {icd.code}
              </span>
              <span className="text-slate-300">{icd.description}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Disease Probability List */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-lg space-y-3">
        <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
          <BarChart3 className="w-4 h-4 text-amber-400" /> Dự Đoán Xác Suất Nhóm Bệnh (Hybrid Model)
        </h3>
        <div className="space-y-2.5">
          {currentAnalysis.diseaseProbabilities.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-medium">{item.disease}</span>
                <span className="text-sky-400 font-mono font-semibold">{item.probability}%</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 rounded-full transition-all duration-500"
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
