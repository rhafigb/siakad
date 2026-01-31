"use client";

import { useState } from "react";
import { 
  Search, 
  Filter, 
  Info, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  Plus, 
  Save,
  Printer
} from "lucide-react";

// Tipe Data untuk Mata Kuliah
type Course = {
  id: string;
  code: string;
  name: string;
  sks: number;
  lecturer: string;
  schedule: string;
  room: string;
  quota: number;
  enrolled: number;
  type: "Wajib" | "Pilihan";
  isTaken: boolean;
};

// Data Dummy Mata Kuliah (Sesuai Prodi Informatika)
const INITIAL_COURSES: Course[] = [
  { id: "1", code: "IF401", name: "Pemrograman Web Lanjut", sks: 3, lecturer: "Alam Rahmatulloh, S.T., M.T.", schedule: "Senin, 07:00 - 09:30", room: "Lab RPL", quota: 40, enrolled: 32, type: "Wajib", isTaken: false },
  { id: "2", code: "IF402", name: "Kecerdasan Buatan", sks: 3, lecturer: "Rahmi Nur Shofa, S.T., M.T.", schedule: "Selasa, 08:40 - 11:10", room: "E201", quota: 40, enrolled: 38, type: "Wajib", isTaken: false },
  { id: "3", code: "IF403", name: "Jaringan Komputer", sks: 3, lecturer: "Husni Mubarok, S.T., M.Kom.", schedule: "Rabu, 13:00 - 15:30", room: "Lab Jarkom", quota: 40, enrolled: 15, type: "Wajib", isTaken: false },
  { id: "4", code: "IF404", name: "Metodologi Penelitian", sks: 2, lecturer: "Ardiansyah, S.Kom., M.Kom.", schedule: "Kamis, 10:00 - 11:40", room: "E304", quota: 50, enrolled: 45, type: "Wajib", isTaken: false },
  { id: "5", code: "IF501", name: "Mobile Programming", sks: 3, lecturer: "Rhafi Gunawan, S.Kom. (Asisten)", schedule: "Jumat, 13:00 - 15:30", room: "Lab Mobile", quota: 30, enrolled: 5, type: "Pilihan", isTaken: false },
  { id: "6", code: "IF505", name: "Cloud Computing", sks: 3, lecturer: "Dito, S.T., M.T.", schedule: "Senin, 13:00 - 15:30", room: "Lab Cloud", quota: 30, enrolled: 28, type: "Pilihan", isTaken: false },
];

export default function KrsPage() {
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  // Konstanta Akademik
  const MAX_SKS = 24; // Karena IPK > 3.00
  const currentSks = courses.filter(c => c.isTaken).reduce((acc, curr) => acc + curr.sks, 0);

  // Logic Ambil/Hapus Matkul
  const toggleCourse = (id: string) => {
    setCourses(prev => prev.map(course => {
      if (course.id === id) {
        // Jika mau diambil, cek dulu apakah SKS cukup
        if (!course.isTaken && currentSks + course.sks > MAX_SKS) {
          alert("Gagal mengambil mata kuliah! Jatah SKS Anda tidak mencukupi.");
          return course;
        }
        return { ...course, isTaken: !course.isTaken };
      }
      return course;
    }));
    setIsSaved(false); // Reset status simpan jika ada perubahan
  };

  // Filter Logic
  const filteredCourses = courses.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kartu Rencana Studi (KRS)</h1>
          <p className="text-gray-500 text-sm">Semester Genap 2025/2026</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors text-sm font-semibold">
            <Printer className="w-4 h-4" />
            Cetak KRS
          </button>
          <button 
            onClick={() => setIsSaved(true)}
            disabled={currentSks === 0}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-white text-sm font-bold shadow-lg transition-all ${
              isSaved 
                ? "bg-green-600 cursor-default" 
                : "bg-unsil-dark hover:bg-black hover:-translate-y-0.5"
            }`}
          >
            {isSaved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {isSaved ? "Tersimpan" : "Simpan KRS"}
          </button>
        </div>
      </div>

      {/* SKS INFO CARD */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Progress Bar SKS */}
        <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex justify-between items-center mb-4">
              <div>
                 <h3 className="font-bold text-gray-900">Kuota SKS</h3>
                 <p className="text-sm text-gray-500">Berdasarkan IPK Semester Lalu (3.85)</p>
              </div>
              <div className="text-right">
                 <span className="text-3xl font-bold text-unsil-primary">{currentSks}</span>
                 <span className="text-gray-400 text-lg">/{MAX_SKS}</span>
              </div>
           </div>
           <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  currentSks > 20 ? "bg-red-500" : "bg-unsil-primary"
                }`} 
                style={{ width: `${(currentSks / MAX_SKS) * 100}%` }}
              ></div>
           </div>
           <div className="mt-4 flex gap-4 text-xs font-medium text-gray-500">
              <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-unsil-primary"></div>
                 Diambil
              </div>
              <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-gray-200"></div>
                 Sisa: {MAX_SKS - currentSks}
              </div>
           </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex flex-col justify-center">
           <div className="flex items-start gap-3">
              <Info className="w-6 h-6 text-blue-600 shrink-0" />
              <div>
                 <h4 className="font-bold text-blue-800 text-sm mb-1">Status Perwalian</h4>
                 <p className="text-xs text-blue-600 leading-relaxed">
                    KRS Anda belum disetujui oleh Dosen Wali. Silakan hubungi dosen wali setelah melakukan penyimpanan (Simpan Permanen).
                 </p>
                 <div className="mt-3 px-3 py-1 bg-white/50 rounded-lg inline-block text-xs font-bold text-blue-700">
                    Dosen Wali: Alam Rahmatulloh, S.T., M.T.
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* SEARCH & FILTER */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
           <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
           <input 
             type="text" 
             placeholder="Cari Mata Kuliah atau Kode Dosen..."
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-unsil-primary/20 focus:border-unsil-primary transition-all"
           />
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 font-medium text-gray-700 transition-colors">
           <Filter className="w-5 h-5" />
           <span>Filter</span>
        </button>
      </div>

      {/* COURSE LIST TABLE */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
               <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                     <th className="px-6 py-4 font-bold text-gray-700 uppercase tracking-wider text-xs">Mata Kuliah</th>
                     <th className="px-6 py-4 font-bold text-gray-700 uppercase tracking-wider text-xs">Dosen & Jadwal</th>
                     <th className="px-6 py-4 font-bold text-gray-700 uppercase tracking-wider text-xs text-center">SKS</th>
                     <th className="px-6 py-4 font-bold text-gray-700 uppercase tracking-wider text-xs text-center">Kelas</th>
                     <th className="px-6 py-4 font-bold text-gray-700 uppercase tracking-wider text-xs text-center">Kuota</th>
                     <th className="px-6 py-4 font-bold text-gray-700 uppercase tracking-wider text-xs text-right">Aksi</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {filteredCourses.length > 0 ? (
                    filteredCourses.map((course) => (
                        <tr key={course.id} className={`hover:bg-gray-50/80 transition-colors ${course.isTaken ? "bg-yellow-50/30" : ""}`}>
                           <td className="px-6 py-4">
                              <div className="flex flex-col">
                                 <span className="font-bold text-gray-900 text-base">{course.name}</span>
                                 <span className="text-xs text-gray-500 font-mono bg-gray-100 px-1.5 py-0.5 rounded w-fit mt-1">{course.code} • {course.type}</span>
                              </div>
                           </td>
                           <td className="px-6 py-4">
                              <div className="flex flex-col gap-1">
                                 <span className="font-medium text-gray-900">{course.lecturer}</span>
                                 <span className="text-xs text-gray-500 flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    {course.schedule}
                                 </span>
                              </div>
                           </td>
                           <td className="px-6 py-4 text-center">
                              <span className="font-bold text-gray-800">{course.sks}</span>
                           </td>
                           <td className="px-6 py-4 text-center">
                              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold">{course.room}</span>
                           </td>
                           <td className="px-6 py-4 text-center">
                              <div className="flex flex-col items-center">
                                 <span className={`text-xs font-bold ${course.enrolled >= course.quota ? "text-red-500" : "text-green-600"}`}>
                                    {course.enrolled}/{course.quota}
                                 </span>
                                 <div className="w-16 bg-gray-200 h-1.5 rounded-full mt-1 overflow-hidden">
                                    <div 
                                        className={`h-full ${course.enrolled >= course.quota ? "bg-red-500" : "bg-green-500"}`} 
                                        style={{ width: `${(course.enrolled / course.quota) * 100}%` }}
                                    ></div>
                                 </div>
                              </div>
                           </td>
                           <td className="px-6 py-4 text-right">
                              <button 
                                onClick={() => toggleCourse(course.id)}
                                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all transform active:scale-95 ${
                                    course.isTaken 
                                    ? "bg-red-50 text-red-600 border border-red-100 hover:bg-red-100" 
                                    : "bg-unsil-dark text-white hover:bg-black hover:shadow-lg"
                                }`}
                              >
                                {course.isTaken ? (
                                    <>
                                        <X className="w-3.5 h-3.5" />
                                        Batal
                                    </>
                                ) : (
                                    <>
                                        <Plus className="w-3.5 h-3.5" />
                                        Ambil
                                    </>
                                )}
                              </button>
                           </td>
                        </tr>
                    ))
                  ) : (
                    <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                            <div className="flex flex-col items-center gap-2">
                                <AlertCircle className="w-8 h-8 opacity-50" />
                                <p>Mata kuliah tidak ditemukan.</p>
                            </div>
                        </td>
                    </tr>
                  )}
               </tbody>
            </table>
         </div>
      </div>

      {/* MOBILE FLOATING SUMMARY (Only visible on small screens) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] lg:hidden z-40">
        <div className="flex items-center justify-between mb-3">
             <span className="text-sm font-medium text-gray-600">Total SKS Diambil</span>
             <span className="font-bold text-unsil-primary">{currentSks} / {MAX_SKS}</span>
        </div>
        <button 
            onClick={() => setIsSaved(true)}
            className="w-full bg-unsil-dark text-white font-bold py-3 rounded-xl shadow-lg"
        >
            Simpan Perubahan
        </button>
      </div>

    </div>
  );
}