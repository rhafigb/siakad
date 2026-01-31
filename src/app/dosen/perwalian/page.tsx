"use client";

import { useState } from "react";
import { 
  CheckCircle, 
  XCircle, 
  MessageCircle, 
  Eye, 
  Search,
  ChevronDown,
  ChevronUp
} from "lucide-react";

// Tipe Data Mahasiswa Wali
type Advisee = {
  id: number;
  npm: string;
  name: string;
  semester: number;
  ipk: number;
  sksTaken: number;
  maxSks: number;
  status: "Menunggu Validasi" | "Disetujui" | "Revisi" | "Belum Mengisi";
  courses: string[]; // List mata kuliah yang diambil
};

const ADVISEES: Advisee[] = [
  { 
    id: 1, npm: "217006001", name: "Rhafi Gunawan", semester: 6, ipk: 3.85, sksTaken: 24, maxSks: 24, status: "Menunggu Validasi",
    courses: ["Pemrograman Web Lanjut", "Kecerdasan Buatan", "Metodologi Penelitian", "Jaringan Komputer", "Mobile Programming", "Technopreneurship", "Cloud Computing", "Kerja Praktek"]
  },
  { 
    id: 2, npm: "217006002", name: "Indri Cantika", semester: 6, ipk: 3.90, sksTaken: 22, maxSks: 24, status: "Disetujui",
    courses: []
  },
  { 
    id: 3, npm: "217006003", name: "Deden A", semester: 6, ipk: 2.75, sksTaken: 20, maxSks: 20, status: "Menunggu Validasi",
    courses: ["Pemrograman Web Lanjut", "Sistem Operasi (Ulang)", "Jaringan Komputer", "Bahasa Inggris"]
  },
  { 
    id: 4, npm: "217006005", name: "Budi Santoso", semester: 6, ipk: 3.50, sksTaken: 0, maxSks: 24, status: "Belum Mengisi",
    courses: []
  }
];

export default function PerwalianPage() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Helper Status Badge
  const getStatusBadge = (status: string) => {
    switch(status) {
       case "Disetujui": return "bg-green-100 text-green-700";
       case "Menunggu Validasi": return "bg-blue-100 text-blue-700";
       case "Revisi": return "bg-orange-100 text-orange-700";
       default: return "bg-gray-100 text-gray-500";
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Perwalian Akademik</h1>
          <p className="text-gray-500 text-sm">Validasi Kartu Rencana Studi (KRS) Mahasiswa Wali.</p>
        </div>
        
        <div className="relative">
           <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
           <input 
             type="text" 
             placeholder="Cari Nama / NPM..." 
             className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-unsil-primary"
           />
        </div>
      </div>

      {/* LIST MAHASISWA */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
               <thead className="bg-gray-50 text-gray-600">
                  <tr>
                     <th className="px-6 py-4 font-bold">Mahasiswa</th>
                     <th className="px-6 py-4 font-bold text-center">Semester</th>
                     <th className="px-6 py-4 font-bold text-center">IPK Lalu</th>
                     <th className="px-6 py-4 font-bold text-center">SKS Diambil</th>
                     <th className="px-6 py-4 font-bold text-center">Status</th>
                     <th className="px-6 py-4 font-bold text-right">Aksi</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {ADVISEES.map((mhs) => (
                     <>
                        <tr key={mhs.id} className={`hover:bg-gray-50 transition-colors ${expandedId === mhs.id ? "bg-gray-50" : ""}`}>
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                 <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 text-xs font-bold">
                                    {mhs.name.charAt(0)}
                                 </div>
                                 <div>
                                    <p className="font-bold text-gray-900">{mhs.name}</p>
                                    <p className="text-xs text-gray-500 font-mono">{mhs.npm}</p>
                                 </div>
                              </div>
                           </td>
                           <td className="px-6 py-4 text-center">{mhs.semester}</td>
                           <td className="px-6 py-4 text-center font-bold">{mhs.ipk}</td>
                           <td className="px-6 py-4 text-center">
                              <span className={`font-bold ${mhs.sksTaken > mhs.maxSks ? "text-red-500" : "text-gray-900"}`}>
                                 {mhs.sksTaken}
                              </span>
                              <span className="text-gray-400 text-xs"> / {mhs.maxSks}</span>
                           </td>
                           <td className="px-6 py-4 text-center">
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusBadge(mhs.status)}`}>
                                 {mhs.status}
                              </span>
                           </td>
                           <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                 {mhs.status === "Menunggu Validasi" && (
                                    <>
                                       <button className="p-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg" title="Setujui">
                                          <CheckCircle className="w-5 h-5" />
                                       </button>
                                       <button className="p-2 text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-lg" title="Minta Revisi">
                                          <MessageCircle className="w-5 h-5" />
                                       </button>
                                    </>
                                 )}
                                 <button 
                                    onClick={() => toggleExpand(mhs.id)}
                                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg flex items-center gap-1 text-xs font-bold"
                                 >
                                    {expandedId === mhs.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                    Detail
                                 </button>
                              </div>
                           </td>
                        </tr>
                        
                        {/* EXPANDABLE ROW DETAIL */}
                        {expandedId === mhs.id && (
                           <tr className="bg-gray-50/50">
                              <td colSpan={6} className="px-6 py-4 border-t border-gray-100">
                                 <div className="bg-white border border-gray-200 rounded-xl p-4">
                                    <h4 className="font-bold text-sm text-gray-900 mb-3 flex items-center gap-2">
                                       <Eye className="w-4 h-4 text-unsil-primary" />
                                       Daftar Mata Kuliah yang Diambil ({mhs.courses.length})
                                    </h4>
                                    {mhs.courses.length > 0 ? (
                                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                          {mhs.courses.map((mk, idx) => (
                                             <div key={idx} className="p-3 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-700">
                                                {mk}
                                             </div>
                                          ))}
                                       </div>
                                    ) : (
                                       <p className="text-sm text-gray-400 italic">Belum ada mata kuliah yang diambil.</p>
                                    )}
                                 </div>
                              </td>
                           </tr>
                        )}
                     </>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}