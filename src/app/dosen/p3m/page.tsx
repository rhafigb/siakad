"use client";

import { useState } from "react";
import { 
  BookOpen, 
  Users, 
  Award, 
  Plus, 
  ExternalLink, 
  FileText,
  TrendingUp,
  CheckCircle2,
  Clock,
  XCircle
} from "lucide-react";

// Tipe Data Aktivitas
type Activity = {
  id: number;
  title: string;
  role: "Ketua" | "Anggota";
  schema: string;
  year: string;
  fund: string;
  status: "Diterima" | "Sedang Berjalan" | "Selesai" | "Ditolak" | "Diajukan";
};

// Data Dummy Penelitian
const RESEARCH_DATA: Activity[] = [
  { id: 1, title: "Implementasi Deep Learning untuk Deteksi Penyakit Tanaman Padi", role: "Ketua", schema: "Penelitian Dosen Pemula", year: "2025", fund: "Rp 20.000.000", status: "Sedang Berjalan" },
  { id: 2, title: "Analisis Sentimen Masyarakat terhadap Kebijakan Smart City", role: "Anggota", schema: "Penelitian Dasar Unggulan", year: "2024", fund: "Rp 15.000.000", status: "Selesai" },
  { id: 3, title: "Pengembangan Framework Keamanan IoT berbasis Blockchain", role: "Ketua", schema: "Hibah Bersaing", year: "2026", fund: "Rp 45.000.000", status: "Diajukan" },
];

// Data Dummy Pengabdian
const SERVICE_DATA: Activity[] = [
  { id: 1, title: "Pelatihan Digital Marketing untuk UMKM Batik Tasikmalaya", role: "Ketua", schema: "PKM Masyarakat", year: "2025", fund: "Rp 10.000.000", status: "Diterima" },
  { id: 2, title: "Workshop Pengenalan Coding untuk Siswa SMK", role: "Anggota", schema: "PKM Sekolah", year: "2024", fund: "Rp 5.000.000", status: "Selesai" },
];

export default function P3MPage() {
  const [activeTab, setActiveTab] = useState<"penelitian" | "pengabdian">("penelitian");

  const currentData = activeTab === "penelitian" ? RESEARCH_DATA : SERVICE_DATA;

  // Helper Status Color
  const getStatusColor = (status: string) => {
    switch(status) {
      case "Selesai": return "bg-green-100 text-green-700 border-green-200";
      case "Sedang Berjalan": return "bg-blue-100 text-blue-700 border-blue-200";
      case "Diterima": return "bg-teal-100 text-teal-700 border-teal-200";
      case "Diajukan": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Ditolak": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    if (status === "Diajukan") return <Clock className="w-3 h-3" />;
    if (status === "Ditolak") return <XCircle className="w-3 h-3" />;
    return <CheckCircle2 className="w-3 h-3" />;
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* HEADER & SINTA PROFILE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Title Section */}
        <div className="lg:col-span-2 space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">Penelitian & Pengabdian</h1>
          <p className="text-gray-500 text-sm">Kelola riwayat Tridharma Perguruan Tinggi dan publikasi ilmiah.</p>
          
          <div className="flex gap-4 mt-6">
             <button className="flex items-center gap-2 px-5 py-2.5 bg-unsil-dark text-white rounded-xl font-bold shadow-md hover:bg-black transition-all">
                <Plus className="w-4 h-4" />
                Ajukan Proposal Baru
             </button>
             <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all">
                <ExternalLink className="w-4 h-4" />
                Sinkronisasi SINTA
             </button>
          </div>
        </div>

        {/* SINTA Card Widget */}
        <div className="bg-linear-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
           <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center font-bold text-xs">SINTA</div>
                    <div>
                       <h3 className="font-bold text-lg">Alam Rahmatulloh</h3>
                       <p className="text-blue-200 text-xs">ID: 6098211</p>
                    </div>
                 </div>
                 <div className="bg-white/20 px-2 py-1 rounded text-[10px] font-bold uppercase">Verified</div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-white/10">
                 <div>
                    <p className="text-blue-200 text-xs mb-1">Score Overall</p>
                    <p className="text-xl font-bold">1,240</p>
                 </div>
                 <div>
                    <p className="text-blue-200 text-xs mb-1">3 Yr Score</p>
                    <p className="text-xl font-bold">450</p>
                 </div>
                 <div>
                    <p className="text-blue-200 text-xs mb-1">H-Index</p>
                    <p className="text-xl font-bold">4</p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* STATS OVERVIEW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600">
               <FileText className="w-5 h-5" />
            </div>
            <div>
               <p className="text-xs text-gray-500">Total Proposal</p>
               <p className="font-bold text-gray-900 text-lg">12</p>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-600">
               <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
               <p className="text-xs text-gray-500">Didanai</p>
               <p className="font-bold text-gray-900 text-lg">8</p>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600">
               <Award className="w-5 h-5" />
            </div>
            <div>
               <p className="text-xs text-gray-500">HKI / Paten</p>
               <p className="font-bold text-gray-900 text-lg">3</p>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
               <TrendingUp className="w-5 h-5" />
            </div>
            <div>
               <p className="text-xs text-gray-500">Sitasi</p>
               <p className="font-bold text-gray-900 text-lg">42</p>
            </div>
         </div>
      </div>

      {/* CONTENT TABS */}
      <div>
        <div className="flex gap-4 border-b border-gray-200 mb-6">
           <button 
             onClick={() => setActiveTab("penelitian")}
             className={`pb-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === "penelitian" 
                ? "border-unsil-primary text-unsil-primary" 
                : "border-transparent text-gray-500 hover:text-gray-700"
             }`}
           >
              <BookOpen className="w-4 h-4" />
              Riwayat Penelitian
           </button>
           <button 
             onClick={() => setActiveTab("pengabdian")}
             className={`pb-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === "pengabdian" 
                ? "border-unsil-primary text-unsil-primary" 
                : "border-transparent text-gray-500 hover:text-gray-700"
             }`}
           >
              <Users className="w-4 h-4" />
              Pengabdian Masyarakat
           </button>
        </div>

        {/* LIST CARD */}
        <div className="space-y-4">
           {currentData.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-unsil-primary/30 transition-all group">
                 <div className="flex flex-col md:flex-row justify-between gap-4">
                    <div className="flex-1">
                       <div className="flex items-start justify-between mb-2">
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider rounded">
                             {item.schema}
                          </span>
                          <span className="text-xs font-bold text-gray-400">{item.year}</span>
                       </div>
                       <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-unsil-primary transition-colors">
                          {item.title}
                       </h3>
                       <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                             <Users className="w-4 h-4" /> Peran: <span className="font-semibold text-gray-700">{item.role}</span>
                          </span>
                          <span className="flex items-center gap-1">
                             <Award className="w-4 h-4" /> Dana: <span className="font-semibold text-gray-700">{item.fund}</span>
                          </span>
                       </div>
                    </div>
                    
                    <div className="flex flex-col items-end justify-center">
                       <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${getStatusColor(item.status)}`}>
                          {getStatusIcon(item.status)}
                          {item.status}
                       </span>
                       {item.status === "Sedang Berjalan" && (
                          <button className="mt-3 text-xs font-bold text-blue-600 hover:underline">
                             Upload Laporan Kemajuan
                          </button>
                       )}
                    </div>
                 </div>
              </div>
           ))}
        </div>
      </div>

    </div>
  );
}