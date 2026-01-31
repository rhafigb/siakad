"use client";

import { 
  Briefcase, 
  MapPin, 
  ArrowUpRight, 
  Building2,
  GraduationCap,
  Clock
} from "lucide-react";

// Data Dummy Lowongan
const JOBS = [
  { id: 1, position: "Frontend Developer Intern", company: "Tokopedia", location: "Jakarta (Remote)", type: "Magang MBKM", posted: "2 hari lalu", logo: "bg-green-500" },
  { id: 2, position: "IT Support Staff", company: "Bank Rakyat Indonesia", location: "Tasikmalaya", type: "Full Time", posted: "5 hari lalu", logo: "bg-blue-600" },
  { id: 3, position: "UI/UX Designer", company: "Traveloka", location: "Tangerang", type: "Magang", posted: "1 minggu lalu", logo: "bg-blue-400" },
  { id: 4, position: "Data Analyst", company: "Pertamina", location: "Jakarta", type: "Full Time", posted: "2 minggu lalu", logo: "bg-red-600" },
];

export default function KarirPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      
      {/* HEADER & BANNER */}
      <div className="bg-unsil-dark rounded-2xl p-8 text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-unsil-primary/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
         <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
               <h1 className="text-2xl font-bold mb-2">Pusat Karir & Alumni</h1>
               <p className="text-gray-300 text-sm max-w-xl">
                  Temukan peluang magang, kerja praktik, dan lowongan kerja eksklusif untuk mahasiswa dan alumni Universitas Siliwangi.
               </p>
            </div>
            <button className="bg-white text-unsil-dark px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors">
               Upload CV Saya
            </button>
         </div>
      </div>

      {/* JOB LIST */}
      <div>
         <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900 text-lg">Lowongan Terbaru</h3>
            <button className="text-sm font-bold text-unsil-primary hover:text-black">Lihat Semua</button>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {JOBS.map((job) => (
               <div key={job.id} className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-unsil-primary/30 hover:shadow-md transition-all group">
                  <div className="flex justify-between items-start mb-4">
                     <div className="flex gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg ${job.logo}`}>
                           {job.company.charAt(0)}
                        </div>
                        <div>
                           <h4 className="font-bold text-gray-900 group-hover:text-unsil-primary transition-colors">{job.position}</h4>
                           <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                              <Building2 className="w-3.5 h-3.5" />
                              <span>{job.company}</span>
                           </div>
                        </div>
                     </div>
                     <span className="px-3 py-1 bg-gray-50 text-gray-600 text-[10px] font-bold uppercase rounded-full tracking-wide">
                        {job.type}
                     </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-6 border-t border-gray-50 pt-4">
                     <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {job.location}
                     </div>
                     <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {job.posted}
                     </div>
                  </div>

                  <button className="w-full py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-bold hover:bg-unsil-dark hover:text-white hover:border-transparent transition-all flex items-center justify-center gap-2">
                     Lamar Sekarang
                     <ArrowUpRight className="w-4 h-4" />
                  </button>
               </div>
            ))}
         </div>
      </div>
      
      {/* TRACER STUDY PROMO */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 flex gap-4 items-center">
         <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-sm shrink-0">
            <GraduationCap className="w-6 h-6" />
         </div>
         <div className="flex-1">
            <h4 className="font-bold text-blue-800 text-sm mb-1">Sudah Lulus? Isi Tracer Study</h4>
            <p className="text-xs text-blue-600">
               Bantu kami meningkatkan kualitas pendidikan dengan mengisi survei alumni. Data Anda sangat berharga untuk akreditasi kampus.
            </p>
         </div>
         <button className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-colors">
            Isi Survei
         </button>
      </div>

    </div>
  );
}