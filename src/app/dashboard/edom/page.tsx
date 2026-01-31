"use client";

import { useState } from "react";
import { 
  Star, 
  CheckCircle2, 
  AlertTriangle,
  ChevronRight
} from "lucide-react";

type CourseEvaluation = {
  id: number;
  code: string;
  name: string;
  lecturer: string;
  isFilled: boolean;
};

const COURSES: CourseEvaluation[] = [
  { id: 1, code: "IF401", name: "Pemrograman Web Lanjut", lecturer: "Alam Rahmatulloh, S.T., M.T.", isFilled: true },
  { id: 2, code: "IF402", name: "Kecerdasan Buatan", lecturer: "Rahmi Nur Shofa, S.T., M.T.", isFilled: true },
  { id: 3, code: "IF403", name: "Jaringan Komputer", lecturer: "Husni Mubarok, S.T., M.Kom.", isFilled: false },
  { id: 4, code: "IF404", name: "Metodologi Penelitian", lecturer: "Ardiansyah, S.Kom., M.Kom.", isFilled: false },
];

export default function EdomPage() {
  const filledCount = COURSES.filter(c => c.isFilled).length;
  const totalCount = COURSES.length;
  const progress = Math.round((filledCount / totalCount) * 100);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Evaluasi Dosen (EDOM)</h1>
        <p className="text-gray-500 text-sm">Penilaian kinerja dosen Semester Genap 2025/2026. Identitas Anda dirahasiakan.</p>
      </div>

      {/* PROGRESS CARD */}
      <div className="bg-linear-to-r from-unsil-dark to-gray-800 rounded-2xl p-6 text-white flex items-center justify-between shadow-lg">
         <div>
            <h3 className="font-bold text-lg mb-1">Status Pengisian</h3>
            <p className="text-sm text-gray-300">
               {filledCount} dari {totalCount} mata kuliah telah dinilai.
            </p>
         </div>
         <div className="text-right">
            <span className="text-3xl font-bold text-unsil-primary">{progress}%</span>
         </div>
      </div>

      {/* LIST MATA KULIAH */}
      <div className="grid grid-cols-1 gap-4">
         {COURSES.map((course) => (
            <div 
              key={course.id} 
              className={`p-6 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                 course.isFilled 
                 ? "bg-gray-50 border-gray-100 opacity-75" 
                 : "bg-white border-gray-200 hover:border-unsil-primary hover:shadow-md"
              }`}
            >
               <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                     course.isFilled ? "bg-green-100 text-green-600" : "bg-yellow-50 text-yellow-600"
                  }`}>
                     {course.isFilled ? <CheckCircle2 className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                  </div>
                  <div>
                     <h4 className="font-bold text-gray-900 text-lg">{course.name}</h4>
                     <p className="text-sm text-gray-500">{course.lecturer}</p>
                     <span className="text-xs text-gray-400 font-mono bg-gray-100 px-1.5 py-0.5 rounded mt-1 inline-block">{course.code}</span>
                  </div>
               </div>

               <div>
                  {course.isFilled ? (
                     <button disabled className="px-6 py-2 bg-gray-200 text-gray-500 font-bold rounded-xl text-sm cursor-not-allowed">
                        Selesai
                     </button>
                  ) : (
                     <button className="px-6 py-2 bg-unsil-primary text-white font-bold rounded-xl text-sm hover:bg-yellow-600 transition-colors shadow-lg shadow-yellow-500/30 flex items-center gap-2">
                        <Star className="w-4 h-4" />
                        Isi Kuesioner
                     </button>
                  )}
               </div>
            </div>
         ))}
      </div>

      {/* WARNING INFO */}
      {progress < 100 && (
          <div className="flex gap-3 p-4 bg-orange-50 border border-orange-100 rounded-xl">
             <AlertTriangle className="w-5 h-5 text-orange-600 shrink-0" />
             <p className="text-xs text-orange-700 leading-relaxed">
                <strong>Penting:</strong> Anda wajib menyelesaikan seluruh kuesioner EDOM untuk dapat melihat nilai KHS dan melakukan perwalian semester depan.
             </p>
          </div>
      )}

    </div>
  );
}