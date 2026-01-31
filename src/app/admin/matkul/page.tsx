"use client";

import { useState } from "react";
import { 
  Database, 
  Search, 
  Plus, 
  Layers,
  MoreVertical
} from "lucide-react";

const COURSES = [
  { code: "IF401", name: "Pemrograman Web Lanjut", sks: 3, semester: 4, type: "Wajib", prodi: "Informatika" },
  { code: "IF402", name: "Kecerdasan Buatan", sks: 3, semester: 4, type: "Wajib", prodi: "Informatika" },
  { code: "IF505", name: "Cloud Computing", sks: 3, semester: 5, type: "Pilihan", prodi: "Informatika" },
  { code: "SI301", name: "Manajemen Proyek SI", sks: 3, semester: 3, type: "Wajib", prodi: "Sistem Informasi" },
  { code: "UN101", name: "Pendidikan Agama", sks: 2, semester: 1, type: "MKU", prodi: "Semua" },
];

export default function DataMatkulPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Data Mata Kuliah</h1>
          <p className="text-gray-500 text-sm">Manajemen Kurikulum 2021 & 2025 (MBKM).</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-unsil-primary text-white font-bold rounded-xl text-sm shadow-md hover:bg-yellow-600 transition-colors">
            <Plus className="w-4 h-4" /> Tambah Mata Kuliah
        </button>
      </div>

      {/* STATS SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
               <Database className="w-6 h-6" />
            </div>
            <div>
               <p className="text-xs text-gray-500">Total Matkul</p>
               <h3 className="text-xl font-bold">142</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-lg">
               <Layers className="w-6 h-6" />
            </div>
            <div>
               <p className="text-xs text-gray-500">Matkul Wajib</p>
               <h3 className="text-xl font-bold">110</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
               <Layers className="w-6 h-6" />
            </div>
            <div>
               <p className="text-xs text-gray-500">Matkul Pilihan</p>
               <h3 className="text-xl font-bold">32</h3>
            </div>
         </div>
      </div>

      {/* TABLE DATA */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
         {/* Table Header Controls */}
         <div className="p-4 border-b border-gray-100 flex gap-4">
            <select className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-bold text-gray-700">
               <option>Semua Prodi</option>
               <option>Informatika</option>
               <option>Sistem Informasi</option>
            </select>
            <div className="relative flex-1">
               <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
               <input type="text" placeholder="Cari Kode atau Nama Matkul..." className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-unsil-primary" />
            </div>
         </div>

         <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
               <tr>
                  <th className="px-6 py-4 font-bold">Kode</th>
                  <th className="px-6 py-4 font-bold">Nama Mata Kuliah</th>
                  <th className="px-6 py-4 font-bold text-center">SKS</th>
                  <th className="px-6 py-4 font-bold text-center">Semester</th>
                  <th className="px-6 py-4 font-bold text-center">Sifat</th>
                  <th className="px-6 py-4 font-bold">Prodi</th>
                  <th className="px-6 py-4 font-bold text-right">Aksi</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {COURSES.map((mk, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                     <td className="px-6 py-4 font-mono font-bold text-gray-700">{mk.code}</td>
                     <td className="px-6 py-4 font-bold text-gray-900">{mk.name}</td>
                     <td className="px-6 py-4 text-center">{mk.sks}</td>
                     <td className="px-6 py-4 text-center">{mk.semester}</td>
                     <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${
                           mk.type === 'Wajib' ? 'bg-blue-50 text-blue-600' : 
                           mk.type === 'Pilihan' ? 'bg-purple-50 text-purple-600' : 'bg-gray-100 text-gray-600'
                        }`}>
                           {mk.type}
                        </span>
                     </td>
                     <td className="px-6 py-4 text-gray-600">{mk.prodi}</td>
                     <td className="px-6 py-4 text-right">
                        <button className="text-gray-400 hover:text-gray-600">
                           <MoreVertical className="w-5 h-5" />
                        </button>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>

    </div>
  );
}