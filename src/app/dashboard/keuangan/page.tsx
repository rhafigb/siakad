"use client";

import { 
  CreditCard, 
  History, 
  Download, 
  Copy, 
  CheckCircle2, 
  AlertTriangle 
} from "lucide-react";

export default function KeuanganPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Keuangan & Tagihan</h1>
        <p className="text-gray-500 text-sm">Informasi pembayaran Uang Kuliah Tunggal (UKT) dan kewajiban lainnya.</p>
      </div>

      {/* BILLING STATUS CARD */}
      <div className="bg-linear-to-br from-unsil-dark to-black rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-unsil-primary/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
                <p className="text-gray-400 text-sm font-medium mb-1 uppercase tracking-wider">Status Pembayaran • Genap 2025/2026</p>
                <div className="flex items-center gap-3">
                    <h2 className="text-4xl font-bold text-white">LUNAS</h2>
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                </div>
                <p className="text-gray-400 text-sm mt-4">Terima kasih telah melakukan pembayaran tepat waktu.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 min-w-75">
                <p className="text-xs text-gray-300 mb-2">Total Pembayaran</p>
                <p className="text-2xl font-bold font-mono mb-4">Rp 4.500.000</p>
                
                <div className="flex gap-2">
                     <button className="flex-1 bg-unsil-primary text-unsil-dark text-xs font-bold py-2.5 rounded-lg hover:bg-yellow-400 transition-colors">
                        Cetak Bukti
                     </button>
                     <button className="px-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                        <Download className="w-4 h-4" />
                     </button>
                </div>
            </div>
        </div>
      </div>

      {/* VIRTUAL ACCOUNT INFO (Untuk Semester Depan) */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <CreditCard className="w-6 h-6" />
            </div>
            <div>
                <h3 className="font-bold text-gray-900">Rekening Pembayaran (Virtual Account)</h3>
                <p className="text-xs text-gray-500">Gunakan nomor ini untuk pembayaran semester berikutnya.</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
                { bank: "Bank BNI", va: "988 2170 0600 1000", color: "text-orange-600" },
                { bank: "Bank Mandiri", va: "889 2170 0600 1000", color: "text-blue-800" },
                { bank: "Bank BTN", va: "990 2170 0600 1000", color: "text-blue-600" },
                { bank: "Bank Syariah Indonesia", va: "550 2170 0600 1000", color: "text-teal-600" },
            ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-unsil-primary/50 transition-colors group">
                    <div>
                        <p className={`text-xs font-bold ${item.color} mb-1`}>{item.bank}</p>
                        <p className="font-mono font-bold text-gray-800 text-lg tracking-wide">{item.va}</p>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-unsil-primary transition-colors" title="Salin">
                        <Copy className="w-5 h-5" />
                    </button>
                </div>
            ))}
        </div>
      </div>

      {/* HISTORY TABLE */}
      <div>
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <History className="w-5 h-5 text-gray-500" />
            Riwayat Pembayaran
        </h3>
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-500">
                    <tr>
                        <th className="px-6 py-4 font-bold text-xs uppercase">No. Transaksi</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase">Keterangan</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase">Tanggal</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase">Bank</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase text-right">Nominal</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase text-center">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {[
                        { id: "INV/2026/01/001", desc: "UKT Semester 6", date: "28 Jan 2026", bank: "BNI", amount: "4.500.000", status: "Berhasil" },
                        { id: "INV/2025/07/045", desc: "UKT Semester 5", date: "15 Agu 2025", bank: "Mandiri", amount: "4.500.000", status: "Berhasil" },
                        { id: "INV/2025/01/112", desc: "UKT Semester 4", date: "02 Feb 2025", bank: "BNI", amount: "4.500.000", status: "Berhasil" },
                    ].map((row, idx) => (
                        <tr key={idx} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-mono text-gray-600 text-xs">{row.id}</td>
                            <td className="px-6 py-4 font-bold text-gray-900">{row.desc}</td>
                            <td className="px-6 py-4 text-gray-600">{row.date}</td>
                            <td className="px-6 py-4 text-gray-600">{row.bank}</td>
                            <td className="px-6 py-4 text-gray-900 font-bold text-right">Rp {row.amount}</td>
                            <td className="px-6 py-4 text-center">
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                                    <CheckCircle2 className="w-3 h-3" />
                                    {row.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}