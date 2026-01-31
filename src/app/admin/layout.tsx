"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Database, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Bell,
  Server,
  FileBarChart
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Data Mahasiswa", href: "/admin/mahasiswa", icon: Users },
    { name: "Data Dosen", href: "/admin/dosen", icon: Users },
    { name: "Data Mata Kuliah", href: "/admin/matkul", icon: Database },
    { name: "Keuangan & UKT", href: "/admin/keuangan", icon: FileBarChart },
    { name: "System Logs", href: "/admin/logs", icon: Server },
    { name: "Pengaturan Global", href: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans text-gray-900">
      {/* Sidebar Admin (Dark Theme for distinction) */}
      <aside className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-gray-900 text-white transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-full flex flex-col">
          <div className="h-20 flex items-center gap-3 px-6 border-b border-gray-800">
            <div className="w-8 h-8 bg-unsil-primary rounded-lg flex items-center justify-center text-white font-bold">A</div>
            <div>
              <span className="font-bold text-lg block leading-none">ADMIN</span>
              <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Control Panel</span>
            </div>
            <button className="ml-auto lg:hidden text-gray-400" onClick={() => setIsSidebarOpen(false)}><X className="w-5 h-5" /></button>
          </div>

          <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${isActive ? "bg-unsil-primary text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}>
                  <item.icon className="w-5 h-5" /> {item.name}
                </Link>
              );
            })}
          </div>

          <div className="p-4 border-t border-gray-800">
             <div className="flex items-center gap-3 px-4 py-2 text-gray-400 text-sm">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                System Online
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
             <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden"><Menu className="w-6 h-6" /></button>
             <h1 className="text-xl font-bold hidden sm:block">Administrator</h1>
          </div>
          <div className="flex items-center gap-4">
             <Bell className="w-5 h-5 text-gray-400" />
             <div className="h-8 w-px bg-gray-200"></div>
             <Link href="/login" className="flex items-center gap-2 text-sm font-bold text-red-600"><LogOut className="w-4 h-4" /> Keluar</Link>
          </div>
        </header>
        <main className="flex-1 p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}