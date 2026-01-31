"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Phone, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Users, 
  BookOpen, 
  Calendar,
  ChevronRight,
  PlayCircle
} from "lucide-react";

export default function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-unsil-primary selection:text-white">
      
      {/* ================= NAVBAR (Clean & Sticky) ================= */}
      <nav className="fixed top-0 w-full bg-white border-b border-gray-100 z-50 h-20 flex items-center shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-between items-center">
            
            {/* Brand Logo */}
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-unsil-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm">
                 U
               </div>
               <div className="flex flex-col leading-tight">
                 <span className="font-extrabold text-lg tracking-tight text-gray-900">SIAKAD</span>
                 <span className="text-[10px] font-bold text-unsil-primary tracking-widest uppercase">Universitas Siliwangi</span>
               </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
               <Link href="/" className="text-unsil-primary">Beranda</Link>
               <Link href="/panduan" className="hover:text-unsil-primary transition-colors">Panduan</Link>
               <Link href="/fakultas" className="hover:text-unsil-primary transition-colors">Fakultas</Link>
               <Link href="/kontak" className="hover:text-unsil-primary transition-colors">Kontak</Link>
            </div>
            
            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
               <Link 
                 href="/login" 
                 className="px-6 py-2.5 bg-gray-900 text-white text-sm font-bold rounded-lg hover:bg-unsil-primary transition-all flex items-center gap-2"
               >
                  Login Portal <ArrowRight className="w-4 h-4" />
               </Link>
            </div>

            {/* Mobile Toggle Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
        </div>

        {/* Mobile Dropdown Menu (Absolute) */}
        {isMobileMenuOpen && (
          <div className="absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl md:hidden flex flex-col p-4 space-y-2">
              {['Beranda', 'Panduan', 'Fakultas', 'Kontak'].map((item) => (
                <Link 
                  key={item}
                  href={item === 'Beranda' ? '/' : `/${item.toLowerCase()}`} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-unsil-primary rounded-lg"
                >
                  {item}
                </Link>
              ))}
              <div className="pt-4 mt-2 border-t border-gray-100">
                <Link 
                  href="/login" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex justify-center items-center gap-2 px-6 py-3 bg-unsil-primary text-white font-bold rounded-lg"
                >
                   Login Portal <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
          </div>
        )}
      </nav>

      {/* ================= HERO SECTION (Centered & Neat) ================= */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-linear-to-b from-white to-gray-50">
         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-50 border border-yellow-200 text-yellow-800 text-xs font-bold uppercase tracking-wide mb-8">
               <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
               Selamat Datang di Sistem Informasi Akademik Universitas Siliwangi
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
               Sistem Informasi Akademik <br/>
               <span className="text-unsil-primary">Terintegrasi</span>
            </h1>

            <p className="text-lg text-gray-500 leading-relaxed mb-10 max-w-2xl mx-auto">
               Platform layanan akademik satu pintu Universitas Siliwangi. Mengelola KRS, Nilai, Penelitian, dan Administrasi dengan mudah, cepat, dan transparan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
               <Link 
                 href="/login" 
                 className="w-full sm:w-auto h-12 px-8 flex items-center justify-center bg-unsil-primary text-white font-bold rounded-xl shadow-lg shadow-yellow-500/20 hover:bg-yellow-600 transition-all hover:-translate-y-1"
               >
                 Masuk Portal
               </Link>
               <Link 
                 href="/panduan" 
                 className="w-full sm:w-auto h-12 px-8 flex items-center justify-center bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors gap-2"
               >
                 <PlayCircle className="w-5 h-5" /> Tutorial Pengguna
               </Link>
            </div>
         </div>
      </section>

      {/* ================= QUICK ACCESS CARDS ================= */}
      <section className="py-16 bg-white border-t border-gray-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               
               {/* Mahasiswa Card */}
               <div className="group p-8 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300">
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                     <GraduationCap className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Mahasiswa</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                     Layanan pengisian KRS, melihat KHS, transkrip nilai, dan pendaftaran beasiswa.
                  </p>
                  <Link href="/login" className="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1">
                     Login Mahasiswa <ChevronRight className="w-4 h-4" />
                  </Link>
               </div>

               {/* Dosen Card */}
               <div className="group p-8 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:border-orange-100 transition-all duration-300">
                  <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                     <Users className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Dosen & Staf</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                     Input nilai, validasi perwalian, jadwal mengajar, dan laporan kinerja tridharma.
                  </p>
                  <Link href="/login" className="text-sm font-bold text-orange-600 hover:text-orange-800 flex items-center gap-1">
                     Login Dosen <ChevronRight className="w-4 h-4" />
                  </Link>
               </div>

               {/* Public Card */}
               <div className="group p-8 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:border-green-100 transition-all duration-300">
                  <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
                     <BookOpen className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Informasi Publik</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                     Jadwal akademik, daftar fakultas & prodi, serta verifikasi ijazah lulusan.
                  </p>
                  <Link href="/fakultas" className="text-sm font-bold text-green-600 hover:text-green-800 flex items-center gap-1">
                     Lihat Informasi <ChevronRight className="w-4 h-4" />
                  </Link>
               </div>

            </div>
         </div>
      </section>

      {/* ================= STATS (Simple & Clean) ================= */}
      <section className="bg-unsil-dark text-white py-16">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
               <div className="p-4">
                  <p className="text-4xl font-bold mb-2">12k+</p>
                  <p className="text-sm text-gray-400 uppercase font-bold tracking-widest">Mahasiswa</p>
               </div>
               <div className="p-4 border-l border-white/10">
                  <p className="text-4xl font-bold mb-2">485</p>
                  <p className="text-sm text-gray-400 uppercase font-bold tracking-widest">Dosen</p>
               </div>
               <div className="p-4 border-l border-white/10">
                  <p className="text-4xl font-bold mb-2">7</p>
                  <p className="text-sm text-gray-400 uppercase font-bold tracking-widest">Fakultas</p>
               </div>
               <div className="p-4 border-l border-white/10">
                  <p className="text-4xl font-bold mb-2">24</p>
                  <p className="text-sm text-gray-400 uppercase font-bold tracking-widest">Prodi</p>
               </div>
            </div>
         </div>
      </section>

      {/* ================= NEWS SECTION ================= */}
      <section className="py-20 bg-gray-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10 border-b border-gray-200 pb-4">
               <div>
                  <h2 className="text-2xl font-bold text-gray-900">Berita & Pengumuman</h2>
                  <p className="text-sm text-gray-500 mt-1">Informasi terkini seputar kegiatan akademik kampus.</p>
               </div>
               <a href="#" className="hidden sm:flex items-center gap-1 text-sm font-bold text-unsil-primary hover:text-black transition-colors">
                  Lihat Arsip <ArrowRight className="w-4 h-4" />
               </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* News 1 */}
               <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
                  <div className="h-48 bg-blue-900 relative">
                     <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-xs font-bold rounded">AKADEMIK</div>
                  </div>
                  <div className="p-6">
                     <div className="flex items-center gap-2 text-xs text-gray-400 font-bold mb-3">
                        <Calendar className="w-3 h-3" /> 30 JAN 2026
                     </div>
                     <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug group-hover:text-unsil-primary transition-colors">
                        Jadwal Perwalian dan Pengisian KRS Semester Genap 2025/2026
                     </h3>
                     <a href="#" className="text-sm text-gray-500 font-medium hover:underline">Baca Selengkapnya</a>
                  </div>
               </div>

               {/* News 2 */}
               <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
                  <div className="h-48 bg-unsil-primary relative">
                     <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-xs font-bold rounded">BEASISWA</div>
                  </div>
                  <div className="p-6">
                     <div className="flex items-center gap-2 text-xs text-gray-400 font-bold mb-3">
                        <Calendar className="w-3 h-3" /> 28 JAN 2026
                     </div>
                     <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug group-hover:text-unsil-primary transition-colors">
                        Pendaftaran Beasiswa KIP Kuliah Merdeka Tahun 2026 Dibuka
                     </h3>
                     <a href="#" className="text-sm text-gray-500 font-medium hover:underline">Baca Selengkapnya</a>
                  </div>
               </div>

               {/* News 3 */}
               <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
                  <div className="h-48 bg-gray-800 relative">
                     <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-xs font-bold rounded">KEGIATAN</div>
                  </div>
                  <div className="p-6">
                     <div className="flex items-center gap-2 text-xs text-gray-400 font-bold mb-3">
                        <Calendar className="w-3 h-3" /> 25 JAN 2026
                     </div>
                     <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug group-hover:text-unsil-primary transition-colors">
                        Seminar Nasional: Tantangan AI dalam Dunia Pendidikan
                     </h3>
                     <a href="#" className="text-sm text-gray-500 font-medium hover:underline">Baca Selengkapnya</a>
                  </div>
               </div>
            </div>
            
            <button className="w-full mt-8 py-3 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl text-sm md:hidden">
               Lihat Semua Berita
            </button>
         </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
               
               {/* Brand Info */}
               <div className="col-span-1 md:col-span-2 space-y-6">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-unsil-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">U</div>
                     <span className="font-bold text-xl text-gray-900">Universitas Siliwangi</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-gray-500 leading-relaxed">
                     <MapPin className="w-5 h-5 text-gray-400 mt-1 shrink-0" />
                     <p>Jalan Siliwangi No. 24, Kahuripan, Tawang,<br/>Kota Tasikmalaya, Jawa Barat 46115</p>
                  </div>
                  
                  {/* Social Media - FB & IG ONLY */}
                  <div className="flex items-center gap-4 pt-2">
                     <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#1877F2] hover:text-white transition-all" title="Facebook">
                        <Facebook className="w-5 h-5" />
                     </a>
                     <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-pink-600 hover:text-white transition-all" title="Instagram">
                        <Instagram className="w-5 h-5" />
                     </a>
                  </div>
               </div>

               {/* Menu Links */}
               <div>
                  <h4 className="font-bold text-gray-900 mb-6">Navigasi</h4>
                  <ul className="space-y-3 text-sm text-gray-500">
                     <li><Link href="/" className="hover:text-unsil-primary transition-colors">Beranda</Link></li>
                     <li><Link href="/panduan" className="hover:text-unsil-primary transition-colors">Panduan Sistem</Link></li>
                     <li><Link href="/fakultas" className="hover:text-unsil-primary transition-colors">Fakultas & Prodi</Link></li>
                     <li><Link href="/login" className="hover:text-unsil-primary transition-colors">Portal Mahasiswa</Link></li>
                  </ul>
               </div>

               {/* Contact Info */}
               <div>
                  <h4 className="font-bold text-gray-900 mb-6">Hubungi Kami</h4>
                  <ul className="space-y-3 text-sm text-gray-500">
                     <li className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-unsil-primary" /> (0265) 330634
                     </li>
                     <li className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-unsil-primary" /> humas@unsil.ac.id
                     </li>
                  </ul>
               </div>
            </div>

            <div className="border-t border-gray-100 pt-8 text-center text-xs text-gray-400 font-medium">
               &copy; 2026 UPT TIK Universitas Siliwangi. Hak Cipta Dilindungi Undang-Undang.
            </div>
         </div>
      </footer>

    </div>
  );
}