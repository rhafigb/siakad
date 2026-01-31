"use client";

import { useState } from "react";
import { 
  Search, 
  ChevronDown, 
  MessageCircle, 
  Mail, 
  Phone 
} from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
  category: "Akademik" | "Keuangan" | "Teknis";
};

const FAQ_DATA: FaqItem[] = [
  { 
    question: "Bagaimana cara melakukan perubahan KRS setelah divalidasi?", 
    answer: "Perubahan KRS yang sudah divalidasi hanya bisa dilakukan dengan persetujuan Dosen Wali. Silakan hubungi Dosen Wali untuk membuka kembali akses KRS (Un-validasi) sebelum masa perubahan KRS berakhir.",
    category: "Akademik"
  },
  { 
    question: "Mengapa status pembayaran UKT saya belum berubah menjadi 'Lunas'?", 
    answer: "Sistem membutuhkan waktu 1x24 jam untuk sinkronisasi dengan Bank. Jika lebih dari itu status belum berubah, silakan kirim bukti pembayaran melalui menu 'Kontak Helpdesk'.",
    category: "Keuangan"
  },
  { 
    question: "Saya lupa password akun portal, bagaimana cara reset?", 
    answer: "Anda dapat menggunakan fitur 'Lupa Password' di halaman login. Tautan reset akan dikirimkan ke email mahasiswa (@student.unsil.ac.id). Jika email tidak bisa diakses, hubungi UPT TIK.",
    category: "Teknis"
  },
  { 
    question: "Berapa minimal kehadiran untuk bisa mengikuti UAS?", 
    answer: "Sesuai peraturan akademik Universitas Siliwangi, mahasiswa wajib hadir minimal 75% dari total pertemuan tatap muka (biasanya 14-16 pertemuan).",
    category: "Akademik"
  },
];

export default function BantuanPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaq = FAQ_DATA.filter(item => 
    item.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      
      {/* HEADER & SEARCH */}
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Pusat Bantuan</h1>
        <p className="text-gray-500 text-sm max-w-lg mx-auto">
           Cari jawaban atas pertanyaan Anda atau hubungi tim support kami jika masalah berlanjut.
        </p>
        <div className="relative max-w-lg mx-auto">
           <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
           <input 
             type="text" 
             placeholder="Cari kendala (misal: KRS, UKT, Password)..." 
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-unsil-primary/20 focus:border-unsil-primary transition-all"
           />
        </div>
      </div>

      {/* FAQ LIST */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {filteredFaq.length > 0 ? (
          filteredFaq.map((item, idx) => (
             <div key={idx} className="border-b border-gray-50 last:border-0">
                <button 
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                   <div className="pr-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-2 inline-block ${
                         item.category === 'Akademik' ? 'bg-blue-50 text-blue-600' :
                         item.category === 'Keuangan' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-600'
                      }`}>
                         {item.category}
                      </span>
                      <h3 className={`font-bold text-sm ${openIndex === idx ? "text-unsil-primary" : "text-gray-900"}`}>
                         {item.question}
                      </h3>
                   </div>
                   <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""}`} />
                </button>
                <div 
                   className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === idx ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"
                   }`}
                >
                   <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                      {item.answer}
                   </p>
                </div>
             </div>
          ))
        ) : (
          <div className="p-8 text-center text-gray-400">
             <p>Tidak ditemukan hasil pencarian.</p>
          </div>
        )}
      </div>

      {/* CONTACT SUPPORT */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <a href="#" className="flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-xl hover:border-unsil-primary/50 hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-3 group-hover:scale-110 transition-transform">
               <MessageCircle className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Live Chat</h4>
            <p className="text-xs text-gray-400 mt-1">Senin - Jumat (08:00 - 16:00)</p>
         </a>

         <a href="#" className="flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-xl hover:border-unsil-primary/50 hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-3 group-hover:scale-110 transition-transform">
               <Mail className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Email</h4>
            <p className="text-xs text-gray-400 mt-1">helpdesk@unsil.ac.id</p>
         </a>

         <a href="#" className="flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-xl hover:border-unsil-primary/50 hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600 mb-3 group-hover:scale-110 transition-transform">
               <Phone className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Call Center</h4>
            <p className="text-xs text-gray-400 mt-1">(0265) 330634</p>
         </a>
      </div>

    </div>
  );
}