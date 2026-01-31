"use client";

import { 
  ShieldAlert, 
  Info, 
  AlertTriangle, 
  Clock, 
  Search,
  RefreshCw
} from "lucide-react";

const LOGS = [
  { id: 10234, type: "Info", message: "User Rhafi (217006001) logged in successfully.", ip: "192.168.1.45", time: "Just now", module: "Auth" },
  { id: 10233, type: "Warning", message: "Failed login attempt for user admin.", ip: "203.11.45.12 (Unknown)", time: "2 mins ago", module: "Security" },
  { id: 10232, type: "Success", message: "Cron Job: Backup Database completed.", ip: "System", time: "1 hour ago", module: "Database" },
  { id: 10231, type: "Error", message: "Timeout connection to Payment Gateway API.", ip: "System", time: "3 hours ago", module: "Payment" },
  { id: 10230, type: "Info", message: "Lecturer Alam updated grades for IF401.", ip: "10.0.0.5", time: "5 hours ago", module: "Academic" },
];

export default function SystemLogsPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Logs</h1>
          <p className="text-gray-500 text-sm">Audit trail aktivitas dan keamanan sistem.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl text-sm hover:bg-gray-50">
           <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white p-2 rounded-xl border border-gray-200 flex items-center gap-2">
         <Search className="w-5 h-5 text-gray-400 ml-2" />
         <input type="text" placeholder="Search logs..." className="flex-1 py-2 px-2 text-sm focus:outline-none" />
         <select className="px-3 py-1.5 bg-gray-50 rounded-lg text-xs font-bold text-gray-600 border border-gray-100">
            <option>All Levels</option>
            <option>Info</option>
            <option>Warning</option>
            <option>Error</option>
         </select>
      </div>

      {/* LOGS CONTAINER */}
      <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800 font-mono text-xs md:text-sm">
         <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
            <div className="flex gap-1.5">
               <div className="w-3 h-3 rounded-full bg-red-500"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
               <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-gray-400 ml-2">system_audit.log</span>
         </div>
         
         <div className="p-4 space-y-3 max-h-150 overflow-y-auto">
            {LOGS.map((log) => (
               <div key={log.id} className="grid grid-cols-12 gap-2 border-b border-gray-800 pb-2 last:border-0 last:pb-0 hover:bg-white/5 transition-colors p-1 rounded">
                  <div className="col-span-2 text-gray-500">{log.time}</div>
                  <div className="col-span-1">
                     <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold ${
                        log.type === 'Info' || log.type === 'Success' ? 'bg-green-500/20 text-green-400' :
                        log.type === 'Warning' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                     }`}>
                        {log.type}
                     </span>
                  </div>
                  <div className="col-span-2 text-blue-400">[{log.module}]</div>
                  <div className="col-span-5 text-gray-300 wrap-break-word">{log.message}</div>
                  <div className="col-span-2 text-right text-gray-600">{log.ip}</div>
               </div>
            ))}
         </div>
      </div>

    </div>
  );
}