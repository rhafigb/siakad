"use client";

import { useState } from "react";
import { 
  Save, 
  Download, 
  Search, 
  Filter, 
  AlertCircle,
  Calculator
} from "lucide-react";

// Tipe Data Mahasiswa di Kelas
type StudentGrade = {
  id: number;
  npm: string;
  name: string;
  tugas: number;
  uts: number;
  uas: number;
};

const INITIAL_DATA: StudentGrade[] = [
  { id: 1, npm: "217006001", name: "Rhafi Gunawan", tugas: 90, uts: 85, uas: 88 },
  { id: 2, npm: "217006002", name: "Indri Cantika", tugas: 85, uts: 80, uas: 0 }, // Belum UAS
  { id: 3, npm: "217006003", name: "Deden A", tugas: 0, uts: 0, uas: 0 },
  { id: 4, npm: "217006045", name: "Iqbal M", tugas: 88, uts: 90, uas: 85 },
  { id: 5, npm: "217006050", name: "Dito S", tugas: 75, uts: 70, uas: 75 },
];

export default function InputNilaiPage() {
  const [grades, setGrades] = useState<StudentGrade[]>(INITIAL_DATA);
  const [selectedClass, setSelectedClass] = useState("IF401 - Pemrograman Web Lanjut (A)");

  // Rumus Hitung Nilai Akhir: 30% Tugas + 35% UTS + 35% UAS
  const calculateFinal = (t: number, uts: number, uas: number) => {
    return (t * 0.3) + (uts * 0.35) + (uas * 0.35);
  };

  // Konversi ke Huruf
  const getGradeLetter = (score: number) => {
    if (score >= 85) return "A";
    if (score >= 80) return "A-";
    if (score >= 75) return "B+";
    if (score >= 70) return "B";
    if (score >= 65) return "B-";
    if (score >= 60) return "C+";
    if (score >= 55) return "C";
    if (score >= 40) return "D";
    return "E";
  };

  // Handle Perubahan Input
  const handleInputChange = (id: number, field: keyof StudentGrade, value: string) => {
    const numValue = Math.min(100, Math.max(0, Number(value) || 0)); // Limit 0-100
    setGrades(prev => prev.map(s => s.id === id ? { ...s, [field]: numValue } : s));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* HEADER & FILTER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Input Nilai Mahasiswa</h1>
          <p className="text-gray-500 text-sm">Kelola penilaian akademik semester Genap 2025/2026.</p>
        </div>
        
        <div className="flex gap-2">
           <select 
             value={selectedClass}
             onChange={(e) => setSelectedClass(e.target.value)}
             className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 focus:outline-none focus:border-unsil-primary"
           >
              <option>IF401 - Pemrograman Web Lanjut (A)</option>
              <option>IF401 - Pemrograman Web Lanjut (B)</option>
              <option>IF402 - Kecerdasan Buatan (C)</option>
           </select>
           <button className="p-2 bg-white border border-gray-200 rounded-xl text-gray-500 hover:text-unsil-primary">
              <Filter className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* INFO CARD */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3 items-center text-sm text-blue-800">
         <Calculator className="w-5 h-5 shrink-0" />
         <p>
            <strong>Rumus Penilaian:</strong> Nilai Akhir = (Tugas × 30%) + (UTS × 35%) + (UAS × 35%). Nilai otomatis tersimpan sementara.
         </p>
      </div>

      {/* TABLE INPUT */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
               <thead className="bg-gray-50 text-gray-600 font-bold">
                  <tr>
                     <th className="px-6 py-4 w-16">No</th>
                     <th className="px-6 py-4">Mahasiswa</th>
                     <th className="px-6 py-4 w-24 text-center">Tugas (30%)</th>
                     <th className="px-6 py-4 w-24 text-center">UTS (35%)</th>
                     <th className="px-6 py-4 w-24 text-center">UAS (35%)</th>
                     <th className="px-6 py-4 w-24 text-center">Nilai Akhir</th>
                     <th className="px-6 py-4 w-20 text-center">Grade</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {grades.map((mhs, idx) => {
                     const finalScore = calculateFinal(mhs.tugas, mhs.uts, mhs.uas);
                     const letter = getGradeLetter(finalScore);
                     
                     return (
                        <tr key={mhs.id} className="hover:bg-gray-50 transition-colors">
                           <td className="px-6 py-4 text-center text-gray-400">{idx + 1}</td>
                           <td className="px-6 py-4">
                              <p className="font-bold text-gray-900">{mhs.name}</p>
                              <p className="text-xs text-gray-500 font-mono">{mhs.npm}</p>
                           </td>
                           <td className="px-6 py-4">
                              <input 
                                type="number" 
                                value={mhs.tugas} 
                                onChange={(e) => handleInputChange(mhs.id, 'tugas', e.target.value)}
                                className="w-full p-2 text-center border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-unsil-primary/50 font-medium"
                              />
                           </td>
                           <td className="px-6 py-4">
                              <input 
                                type="number" 
                                value={mhs.uts} 
                                onChange={(e) => handleInputChange(mhs.id, 'uts', e.target.value)}
                                className="w-full p-2 text-center border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-unsil-primary/50 font-medium"
                              />
                           </td>
                           <td className="px-6 py-4">
                              <input 
                                type="number" 
                                value={mhs.uas} 
                                onChange={(e) => handleInputChange(mhs.id, 'uas', e.target.value)}
                                className="w-full p-2 text-center border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-unsil-primary/50 font-medium"
                              />
                           </td>
                           <td className="px-6 py-4 text-center font-bold text-gray-900 text-lg">
                              {finalScore.toFixed(1)}
                           </td>
                           <td className="px-6 py-4 text-center">
                              <span className={`inline-block w-8 h-8 leading-8 rounded-lg font-bold text-white ${
                                 letter === 'A' || letter === 'A-' ? 'bg-green-500' :
                                 letter === 'E' || letter === 'D' ? 'bg-red-500' : 'bg-blue-500'
                              }`}>
                                 {letter}
                              </span>
                           </td>
                        </tr>
                     )
                  })}
               </tbody>
            </table>
         </div>
         
         {/* ACTION FOOTER */}
         <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-4">
             <button className="px-6 py-3 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl shadow-sm hover:bg-gray-100 flex items-center gap-2">
                <Download className="w-4 h-4" /> Export Excel
             </button>
             <button className="px-6 py-3 bg-unsil-dark text-white font-bold rounded-xl shadow-lg hover:bg-black transition-all flex items-center gap-2">
                <Save className="w-4 h-4" /> Simpan Permanen (Publikasi)
             </button>
         </div>
      </div>

    </div>
  );
}