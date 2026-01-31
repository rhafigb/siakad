"use client";

import { useState, useEffect } from "react";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Download, 
  MoreVertical,
  BookOpen,
  Video
} from "lucide-react";

// Tipe Data Jadwal
type ScheduleItem = {
  id: string;
  code: string;
  name: string;
  lecturer: string;
  room: string;
  timeStart: string;
  timeEnd: string;
  sks: number;
  type: "Teori" | "Praktek" | "Seminar";
  isOnline: boolean;
};

type WeeklySchedule = {
  [key: string]: ScheduleItem[];
};

// Data Dummy Jadwal
const SCHEDULE_DATA: WeeklySchedule = {
  "Senin": [
    { id: "1", code: "IF401", name: "Pemrograman Web Lanjut", lecturer: "Alam Rahmatulloh, S.T., M.T.", room: "Lab RPL", timeStart: "07:00", timeEnd: "09:30", sks: 3, type: "Praktek", isOnline: false },
    { id: "2", code: "IF505", name: "Cloud Computing", lecturer: "Dito, S.T., M.T.", room: "Lab Cloud", timeStart: "13:00", timeEnd: "15:30", sks: 3, type: "Praktek", isOnline: false },
  ],
  "Selasa": [
    { id: "3", code: "IF402", name: "Kecerdasan Buatan", lecturer: "Rahmi Nur Shofa, S.T., M.T.", room: "R. E201", timeStart: "08:40", timeEnd: "11:10", sks: 3, type: "Teori", isOnline: false },
    { id: "4", code: "KU102", name: "Pendidikan Kewarganegaraan", lecturer: "Dr. Asep, M.Pd.", room: "Gedung Kuliah Umum", timeStart: "13:00", timeEnd: "14:40", sks: 2, type: "Teori", isOnline: false },
  ],
  "Rabu": [
    { id: "5", code: "IF403", name: "Jaringan Komputer", lecturer: "Husni Mubarok, S.T., M.Kom.", room: "Lab Jarkom", timeStart: "13:00", timeEnd: "15:30", sks: 3, type: "Praktek", isOnline: false },
  ],
  "Kamis": [
    { id: "6", code: "IF404", name: "Metodologi Penelitian", lecturer: "Ardiansyah, S.Kom., M.Kom.", room: "R. E304", timeStart: "10:00", timeEnd: "11:40", sks: 2, type: "Teori", isOnline: false },
    { id: "7", code: "IF501", name: "Kapita Selekta", lecturer: "Tim Dosen", room: "Zoom Meeting", timeStart: "18:30", timeEnd: "20:30", sks: 2, type: "Seminar", isOnline: true },
  ],
  "Jumat": [
    { id: "8", code: "IF501", name: "Mobile Programming", lecturer: "Rhafi Gunawan (Asisten)", room: "Lab Mobile", timeStart: "13:00", timeEnd: "15:30", sks: 3, type: "Praktek", isOnline: false },
  ],
  "Sabtu": [],
  "Minggu": []
};

const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export default function JadwalPage() {
  // State untuk hari aktif (Default ke hari ini)
  const [activeDay, setActiveDay] = useState("Senin");
  const [currentTime, setCurrentTime] = useState("");

  // Set hari ini saat load pertama kali
  useEffect(() => {
    const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const today = days[new Date().getDay()];
    // Jika hari ini Minggu, default ke Senin
    setActiveDay(today === "Minggu" ? "Senin" : today);

    // Update jam real-time
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const currentSchedule = SCHEDULE_DATA[activeDay] || [];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Jadwal Perkuliahan</h1>
          <p className="text-gray-500 text-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Waktu Server: {currentTime} WIB
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-unsil-dark text-white rounded-xl hover:bg-black transition-all hover:shadow-lg text-sm font-bold">
          <Download className="w-4 h-4" />
          Cetak Jadwal
        </button>
      </div>

      {/* DAY NAVIGATOR (Horizontal Scroll on Mobile) */}
      <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-sm overflow-x-auto no-scrollbar">
        <div className="flex gap-2 min-w-max">
          {DAYS.map((day) => {
            const isActive = activeDay === day;
            const count = SCHEDULE_DATA[day]?.length || 0;
            return (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`relative px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                  isActive 
                    ? "bg-unsil-primary text-white shadow-lg shadow-yellow-500/30" 
                    : "bg-transparent text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                {day}
                {count > 0 && (
                  <span className={`absolute top-2 right-2 flex h-2 w-2`}>
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isActive ? "bg-white" : "bg-unsil-primary"}`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${isActive ? "bg-white" : "bg-unsil-primary"}`}></span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* SCHEDULE LIST TIMELINE */}
      <div className="space-y-6">
        {currentSchedule.length > 0 ? (
          <div className="relative border-l-2 border-gray-200 ml-4 md:ml-6 space-y-8 py-2">
            {currentSchedule.map((item, index) => (
              <div key={item.id} className="relative pl-8 md:pl-12 group">
                {/* Timeline Dot */}
                <div className={`absolute -left-2.25 top-6 w-4 h-4 rounded-full border-2 border-white shadow-sm transition-colors duration-300 ${
                    item.type === 'Praktek' ? 'bg-blue-500' : 
                    item.type === 'Teori' ? 'bg-unsil-primary' : 'bg-purple-500'
                }`}></div>

                {/* Time Indicator */}
                <span className="absolute left-8 md:left-12 -top-6 text-xs font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                  {item.timeStart} - {item.timeEnd}
                </span>

                {/* Card */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all group-hover:border-unsil-primary/30">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white shadow-md ${
                         item.type === 'Praktek' ? 'bg-blue-500 shadow-blue-500/20' : 
                         item.type === 'Teori' ? 'bg-unsil-primary shadow-yellow-500/20' : 'bg-purple-500 shadow-purple-500/20'
                      }`}>
                         {item.type === 'Praktek' ? <BookOpen className="w-5 h-5" /> : 
                          item.isOnline ? <Video className="w-5 h-5" /> : <Calendar className="w-5 h-5" />}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-unsil-primary transition-colors">{item.name}</h3>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{item.code} • {item.sks} SKS • {item.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        item.isOnline ? "bg-purple-50 text-purple-600" : "bg-gray-100 text-gray-600"
                      }`}>
                        {item.isOnline ? "Daring (Online)" : "Luring (Offline)"}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="font-medium truncate">{item.lecturer}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">{item.room}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
               <Calendar className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Tidak Ada Jadwal</h3>
            <p className="text-gray-500 text-sm max-w-xs text-center">
              Anda tidak memiliki jadwal perkuliahan pada hari <span className="font-bold text-unsil-primary">{activeDay}</span>. Selamat beristirahat!
            </p>
          </div>
        )}
      </div>

      {/* INFO CARD */}
      <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex gap-4 items-start">
         <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
            <Clock className="w-5 h-5" />
         </div>
         <div>
            <h4 className="font-bold text-blue-800 text-sm mb-1">Ketentuan Keterlambatan</h4>
            <ul className="text-xs text-blue-600 space-y-1 list-disc list-inside">
                <li>Toleransi keterlambatan kehadiran mahasiswa maksimal 15 menit.</li>
                <li>Jika dosen belum hadir setelah 15 menit, ketua kelas wajib menghubungi dosen bersangkutan.</li>
                <li>Perkuliahan daring menggunakan link Zoom yang tertera di E-Learning (V-Class).</li>
            </ul>
         </div>
      </div>

    </div>
  );
}