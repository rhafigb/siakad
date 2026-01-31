"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ArrowLeft, // Icon panah kiri
  Loader2, 
  ShieldCheck, 
  GraduationCap, 
  Users 
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"mahasiswa" | "dosen" | "admin">("mahasiswa");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulasi Network Request
    setTimeout(() => {
      setIsLoading(false);
      // Redirect sesuai Role
      if (role === "mahasiswa") router.push("/dashboard");
      else if (role === "dosen") router.push("/dosen");
      else if (role === "admin") router.push("/admin");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-white">
      
      {/* LEFT SIDE: VISUALS (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-unsil-dark relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-linear-to-br from-unsil-primary/20 to-black/40 z-10"></div>
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="relative z-20 text-white max-w-lg">
           <div className="w-16 h-16 bg-unsil-primary rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-yellow-500/20">
              <span className="text-3xl font-bold">U</span>
           </div>
           <h1 className="text-5xl font-bold mb-6 leading-tight">Sistem Informasi Akademik</h1>
           <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Universitas Siliwangi. Platform terintegrasi untuk layanan akademik, administrasi, dan pengembangan karir mahasiswa yang lebih efisien.
           </p>
           
           {/* Testimonial / Stat */}
           <div className="flex gap-8 border-t border-white/10 pt-8">
              <div>
                 <p className="text-3xl font-bold text-unsil-primary">12k+</p>
                 <p className="text-sm text-gray-400">Mahasiswa Aktif</p>
              </div>
              <div>
                 <p className="text-3xl font-bold text-unsil-primary">100%</p>
                 <p className="text-sm text-gray-400">Digitalisasi</p>
              </div>
           </div>
        </div>
      </div>

      {/* RIGHT SIDE: LOGIN FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50 relative">
         
         {/* TOMBOL KEMBALI KE BERANDA (POJOK KIRI ATAS) */}
         <div className="absolute top-8 left-8 md:top-12 md:left-12">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-unsil-primary transition-colors group"
            >
               <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
               Kembali ke Beranda
            </Link>
         </div>

         <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
            
            {/* Mobile Logo */}
            <div className="lg:hidden w-12 h-12 bg-unsil-primary rounded-xl flex items-center justify-center mb-4 mx-auto shadow-md">
              <span className="text-white font-bold text-xl">U</span>
            </div>

            <div className="text-center">
               <h2 className="text-2xl font-bold text-gray-900">Selamat Datang Kembali! 👋</h2>
               <p className="text-sm text-gray-500 mt-2">Silakan masuk untuk mengakses portal akademik Anda.</p>
            </div>

            {/* ROLE SWITCHER */}
            <div className="flex p-1 bg-gray-100 rounded-xl">
               <button 
                  onClick={() => setRole("mahasiswa")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all ${
                     role === "mahasiswa" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  }`}
               >
                  <GraduationCap className="w-4 h-4" /> Mhs
               </button>
               <button 
                  onClick={() => setRole("dosen")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all ${
                     role === "dosen" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  }`}
               >
                  <Users className="w-4 h-4" /> Dosen
               </button>
               <button 
                  onClick={() => setRole("admin")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all ${
                     role === "admin" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  }`}
               >
                  <ShieldCheck className="w-4 h-4" /> Admin
               </button>
            </div>

            {/* FORM */}
            <form onSubmit={handleLogin} className="space-y-5">
               <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                     {role === "mahasiswa" ? "NPM" : role === "dosen" ? "NIDN" : "Username"}
                  </label>
                  <input 
                     type="text" 
                     placeholder={role === "mahasiswa" ? "217006xxx" : "Nomor Induk..."}
                     className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-unsil-primary/50 transition-all font-medium"
                     required
                  />
               </div>
               
               <div className="space-y-2">
                  <div className="flex justify-between">
                     <label className="text-sm font-bold text-gray-700">Kata Sandi</label>
                     <a href="#" className="text-xs font-bold text-unsil-primary hover:underline">Lupa sandi?</a>
                  </div>
                  <div className="relative">
                     <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-unsil-primary/50 transition-all font-medium"
                        required
                     />
                     <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                     >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                     </button>
                  </div>
               </div>

               <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full py-4 bg-unsil-dark text-white font-bold rounded-xl shadow-lg hover:bg-black transition-all hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
               >
                  {isLoading ? (
                     <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Masuk...
                     </>
                  ) : (
                     <>
                        Masuk Portal <ArrowRight className="w-5 h-5" />
                     </>
                  )}
               </button>
            </form>
            
            <p className="text-center text-xs text-gray-400">
               &copy; 2026 UPT TIK Universitas Siliwangi
            </p>
         </div>
      </div>

    </div>
  );
}