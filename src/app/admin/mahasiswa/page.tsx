"use client";

import { useState } from "react";
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  Download, 
  Trash2, 
  Edit,
  UserCheck,
  UserX
} from "lucide-react";

// Tipe Data Mahasiswa
type Student = {
  id: number;
  npm: string;
  name: string;
  prodi: string;
  angkatan: number;
  status: "Aktif" | "Cuti" | "Lulus" | "DO/Keluar" | "Non-Aktif";
  ipk: number;
  sks: number;
};

const STUDENTS: Student[] = [
  { id: 1, npm: "217006001", name: "Rhafi Gunawan", prodi: "Informatika", angkatan: 2021, status: "Aktif", ipk: 3.85, sks: 118 },
  { id: 2, npm: "217006002", name: "Indri Cantika", prodi: "Informatika", angkatan: 2021, status: "Aktif", ipk: 3.90, sks: 120 },
  { id: 3, npm: "227006045", name: "Budi Santoso", prodi: "Sistem Informasi", angkatan: 2022, status: "Cuti", ipk: 3.50, sks: 64 },
  { id: 4, npm: "207006011", name: "Siti Aminah", prodi: "Informatika", angkatan: 2020, status: "Lulus", ipk: 3.75, sks: 144 },
  { id: 5, npm: "237006088", name: "Joko Anwar", prodi: "Informatika", angkatan: 2023, status: "Non-Aktif", ipk: 0.00, sks: 0 },
];

export default function DataMahasiswaPage() {
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  // Helper Warna Status
  const getStatusColor = (status: string) => {
    switch(status) {
      case "Aktif": return "bg-green-100 text-green-700";
      case "Cuti": return "bg-yellow-100 text-yellow-700";
      case "Lulus": return "bg-blue-100 text-blue-700";
      case "DO/Keluar": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-500";
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Data Mahasiswa</h1>
          <p className="text-gray-500 text-sm">Kelola data induk mahasiswa Universitas Siliwangi.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl text-sm hover:bg-gray-50">
              <Download className="w-4 h-4" /> Export CSV
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-unsil-primary text-white font-bold rounded-xl text-sm shadow-md hover:bg-yellow-600 transition-colors">
              <Plus className="w-4 h-4" /> Tambah Mahasiswa
           </button>
        </div>
      </div>

      {/* FILTERS & SEARCH */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between">
         <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0">
            {["Semua", "Aktif", "Cuti", "Lulus", "Non-Aktif"].map((status) => (
               <button 
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${
                     filterStatus === status 
                     ? "bg-gray-900 text-white" 
                     : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                  }`}
               >
                  {status}
               </button>
            ))}
         </div>
         <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari NPM atau Nama..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-unsil-primary/50"
            />
         </div>
      </div>

      {/* TABLE DATA */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
         <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
               <tr>
                  <th className="px-6 py-4 font-bold">Mahasiswa</th>
                  <th className="px-6 py-4 font-bold">Prodi & Angkatan</th>
                  <th className="px-6 py-4 font-bold text-center">Status</th>
                  <th className="px-6 py-4 font-bold text-center">IPK / SKS</th>
                  <th className="px-6 py-4 font-bold text-right">Aksi</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {STUDENTS.map((mhs) => (
                  <tr key={mhs.id} className="hover:bg-gray-50 transition-colors group">
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500 text-xs">
                              {mhs.name.charAt(0)}
                           </div>
                           <div>
                              <p className="font-bold text-gray-900">{mhs.name}</p>
                              <p className="text-xs text-gray-500 font-mono">{mhs.npm}</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <p className="text-gray-900 font-medium">{mhs.prodi}</p>
                        <p className="text-xs text-gray-500">{mhs.angkatan}</p>
                     </td>
                     <td className="px-6 py-4 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${getStatusColor(mhs.status)}`}>
                           {mhs.status}
                        </span>
                     </td>
                     <td className="px-6 py-4 text-center">
                        <p className="font-bold text-gray-900">{mhs.ipk}</p>
                        <p className="text-xs text-gray-400">{mhs.sks} SKS</p>
                     </td>
                     <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg" title="Edit">
                              <Edit className="w-4 h-4" />
                           </button>
                           {mhs.status === "Aktif" ? (
                              <button className="p-2 text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-lg" title="Non-Aktifkan">
                                 <UserX className="w-4 h-4" />
                              </button>
                           ) : (
                              <button className="p-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg" title="Aktifkan">
                                 <UserCheck className="w-4 h-4" />
                              </button>
                           )}
                        </div>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
         {/* Pagination Mockup */}
         <div className="p-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500">
            <span>Menampilkan 1-5 dari 12,450 data</span>
            <div className="flex gap-2">
               <button className="px-3 py-1 border rounded hover:bg-gray-50">Prev</button>
               <button className="px-3 py-1 border rounded hover:bg-gray-50">Next</button>
            </div>
         </div>
      </div>

    </div>
  );
}