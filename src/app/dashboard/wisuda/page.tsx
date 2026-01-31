"use client";

import { 
  CheckCircle, 
  XCircle, 
  UploadCloud, 
  FileCheck,
  Award
} from "lucide-react";

// Data Checklist
const REQUIREMENTS = [
  { id: 1, label: "Lulus Sidang Skripsi", status: true, note: "Lulus pada 28 Feb 2026" },
  { id: 2, label: "Bebas Pustaka (Perpustakaan)", status: true, note: "Surat Bebas Pustaka Terverifikasi" },
  { id: 3, label: "Bebas Keuangan (UKT)", status: true, note: "Tidak ada tunggakan" },
  { id: 4, label: "Validasi Transkrip Nilai", status: true, note: "Total 144 SKS Terpenuhi" },
  { id: 5, label: "Sertifikat TOEFL/EPrT", status: false, note: "Skor minimal 450. (Skor Anda: Belum Ada)" },
  { id: 6, label: "Upload Jurnal/Publikasi", status: false, note: "Link publikasi belum diunggah" },
];

export default function WisudaPage() {
  const completedCount = REQUIREMENTS.filter(r => r.status).length;
  const totalCount = REQUIREMENTS.length;
  const isEligible = completedCount === totalCount;

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pendaftaran Wisuda</h1>
          <p className="text-gray-500 text-sm">Periode Wisuda Gelombang I Tahun 2026</p>
        </div>
        <div className={`px-4 py-2 rounded-xl text-xs font-bold border ${
            isEligible 
            ? "bg-green-50 border-green-200 text-green-700" 
            : "bg-red-50 border-red-200 text-red-700"
        }`}>
           Status: {isEligible ? "Siap Mendaftar" : "Belum Memenuhi Syarat"}
        </div>
      </div>

      {/* PROGRESS BANNER */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-6">
         <div className="relative w-16 h-16 shrink-0">
             <svg className="w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="#f3f4f6" strokeWidth="6" fill="transparent" />
                <circle cx="32" cy="32" r="28" stroke="#FDB813" strokeWidth="6" fill="transparent" 
                    strokeDasharray={175} 
                    strokeDashoffset={175 - (175 * (completedCount/totalCount))} 
                    className="transition-all duration-1000 ease-out"
                />
             </svg>
             <span className="absolute inset-0 flex items-center justify-center font-bold text-sm text-gray-900">
                {Math.round((completedCount/totalCount)*100)}%
             </span>
         </div>
         <div>
            <h3 className="font-bold text-gray-900 text-lg">Kelengkapan Berkas Yudisium</h3>
            <p className="text-sm text-gray-500">
               Anda telah memenuhi {completedCount} dari {totalCount} persyaratan wajib. Lengkapi sisanya sebelum tanggal 20 Maret 2026.
            </p>
         </div>
      </div>

      {/* CHECKLIST */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
         <div className="p-4 bg-gray-50 border-b border-gray-100 font-bold text-gray-700 text-sm">
            Daftar Persyaratan
         </div>
         <div className="divide-y divide-gray-50">
            {REQUIREMENTS.map((req) => (
               <div key={req.id} className="p-5 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                  <div className={`mt-0.5 shrink-0`}>
                     {req.status ? <CheckCircle className="w-6 h-6 text-green-500" /> : <XCircle className="w-6 h-6 text-red-400" />}
                  </div>
                  <div className="flex-1">
                     <div className="flex justify-between items-start">
                        <h4 className={`font-bold text-sm ${req.status ? "text-gray-900" : "text-gray-600"}`}>{req.label}</h4>
                        {!req.status && (
                            <button className="text-xs font-bold text-unsil-primary border border-unsil-primary px-3 py-1 rounded-lg hover:bg-unsil-primary hover:text-white transition-colors flex items-center gap-1">
                               <UploadCloud className="w-3 h-3" /> Upload
                            </button>
                        )}
                     </div>
                     <p className={`text-xs mt-1 ${req.status ? "text-green-600" : "text-red-500"}`}>
                        {req.note}
                     </p>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* REGISTER BUTTON */}
      <div className="sticky bottom-6 z-10 flex justify-end">
         <button 
            disabled={!isEligible}
            className={`px-8 py-4 rounded-xl font-bold text-white shadow-xl transition-all flex items-center gap-2 ${
                isEligible 
                ? "bg-unsil-dark hover:bg-black hover:-translate-y-1" 
                : "bg-gray-300 cursor-not-allowed"
            }`}
         >
            <Award className="w-5 h-5" />
            Daftar Wisuda Sekarang
         </button>
      </div>

    </div>
  );
}