"use client";

import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  HelpCircle,
  Calendar,
  MoreHorizontal
} from "lucide-react";

type AttendanceRecord = {
  code: string;
  name: string;
  lecturer: string;
  totalMeetings: number;
  attended: number;
  permission: number; // Izin/Sakit
  absent: number; // Alpha
};

// Data Dummy Presensi
const ATTENDANCE_DATA: AttendanceRecord[] = [
  { code: "IF401", name: "Pemrograman Web Lanjut", lecturer: "Alam Rahmatulloh, S.T., M.T.", totalMeetings: 14, attended: 14, permission: 0, absent: 0 },
  { code: "IF402", name: "Kecerdasan Buatan", lecturer: "Rahmi Nur Shofa, S.T., M.T.", totalMeetings: 14, attended: 12, permission: 1, absent: 1 },
  { code: "IF403", name: "Jaringan Komputer", lecturer: "Husni Mubarok, S.T., M.Kom.", totalMeetings: 14, attended: 10, permission: 0, absent: 4 }, // Bahaya
  { code: "IF404", name: "Metodologi Penelitian", lecturer: "Ardiansyah, S.Kom., M.Kom.", totalMeetings: 14, attended: 13, permission: 1, absent: 0 },
  { code: "IF501", name: "Mobile Programming", lecturer: "Rhafi Gunawan (Asisten)", totalMeetings: 14, attended: 11, permission: 3, absent: 0 },
];

export default function PresensiPage() {
  
  // Helper untuk menghitung persentase
  const calculatePercentage = (attended: number, total: number) => {
    return Math.round((attended / total) * 100);
  };

  // Helper warna progress bar & status
  const getStatusColor = (percent: number) => {
    if (percent >= 80) return { bar: "bg-green-500", text: "text-green-600", bg: "bg-green-50", label: "Aman" };
    if (percent >= 75) return { bar: "bg-yellow-500", text: "text-yellow-600", bg: "bg-yellow-50", label: "Waspada" };
    return { bar: "bg-red-500", text: "text-red-600", bg: "bg-red-50", label: "Tidak Layak Ujian" };
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Monitoring Kehadiran</h1>
          <p className="text-gray-500 text-sm">Semester Genap 2025/2026 • Batas Minimal 75%</p>
        </div>
        
        {/* Summary Stats */}
        <div className="flex gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-100 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-xs font-bold text-green-700">Hadir</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 border border-yellow-100 rounded-lg">
                <HelpCircle className="w-4 h-4 text-yellow-600" />
                <span className="text-xs font-bold text-yellow-700">Izin/Sakit</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-100 rounded-lg">
                <XCircle className="w-4 h-4 text-red-600" />
                <span className="text-xs font-bold text-red-700">Alpha</span>
            </div>
        </div>
      </div>

      {/* CARD LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {ATTENDANCE_DATA.map((item, idx) => {
            const percent = calculatePercentage(item.attended, item.totalMeetings);
            const status = getStatusColor(percent);

            return (
                <div key={idx} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
                    {/* Top decoration */}
                    <div className={`absolute top-0 left-0 right-0 h-1.5 ${status.bar}`}></div>

                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-gray-50 rounded-lg text-gray-500 group-hover:bg-unsil-primary group-hover:text-white transition-colors">
                            <Calendar className="w-6 h-6" />
                        </div>
                        <button className="text-gray-300 hover:text-gray-600">
                            <MoreHorizontal className="w-5 h-5" />
                        </button>
                    </div>

                    <h3 className="font-bold text-gray-900 text-lg mb-1 truncate">{item.name}</h3>
                    <p className="text-xs text-gray-500 mb-6 truncate">{item.lecturer}</p>

                    {/* Progress Circle & Stats */}
                    <div className="flex items-center gap-6 mb-6">
                        <div className="relative w-16 h-16 flex items-center justify-center">
                            {/* Simple CSS Circle logic simulation */}
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-gray-100" />
                                <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" 
                                    className={`${status.text}`} 
                                    strokeDasharray={175} 
                                    strokeDashoffset={175 - (175 * percent) / 100} 
                                />
                            </svg>
                            <span className={`absolute text-sm font-bold ${status.text}`}>{percent}%</span>
                        </div>
                        <div className="flex-1 space-y-2">
                            <div className="flex justify-between text-xs">
                                <span className="text-gray-500">Hadir</span>
                                <span className="font-bold text-gray-900">{item.attended}/{item.totalMeetings}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="text-gray-500">Absen</span>
                                <span className="font-bold text-red-500">{item.absent}</span>
                            </div>
                        </div>
                    </div>

                    {/* Status Badge */}
                    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${status.bg} border border-transparent`}>
                        {percent < 75 ? <AlertTriangle className={`w-4 h-4 ${status.text}`} /> : <CheckCircle2 className={`w-4 h-4 ${status.text}`} />}
                        <span className={`text-xs font-bold ${status.text}`}>
                            Status: {status.label}
                        </span>
                    </div>
                </div>
            )
        })}
      </div>

      {/* INFO BOX */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 flex gap-4 items-start">
         <AlertTriangle className="w-6 h-6 text-blue-600 shrink-0" />
         <div>
            <h4 className="font-bold text-blue-800 text-sm mb-1">Ketentuan Ujian Akhir Semester (UAS)</h4>
            <p className="text-xs text-blue-600 leading-relaxed">
               Mahasiswa wajib memenuhi kehadiran minimal <strong>75%</strong> dari total pertemuan tatap muka. 
               Jika kurang dari ketentuan tersebut, mahasiswa <strong>TIDAK DIPERKENANKAN</strong> mengikuti UAS untuk mata kuliah yang bersangkutan dan otomatis mendapatkan nilai E (Gagal).
            </p>
         </div>
      </div>

    </div>
  );
}