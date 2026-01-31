"use client";

import Link from "next/link";
import { 
  ArrowLeft, 
  BookOpen, 
  GraduationCap, 
  Users, 
  Briefcase, 
  Activity, 
  Globe, 
  Wheat 
} from "lucide-react";

const FACULTIES = [
  {
    id: 1,
    name: "Fakultas Keguruan dan Ilmu Pendidikan",
    acronym: "FKIP",
    icon: BookOpen,
    color: "bg-blue-600",
    desc: "Mencetak tenaga pendidik profesional, berkarakter, dan inovatif.",
    prodi: ["Pendidikan Matematika", "Pendidikan Biologi", "Pendidikan Bahasa Inggris", "Pendidikan Jasmani", "Pendidikan Sejarah"]
  },
  {
    id: 2,
    name: "Fakultas Ekonomi dan Bisnis",
    acronym: "FEB",
    icon: Briefcase,
    color: "bg-yellow-600",
    desc: "Pusat pengembangan ilmu ekonomi, manajemen, dan akuntansi yang unggul.",
    prodi: ["Ekonomi Pembangunan", "Manajemen", "Akuntansi", "Keuangan dan Perbankan (D3)"]
  },
  {
    id: 3,
    name: "Fakultas Pertanian",
    acronym: "FAPERTA",
    icon: Wheat,
    color: "bg-green-600",
    desc: "Mengembangkan pertanian berkelanjutan dan teknologi pangan.",
    prodi: ["Agroteknologi", "Agribisnis"]
  },
  {
    id: 4,
    name: "Fakultas Teknik",
    acronym: "FT",
    icon: GraduationCap, 
    color: "bg-gray-800",
    desc: "Menghasilkan insinyur yang kompeten dalam rekayasa teknologi.",
    prodi: ["Teknik Sipil", "Teknik Elektro", "Informatika", "Sistem Informasi"]
  },
  {
    id: 5,
    name: "Fakultas Ilmu Kesehatan",
    acronym: "FIK",
    icon: Activity,
    color: "bg-red-600",
    desc: "Fokus pada peningkatan kualitas kesehatan masyarakat.",
    prodi: ["Kesehatan Masyarakat", "Gizi"]
  },
  {
    id: 6,
    name: "Fakultas Ilmu Sosial dan Ilmu Politik",
    acronym: "FISIP",
    icon: Users,
    color: "bg-orange-600",
    desc: "Mengkaji fenomena sosial dan dinamika politik global.",
    prodi: ["Ilmu Politik"]
  },
  {
    id: 7,
    name: "Fakultas Agama Islam",
    acronym: "FAI",
    icon: Globe,
    color: "bg-emerald-600",
    desc: "Integrasi ilmu agama dengan tantangan zaman modern.",
    prodi: ["Ekonomi Syariah"]
  }
];

export default function FakultasPage() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* HEADER HERO */}
      <div className="bg-gray-900 text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-125 h-125 bg-unsil-primary/10 rounded-full blur-[100px] -mr-40 -mt-40"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
            <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors text-sm font-bold">
                <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
            </Link>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">Fakultas & Program Studi</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                Universitas Siliwangi memiliki 7 Fakultas dengan berbagai program studi unggulan yang siap mengantarkan Anda menuju masa depan gemilang.
            </p>
        </div>
      </div>

      {/* FACULTY GRID */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FACULTIES.map((fak) => (
                <div key={fak.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 group overflow-hidden flex flex-col h-full transform hover:-translate-y-1">
                    {/* Card Header */}
                    <div className={`h-32 ${fak.color} relative p-8 flex items-center justify-between overflow-hidden`}>
                        {/* Artistic Background Overlay */}
                        <div className="absolute inset-0 bg-linear-to-br from-black/10 to-transparent"></div>
                        
                        {/* FIX: Acronym Visibility - Placed securely inside */}
                        <h2 className="text-5xl font-extrabold text-white/10 absolute -bottom-2 right-4 select-none group-hover:text-white/20 transition-colors duration-500 tracking-tighter">
                            {fak.acronym}
                        </h2>
                        
                        {/* Icon */}
                        <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white relative z-10 shadow-inner">
                            <fak.icon className="w-7 h-7" />
                        </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-8 flex-1 flex flex-col">
                        <div className="mb-6">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">
                                {fak.acronym}
                            </span>
                            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-unsil-primary transition-colors">
                                {fak.name}
                            </h3>
                        </div>
                        
                        <p className="text-gray-500 mb-8 leading-relaxed">
                            {fak.desc}
                        </p>
                        
                        <div className="mt-auto bg-gray-50 rounded-xl p-5 border border-gray-100">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">
                                Program Studi
                            </h4>
                            <ul className="space-y-3">
                                {fak.prodi.map((prod, idx) => (
                                    <li key={idx} className="text-sm font-semibold text-gray-700 flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-unsil-primary"></div>
                                        {prod}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

    </div>
  );
}