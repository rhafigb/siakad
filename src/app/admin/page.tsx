"use client";

import { 
  Users, 
  Server, 
  DollarSign, 
  AlertTriangle,
  ArrowUpRight,
  Database
} from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      
      {/* STATS OVERVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
            { label: "Total Mahasiswa", val: "12,450", sub: "+5% thn ini", icon: Users, color: "bg-blue-500" },
            { label: "Dosen Aktif", val: "485", sub: "32 Cuti", icon: Users, color: "bg-purple-500" },
            { label: "Pemasukan UKT", val: "Rp 45 M", sub: "92% Lunas", icon: DollarSign, color: "bg-green-500" },
            { label: "Server Load", val: "42%", sub: "Stabil", icon: Server, color: "bg-orange-500" },
         ].map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
               <div className="flex justify-between items-start mb-4">
                  <div>
                     <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                     <h3 className="text-3xl font-bold text-gray-900 mt-1">{stat.val}</h3>
                  </div>
                  <div className={`p-3 rounded-xl text-white ${stat.color}`}>
                     <stat.icon className="w-6 h-6" />
                  </div>
               </div>
               <div className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded w-fit">
                  <ArrowUpRight className="w-3 h-3" /> {stat.sub}
               </div>
            </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* LEFT: RECENT ACTIVITY LOGS */}
         <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
               <h3 className="font-bold text-gray-900">Aktivitas Sistem Terkini</h3>
               <button className="text-xs text-blue-600 font-bold hover:underline">View All Logs</button>
            </div>
            <table className="w-full text-left text-sm">
               <thead className="bg-gray-50 text-gray-500">
                  <tr>
                     <th className="px-6 py-3 font-bold">User</th>
                     <th className="px-6 py-3 font-bold">Action</th>
                     <th className="px-6 py-3 font-bold">Module</th>
                     <th className="px-6 py-3 font-bold text-right">Time</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {[
                     { user: "Alam Rahmatulloh", action: "Validasi KRS", module: "Akademik", time: "2m ago" },
                     { user: "Rhafi Gunawan", action: "Login Portal", module: "Auth", time: "5m ago" },
                     { user: "System", action: "Backup Database", module: "Cron Job", time: "1h ago" },
                     { user: "Admin TU", action: "Update Tagihan", module: "Keuangan", time: "3h ago" },
                  ].map((row, idx) => (
                     <tr key={idx} className="hover:bg-gray-50">
                        <td className="px-6 py-3 font-medium text-gray-900">{row.user}</td>
                        <td className="px-6 py-3 text-gray-600">{row.action}</td>
                        <td className="px-6 py-3"><span className="px-2 py-1 bg-gray-100 rounded text-xs font-bold text-gray-500">{row.module}</span></td>
                        <td className="px-6 py-3 text-right text-gray-400 font-mono text-xs">{row.time}</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>

         {/* RIGHT: SYSTEM HEALTH */}
         <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
               <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Database className="w-5 h-5 text-gray-500" />
                  Kapasitas Storage
               </h3>
               <div className="space-y-4">
                  <div>
                     <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Database (PostgreSQL)</span>
                        <span className="font-bold text-gray-900">64%</span>
                     </div>
                     <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full rounded-full w-[64%]"></div>
                     </div>
                  </div>
                  <div>
                     <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">File Storage (S3)</span>
                        <span className="font-bold text-gray-900">82%</span>
                     </div>
                     <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-orange-500 h-full rounded-full w-[82%]"></div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-red-50 border border-red-100 p-6 rounded-2xl">
               <h3 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Peringatan Sistem
               </h3>
               <ul className="text-sm text-red-600 space-y-2 list-disc list-inside">
                  <li>SSL Certificate kadaluarsa dalam 5 hari.</li>
                  <li>300+ Anomali login terdeteksi dari IP asing.</li>
               </ul>
            </div>
         </div>

      </div>
    </div>
  );
}