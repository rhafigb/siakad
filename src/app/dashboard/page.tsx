import { 
  TrendingUp, 
  Users, 
  Clock, 
  AlertCircle,
  MoreHorizontal
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* WELCOME BANNER */}
      <div className="bg-unsil-dark rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-unsil-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Halo, Rhafi Gunawan! 👋</h2>
          <p className="text-gray-300 max-w-2xl">
            Selamat datang kembali di Dashboard Akademik. Jangan lupa untuk mengecek jadwal perwalian untuk Semester Genap ini.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/10 flex items-center gap-2">
              <span className="text-xs text-gray-300 uppercase tracking-wider">NPM</span>
              <span className="font-mono font-bold">217006001</span>
            </div>
            <div className="px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/10 flex items-center gap-2">
              <span className="text-xs text-gray-300 uppercase tracking-wider">Prodi</span>
              <span className="font-semibold">Informatika (S1)</span>
            </div>
          </div>
        </div>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-gray-500 font-medium">IPK Kumulatif</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">3.85</h3>
            </div>
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-green-500 h-full rounded-full" style={{ width: '85%' }}></div>
          </div>
          <p className="text-xs text-gray-400 mt-2">Sangat Memuaskan</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-gray-500 font-medium">SKS Diambil</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">118</h3>
            </div>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <p className="text-xs text-gray-500">
            <span className="font-bold text-gray-900">24 SKS</span> diambil semester ini
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-gray-500 font-medium">Tagihan UKT</p>
              <h3 className="text-lg font-bold text-green-600 mt-1">LUNAS</h3>
            </div>
            <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
          <p className="text-xs text-gray-400">Semester Genap 2025/2026</p>
        </div>
        
        {/* Card 4 - Mini Calendar */}
        <div className="bg-linear-to-br from-unsil-primary to-yellow-600 p-6 rounded-2xl text-white shadow-lg shadow-yellow-500/20">
          <p className="text-white/80 text-sm font-medium mb-1">Jadwal Hari Ini</p>
          <h3 className="text-2xl font-bold mb-4">Sabtu, 31 Jan</h3>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3">
             <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center font-bold">
                08
             </div>
             <div>
                <p className="text-sm font-bold leading-tight">Kapita Selekta</p>
                <p className="text-xs text-white/80">R. E201 • 08:00 - 09:40</p>
             </div>
          </div>
        </div>
      </div>

      {/* TWO COLUMNS: Schedule & Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT: Today's Schedule (2 cols wide) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Jadwal Kuliah Hari Ini</h3>
            <button className="text-sm text-unsil-primary font-medium hover:underline">Lihat Semua</button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {[
              { time: "07:00 - 08:40", code: "IF401", matkul: "Pemrograman Web Lanjut", room: "Lab RPL 1", type: "Praktek", status: "Selesai" },
              { time: "08:40 - 10:20", code: "IF405", matkul: "Kecerdasan Buatan", room: "Gedung E 301", type: "Teori", status: "Sedang Berlangsung" },
              { time: "13:00 - 15:30", code: "IF422", matkul: "Jaringan Komputer", room: "Lab Jarkom", type: "Praktek", status: "Akan Datang" },
            ].map((jadwal, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors group">
                <div className="w-full sm:w-32 shrink-0">
                  <div className="flex items-center gap-2 text-gray-900 font-bold">
                    <Clock className="w-4 h-4 text-unsil-primary" />
                    {jadwal.time}
                  </div>
                  <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    jadwal.status === "Sedang Berlangsung" ? "bg-green-100 text-green-700 animate-pulse" : 
                    jadwal.status === "Selesai" ? "bg-gray-100 text-gray-500" : "bg-blue-50 text-blue-600"
                  }`}>
                    {jadwal.status}
                  </span>
                </div>
                
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 group-hover:text-unsil-primary transition-colors">{jadwal.matkul}</h4>
                  <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                    <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-xs">{jadwal.code}</span>
                    <span>•</span>
                    <span>{jadwal.room}</span>
                  </p>
                </div>

                <div className="text-right hidden sm:block">
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:shadow-md transition-all cursor-pointer">
                        <MoreHorizontal className="w-5 h-5" />
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Announcements (1 col wide) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Pengumuman</h3>
          </div>

          <div className="space-y-4">
            {[
              { title: "Batas Akhir Pembayaran UKT", date: "2 Hari yang lalu", tag: "Keuangan", urgent: true },
              { title: "Sosialisasi PKM 2026", date: "30 Jan 2026", tag: "Kemahasiswaan", urgent: false },
              { title: "Maintenance Server SIAKAD", date: "28 Jan 2026", tag: "Sistem", urgent: false },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden group">
                {item.urgent && <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>}
                <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
                        item.tag === 'Keuangan' ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                        {item.tag}
                    </span>
                    <span className="text-xs text-gray-400">{item.date}</span>
                </div>
                <h4 className="font-bold text-gray-800 text-sm leading-snug group-hover:text-unsil-primary transition-colors">
                    {item.title}
                </h4>
              </div>
            ))}
          </div>
          
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
             <h4 className="font-bold text-blue-800 text-sm mb-2">Butuh Bantuan?</h4>
             <p className="text-xs text-blue-600 mb-4 leading-relaxed">
                Jika terdapat kesalahan data nilai atau biodata, segera hubungi bagian akademik fakultas.
             </p>
             <button className="w-full py-2 bg-white text-blue-600 text-xs font-bold rounded-lg border border-blue-200 hover:bg-blue-600 hover:text-white transition-colors">
                Hubungi Helpdesk
             </button>
          </div>
        </div>

      </div>
    </div>
  );
}