"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  Calendar, 
  CreditCard, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Bell,
  Award,
  CheckCircle2,
  FileSignature,
  HelpCircle,
  CalendarRange,
  Book,
  Star,
  IdCard,
  User,
  Library,
  Briefcase
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Definisi Menu Utama Lengkap
  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    
    // -- KELOMPOK AKADEMIK --
    { name: "KRS (Rencana Studi)", href: "/dashboard/krs", icon: BookOpen },
    { name: "KHS (Hasil Studi)", href: "/dashboard/khs", icon: FileText },
    { name: "Transkrip Nilai", href: "/dashboard/transkrip", icon: Award },
    { name: "Skripsi / TA", href: "/dashboard/skripsi", icon: Book },
    
    // -- KELOMPOK AKTIVITAS --
    { name: "KTM Digital", href: "/dashboard/ktm", icon: IdCard },
    { name: "Perpustakaan", href: "/dashboard/perpustakaan", icon: Library },
    { name: "Pusat Karir", href: "/dashboard/karir", icon: Briefcase },
    { name: "Presensi", href: "/dashboard/presensi", icon: CheckCircle2 },
    { name: "Jadwal Kuliah", href: "/dashboard/jadwal", icon: Calendar },
    { name: "Evaluasi Dosen (EDOM)", href: "/dashboard/edom", icon: Star },
    { name: "Kalender Akademik", href: "/dashboard/kalender", icon: CalendarRange },
    
    // -- KELOMPOK ADMINISTRASI --
    { name: "Layanan Surat", href: "/dashboard/surat", icon: FileSignature },
    { name: "Keuangan", href: "/dashboard/keuangan", icon: CreditCard },
    { name: "Pusat Bantuan", href: "/dashboard/bantuan", icon: HelpCircle },
  ];

  // Menu Bottom Navigation (Mobile Only)
  const mobileNavItems = [
    { name: "Home", href: "/dashboard", icon: LayoutDashboard },
    { name: "Jadwal", href: "/dashboard/jadwal", icon: Calendar },
    { name: "KTM", href: "/dashboard/ktm", icon: IdCard }, 
    { name: "Nilai", href: "/dashboard/khs", icon: FileText },
    { name: "Profil", href: "/dashboard/profile", icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      
      {/* MOBILE OVERLAY BACKDROP */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside 
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white border-r border-gray-100 transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo Area */}
          <div className="h-20 flex items-center gap-3 px-8 border-b border-gray-50 shrink-0">
            <div className="w-8 h-8 bg-unsil-primary rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md shadow-yellow-500/20">
              U
            </div>
            <div>
              <span className="font-bold text-lg text-gray-900 block leading-none">SIAKAD</span>
              <span className="text-[10px] font-medium text-gray-400 tracking-wider uppercase">Mahasiswa</span>
            </div>
            <button 
              className="ml-auto lg:hidden text-gray-400 hover:text-gray-600"
              onClick={() => setIsSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Navigation Links */}
          <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 no-scrollbar pb-24 lg:pb-6">
            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu Utama</p>
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                    isActive 
                      ? "bg-unsil-primary text-white shadow-lg shadow-yellow-500/20" 
                      : "text-gray-600 hover:bg-gray-50 hover:text-unsil-primary"
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-400 group-hover:text-unsil-primary"}`} />
                  {item.name}
                </Link>
              );
            })}

            <div className="pt-6 mt-6 border-t border-gray-100">
              <Link 
                href="/dashboard/settings" 
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                  pathname === "/dashboard/settings"
                   ? "bg-unsil-primary text-white"
                   : "text-gray-600 hover:bg-gray-50 hover:text-unsil-primary"
                }`}
              >
                <Settings className="w-5 h-5" />
                Pengaturan Akun
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT WRAPPER */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* TOP HEADER */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg lg:hidden transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold text-gray-800 hidden sm:block">
              Semester Genap 2025/2026
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification */}
            <Link 
              href="/dashboard/notifikasi" 
              className="relative p-2 text-gray-400 hover:text-unsil-primary transition-colors hover:bg-gray-50 rounded-full"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
            </Link>
            
            {/* Profile Link (Hidden on mobile to save space) */}
            <Link 
              href="/dashboard/profile"
              className="hidden sm:flex items-center gap-3 p-1.5 pr-3 rounded-full hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rhafi" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <span className="text-sm font-bold text-gray-700">Rhafi</span>
            </Link>

            {/* Separator */}
            <div className="h-8 w-px bg-gray-200 mx-1 hidden sm:block"></div>
            
            {/* LOGOUT BUTTON (ADDED) */}
            <Link 
              href="/login" 
              className="flex items-center gap-2 text-sm font-bold text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Keluar</span>
            </Link>
          </div>
        </header>

        {/* DYNAMIC PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 scroll-smooth pb-24 lg:pb-8">
          {children}
        </main>

        {/* --- MOBILE BOTTOM NAVIGATION --- */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 lg:hidden pb-safe">
           <div className="flex justify-around items-center h-16">
              {mobileNavItems.map((item, idx) => {
                 const isActive = pathname === item.href;
                 // Special styling for Middle Item (KTM)
                 if (idx === 2) {
                    return (
                       <Link key={item.name} href={item.href} className="relative -top-5">
                          <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-4 border-gray-50 transition-transform active:scale-95 ${
                             isActive ? "bg-unsil-primary text-white" : "bg-unsil-dark text-white"
                          }`}>
                             <item.icon className="w-6 h-6" />
                          </div>
                       </Link>
                    )
                 }
                 return (
                    <Link 
                       key={item.name} 
                       href={item.href}
                       className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                          isActive ? "text-unsil-primary" : "text-gray-400 hover:text-gray-600"
                       }`}
                    >
                       <item.icon className={`w-5 h-5 ${isActive && "fill-current"}`} />
                       <span className="text-[10px] font-bold">{item.name}</span>
                    </Link>
                 )
              })}
           </div>
        </div>

      </div>
    </div>
  );
}