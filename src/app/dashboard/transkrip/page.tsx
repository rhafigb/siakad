"use client";

import { Printer, Download } from "lucide-react";

export default function TranskripPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transkrip Nilai Sementara</h1>
          <p className="text-gray-500 text-sm">Rekapitulasi nilai kumulatif Semester 1 - 5</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors text-sm font-bold"
          >
            <Printer className="w-4 h-4" />
            Cetak
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-unsil-dark text-white rounded-xl hover:bg-black transition-all shadow-lg text-sm font-bold">
            <Download className="w-4 h-4" />
            Unduh PDF
          </button>
        </div>
      </div>

      {/* TRANSCRIPT PAPER PREVIEW */}
      <div className="bg-white p-8 md:p-12 rounded-none md:rounded-xl shadow-none md:shadow-lg border-0 md:border border-gray-200 min-h-200 font-serif">
        
        {/* KOP SURAT */}
        <div className="flex items-center justify-center gap-6 border-b-4 border-double border-black pb-6 mb-8 text-center">
            {/* PERBAIKAN DI SINI:
               Ganti "hidden sm:block ... flex" menjadi "hidden sm:flex"
               Agar tidak bentrok display:none dengan display:flex
            */}
            <div className="hidden sm:flex w-20 h-20 bg-gray-900 rounded-full items-center justify-center text-white font-bold text-2xl">U</div>
            
            <div>
                <h2 className="text-xl font-bold uppercase tracking-widest text-gray-900">Universitas Siliwangi</h2>
                <h3 className="text-sm font-bold uppercase tracking-wide text-gray-600">Fakultas Teknik</h3>
                <p className="text-xs text-gray-500 mt-1">Jalan Siliwangi No. 24, Kahuripan, Tawang, Tasikmalaya 46115</p>
            </div>
        </div>

        {/* ... (Sisa kode ke bawah sama seperti sebelumnya) ... */}
        
        <h2 className="text-center font-bold text-xl uppercase underline underline-offset-4 mb-8">Transkrip Akademik Sementara</h2>

        <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm mb-8 font-sans">
            <div className="flex">
                <span className="w-32 font-bold">Nama</span>
                <span>: Rhafi Gunawan</span>
            </div>
            <div className="flex">
                <span className="w-32 font-bold">Program Studi</span>
                <span>: Informatika (S1)</span>
            </div>
            <div className="flex">
                <span className="w-32 font-bold">NPM</span>
                <span>: 217006001</span>
            </div>
            <div className="flex">
                <span className="w-32 font-bold">Tempat/Tgl Lahir</span>
                <span>: Tasikmalaya, 12 Mei 2003</span>
            </div>
        </div>

        <table className="w-full text-sm border-collapse border border-black mb-8 font-sans">
            <thead className="bg-gray-100">
                <tr>
                    <th className="border border-black px-2 py-2 w-10 text-center">No</th>
                    <th className="border border-black px-4 py-2 text-left">Kode</th>
                    <th className="border border-black px-4 py-2 text-left">Mata Kuliah</th>
                    <th className="border border-black px-2 py-2 text-center w-12">SKS</th>
                    <th className="border border-black px-2 py-2 text-center w-12">Nilai</th>
                    <th className="border border-black px-2 py-2 text-center w-12">Bobot</th>
                    <th className="border border-black px-2 py-2 text-center w-16">Mutu</th>
                </tr>
            </thead>
            <tbody>
                {[
                    { code: "UN101", name: "Pendidikan Agama", sks: 2, grade: "A", weight: 4.0 },
                    { code: "IF101", name: "Dasar Pemrograman", sks: 4, grade: "A", weight: 4.0 },
                    { code: "IF201", name: "Algoritma & Struktur Data", sks: 4, grade: "A-", weight: 3.75 },
                    { code: "IF203", name: "Arsitektur Komputer", sks: 3, grade: "B+", weight: 3.5 },
                    { code: "IF301", name: "Rekayasa Perangkat Lunak", sks: 3, grade: "A", weight: 4.0 },
                    { code: "IF302", name: "Sistem Operasi", sks: 3, grade: "B+", weight: 3.5 },
                    { code: "IF303", name: "Basis Data II", sks: 3, grade: "A-", weight: 3.75 },
                    { code: "IF401", name: "Pemrograman Web Lanjut", sks: 3, grade: "A", weight: 4.0 },
                    { code: "IF402", name: "Kecerdasan Buatan", sks: 3, grade: "B+", weight: 3.5 },
                ].map((row, i) => (
                    <tr key={i}>
                        <td className="border border-black px-2 py-1.5 text-center">{i + 1}</td>
                        <td className="border border-black px-4 py-1.5">{row.code}</td>
                        <td className="border border-black px-4 py-1.5">{row.name}</td>
                        <td className="border border-black px-2 py-1.5 text-center">{row.sks}</td>
                        <td className="border border-black px-2 py-1.5 text-center font-bold">{row.grade}</td>
                        <td className="border border-black px-2 py-1.5 text-center">{row.weight.toFixed(2)}</td>
                        <td className="border border-black px-2 py-1.5 text-center">{(row.sks * row.weight).toFixed(2)}</td>
                    </tr>
                ))}
            </tbody>
            <tfoot className="bg-gray-50 font-bold">
                <tr>
                    <td colSpan={3} className="border border-black px-4 py-2 text-right">TOTAL</td>
                    <td className="border border-black px-2 py-2 text-center">118</td>
                    <td className="border border-black px-2 py-2"></td>
                    <td className="border border-black px-2 py-2"></td>
                    <td className="border border-black px-2 py-2 text-center">454.3</td>
                </tr>
            </tfoot>
        </table>

        <div className="grid grid-cols-2 gap-8 mt-4 font-sans">
            <div className="space-y-4">
                <div className="p-4 border border-black rounded-lg bg-gray-50">
                    <h4 className="font-bold underline mb-2">Indeks Prestasi Kumulatif (IPK)</h4>
                    <div className="flex items-center gap-4">
                        <span className="text-4xl font-bold">3.85</span>
                        <div className="text-xs">
                            <p>Total SKS: 118</p>
                            <p>Predikat: Dengan Pujian</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="text-center mt-8">
                <p>Tasikmalaya, 31 Januari 2026</p>
                <p>Ketua Jurusan Informatika</p>
                <br/><br/><br/>
                <p className="font-bold underline">Alam Rahmatulloh, S.T., M.T.</p>
                <p>NIDN. 0420058501</p>
            </div>
        </div>

      </div>
    </div>
  );
}