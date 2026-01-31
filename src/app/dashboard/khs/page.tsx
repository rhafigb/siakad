"use client";

import { useState } from "react";
import { 
  Trophy, 
  TrendingUp, 
  Download, 
  Printer, 
  ChevronDown, 
  FileText,
  AlertCircle
} from "lucide-react";

// Tipe Data
type Grade = {
  code: string;
  name: string;
  sks: number;
  score: number; // Nilai Angka (0-100)
  grade: "A" | "A-" | "B+" | "B" | "B-" | "C+" | "C" | "D" | "E";
  weight: number; // Bobot (4.0, 3.75, dst)
};

type SemesterData = {
  id: string;
  label: string;
  year: string;
  status: "Aktif" | "Selesai";
  courses: Grade[];
};

// Data Dummy Riwayat Nilai
const ACADEMIC_HISTORY: SemesterData[] = [
  {
    id: "sem-5",
    label: "Semester 5",
    year: "Ganjil 2025/2026",
    status: "Selesai",
    courses: [
      { code: "IF301", name: "Rekayasa Perangkat Lunak", sks: 3, score: 86, grade: "A", weight: 4.0 },
      { code: "IF302", name: "Sistem Operasi", sks: 3, score: 78, grade: "B+", weight: 3.5 },
      { code: "IF303", name: "Basis Data II", sks: 3, score: 82, grade: "A-", weight: 3.75 },
      { code: "IF304", name: "Jaringan Komputer Dasar", sks: 3, score: 88, grade: "A", weight: 4.0 },
      { code: "IF305", name: "Interaksi Manusia Komputer", sks: 2, score: 90, grade: "A", weight: 4.0 },
      { code: "IF306", name: "Statistika Probabilitas", sks: 3, score: 75, grade: "B", weight: 3.0 },
      { code: "KU301", name: "Technopreneurship", sks: 2, score: 85, grade: "A", weight: 4.0 },
    ]
  },
  {
    id: "sem-4",
    label: "Semester 4",
    year: "Genap 2024/2025",
    status: "Selesai",
    courses: [
      { code: "IF201", name: "Algoritma & Struktur Data", sks: 4, score: 80, grade: "A-", weight: 3.75 },
      { code: "IF202", name: "Matematika Diskrit", sks: 3, score: 72, grade: "B", weight: 3.0 },
      { code: "IF203", name: "Arsitektur Komputer", sks: 3, score: 76, grade: "B+", weight: 3.5 },
      { code: "IF204", name: "Pemrograman Berorientasi Objek", sks: 3, score: 85, grade: "A", weight: 4.0 },
      { code: "UN201", name: "Bahasa Inggris", sks: 2, score: 88, grade: "A", weight: 4.0 },
    ]
  },
  {
    id: "sem-3",
    label: "Semester 3",
    year: "Ganjil 2024/2025",
    status: "Selesai",
    courses: [
      { code: "IF101", name: "Dasar Pemrograman", sks: 4, score: 85, grade: "A", weight: 4.0 },
      { code: "IF102", name: "Logika Matematika", sks: 3, score: 70, grade: "B", weight: 3.0 },
      { code: "UN101", name: "Pendidikan Agama", sks: 2, score: 92, grade: "A", weight: 4.0 },
    ]
  }
];

export default function KhsPage() {
  const [selectedSemId, setSelectedSemId] = useState(ACADEMIC_HISTORY[0].id);

  // Cari data semester yang dipilih
  const currentData = ACADEMIC_HISTORY.find(sem => sem.id === selectedSemId) || ACADEMIC_HISTORY[0];

  // Kalkulasi Statistik Semester Ini
  const totalSks = currentData.courses.reduce((acc, curr) => acc + curr.sks, 0);
  const totalQualityPoints = currentData.courses.reduce((acc, curr) => acc + (curr.sks * curr.weight), 0);
  const ips = (totalQualityPoints / totalSks).toFixed(2); // Indeks Prestasi Semester

  // Helper untuk warna nilai
  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "text-green-600 bg-green-50";
    if (grade.startsWith("B")) return "text-blue-600 bg-blue-50";
    if (grade.startsWith("C")) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kartu Hasil Studi (KHS)</h1>
          <p className="text-gray-500 text-sm">Lihat riwayat pencapaian akademik Anda.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors text-sm font-semibold">
            <Printer className="w-4 h-4" />
            Cetak KHS
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-unsil-dark text-white rounded-xl hover:bg-black transition-all hover:shadow-lg text-sm font-bold">
            <Download className="w-4 h-4" />
            Unduh Transkrip
          </button>
        </div>
      </div>

      {/* FILTER & SUMMARY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Semester Selector Card */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-center">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Pilih Semester</label>
            <div className="relative">
                <select 
                    value={selectedSemId}
                    onChange={(e) => setSelectedSemId(e.target.value)}
                    className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-bold text-lg rounded-xl py-3 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-unsil-primary/20 focus:border-unsil-primary transition-all cursor-pointer"
                >
                    {ACADEMIC_HISTORY.map(sem => (
                        <option key={sem.id} value={sem.id}>{sem.label} - {sem.year}</option>
                    ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>
        </div>

        {/* Stats Card IPS */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Indeks Prestasi Semester (IPS)</p>
                <div className="flex items-baseline gap-2">
                    <h2 className="text-4xl font-bold text-gray-900">{ips}</h2>
                    <span className="text-sm font-medium text-gray-400">/ 4.00</span>
                </div>
                <div className="flex items-center gap-1 mt-2 text-xs font-medium text-green-600">
                    <TrendingUp className="w-3 h-3" />
                    <span>Memuaskan</span>
                </div>
            </div>
            <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-600">
                <Trophy className="w-8 h-8" />
            </div>
        </div>

        {/* Stats Card SKS */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Total SKS Diambil</p>
                <div className="flex items-baseline gap-2">
                    <h2 className="text-4xl font-bold text-gray-900">{totalSks}</h2>
                    <span className="text-sm font-medium text-gray-400">SKS</span>
                </div>
                <p className="mt-2 text-xs text-gray-400">Total Mutu: {totalQualityPoints}</p>
            </div>
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                <FileText className="w-8 h-8" />
            </div>
        </div>
      </div>

      {/* GRADE TABLE */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-900 text-lg">Detail Nilai • {currentData.year}</h3>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide">
                Status: {currentData.status}
            </span>
        </div>
        
        <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead className="bg-gray-50/50">
                  <tr>
                     <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs w-16">No</th>
                     <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs">Mata Kuliah</th>
                     <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs text-center">SKS</th>
                     <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs text-center">Nilai Angka</th>
                     <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs text-center">Nilai Huruf</th>
                     <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs text-center">Bobot</th>
                     <th className="px-6 py-4 font-bold text-gray-500 uppercase tracking-wider text-xs text-center">Mutu (SKS x Bobot)</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {currentData.courses.map((course, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 text-sm text-gray-400 font-medium text-center">{idx + 1}</td>
                          <td className="px-6 py-4">
                              <div className="flex flex-col">
                                  <span className="font-bold text-gray-900">{course.name}</span>
                                  <span className="text-xs text-gray-500 font-mono mt-0.5">{course.code}</span>
                              </div>
                          </td>
                          <td className="px-6 py-4 text-center text-sm font-medium text-gray-600">{course.sks}</td>
                          <td className="px-6 py-4 text-center text-sm font-medium text-gray-600">{course.score}</td>
                          <td className="px-6 py-4 text-center">
                              <span className={`inline-block w-8 h-8 leading-8 text-center rounded-lg text-xs font-bold ${getGradeColor(course.grade)}`}>
                                  {course.grade}
                              </span>
                          </td>
                          <td className="px-6 py-4 text-center text-sm font-medium text-gray-600">{course.weight.toFixed(2)}</td>
                          <td className="px-6 py-4 text-center">
                              <span className="font-bold text-gray-900">{(course.sks * course.weight).toFixed(2)}</span>
                          </td>
                      </tr>
                  ))}
                  {/* FOOTER ROW */}
                  <tr className="bg-gray-50">
                      <td colSpan={2} className="px-6 py-4 text-right font-bold text-gray-900 text-sm">TOTAL</td>
                      <td className="px-6 py-4 text-center font-bold text-gray-900 text-sm">{totalSks}</td>
                      <td colSpan={3}></td>
                      <td className="px-6 py-4 text-center font-bold text-unsil-primary text-lg">{totalQualityPoints.toFixed(2)}</td>
                  </tr>
               </tbody>
            </table>
        </div>
      </div>

      {/* ACADEMIC STANDING NOTE */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex gap-4">
         <AlertCircle className="w-6 h-6 text-blue-600 shrink-0" />
         <div>
            <h4 className="font-bold text-blue-800 text-sm mb-1">Keterangan Akademik</h4>
            <p className="text-xs text-blue-600 leading-relaxed max-w-3xl">
               Berdasarkan IPS Semester ini ({ips}), Anda berhak mengambil maksimal <strong>24 SKS</strong> pada semester berikutnya. 
               Pastikan tidak ada nilai D atau E pada mata kuliah wajib untuk kelulusan tepat waktu.
            </p>
         </div>
      </div>

    </div>
  );
}