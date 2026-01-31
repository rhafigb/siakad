"use client";

import { useState } from "react";
import { 
  Search, 
  Book, 
  History, 
  Clock, 
  CheckCircle2, 
  XCircle,
  Bookmark
} from "lucide-react";

// Data Dummy Buku
const BOOKS = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", category: "Informatika", status: "Tersedia", cover: "bg-blue-900" },
  { id: 2, title: "Artificial Intelligence: A Modern Approach", author: "Stuart Russell", category: "Informatika", status: "Dipinjam", dueDate: "2 Feb 2026", cover: "bg-red-800" },
  { id: 3, title: "Manajemen Proyek SI", author: "Kathy Schwalbe", category: "Sistem Informasi", status: "Tersedia", cover: "bg-green-800" },
  { id: 4, title: "Metodologi Penelitian", author: "Prof. Sugiyono", category: "Umum", status: "Tersedia", cover: "bg-orange-800" },
  { id: 5, title: "UI/UX Design Strategy", author: "Tim O'Reilly", category: "Desain", status: "Tersedia", cover: "bg-purple-900" },
];

export default function PerpustakaanPage() {
  const [activeTab, setActiveTab] = useState<"katalog" | "pinjaman">("katalog");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBooks = BOOKS.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Perpustakaan Digital</h1>
        <p className="text-gray-500 text-sm">Cari referensi buku, jurnal, dan skripsi.</p>
      </div>

      {/* TABS */}
      <div className="flex gap-2 border-b border-gray-200">
        <button 
          onClick={() => setActiveTab("katalog")}
          className={`px-6 py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === "katalog" ? "border-unsil-primary text-unsil-primary" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          <Search className="w-4 h-4" /> Katalog Buku
        </button>
        <button 
          onClick={() => setActiveTab("pinjaman")}
          className={`px-6 py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === "pinjaman" ? "border-unsil-primary text-unsil-primary" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          <History className="w-4 h-4" /> Riwayat Peminjaman
        </button>
      </div>

      {/* SEARCH BAR (Only for Katalog) */}
      {activeTab === "katalog" && (
        <div className="relative max-w-lg">
           <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
           <input 
             type="text" 
             placeholder="Cari judul buku, pengarang, atau ISBN..." 
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-unsil-primary/20 focus:border-unsil-primary transition-all"
           />
        </div>
      )}

      {/* CONTENT: KATALOG */}
      {activeTab === "katalog" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-300">
           {filteredBooks.map((book) => (
              <div key={book.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                 {/* Mockup Cover Buku */}
                 <div className={`h-48 ${book.cover} flex items-center justify-center p-6 text-center relative`}>
                    <div className="w-full h-full border-2 border-white/20 flex items-center justify-center">
                        <h3 className="text-white font-serif font-bold text-lg leading-tight line-clamp-2">{book.title}</h3>
                    </div>
                    {book.status === "Dipinjam" && (
                        <div className="absolute top-2 right-2 px-2 py-1 bg-black/50 backdrop-blur text-white text-[10px] font-bold rounded">
                            DIPINJAM
                        </div>
                    )}
                 </div>
                 
                 <div className="p-4">
                    <p className="text-xs text-unsil-primary font-bold uppercase mb-1">{book.category}</p>
                    <h4 className="font-bold text-gray-900 text-sm mb-1 truncate">{book.title}</h4>
                    <p className="text-xs text-gray-500 mb-4">{book.author}</p>
                    
                    <button 
                        disabled={book.status === "Dipinjam"}
                        className={`w-full py-2 rounded-lg text-xs font-bold border transition-colors ${
                            book.status === "Tersedia" 
                            ? "border-unsil-dark text-unsil-dark hover:bg-unsil-dark hover:text-white" 
                            : "bg-gray-100 text-gray-400 border-transparent cursor-not-allowed"
                        }`}
                    >
                        {book.status === "Tersedia" ? "Booking Buku" : "Tidak Tersedia"}
                    </button>
                 </div>
              </div>
           ))}
        </div>
      )}

      {/* CONTENT: RIWAYAT PINJAMAN */}
      {activeTab === "pinjaman" && (
         <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in duration-300">
            <table className="w-full text-left text-sm">
               <thead className="bg-gray-50 text-gray-500">
                  <tr>
                     <th className="px-6 py-4 font-bold text-xs uppercase">Judul Buku</th>
                     <th className="px-6 py-4 font-bold text-xs uppercase">Tgl Pinjam</th>
                     <th className="px-6 py-4 font-bold text-xs uppercase">Tenggat Kembali</th>
                     <th className="px-6 py-4 font-bold text-xs uppercase text-center">Status</th>
                     <th className="px-6 py-4 font-bold text-xs uppercase text-right">Denda</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  <tr className="bg-orange-50/50">
                     <td className="px-6 py-4 font-bold text-gray-900">Artificial Intelligence: A Modern Approach</td>
                     <td className="px-6 py-4 text-gray-600">26 Jan 2026</td>
                     <td className="px-6 py-4 text-red-600 font-bold">02 Feb 2026</td>
                     <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                           <Clock className="w-3 h-3" /> Sedang Dipinjam
                        </span>
                     </td>
                     <td className="px-6 py-4 text-right text-gray-400">-</td>
                  </tr>
                  <tr>
                     <td className="px-6 py-4 font-bold text-gray-900">Sistem Operasi (Ed. 9)</td>
                     <td className="px-6 py-4 text-gray-600">10 Jan 2026</td>
                     <td className="px-6 py-4 text-gray-600">17 Jan 2026</td>
                     <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                           <CheckCircle2 className="w-3 h-3" /> Dikembalikan
                        </span>
                     </td>
                     <td className="px-6 py-4 text-right text-gray-400">Rp 0</td>
                  </tr>
               </tbody>
            </table>
         </div>
      )}

    </div>
  );
}