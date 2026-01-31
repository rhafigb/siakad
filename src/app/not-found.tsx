import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white max-w-lg w-full rounded-3xl p-12 text-center shadow-xl border border-gray-100">
        <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
           <span className="text-4xl font-bold">404</span>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Halaman Tidak Ditemukan</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Maaf, halaman yang Anda tuju mungkin telah dihapus, dipindahkan, atau tidak tersedia saat ini.
        </p>

        <div className="space-y-3">
            <Link 
              href="/dashboard" 
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-unsil-dark text-white font-bold rounded-xl hover:bg-black transition-colors"
            >
               <Home className="w-4 h-4" />
               Kembali ke Dashboard
            </Link>
            <Link 
              href="/" 
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-600 font-bold rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
            >
               <ArrowLeft className="w-4 h-4" />
               Halaman Utama
            </Link>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-50">
            <p className="text-xs text-gray-400">&copy; 2026 Universitas Siliwangi</p>
        </div>
      </div>
    </div>
  );
}