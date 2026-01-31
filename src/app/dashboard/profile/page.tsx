"use client";

import { 
  User, 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Download, 
  Award, 
  Briefcase,
  GraduationCap,
  Code2
} from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto pb-20 space-y-8">
      
      {/* HEADER / HERO SECTION */}
      <div className="relative bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden group">
        {/* Banner Image */}
        <div className="h-32 bg-linear-to-r from-unsil-dark to-gray-800 relative">
            <div className="absolute inset-0 bg-unsil-primary/10"></div>
        </div>
        
        <div className="px-8 pb-8">
            <div className="relative flex justify-between items-end -mt-12 mb-6">
                <div className="relative">
                    <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-lg">
                        <img 
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rhafi" 
                            alt="Profile" 
                            className="w-full h-full rounded-xl bg-gray-100 object-cover" 
                        />
                    </div>
                    <span className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-2 border-white rounded-full flex items-center justify-center" title="Mahasiswa Aktif">
                        <span className="w-2 h-2 bg-white rounded-full"></span>
                    </span>
                </div>
                
                <div className="flex gap-3">
                    <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors">
                        <Linkedin className="w-4 h-4 text-blue-700" />
                        LinkedIn
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2 bg-unsil-dark text-white rounded-xl text-sm font-bold shadow-md hover:bg-black transition-all hover:-translate-y-0.5">
                        <Download className="w-4 h-4" />
                        Download CV
                    </button>
                </div>
            </div>

            <div>
                <h1 className="text-2xl font-bold text-gray-900">Rhafi Gunawan</h1>
                <p className="text-gray-500 font-medium">Mahasiswa Informatika • Universitas Siliwangi</p>
                
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        Tasikmalaya, Indonesia
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Mail className="w-4 h-4 text-gray-400" />
                        217006001@student.unsil.ac.id
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Phone className="w-4 h-4 text-gray-400" />
                        +62 812-3456-7890
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* TWO COLUMN CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* LEFT: SIDEBAR INFO */}
         <div className="space-y-6">
            
            {/* Academic Stats */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-unsil-primary" />
                    Statistik Akademik
                </h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-gray-50">
                        <span className="text-sm text-gray-500">IPK Saat Ini</span>
                        <span className="font-bold text-gray-900 text-lg">3.85</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-50">
                        <span className="text-sm text-gray-500">Total SKS</span>
                        <span className="font-bold text-gray-900">118 SKS</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                        <span className="text-sm text-gray-500">Semester</span>
                        <span className="font-bold text-gray-900">6 (Genap)</span>
                    </div>
                </div>
            </div>

            {/* Skills / Kompetensi */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-unsil-primary" />
                    Keahlian (Skills)
                </h3>
                <div className="flex flex-wrap gap-2">
                    {["UI/UX Design", "React.js", "Next.js", "Tailwind CSS", "TypeScript", "Python", "Public Speaking"].map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-gray-50 border border-gray-100 text-gray-600 text-xs font-bold rounded-full">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>

         </div>

         {/* RIGHT: MAIN CONTENT */}
         <div className="lg:col-span-2 space-y-6">
            
            {/* About Me */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3 text-lg">Tentang Saya</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                    Mahasiswa tingkat akhir jurusan Informatika dengan minat khusus pada pengembangan web front-end dan desain antarmuka pengguna. 
                    Aktif dalam organisasi kemahasiswaan himpunan dan memiliki pengalaman magang di industri teknologi. 
                    Memiliki kemampuan komunikasi yang baik dan berorientasi pada pemecahan masalah.
                </p>
            </div>

            {/* Experience / Organization */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-6 text-lg flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-unsil-primary" />
                    Pengalaman Organisasi & Kerja
                </h3>
                
                <div className="space-y-8 relative pl-2">
                    {/* Vertical Line */}
                    <div className="absolute left-2.25 top-2 bottom-2 w-0.5 bg-gray-100"></div>

                    {[
                        {
                            role: "Ketua Divisi Kominfo",
                            org: "Himpunan Mahasiswa Informatika (HMIF)",
                            period: "Jan 2025 - Sekarang",
                            desc: "Bertanggung jawab mengelola media sosial himpunan dan memimpin tim desain grafis untuk publikasi acara kampus."
                        },
                        {
                            role: "Frontend Developer Intern",
                            org: "PT. Telkom Indonesia (MBKM)",
                            period: "Agu 2024 - Des 2024",
                            desc: "Mengembangkan dashboard monitoring jaringan menggunakan React.js dan mengintegrasikan API backend."
                        }
                    ].map((item, idx) => (
                        <div key={idx} className="relative pl-8">
                            <div className="absolute left-0 top-1.5 w-5 h-5 bg-white border-4 border-unsil-primary rounded-full"></div>
                            <h4 className="font-bold text-gray-900">{item.role}</h4>
                            <p className="text-sm font-semibold text-gray-500 mb-1">{item.org} • <span className="text-xs font-normal">{item.period}</span></p>
                            <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Achievements */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 text-lg flex items-center gap-2">
                    <Award className="w-5 h-5 text-unsil-primary" />
                    Penghargaan & Sertifikasi
                </h3>
                <div className="space-y-3">
                    <div className="flex gap-4 items-start p-3 bg-yellow-50/50 rounded-xl border border-yellow-100/50">
                        <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600 shrink-0">
                            <Award className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 text-sm">Juara 1 Web Design Competition</h4>
                            <p className="text-xs text-gray-500">Dies Natalis Universitas Siliwangi (2024)</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start p-3 bg-blue-50/50 rounded-xl border border-blue-100/50">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                            <Award className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 text-sm">Google Data Analytics Professional Certificate</h4>
                            <p className="text-xs text-gray-500">Coursera (2023)</p>
                        </div>
                    </div>
                </div>
            </div>

         </div>
      </div>
    </div>
  );
}