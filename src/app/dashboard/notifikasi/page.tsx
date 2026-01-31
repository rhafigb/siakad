"use client";

import { useState } from "react";
import { 
  Bell, 
  Check, 
  Trash2, 
  Info, 
  AlertTriangle, 
  CheckCircle2, 
  MailOpen 
} from "lucide-react";

// Tipe Data Notifikasi
type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  type: "info" | "warning" | "success";
  isRead: boolean;
};

// Dummy Data
const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 1, title: "Pembayaran UKT Diterima", message: "Terima kasih, pembayaran UKT Semester Genap 2025/2026 Anda sebesar Rp 4.500.000 telah berhasil diverifikasi sistem.", time: "Baru saja", type: "success", isRead: false },
  { id: 2, title: "Peringatan Absensi", message: "Kehadiran Anda pada mata kuliah Jaringan Komputer di bawah 80%. Harap segera menghubungi dosen pengampu.", time: "2 jam yang lalu", type: "warning", isRead: false },
  { id: 3, title: "Jadwal Pengganti", message: "Kuliah Kecerdasan Buatan hari ini ditiadakan dan diganti menjadi hari Sabtu pukul 08:00 via Zoom.", time: "Kemarin", type: "info", isRead: true },
  { id: 4, title: "KRS Disetujui", message: "Rencana Studi Anda telah disetujui oleh Dosen Wali. Silakan cetak KRS melalui menu Akademik.", time: "2 hari yang lalu", type: "success", isRead: true },
];

export default function NotifikasiPage() {
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  // Mark All Read Logic
  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  // Delete Notification
  const deleteNotif = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Helper Icon
  const getIcon = (type: string) => {
    switch(type) {
      case "success": return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "warning": return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifikasi</h1>
          <p className="text-gray-500 text-sm">Pemberitahuan terbaru seputar aktivitas akademik Anda.</p>
        </div>
        <button 
          onClick={markAllRead}
          className="text-xs font-bold text-unsil-primary hover:text-black transition-colors flex items-center gap-1"
        >
          <Check className="w-4 h-4" />
          Tandai semua sudah dibaca
        </button>
      </div>

      {/* LIST CONTAINER */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {notifications.length > 0 ? (
          <div className="divide-y divide-gray-50">
            {notifications.map((item) => (
              <div 
                key={item.id} 
                className={`p-5 flex gap-4 transition-colors hover:bg-gray-50 group ${
                   !item.isRead ? "bg-blue-50/40" : "bg-white"
                }`}
              >
                {/* Icon Box */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                   !item.isRead ? "bg-white shadow-sm" : "bg-gray-100"
                }`}>
                   {getIcon(item.type)}
                </div>

                {/* Content */}
                <div className="flex-1">
                   <div className="flex justify-between items-start mb-1">
                      <h3 className={`text-sm font-bold ${!item.isRead ? "text-gray-900" : "text-gray-600"}`}>
                         {item.title}
                         {!item.isRead && <span className="ml-2 w-2 h-2 bg-red-500 rounded-full inline-block"></span>}
                      </h3>
                      <span className="text-xs text-gray-400 whitespace-nowrap">{item.time}</span>
                   </div>
                   <p className={`text-sm leading-relaxed ${!item.isRead ? "text-gray-700" : "text-gray-500"}`}>
                      {item.message}
                   </p>
                </div>

                {/* Delete Button (Visible on Hover) */}
                <button 
                  onClick={() => deleteNotif(item.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg self-center"
                  title="Hapus"
                >
                   <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
             <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <MailOpen className="w-8 h-8 text-gray-300" />
             </div>
             <p className="font-medium">Tidak ada notifikasi saat ini.</p>
          </div>
        )}
      </div>

    </div>
  );
}