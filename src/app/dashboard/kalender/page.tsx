"use client";

import { 
  CalendarRange, 
  MapPin, 
  Clock, 
  ChevronRight,
  AlertCircle 
} from "lucide-react";

// Tipe Data Event
type AcademicEvent = {
  date: string;
  month: string;
  title: string;
  desc: string;
  type: "Libur" | "Ujian" | "Administrasi" | "Perkuliahan";
  isPast: boolean;
};

// Data Dummy Kalender Akademik
const EVENTS: AcademicEvent[] = [
  { date: "20-31", month: "JAN", title: "Pembayaran UKT Semester Genap", desc: "Periode pembayaran melalui Bank BNI, Mandiri, BTN & BSI.", type: "Administrasi", isPast: true },
  { date: "03-08", month: "FEB", title: "Perwalian & Pengisian KRS", desc: "Konsultasi dengan Dosen Wali dan pengisian KRS online.", type: "Administrasi", isPast: false },
  { date: "10", month: "FEB", title: "Awal Perkuliahan Semester Genap", desc: "Hari pertama masuk kuliah tatap muka/daring.", type: "Perkuliahan", isPast: false },
  { date: "11", month: "MAR", title: "Libur Hari Raya Nyepi", desc: "Libur Nasional Tahun Baru Saka 1948.", type: "Libur", isPast: false },
  { date: "31-05", month: "MAR-APR", title: "Ujian Tengah Semester (UTS)", desc: "Pelaksanaan UTS terjadwal sesuai program studi.", type: "Ujian", isPast: false },
  { date: "10-11", month: "APR", title: "Libur Hari Raya Idul Fitri", desc: "Libur Nasional 1447 H.", type: "Libur", isPast: false },
  { date: "17-21", month: "JUN", title: "Ujian Akhir Semester (UAS)", desc: "Pelaksanaan UAS dan pengumpulan tugas akhir.", type: "Ujian", isPast: false },
];

export default function KalenderPage() {
  
  // Helper Warna Badge
  const getTypeColor = (type: string) => {
    switch(type) {
      case "Libur": return "bg-red-100 text-red-600";
      case "Ujian": return "bg-orange-100 text-orange-600";
      case "Administrasi": return "bg-blue-100 text-blue-600";
      default: return "bg-green-100 text-green-600";
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kalender Akademik</h1>
          <p className="text-gray-500 text-sm">Agenda kegiatan Universitas Siliwangi T.A. 2025/2026</p>
        </div>
        <div className="px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-xl flex items-center gap-2 text-yellow-800 text-xs font-bold">
           <AlertCircle className="w-4 h-4" />
           Semester Genap
        </div>
      </div>

      {/* TIMELINE CONTAINER */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 relative">
        {/* Garis Vertikal Tengah */}
        <div className="absolute left-8 md:left-1/2 top-8 bottom-8 w-px bg-gray-200 hidden md:block"></div>
        
        <div className="space-y-12 relative">
          {EVENTS.map((event, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row gap-8 md:gap-0 relative ${
                // Posisi Zig-Zag untuk Desktop
                idx % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}>
              
              {/* Sisi Konten (Kiri/Kanan) */}
              <div className="flex-1 md:w-1/2">
                 <div className={`p-6 rounded-2xl border transition-all hover:shadow-md ${
                    event.isPast 
                    ? "bg-gray-50 border-gray-100 opacity-60 grayscale" 
                    : "bg-white border-gray-200 hover:border-unsil-primary/50"
                 }`}>
                    <div className="flex justify-between items-start mb-2">
                       <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${getTypeColor(event.type)}`}>
                          {event.type}
                       </span>
                       {event.isPast && <span className="text-xs font-bold text-gray-400">Selesai</span>}
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">{event.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{event.desc}</p>
                 </div>
              </div>

              {/* Titik Tengah & Tanggal */}
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex flex-col items-center justify-center w-16 -mt-2 md:mt-0">
                 <div className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center border-4 border-white shadow-lg z-10 ${
                    event.isPast ? "bg-gray-200 text-gray-500" : "bg-unsil-dark text-white"
                 }`}>
                    <span className="text-[10px] font-bold uppercase leading-none mb-0.5">{event.month}</span>
                    <span className="text-xl font-bold leading-none">{event.date}</span>
                 </div>
              </div>

              {/* Spacer untuk Sisi Kosong */}
              <div className="hidden md:block flex-1"></div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}