"use client";

import { useState } from "react";
import { 
  Save, 
  ToggleLeft, 
  ToggleRight, 
  AlertTriangle, 
  Calendar,
  Lock,
  Unlock
} from "lucide-react";

export default function AdminSettingsPage() {
  // State Simulasi
  const [config, setConfig] = useState({
    academicYear: "2025/2026",
    semester: "Genap",
    isKrsOpen: true,
    isGradeInputOpen: false,
    isMaintenance: false
  });

  const toggleSwitch = (key: keyof typeof config) => {
    // Logic untuk boolean toggle saja
    if (typeof config[key] === 'boolean') {
      setConfig({ ...config, [key]: !config[key] });
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pengaturan Sistem Global</h1>
          <p className="text-gray-500 text-sm">Konfigurasi periode akademik dan akses fitur.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-unsil-primary text-white font-bold rounded-xl shadow-lg hover:bg-yellow-600 transition-colors">
           <Save className="w-4 h-4" /> Simpan Perubahan
        </button>
      </div>

      {/* SECTION 1: PERIODE AKADEMIK */}
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
         <h3 className="font-bold text-gray-900 text-lg border-b border-gray-100 pb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-500" />
            Periode Akademik Aktif
         </h3>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
               <label className="text-sm font-bold text-gray-700">Tahun Akademik</label>
               <select 
                  defaultValue={config.academicYear}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-unsil-primary"
               >
                  <option>2024/2025</option>
                  <option>2025/2026</option>
                  <option>2026/2027</option>
               </select>
            </div>
            <div className="space-y-2">
               <label className="text-sm font-bold text-gray-700">Semester</label>
               <select 
                  defaultValue={config.semester}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-unsil-primary"
               >
                  <option>Ganjil</option>
                  <option>Genap</option>
                  <option>Pendek (SP)</option>
               </select>
            </div>
         </div>
      </div>

      {/* SECTION 2: AKSES FITUR (TOGGLES) */}
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
         <h3 className="font-bold text-gray-900 text-lg border-b border-gray-100 pb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-gray-500" />
            Kontrol Akses Fitur
         </h3>

         {/* KRS Toggle */}
         <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div>
               <h4 className="font-bold text-gray-900">Masa Pengisian KRS</h4>
               <p className="text-xs text-gray-500">Izinkan mahasiswa mengisi dan mengubah Rencana Studi.</p>
            </div>
            <button 
               onClick={() => toggleSwitch('isKrsOpen')}
               className={`transition-colors ${config.isKrsOpen ? "text-green-500" : "text-gray-300"}`}
            >
               {config.isKrsOpen ? <ToggleRight className="w-10 h-10" /> : <ToggleLeft className="w-10 h-10" />}
            </button>
         </div>

         {/* Grade Input Toggle */}
         <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div>
               <h4 className="font-bold text-gray-900">Masa Input Nilai Dosen</h4>
               <p className="text-xs text-gray-500">Izinkan dosen mengisi nilai Tugas, UTS, dan UAS.</p>
            </div>
            <button 
               onClick={() => toggleSwitch('isGradeInputOpen')}
               className={`transition-colors ${config.isGradeInputOpen ? "text-green-500" : "text-gray-300"}`}
            >
               {config.isGradeInputOpen ? <ToggleRight className="w-10 h-10" /> : <ToggleLeft className="w-10 h-10" />}
            </button>
         </div>
      </div>

      {/* SECTION 3: DANGER ZONE */}
      <div className="bg-red-50 p-8 rounded-2xl border border-red-100 space-y-6">
         <h3 className="font-bold text-red-800 text-lg border-b border-red-200 pb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Zona Berbahaya
         </h3>

         <div className="flex items-center justify-between">
            <div>
               <h4 className="font-bold text-red-900">Maintenance Mode</h4>
               <p className="text-xs text-red-700">Tutup akses sistem untuk semua pengguna kecuali Admin.</p>
            </div>
            <button 
               onClick={() => toggleSwitch('isMaintenance')}
               className={`transition-colors ${config.isMaintenance ? "text-red-600" : "text-gray-400"}`}
            >
               {config.isMaintenance ? <ToggleRight className="w-10 h-10" /> : <ToggleLeft className="w-10 h-10" />}
            </button>
         </div>
      </div>

    </div>
  );
}