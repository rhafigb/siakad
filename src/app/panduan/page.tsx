"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Search, 
  Book, 
  ChevronDown, 
  ChevronUp, 
  GraduationCap, 
  Users,
  PlayCircle,
  FileText
} from "lucide-react";

// Data Panduan
const GUIDES = [
  {
    category: "Mahasiswa",
    items: [
      { id: 1, title: "Cara Mengisi KRS Online", content: "Login ke portal > Pilih menu KRS > Centang mata kuliah yang diinginkan > Klik Simpan & Ajukan Validasi." },
      { id: 2, title: "Cara Melihat KHS & Transkrip", content: "Masuk ke menu KHS untuk nilai per semester, atau Transkrip untuk nilai kumulatif. Anda bisa mencetaknya dalam format PDF." },
      { id: 3, title: "Mengajukan Cuti Akademik", content: "Pergi ke menu Layanan Surat > Pilih Pengajuan Cuti > Isi Alasan & Upload Berkas > Tunggu persetujuan Kaprodi." },
      { id: 4, title: "Pembayaran UKT via Virtual Account", content: "Menu Keuangan > Salin Nomor VA > Bayar melalui M-Banking atau ATM Bank Mitra (BNI/Mandiri/BTN)." },
    ]
  },
  {
    category: "Dosen",
    items: [
      { id: 5, title: "Validasi Perwalian Mahasiswa", content: "Masuk dashboard Dosen > Menu Perwalian > Cek daftar mahasiswa bimbingan > Klik Setujui atau Minta Revisi." },
      { id: 6, title: "Input Nilai Akhir Semester", content: "Menu Penilaian > Pilih Kelas > Masukkan nilai Tugas, UTS, UAS > Klik Simpan Permanen." },
      { id: 7, title: "Membuka Presensi Kelas", content: "Menu Jadwal Mengajar > Klik tombol 'Buka Presensi' pada jadwal aktif > Tampilkan QR Code ke mahasiswa." },
    ]
  }
];

export default function PanduanPage() {
  const [activeRole, setActiveRole] = useState<"Mahasiswa" | "Dosen">("Mahasiswa");
  const [searchQuery, setSearchQuery] = useState("");
  const [openItem, setOpenItem] = useState<number | null>(null);

  const filteredGuides = GUIDES.find(g => g.category === activeRole)?.items.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* HEADER HERO (High Contrast Search) */}
      <div className="bg-gray-900 text-white pt-20 pb-32 px-6 relative overflow-hidden">
         {/* Background Decoration */}
         <div className="absolute top-0 right-0 w-96 h-96 bg-unsil-primary/20 rounded-full blur-[100px] -mr-20 -mt-20 pointer-events-none"></div>
         
         <div className="max-w-4xl mx-auto relative z-10 text-center">
            <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors text-sm font-bold">
               <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
            </Link>
            
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
               Pusat Bantuan & Panduan
            </h1>
            <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
               Cari tutorial lengkap penggunaan sistem SIAKAD untuk Mahasiswa dan Dosen.
            </p>
            
            {/* PROMINENT SEARCH BAR */}
            <div className="relative max-w-2xl mx-auto">
               <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Search className="h-6 w-6 text-gray-400" />
               </div>
               <input 
                 type="text" 
                 placeholder="Ketik kata kunci (misal: KRS, Nilai, Lupa Password)..." 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="block w-full pl-14 pr-6 py-5 bg-white text-gray-900 rounded-2xl shadow-2xl focus:outline-none focus:ring-4 focus:ring-unsil-primary/50 text-lg placeholder:text-gray-400 transition-all"
               />
            </div>
         </div>
      </div>

      {/* CONTENT AREA */}
      <div className="max-w-4xl mx-auto px-6 -mt-16 relative z-20">
         
         {/* Role Tabs */}
         <div className="flex justify-center gap-4 mb-8">
            <button 
               onClick={() => setActiveRole("Mahasiswa")}
               className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold shadow-lg transition-all transform hover:-translate-y-1 ${
                  activeRole === "Mahasiswa" 
                  ? "bg-white text-unsil-primary ring-2 ring-unsil-primary" 
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
               }`}
            >
               <GraduationCap className="w-5 h-5" /> Mahasiswa
            </button>
            <button 
               onClick={() => setActiveRole("Dosen")}
               className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold shadow-lg transition-all transform hover:-translate-y-1 ${
                  activeRole === "Dosen" 
                  ? "bg-white text-unsil-primary ring-2 ring-unsil-primary" 
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
               }`}
            >
               <Users className="w-5 h-5" /> Dosen
            </button>
         </div>

         {/* Guide List (Accordion) */}
         <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden min-h-100">
            {filteredGuides.length > 0 ? (
               <div className="divide-y divide-gray-100">
                  {filteredGuides.map((guide) => (
                     <div key={guide.id} className="group">
                        <button 
                           onClick={() => setOpenItem(openItem === guide.id ? null : guide.id)}
                           className="w-full flex items-center justify-between p-6 md:p-8 text-left hover:bg-gray-50 transition-colors"
                        >
                           <div className="flex items-center gap-5">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shadow-sm ${
                                 openItem === guide.id ? "bg-unsil-primary text-white" : "bg-gray-100 text-gray-500 group-hover:bg-white group-hover:text-unsil-primary"
                              }`}>
                                 <Book className="w-6 h-6" />
                              </div>
                              <h3 className={`font-bold text-lg md:text-xl ${openItem === guide.id ? "text-unsil-primary" : "text-gray-900"}`}>
                                 {guide.title}
                              </h3>
                           </div>
                           {openItem === guide.id ? <ChevronUp className="w-6 h-6 text-unsil-primary" /> : <ChevronDown className="w-6 h-6 text-gray-400" />}
                        </button>
                        
                        {/* Content */}
                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                           openItem === guide.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        }`}>
                           <div className="p-8 pt-0 ml-0 md:ml-16 mr-6">
                              <p className="text-gray-600 leading-relaxed mb-6 text-base">{guide.content}</p>
                              
                              <div className="flex gap-3">
                                 <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 text-blue-700 rounded-xl text-sm font-bold hover:bg-blue-100 transition-colors">
                                    <PlayCircle className="w-4 h-4" /> Video Tutorial
                                 </button>
                                 <button className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-200 transition-colors">
                                    <FileText className="w-4 h-4" /> Download PDF
                                 </button>
                              </div>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            ) : (
               <div className="p-16 text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                     <Search className="w-10 h-10" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-xl mb-2">Tidak ditemukan</h3>
                  <p className="text-gray-500">Kami tidak menemukan panduan untuk kata kunci "{searchQuery}".</p>
               </div>
            )}
         </div>
      </div>
    </div>
  );
}