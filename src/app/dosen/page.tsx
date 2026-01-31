"use client";

import { 
  Users, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  MoreHorizontal,
  ChevronRight
} from "lucide-react";

export default function DosenDashboard() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* WELCOME BANNER */}
      <div className="bg-unsil-dark rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-unsil-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
           <div>
              <h2 className="text-3xl font-bold mb-2">Selamat Pagi, Pak Alam! 👨‍🏫</h2>
              <p className="text-gray-300">
                Semester Genap 2025/2026 telah dimulai. Anda memiliki <strong className="text-unsil-primary">5</strong> permohonan validasi KRS yang menunggu.
              </p>
           </div>
           <button className="px-6 py-3 bg-unsil-primary text-white font-bold rounded-xl shadow-lg hover:bg-yellow-500 transition-colors">
              Validasi Sekarang
           </button>
        </div>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
               <BookOpen className="w-6 h-6" />
            </div>
            <div>
               <p className="text-sm text-gray-500">Total Kelas Ajar</p>
               <h3 className="text-2xl font-bold text-gray-900">4 Kelas</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
               <Users className="w-6 h-6" />
            </div>
            <div>
               <p className="text-sm text-gray-500">Mahasiswa Wali</p>
               <h3 className="text-2xl font-bold text-gray-900">24 Orang</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
               <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
               <p className="text-sm text-gray-500">Kinerja Penelitian</p>
               <h3 className="text-2xl font-bold text-gray-900">SINTA 2</h3>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* LEFT: JADWAL MENGAJAR */}
         <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
               <h3 className="font-bold text-gray-900 text-lg">Jadwal Mengajar Hari Ini</h3>
               <span className="text-sm text-gray-500">Sabtu, 31 Jan 2026</span>
            </div>
            
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
               {[
                  { time: "07:00 - 09:30", code: "IF401", matkul: "Pemrograman Web Lanjut", room: "Lab RPL", class: "A", status: "Selesai" },
                  { time: "10:00 - 12:30", code: "IF401", matkul: "Pemrograman Web Lanjut", room: "Lab RPL", class: "B", status: "Sedang Berlangsung" },
               ].map((item, idx) => (
                  <div key={idx} className="p-6 border-b border-gray-50 last:border-0 flex items-center justify-between hover:bg-gray-50 transition-colors">
                     <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl flex flex-col items-center justify-center w-16 ${item.status === 'Selesai' ? 'bg-gray-100 text-gray-400' : 'bg-unsil-primary text-white'}`}>
                           <Clock className="w-5 h-5 mb-1" />
                        </div>
                        <div>
                           <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-bold text-gray-900">{item.matkul}</h4>
                              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-bold rounded uppercase">Kelas {item.class}</span>
                           </div>
                           <p className="text-sm text-gray-500 flex items-center gap-2">
                              {item.time} • {item.room}
                           </p>
                        </div>
                     </div>
                     <button className="p-2 text-gray-400 hover:text-unsil-primary">
                        <MoreHorizontal className="w-5 h-5" />
                     </button>
                  </div>
               ))}
               {/* Empty Slot */}
               <div className="p-6 flex items-center justify-center text-gray-400 text-sm border-t border-gray-50 bg-gray-50/50">
                  Tidak ada jadwal lagi hari ini.
               </div>
            </div>
         </div>

         {/* RIGHT: NOTIFIKASI PERWALIAN */}
         <div className="space-y-6">
            <div className="flex items-center justify-between">
               <h3 className="font-bold text-gray-900 text-lg">Perwalian Baru</h3>
               <button className="text-xs font-bold text-unsil-primary">Lihat Semua</button>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-2">
               {[
                  { name: "Rhafi Gunawan", npm: "217006001", status: "KRS", time: "10m lalu" },
                  { name: "Indri Cantika", npm: "217006002", status: "Cuti", time: "1j lalu" },
                  { name: "Deden A", npm: "217006003", status: "KRS", time: "3j lalu" },
               ].map((mhs, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 text-xs font-bold">
                           {mhs.name.charAt(0)}
                        </div>
                        <div>
                           <p className="font-bold text-sm text-gray-900">{mhs.name}</p>
                           <p className="text-xs text-gray-500">{mhs.npm} • <span className="text-blue-600">{mhs.status}</span></p>
                        </div>
                     </div>
                     <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-unsil-primary" />
                  </div>
               ))}
            </div>
         </div>

      </div>
    </div>
  );
}