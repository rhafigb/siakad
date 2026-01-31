"use client";

import { useState } from "react";
import { 
  Download, 
  RotateCw, 
  QrCode, 
  Wifi 
} from "lucide-react";

export default function KtmPage() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 flex flex-col items-center">
      
      {/* HEADER */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">KTM Digital</h1>
        <p className="text-gray-500 text-sm">Gunakan QR Code ini untuk akses Perpustakaan dan Absensi Kampus.</p>
      </div>

      {/* CARD CONTAINER (Perspective Wrapper) */}
      {/* FIX: Mengganti arbitrary values dengan class standar Tailwind v4 */}
      <div className="relative group w-full max-w-100 h-62.5 perspective-[1000px]">
        
        {/* CARD INNER (Rotatable) */}
        <div 
          className={`relative w-full h-full transition-all duration-700 transform-3d cursor-pointer shadow-2xl rounded-2xl ${
            isFlipped ? "transform-[rotateY(180deg)]" : ""
          }`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          
          {/* === FRONT SIDE === */}
          {/* FIX: backface-hidden & bg-linear */}
          <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl overflow-hidden bg-linear-to-br from-unsil-dark to-gray-900 text-white border border-gray-700">
             
             {/* Background Pattern */}
             <div className="absolute top-0 right-0 w-48 h-48 bg-unsil-primary/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
             <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl -ml-10 -mb-10"></div>

             <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                {/* Top: Logo & Chip */}
                <div className="flex justify-between items-start">
                   <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-unsil-primary rounded flex items-center justify-center text-white font-bold text-sm">U</div>
                      <div className="leading-none">
                         <h3 className="font-bold text-sm tracking-wide">UNSIL</h3>
                         <span className="text-[8px] opacity-70 uppercase tracking-widest">Digital ID</span>
                      </div>
                   </div>
                   <Wifi className="w-6 h-6 text-white/50 rotate-90" />
                </div>

                {/* Middle: Photo & Info */}
                <div className="flex items-center gap-4">
                   <div className="w-20 h-20 rounded-xl bg-gray-200 border-2 border-white/30 overflow-hidden">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rhafi" alt="Profile" className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <h2 className="text-lg font-bold tracking-wide">Rhafi Gunawan</h2>
                      <p className="text-xs text-gray-300 font-mono mb-1">217006001</p>
                      <span className="px-2 py-0.5 bg-unsil-primary/20 border border-unsil-primary/50 text-unsil-primary text-[10px] font-bold rounded uppercase">
                         Teknik Informatika
                      </span>
                   </div>
                </div>

                {/* Bottom: Status */}
                <div className="flex justify-between items-end">
                   <div className="text-[10px] text-gray-400">
                      <p>Berlaku Hingga</p>
                      <p className="text-white font-bold">AGUSTUS 2029</p>
                   </div>
                   <p className="text-[10px] text-white/50 italic">Ketuk kartu untuk melihat QR Code</p>
                </div>
             </div>
          </div>

          {/* === BACK SIDE === */}
          {/* FIX: backface-hidden & transform rotation */}
          <div className="absolute inset-0 w-full h-full backface-hidden transform-[rotateY(180deg)] rounded-2xl overflow-hidden bg-white text-gray-900 border border-gray-200">
             <div className="p-6 flex flex-col items-center justify-center h-full text-center space-y-4">
                <div className="bg-white p-2 rounded-xl shadow-inner border border-gray-100">
                   <QrCode className="w-24 h-24 text-gray-900" />
                </div>
                <div>
                   <p className="font-mono text-lg font-bold tracking-widest">217006001</p>
                   <p className="text-[10px] text-gray-400">Scan untuk verifikasi identitas</p>
                </div>
                {/* FIX: bg-linear */}
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                   <div className="w-full h-full bg-linear-to-r from-transparent via-gray-300 to-transparent animate-shimmer"></div>
                </div>
             </div>
          </div>

        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-4">
         <button 
           onClick={() => setIsFlipped(!isFlipped)}
           className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors text-sm font-bold shadow-sm"
         >
           <RotateCw className="w-4 h-4" />
           Putar Kartu
         </button>
         <button className="flex items-center gap-2 px-5 py-2.5 bg-unsil-dark text-white rounded-xl hover:bg-black transition-all shadow-lg text-sm font-bold hover:-translate-y-0.5">
           <Download className="w-4 h-4" />
           Simpan ke Galeri
         </button>
      </div>

      {/* INFO FOOTER */}
      <div className="max-w-md text-center">
         <p className="text-xs text-gray-400 leading-relaxed">
            KTM Digital ini sah digunakan untuk keperluan administrasi di lingkungan Universitas Siliwangi. 
            Jika terjadi kendala scan, silakan gunakan KTM Fisik atau hubungi Bagian Akademik.
         </p>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}