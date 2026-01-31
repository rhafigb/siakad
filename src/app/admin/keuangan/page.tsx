"use client";

import { 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search,
  Filter
} from "lucide-react";

// Data Dummy Transaksi
const TRANSACTIONS = [
  { id: "TRX-9981", mhs: "Rhafi Gunawan", npm: "217006001", amount: "4.500.000", date: "31 Jan 2026", method: "BNI VA", status: "Lunas" },
  { id: "TRX-9982", mhs: "Indri Cantika", npm: "217006002", amount: "4.500.000", date: "30 Jan 2026", method: "Mandiri VA", status: "Lunas" },
  { id: "TRX-9985", mhs: "Deden A", npm: "217006003", amount: "2.400.000", date: "31 Jan 2026", method: "Transfer Manual", status: "Menunggu Verifikasi" },
];

export default function KeuanganAdminPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Keuangan & UKT</h1>
          <p className="text-gray-500 text-sm">Monitoring pembayaran mahasiswa Semester Genap 2025/2026.</p>
        </div>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-green-50 text-green-700 rounded-xl text-sm font-bold border border-green-100">
              Total Masuk: Rp 45.500.000.000
           </div>
        </div>
      </div>

      {/* REVENUE CHARTS / CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <p className="text-gray-500 text-sm">Target Penerimaan</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">Rp 50 M</h3>
            <div className="w-full bg-gray-100 h-2 rounded-full mt-3 overflow-hidden">
               <div className="bg-blue-500 h-full w-[91%] rounded-full"></div>
            </div>
            <p className="text-xs text-blue-600 font-bold mt-2">91% Tercapai</p>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <p className="text-gray-500 text-sm">Mahasiswa Lunas</p>
            <h3 className="text-2xl font-bold text-green-600 mt-1">11,200</h3>
            <p className="text-xs text-gray-400 mt-1">Dari 12,450 Mahasiswa Aktif</p>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <p className="text-gray-500 text-sm">Menunggu Pembayaran</p>
            <h3 className="text-2xl font-bold text-orange-500 mt-1">1,250</h3>
            <p className="text-xs text-gray-400 mt-1">Deadline: 20 Feb 2026</p>
         </div>
      </div>

      {/* TRANSACTION LIST */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
         <div className="p-4 border-b border-gray-100 flex gap-4 bg-gray-50/50">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:text-unsil-primary">
               <Filter className="w-4 h-4" /> Filter Status
            </button>
            <div className="relative flex-1">
               <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
               <input type="text" placeholder="Cari Transaksi, Nama, atau NPM..." className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-unsil-primary" />
            </div>
         </div>

         <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
               <tr>
                  <th className="px-6 py-4 font-bold">ID Transaksi</th>
                  <th className="px-6 py-4 font-bold">Mahasiswa</th>
                  <th className="px-6 py-4 font-bold">Metode</th>
                  <th className="px-6 py-4 font-bold">Tanggal</th>
                  <th className="px-6 py-4 font-bold text-right">Nominal</th>
                  <th className="px-6 py-4 font-bold text-center">Status</th>
                  <th className="px-6 py-4 font-bold text-right">Aksi</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {TRANSACTIONS.map((trx, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                     <td className="px-6 py-4 font-mono text-gray-500 text-xs">{trx.id}</td>
                     <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">{trx.mhs}</p>
                        <p className="text-xs text-gray-500 font-mono">{trx.npm}</p>
                     </td>
                     <td className="px-6 py-4 text-gray-600">{trx.method}</td>
                     <td className="px-6 py-4 text-gray-600">{trx.date}</td>
                     <td className="px-6 py-4 text-right font-bold text-gray-900">Rp {trx.amount}</td>
                     <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                           trx.status === 'Lunas' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                           {trx.status === 'Lunas' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                           {trx.status}
                        </span>
                     </td>
                     <td className="px-6 py-4 text-right">
                        {trx.status === 'Menunggu Verifikasi' && (
                           <div className="flex justify-end gap-2">
                              <button className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700">Validasi</button>
                              <button className="p-1 text-red-500 hover:bg-red-50 rounded"><XCircle className="w-5 h-5" /></button>
                           </div>
                        )}
                        {trx.status === 'Lunas' && (
                           <button className="text-blue-600 text-xs font-bold hover:underline">Detail</button>
                        )}
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );
}