"use client";

import { useState } from "react";
import { 
  Folder, 
  FileText, 
  UploadCloud, 
  MoreHorizontal, 
  Download, 
  Trash2,
  Plus
} from "lucide-react";

// Data Mata Kuliah yang Diampu
const COURSES = [
  { id: 1, name: "Pemrograman Web Lanjut", code: "IF401", classCount: 2, files: 12 },
  { id: 2, name: "Kecerdasan Buatan", code: "IF402", classCount: 1, files: 8 },
  { id: 3, name: "Struktur Data", code: "IF202", classCount: 1, files: 14 },
];

// Data File Materi (Dummy untuk Mata Kuliah Aktif)
const FILES = [
  { id: 1, name: "Pertemuan 1 - Pengantar React.pdf", size: "2.4 MB", date: "30 Jan 2026", type: "PDF" },
  { id: 2, name: "Pertemuan 2 - Komponen & Props.pptx", size: "5.1 MB", date: "06 Feb 2026", type: "PPT" },
  { id: 3, name: "Modul Praktikum - Instalasi Next.js.pdf", size: "1.2 MB", date: "06 Feb 2026", type: "PDF" },
  { id: 4, name: "Source Code - TodoApp.zip", size: "500 KB", date: "06 Feb 2026", type: "ZIP" },
];

export default function BahanAjarPage() {
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bahan Ajar & Materi</h1>
          <p className="text-gray-500 text-sm">Kelola materi kuliah untuk mahasiswa.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-unsil-dark text-white rounded-xl font-bold shadow-lg hover:bg-black transition-all">
           <UploadCloud className="w-4 h-4" />
           Upload Materi Baru
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         
         {/* LEFT: COURSE LIST (SIDEBAR) */}
         <div className="lg:col-span-1 space-y-4">
            <h3 className="font-bold text-gray-900 px-2">Mata Kuliah Ampuan</h3>
            <div className="space-y-2">
               {COURSES.map((course) => (
                  <div 
                    key={course.id}
                    onClick={() => setSelectedCourse(course)}
                    className={`p-4 rounded-xl cursor-pointer transition-all border ${
                       selectedCourse.id === course.id 
                       ? "bg-white border-unsil-primary shadow-md ring-1 ring-unsil-primary/20" 
                       : "bg-white border-gray-100 hover:bg-gray-50"
                    }`}
                  >
                     <div className="flex items-center gap-3 mb-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white ${
                           selectedCourse.id === course.id ? "bg-unsil-primary" : "bg-gray-400"
                        }`}>
                           <Folder className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                           <h4 className={`font-bold text-sm truncate ${
                              selectedCourse.id === course.id ? "text-gray-900" : "text-gray-600"
                           }`}>
                              {course.name}
                           </h4>
                           <p className="text-xs text-gray-400 font-mono">{course.code}</p>
                        </div>
                     </div>
                     <div className="flex justify-between text-[10px] text-gray-400 font-medium px-1">
                        <span>{course.classCount} Kelas</span>
                        <span>{course.files} File</span>
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* RIGHT: FILE MANAGER */}
         <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
               <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                  <div>
                     <h3 className="font-bold text-gray-900 text-lg">{selectedCourse.name}</h3>
                     <p className="text-xs text-gray-500">Menampilkan semua materi yang dipublikasikan.</p>
                  </div>
                  <div className="flex items-center gap-2">
                     <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                        <MoreHorizontal className="w-5 h-5" />
                     </button>
                  </div>
               </div>

               {/* File List */}
               <div className="p-2">
                  <table className="w-full text-left text-sm">
                     <thead className="text-gray-400 font-medium text-xs uppercase">
                        <tr>
                           <th className="px-4 py-3 font-bold w-12">Type</th>
                           <th className="px-4 py-3 font-bold">Nama File</th>
                           <th className="px-4 py-3 font-bold">Ukuran</th>
                           <th className="px-4 py-3 font-bold">Tanggal Upload</th>
                           <th className="px-4 py-3 font-bold text-right">Aksi</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-50">
                        {FILES.map((file) => (
                           <tr key={file.id} className="group hover:bg-blue-50/30 transition-colors rounded-lg">
                              <td className="px-4 py-3">
                                 <div className={`w-8 h-8 rounded flex items-center justify-center font-bold text-[10px] ${
                                    file.type === 'PDF' ? 'bg-red-100 text-red-600' :
                                    file.type === 'PPT' ? 'bg-orange-100 text-orange-600' :
                                    'bg-gray-100 text-gray-600'
                                 }`}>
                                    {file.type}
                                 </div>
                              </td>
                              <td className="px-4 py-3 font-medium text-gray-700 group-hover:text-unsil-primary cursor-pointer">
                                 {file.name}
                              </td>
                              <td className="px-4 py-3 text-gray-500 text-xs">{file.size}</td>
                              <td className="px-4 py-3 text-gray-500 text-xs">{file.date}</td>
                              <td className="px-4 py-3 text-right">
                                 <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 text-gray-400 hover:text-unsil-primary bg-white border border-gray-200 rounded-lg shadow-sm" title="Download">
                                       <Download className="w-4 h-4" />
                                    </button>
                                    <button className="p-1.5 text-gray-400 hover:text-red-500 bg-white border border-gray-200 rounded-lg shadow-sm" title="Hapus">
                                       <Trash2 className="w-4 h-4" />
                                    </button>
                                 </div>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
                  
                  {/* Empty State / Add New Placeholder */}
                  <div className="mt-2 p-3 border-2 border-dashed border-gray-100 rounded-xl flex items-center justify-center gap-2 text-gray-400 text-sm hover:border-unsil-primary/30 hover:text-unsil-primary hover:bg-unsil-primary/5 transition-all cursor-pointer">
                     <Plus className="w-4 h-4" />
                     <span>Tambah file baru di sini</span>
                  </div>
               </div>
            </div>
         </div>

      </div>
    </div>
  );
}