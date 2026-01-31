"use client";

import { useState } from "react";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  QrCode, 
  MoreVertical,
  Play
} from "lucide-react";

// Data Jadwal Dosen
const SCHEDULE = [
  { id: 1, day: "Senin", time: "07:00 - 09:30", code: "IF401", name: "Pemrograman Web Lanjut", class: "A", room: "Lab RPL", students: 35, status: "Selesai" },
  { id: 2, day: "Senin", time: "10:00 - 12:30", code: "IF401", name: "Pemrograman Web Lanjut", class: "B", room: "Lab RPL", students: 32, status: "Aktif" },
  { id: 3, day: "Selasa", time: "08:40 - 11:10", code: "IF202", name: "Struktur Data", class: "C", room: "R. E301", students: 40, status: "Akan Datang" },
  { id: 4, day: "Kamis", time: "13:00 - 15:30", code: "IF505", name: "Cloud Computing", class: "A", room: "Lab Cloud", students: 28, status: "Akan Datang" },
];

export default function JadwalMengajarPage() {
  const [activeTab, setActiveTab] = useState("Senin");
  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

  const filteredSchedule = SCHEDULE.filter(s => s.day === activeTab);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Jadwal Mengajar</h1>
          <p className="text-gray-500 text-sm">Semester Genap 2025/2026</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 shadow-sm">
           <Calendar className="w-4 h-4" />
           Minggu ke-1
        </div>
      </div>

      {/* DAY TABS */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setActiveTab(day)}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === day 
              ? "bg-unsil-primary text-white shadow-md" 
              : "bg-white text-gray-500 hover:bg-gray-50"
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* SCHEDULE LIST */}
      <div className="space-y-4">
        {filteredSchedule.length > 0 ? (
           filteredSchedule.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-unsil-primary/30 transition-all group">
                 <div className="flex flex-col md:flex-row justify-between gap-6">
                    
                    {/* Time & Location */}
                    <div className="flex gap-4 min-w-45">
                       <div className="flex flex-col items-center justify-center w-14 h-14 bg-gray-50 rounded-xl text-gray-600 font-bold border border-gray-100">
                          <span className="text-xs">R.</span>
                          <span className="text-lg leading-none">{item.room.split(" ")[1] || "Lab"}</span>
                       </div>
                       <div>
                          <div className="flex items-center gap-2 text-gray-900 font-bold mb-1">
                             <Clock className="w-4 h-4 text-unsil-primary" />
                             {item.time}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                             <MapPin className="w-3 h-3" />
                             {item.room}
                          </div>
                       </div>
                    </div>

                    {/* Class Info */}
                    <div className="flex-1">
                       <h3 className="text-lg font-bold text-gray-900 group-hover:text-unsil-primary transition-colors">{item.name}</h3>
                       <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span className="px-2 py-0.5 bg-gray-100 rounded text-xs font-bold uppercase tracking-wider text-gray-600">
                             {item.code}
                          </span>
                          <span className="flex items-center gap-1">
                             <Users className="w-4 h-4" /> {item.students} Mhs
                          </span>
                          <span className="font-bold text-gray-700">Kelas {item.class}</span>
                       </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3">
                       {item.status === "Aktif" ? (
                          <button className="flex items-center gap-2 px-6 py-3 bg-unsil-primary text-white font-bold rounded-xl shadow-lg hover:bg-yellow-600 transition-colors animate-pulse">
                             <QrCode className="w-4 h-4" />
                             Buka Presensi
                          </button>
                       ) : item.status === "Selesai" ? (
                          <button disabled className="px-6 py-3 bg-gray-100 text-gray-400 font-bold rounded-xl cursor-not-allowed">
                             Kelas Selesai
                          </button>
                       ) : (
                          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors">
                             <Play className="w-4 h-4" />
                             Mulai
                          </button>
                       )}
                       <button className="p-3 text-gray-400 hover:bg-gray-50 rounded-xl">
                          <MoreVertical className="w-5 h-5" />
                       </button>
                    </div>

                 </div>
              </div>
           ))
        ) : (
           <div className="py-12 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-gray-400">
              <p>Tidak ada jadwal mengajar pada hari {activeTab}.</p>
           </div>
        )}
      </div>

    </div>
  );
}