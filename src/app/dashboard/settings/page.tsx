"use client";

import { useState } from "react";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Lock, 
  Bell, 
  Save, 
  Camera,
  Loader2,
  Eye,
  EyeOff
} from "lucide-react";

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Simulasi Save Data
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert("Perubahan berhasil disimpan!");
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pengaturan Akun</h1>
        <p className="text-gray-500 text-sm">Kelola informasi pribadi dan keamanan akun Anda.</p>
      </div>

      {/* FORM WRAPPER */}
      <form onSubmit={handleSave} className="space-y-8">
        
        {/* SECTION 1: PROFIL VISUAL */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="relative group cursor-pointer">
             <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden border-4 border-white shadow-lg">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rhafi" 
                  alt="Avatar" 
                  className="w-full h-full object-cover"
                />
             </div>
             <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-6 h-6 text-white" />
             </div>
             <div className="absolute bottom-0 right-0 w-8 h-8 bg-unsil-primary rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                <User className="w-4 h-4 text-white" />
             </div>
          </div>
          <div className="text-center md:text-left">
             <h2 className="text-xl font-bold text-gray-900">Rhafi Gunawan</h2>
             <p className="text-gray-500 text-sm mb-2">Mahasiswa Aktif • Informatika</p>
             <button type="button" className="text-xs font-bold text-unsil-primary border border-unsil-primary px-3 py-1.5 rounded-full hover:bg-unsil-primary hover:text-white transition-colors">
                Ubah Foto Profil
             </button>
          </div>
        </div>

        {/* SECTION 2: BIODATA DIRI */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
           <h3 className="font-bold text-gray-900 text-lg border-b border-gray-100 pb-4">Biodata Diri</h3>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-700">Nama Lengkap</label>
                 <div className="relative">
                    <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                    <input 
                      type="text" 
                      defaultValue="Rhafi Gunawan" 
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-unsil-primary/20 focus:border-unsil-primary transition-all font-medium"
                    />
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-700">NPM (Tidak dapat diubah)</label>
                 <div className="relative">
                    <div className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 font-bold font-mono">#</div>
                    <input 
                      type="text" 
                      value="217006001" 
                      disabled
                      className="w-full pl-12 pr-4 py-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed font-medium"
                    />
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-700">Email Kampus</label>
                 <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                    <input 
                      type="email" 
                      defaultValue="217006001@student.unsil.ac.id" 
                      disabled
                      className="w-full pl-12 pr-4 py-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed font-medium"
                    />
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-700">Nomor Telepon / WhatsApp</label>
                 <div className="relative">
                    <Phone className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                    <input 
                      type="tel" 
                      defaultValue="081234567890" 
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-unsil-primary/20 focus:border-unsil-primary transition-all font-medium"
                    />
                 </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                 <label className="text-sm font-bold text-gray-700">Alamat Domisili</label>
                 <div className="relative">
                    <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                    <textarea 
                      rows={3}
                      defaultValue="Jl. Siliwangi No. 24, Tasikmalaya, Jawa Barat" 
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-unsil-primary/20 focus:border-unsil-primary transition-all font-medium resize-none"
                    />
                 </div>
              </div>
           </div>
        </div>

        {/* SECTION 3: KEAMANAN */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
           <h3 className="font-bold text-gray-900 text-lg border-b border-gray-100 pb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-unsil-primary" />
              Keamanan Kata Sandi
           </h3>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-700">Kata Sandi Saat Ini</label>
                 <div className="relative">
                    <input 
                      type={showCurrentPassword ? "text" : "password"} 
                      placeholder="Masukkan kata sandi lama"
                      className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-unsil-primary/20 focus:border-unsil-primary transition-all font-medium"
                    />
                    <button 
                       type="button" 
                       onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                       className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                    >
                       {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-700">Kata Sandi Baru</label>
                 <div className="relative">
                    <input 
                      type={showNewPassword ? "text" : "password"} 
                      placeholder="Buat kata sandi baru"
                      className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-unsil-primary/20 focus:border-unsil-primary transition-all font-medium"
                    />
                    <button 
                       type="button" 
                       onClick={() => setShowNewPassword(!showNewPassword)}
                       className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                    >
                       {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                 </div>
                 <p className="text-xs text-gray-500 mt-1">Minimal 8 karakter, kombinasi huruf dan angka.</p>
              </div>
           </div>
        </div>

        {/* SECTION 4: NOTIFIKASI */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
           <h3 className="font-bold text-gray-900 text-lg border-b border-gray-100 pb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-unsil-primary" />
              Preferensi Notifikasi
           </h3>
           
           <div className="space-y-4">
              {[
                { label: "Pemberitahuan Nilai Keluar", desc: "Dapatkan notifikasi saat dosen mempublikasikan nilai KHS." },
                { label: "Jadwal Perubahan Kuliah", desc: "Info jika ada kelas yang dibatalkan atau dipindahkan." },
                { label: "Info Tagihan UKT", desc: "Pengingat batas waktu pembayaran semester." }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                   <div>
                      <p className="font-bold text-gray-900 text-sm">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                   </div>
                   <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-unsil-primary"></div>
                   </label>
                </div>
              ))}
           </div>
        </div>

        {/* ACTION BUTTON */}
        <div className="flex justify-end gap-4 sticky bottom-6 z-10">
           <button type="button" className="px-6 py-3 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl shadow-sm hover:bg-gray-50 transition-colors">
              Batal
           </button>
           <button 
              type="submit" 
              disabled={isLoading}
              className="px-8 py-3 bg-unsil-dark text-white font-bold rounded-xl shadow-lg hover:bg-black transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
           >
              {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menyimpan...
                  </>
              ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Simpan Perubahan
                  </>
              )}
           </button>
        </div>

      </form>
    </div>
  );
}