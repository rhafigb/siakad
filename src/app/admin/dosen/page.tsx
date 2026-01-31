"use client";

import { useState } from "react";
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Download, 
  Edit,
  Trash2,
  GraduationCap
} from "lucide-react";

const LECTURERS = [
  { id: 1, nidn: "0420058501", name: "Alam Rahmatulloh, S.T., M.T.", jabatan: "Lektor", status: "Aktif", homebase: "Informatika" },
  { id: 2, nidn: "0415039002", name: "Rahmi Nur Shofa, S.T., M.T.", jabatan: "Asisten Ahli", status: "Aktif", homebase: "Informatika" },
  { id: 3, nidn: "0410088803", name: "Dr. Ardiansyah, S.Kom., M.Kom.", jabatan: "Lektor Kepala", status: "Tugas Belajar", homebase: "Sistem Informasi" },
  { id: 4, nidn: "0422119101", name: "Husni Mubarok, S.T., M.Kom.", jabatan: "Lektor", status: "Cuti", homebase: "Informatika" },
];

export default function DataDosenPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Data Dosen</h1>
          <p className="text-gray-500 text-sm">Manajemen data tenaga pengajar dan staf akademik.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl text-sm hover:bg-gray-50">
              <Download className="w-4 h-4" /> Export CSV
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-unsil-primary text-white font-bold rounded-xl text-sm shadow-md hover:bg-yellow-600 transition-colors">
              <Plus className="w-4 h-4" /> Tambah Dosen
           </button>
        </div>
      </div>

      {/* SEARCH & STATS */}
      <div className="flex flex-col md:flex-row gap-4">
         <div className="flex-1 relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari NIDN atau Nama Dosen..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-unsil-primary/50"
            />
         </div>
         <div className="flex gap-4">
             <div className="px-6 py-2 bg-white border border-gray-200 rounded-xl flex flex-col justify-center min-w-30">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Total Dosen</span>
                <span className="text-xl font-bold text-gray-900">485</span>
             </div>
             <div className="px-6 py-2 bg-white border border-gray-200 rounded-xl flex flex-col justify-center min-w-30">
                <span className="text-[10px] text-gray-500 font-bold uppercase">S3 / Doktor</span>
                <span className="text-xl font-bold text-blue-600">42</span>
             </div>
         </div>
      </div>

      {/* TABLE DATA */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
         <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
               <tr>
                  <th className="px-6 py-4 font-bold">Nama Lengkap & Gelar</th>
                  <th className="px-6 py-4 font-bold">NIDN / NIP</th>
                  <th className="px-6 py-4 font-bold">Homebase</th>
                  <th className="px-6 py-4 font-bold">Jabatan</th>
                  <th className="px-6 py-4 font-bold text-center">Status</th>
                  <th className="px-6 py-4 font-bold text-right">Aksi</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {LECTURERS.map((dosen) => (
                  <tr key={dosen.id} className="hover:bg-gray-50 transition-colors group">
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                              <GraduationCap className="w-5 h-5" />
                           </div>
                           <p className="font-bold text-gray-900">{dosen.name}</p>
                        </div>
                     </td>
                     <td className="px-6 py-4 font-mono text-gray-600">{dosen.nidn}</td>
                     <td className="px-6 py-4 text-gray-900">{dosen.homebase}</td>
                     <td className="px-6 py-4 text-gray-600">{dosen.jabatan}</td>
                     <td className="px-6 py-4 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                           dosen.status === 'Aktif' ? 'bg-green-100 text-green-700' : 
                           dosen.status === 'Tugas Belajar' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                        }`}>
                           {dosen.status}
                        </span>
                     </td>
                     <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg" title="Edit">
                              <Edit className="w-4 h-4" />
                           </button>
                           <button className="p-2 text-red-500 bg-red-50 hover:bg-red-100 rounded-lg" title="Hapus">
                              <Trash2 className="w-4 h-4" />
                           </button>
                        </div>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>

    </div>
  );
}