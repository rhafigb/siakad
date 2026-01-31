"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, // Icon Perwalian
  BookOpen, // Icon Mata Kuliah
  FileCheck, // Icon Input Nilai
  Calendar, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Bell,
  GraduationCap
} from "lucide-react";

export default function DosenLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/dosen", icon: LayoutDashboard },
    { name: "Jadwal Mengajar", href: "/dosen/jadwal", icon: Calendar },
    { name: "Perwalian (KRS)", href: "/dosen/perwalian", icon: Users },
    { name: "Penilaian (Input Nilai)", href: "/dosen/nilai", icon: FileCheck },
    { name: "Bahan Ajar", href: "/dosen/bahan-ajar", icon: BookOpen },
    { name: "Penelitian & Pengabdian", href: "/dosen/p3m", icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-unsil-dark">
      {/* Mobile Overlay */}
      {isSidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white border-r border-gray-100 transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-full flex flex-col">
          <div className="h-20 flex items-center gap-3 px-8 border-b border-gray-50">
            <div className="w-8 h-8 bg-unsil-primary rounded-lg flex items-center justify-center text-white font-bold shadow-md">U</div>
            <div>
              <span className="font-bold text-lg block leading-none">SIAKAD</span>
              <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Lecturer Portal</span>
            </div>
            <button className="ml-auto lg:hidden" onClick={() => setIsSidebarOpen(false)}><X className="w-5 h-5" /></button>
          </div>

          <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${isActive ? "bg-unsil-primary text-white shadow-lg shadow-yellow-500/20" : "text-gray-600 hover:bg-gray-50 hover:text-unsil-primary"}`}>
                  <item.icon className="w-5 h-5" /> {item.name}
                </Link>
              );
            })}
          </div>

          <div className="p-4 border-t border-gray-50">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
              <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Dosen1" alt="Dosen" /></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">Alam Rahmatulloh</p>
                <p className="text-xs text-gray-500 truncate">NIDN: 0420058501</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white/80 backdrop-blur border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
             <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden"><Menu className="w-6 h-6" /></button>
             <h1 className="text-xl font-bold hidden sm:block">Dashboard Dosen</h1>
          </div>
          <div className="flex items-center gap-4">
             <Bell className="w-5 h-5 text-gray-400" />
             <div className="h-8 w-px bg-gray-200"></div>
             <Link href="/login" className="flex items-center gap-2 text-sm font-bold text-red-500"><LogOut className="w-4 h-4" /> Keluar</Link>
          </div>
        </header>
        <main className="flex-1 p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}