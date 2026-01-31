"use client";

import { useState } from "react";
import { 
  FileText, 
  Plus, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Download,
  Search,
  FileSignature
} from "lucide-react";

// Tipe Data
type LetterRequest = {
  id: string;
  type: string;
  date: string;
  status: "Menunggu" | "Diproses" | "Selesai" | "Ditolak";
  note: string;
};

// Data Dummy
const HISTORY_DATA: LetterRequest[] = [
  { id: "SRT/2026/01/005", type: "Surat Keterangan Aktif Kuliah", date: "28 Jan 2026", status: "Selesai", note: "Untuk keperluan BPJS" },
  { id: "SRT/2025/11/112", type: "Surat Pengantar Magang", date: "15 Nov 2025", status: "Selesai", note: "PT. Telkom Indonesia" },
  { id: "SRT/2025/08/023", type: "Pengajuan Cuti Akademik", date: "01 Agu 2025", status: "Ditolak", note: "Berkas pendukung tidak lengkap" },
];

export default function SuratPage() {
  const [activeTab, setActiveTab] = useState<"buat" | "riwayat">("buat");

  // Helper Status Color
  const getStatusBadge = (status: string) => {
    switch(status) {
      case "Selesai": return "bg-green-100 text-green-700 border-green-200";
      case "Ditolak": return "bg-red-100 text-red-700 border-red-200";
      case "Diproses": return "bg-blue-100 text-blue-700 border-blue-200";
      default: return "bg-yellow-100 text-yellow-700 border-yellow-200";
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Layanan Surat Akademik</h1>
        <p className="text-gray-500 text-sm">Ajukan surat keterangan resmi tanpa perlu datang ke loket TU.</p>
      </div>

      {/* TABS */}
      <div className="flex gap-2 border-b border-gray-200">
        <button 
          onClick={() => setActiveTab("buat")}
          className={`px-6 py-3 text-sm font-bold border-b-2 transition-colors ${
            activeTab === "buat" 
            ? "border-unsil-primary text-unsil-primary" 
            : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Buat Pengajuan Baru
        </button>
        <button 
          onClick={() => setActiveTab("riwayat")}
          className={`px-6 py-3 text-sm font-bold border-b-2 transition-colors ${
            activeTab === "riwayat" 
            ? "border-unsil-primary text-unsil-primary" 
            : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Riwayat Pengajuan
        </button>
      </div>

      {/* CONTENT: TAB BUAT */}
      {activeTab === "buat" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
           {/* Card 1 */}
           <div className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-unsil-primary/30 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                 <FileSignature className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Surat Keterangan Aktif</h3>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                 Dokumen yang menyatakan status mahasiswa aktif pada semester berjalan. Biasanya untuk Tunjangan Gaji Ortu, BPJS, dll.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-bold group-hover:bg-unsil-dark group-hover:text-white group-hover:border-transparent transition-all">
                 <Plus className="w-4 h-4" />
                 Ajukan
              </button>
           </div>

           {/* Card 2 */}
           <div className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-unsil-primary/30 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                 <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Surat Pengantar Magang</h3>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                 Surat resmi dari kampus yang ditujukan kepada instansi/perusahaan tempat pelaksanaan Kerja Praktek.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-bold group-hover:bg-unsil-dark group-hover:text-white group-hover:border-transparent transition-all">
                 <Plus className="w-4 h-4" />
                 Ajukan
              </button>
           </div>

           {/* Card 3 */}
           <div className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-unsil-primary/30 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                 <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Pengajuan Cuti Akademik</h3>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                 Permohonan penundaan masa studi sementara (maksimal 2 semester). Wajib melampirkan alasan yang jelas.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-bold group-hover:bg-unsil-dark group-hover:text-white group-hover:border-transparent transition-all">
                 <Plus className="w-4 h-4" />
                 Ajukan
              </button>
           </div>
        </div>
      )}

      {/* CONTENT: TAB RIWAYAT */}
      {activeTab === "riwayat" && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in duration-300">
           <div className="p-4 border-b border-gray-50 flex gap-4">
              <div className="relative flex-1">
                 <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                 <input type="text" placeholder="Cari nomor surat..." className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-unsil-primary" />
              </div>
           </div>
           <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500">
                 <tr>
                    <th className="px-6 py-4 font-bold text-xs uppercase">Nomor Surat</th>
                    <th className="px-6 py-4 font-bold text-xs uppercase">Jenis Layanan</th>
                    <th className="px-6 py-4 font-bold text-xs uppercase">Tgl Pengajuan</th>
                    <th className="px-6 py-4 font-bold text-xs uppercase text-center">Status</th>
                    <th className="px-6 py-4 font-bold text-xs uppercase text-right">Aksi</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                 {HISTORY_DATA.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                       <td className="px-6 py-4 font-mono text-gray-600 text-xs">{item.id}</td>
                       <td className="px-6 py-4">
                          <p className="font-bold text-gray-900">{item.type}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.note}</p>
                       </td>
                       <td className="px-6 py-4 text-gray-600">{item.date}</td>
                       <td className="px-6 py-4 text-center">
                          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadge(item.status)}`}>
                             {item.status}
                          </span>
                       </td>
                       <td className="px-6 py-4 text-right">
                          {item.status === "Selesai" ? (
                             <button className="inline-flex items-center gap-1 text-unsil-primary hover:text-black font-bold text-xs transition-colors">
                                <Download className="w-3.5 h-3.5" />
                                Unduh
                             </button>
                          ) : (
                             <span className="text-gray-300">-</span>
                          )}
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      )}

    </div>
  );
}