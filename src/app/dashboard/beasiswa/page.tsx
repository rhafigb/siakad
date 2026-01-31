"use client";

import { 
  GraduationCap, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Clock,
  ExternalLink
} from "lucide-react";

const SCHOLARSHIPS = [
  {
    id: 1,
    title: "Beasiswa KIP Kuliah Merdeka",
    provider: "Kemendikbud Ristek",
    amount: "Full Tuition + Living Cost",
    deadline: "20 Feb 2026",
    status: "Dibuka",
    type: "Bantuan Pemerintah",
    bg: "bg-blue-600"
  },
  {
    id: 2,
    title: "Djarum Beasiswa Plus",
    provider: "Djarum Foundation",
    amount: "Rp 1.000.000 / bulan",
    deadline: "15 Mar 2026",
    status: "Segera Dibuka",
    type: "Swasta",
    bg: "bg-red-700"
  },
  {
    id: 3,
    title: "Beasiswa PPA (Peningkatan Prestasi Akademik)",
    provider: "Universitas Siliwangi",
    amount: "Potongan UKT",
    deadline: "10 Jan 2026",
    status: "Ditutup",
    type: "Internal",
    bg: "bg-unsil-dark"
  },
  {
    id: 4,
    title: "Beasiswa Bank Indonesia",
    provider: "Bank Indonesia",
    amount: "Rp 1.250.000 / bulan",
    deadline: "01 Apr 2026",
    status: "Segera Dibuka",
    type: "BUMN",
    bg: "bg-blue-800"
  }
];

export default function BeasiswaPage() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Beasiswa & Bantuan Biaya</h1>
          <p className="text-gray-500 text-sm">Temukan peluang pendanaan studi dari pemerintah maupun swasta.</p>
        </div>
        
        {/* Riwayat Button */}
        <button className="px-5 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
           <Clock className="w-4 h-4" />
           Riwayat Pendaftaran
        </button>
      </div>

      {/* FEATURED CARD */}
      <div className="bg-linear-to-r from-unsil-primary to-yellow-600 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg shadow-yellow-500/20">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
               <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">Rekomendasi</span>
               <h2 className="text-2xl font-bold mb-2">Beasiswa Unggulan Kemendikbud</h2>
               <p className="text-white/90 text-sm max-w-lg mb-4">
                  Program beasiswa berprestasi untuk mahasiswa aktif semester 1-3. Mencakup biaya kuliah penuh dan uang saku bulanan.
               </p>
               <div className="flex items-center gap-4 text-xs font-medium">
                  <div className="flex items-center gap-1">
                     <Calendar className="w-4 h-4" /> Deadline: 28 Feb 2026
                  </div>
                  <div className="flex items-center gap-1">
                     <CheckCircle2 className="w-4 h-4" /> IPK Min: 3.25
                  </div>
               </div>
            </div>
            <button className="bg-white text-yellow-700 px-6 py-3 rounded-xl font-bold text-sm hover:bg-yellow-50 transition-colors shadow-sm">
               Daftar Sekarang
            </button>
         </div>
      </div>

      {/* LIST BEASISWA */}
      <div>
         <h3 className="font-bold text-gray-900 mb-4">Daftar Beasiswa Lainnya</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SCHOLARSHIPS.map((item) => (
               <div key={item.id} className="group bg-white p-6 rounded-2xl border border-gray-100 hover:border-unsil-primary/30 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                     <div className="flex gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm ${item.bg}`}>
                           <GraduationCap className="w-6 h-6" />
                        </div>
                        <div>
                           <h4 className="font-bold text-gray-900 group-hover:text-unsil-primary transition-colors">{item.title}</h4>
                           <p className="text-xs text-gray-500 mt-0.5">{item.provider}</p>
                        </div>
                     </div>
                     <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase ${
                        item.status === "Dibuka" ? "bg-green-100 text-green-700" :
                        item.status === "Ditutup" ? "bg-gray-100 text-gray-500" : "bg-yellow-100 text-yellow-700"
                     }`}>
                        {item.status}
                     </span>
                  </div>
                  
                  <div className="space-y-3 border-t border-gray-50 pt-4">
                     <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Benefit</span>
                        <span className="font-bold text-gray-700">{item.amount}</span>
                     </div>
                     <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Batas Akhir</span>
                        <span className={`font-bold ${item.status === 'Ditutup' ? 'text-gray-400 decoration-line-through' : 'text-red-500'}`}>
                           {item.deadline}
                        </span>
                     </div>
                  </div>

                  <div className="mt-4 pt-2">
                     <button 
                        disabled={item.status === "Ditutup"}
                        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
                           item.status === "Ditutup" 
                           ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                           : "border border-gray-200 hover:bg-unsil-dark hover:text-white hover:border-transparent"
                        }`}
                     >
                        {item.status === "Ditutup" ? "Pendaftaran Tutup" : "Lihat Detail"}
                        {item.status !== "Ditutup" && <ExternalLink className="w-3 h-3" />}
                     </button>
                  </div>
               </div>
            ))}
         </div>
      </div>

    </div>
  );
}