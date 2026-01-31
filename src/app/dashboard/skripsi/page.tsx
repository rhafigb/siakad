"use client";

import { 
  Book, 
  UserCheck, 
  CalendarDays, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Plus
} from "lucide-react";

// Data Dummy Tahapan Skripsi
const STAGES = [
  { id: 1, title: "Pengajuan Judul", status: "Selesai", date: "10 Jan 2026", desc: "Judul: Rancang Bangun Sistem Smart Campus berbasis AI" },
  { id: 2, title: "Penetapan Pembimbing", status: "Selesai", date: "15 Jan 2026", desc: "Pembimbing 1: Alam Rahmatulloh, S.T., M.T. | Pembimbing 2: Rahmi Nur Shofa, S.T., M.T." },
  { id: 3, title: "Seminar Proposal", status: "Diproses", date: "Est. Feb 2026", desc: "Menunggu jadwal seminar dari Koordinator Skripsi." },
  { id: 4, title: "Bimbingan Skripsi", status: "Menunggu", date: "-", desc: "Minimal 8x bimbingan tercatat di Logbook." },
  { id: 5, title: "Sidang Akhir", status: "Menunggu", date: "-", desc: "Syarat: Lulus Sempro & Bebas Pustaka." },
];

// Data Dummy Log Bimbingan
const LOGS = [
  { date: "20 Jan 2026", topic: "Revisi BAB 1 (Latar Belakang)", dosen: "P1", status: "Disetujui" },
  { date: "25 Jan 2026", topic: "Diskusi Metodologi Penelitian", dosen: "P2", status: "Revisi" },
];

export default function SkripsiPage() {
  
  // Helper Warna Status
  const getStatusColor = (status: string) => {
    switch(status) {
      case "Selesai": return "bg-green-500 text-white border-green-500";
      case "Diproses": return "bg-blue-500 text-white border-blue-500";
      default: return "bg-white text-gray-300 border-gray-200";
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tugas Akhir / Skripsi</h1>
          <p className="text-gray-500 text-sm">Monitoring progres penyelesaian studi akhir.</p>
        </div>
        <div className="px-4 py-2 bg-blue-50 border border-blue-100 rounded-xl text-blue-700 text-xs font-bold flex items-center gap-2">
           <Book className="w-4 h-4" />
           Status: Sedang Berjalan
        </div>
      </div>

      {/* TRACKING PROGRESS (Horizontal Stepper) */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
        <h3 className="font-bold text-gray-900 mb-6">Timeline Progres</h3>
        <div className="flex items-start min-w-200">
          {STAGES.map((stage, idx) => (
            <div key={idx} className="flex-1 relative group">
               {/* Garis Penghubung */}
               {idx !== STAGES.length - 1 && (
                 <div className={`absolute top-4 left-1/2 w-full h-1 ${
                    stage.status === "Selesai" ? "bg-green-500" : "bg-gray-100"
                 }`}></div>
               )}
               
               <div className="relative flex flex-col items-center text-center px-2">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 z-10 font-bold text-sm mb-3 transition-colors ${getStatusColor(stage.status)}`}>
                     {stage.status === "Selesai" ? <CheckCircle className="w-5 h-5" /> : idx + 1}
                  </div>
                  <h4 className={`text-sm font-bold mb-1 ${stage.status === "Menunggu" ? "text-gray-400" : "text-gray-900"}`}>{stage.title}</h4>
                  <span className="text-[10px] bg-gray-50 px-2 py-0.5 rounded text-gray-500">{stage.date}</span>
               </div>
            </div>
          ))}
        </div>
        
        {/* Detail Kotak Info (Muncul untuk tahap aktif) */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-4 items-start">
           <div className="p-2 bg-white rounded-lg text-blue-600 shadow-sm">
              <Clock className="w-5 h-5" />
           </div>
           <div>
              <h4 className="font-bold text-blue-800 text-sm">Tahap Saat Ini: Seminar Proposal</h4>
              <p className="text-xs text-blue-600 mt-1">
                 Berkas proposal Anda sedang diverifikasi oleh Koordinator Skripsi. Harap cek notifikasi secara berkala untuk jadwal seminar.
              </p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* LEFT: INFO SKRIPSI */}
         <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
               <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-unsil-primary" />
                  Detail Skripsi
               </h3>
               <div className="space-y-4 text-sm">
                  <div>
                     <p className="text-gray-400 text-xs mb-1">Judul Penelitian</p>
                     <p className="font-bold text-gray-800 leading-snug">
                        Rancang Bangun Sistem Smart Campus berbasis AI untuk Deteksi Kerumunan
                     </p>
                  </div>
                  <div>
                     <p className="text-gray-400 text-xs mb-1">Bidang Kajian</p>
                     <span className="px-2 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded">Artificial Intelligence</span>
                  </div>
                  <div className="pt-4 border-t border-gray-50">
                     <p className="text-gray-400 text-xs mb-2">Dosen Pembimbing</p>
                     <div className="space-y-2">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold">P1</div>
                           <div>
                              <p className="font-bold text-xs text-gray-900">Alam Rahmatulloh, S.T., M.T.</p>
                              <p className="text-[10px] text-gray-400">NIDN. 0420058501</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold">P2</div>
                           <div>
                              <p className="font-bold text-xs text-gray-900">Rahmi Nur Shofa, S.T., M.T.</p>
                              <p className="text-[10px] text-gray-400">NIDN. 0415039002</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* RIGHT: LOGBOOK BIMBINGAN */}
         <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
               <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                     <CalendarDays className="w-5 h-5 text-unsil-primary" />
                     Logbook Bimbingan
                  </h3>
                  <button className="flex items-center gap-1 text-xs font-bold bg-unsil-dark text-white px-3 py-1.5 rounded-lg hover:bg-black transition-colors">
                     <Plus className="w-3.5 h-3.5" />
                     Tambah Log
                  </button>
               </div>
               
               <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-gray-500">
                     <tr>
                        <th className="px-6 py-4 font-bold text-xs uppercase w-32">Tanggal</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase">Topik Bahasan</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase text-center w-24">Dosen</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase text-right w-32">Paraf</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                     {LOGS.map((log, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                           <td className="px-6 py-4 text-gray-600 font-mono text-xs">{log.date}</td>
                           <td className="px-6 py-4 font-medium text-gray-900">{log.topic}</td>
                           <td className="px-6 py-4 text-center">
                              <span className="px-2 py-1 bg-gray-100 rounded text-xs font-bold text-gray-600">{log.dosen}</span>
                           </td>
                           <td className="px-6 py-4 text-right">
                              {log.status === "Disetujui" ? (
                                 <span className="inline-flex items-center gap-1 text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">
                                    <CheckCircle className="w-3 h-3" /> Valid
                                 </span>
                              ) : (
                                 <span className="inline-flex items-center gap-1 text-orange-600 text-xs font-bold bg-orange-50 px-2 py-1 rounded-full">
                                    <AlertCircle className="w-3 h-3" /> Revisi
                                 </span>
                              )}
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
               {LOGS.length === 0 && (
                   <div className="p-8 text-center text-gray-400">Belum ada catatan bimbingan.</div>
               )}
            </div>
         </div>

      </div>
    </div>
  );
}