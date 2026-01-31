"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  Loader2,
  CheckCircle2
} from "lucide-react";

export default function KontakPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulasi kirim pesan
    setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
       
       {/* HERO MINI */}
       <div className="bg-unsil-dark text-white pt-20 pb-32 px-6">
          <div className="max-w-7xl mx-auto">
             <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors text-sm font-bold">
                <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
             </Link>
             <h1 className="text-4xl font-bold">Hubungi Kami</h1>
             <p className="text-gray-400 mt-2">Punya pertanyaan seputar akademik atau pendaftaran? Kami siap membantu.</p>
          </div>
       </div>

       <div className="max-w-7xl mx-auto px-6 -mt-20 pb-20">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
             
             {/* LEFT: CONTACT INFO & MAP */}
             <div className="bg-unsil-primary p-8 md:p-12 text-white relative overflow-hidden">
                <div className="relative z-10 space-y-8">
                   <div>
                      <h3 className="text-xl font-bold mb-6">Informasi Kontak</h3>
                      <div className="space-y-6">
                         <div className="flex items-start gap-4">
                            <MapPin className="w-6 h-6 mt-1 opacity-80" />
                            <p className="leading-relaxed">
                               Jalan Siliwangi No. 24, Kahuripan,<br/> 
                               Kec. Tawang, Kota Tasikmalaya,<br/> 
                               Jawa Barat 46115
                            </p>
                         </div>
                         <div className="flex items-center gap-4">
                            <Phone className="w-6 h-6 opacity-80" />
                            <p>(0265) 330634</p>
                         </div>
                         <div className="flex items-center gap-4">
                            <Mail className="w-6 h-6 opacity-80" />
                            <p>humas@unsil.ac.id</p>
                         </div>
                      </div>
                   </div>

                   {/* Embedded Map */}
                   <div className="rounded-xl overflow-hidden shadow-lg border-2 border-white/20 h-64 mt-8 bg-gray-200">
                      <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.271375373809!2d108.2215163750005!3d-7.323395992684826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f5756779e55a5%3A0xa6c95d9859424177!2sUniversitas%20Siliwangi!5e0!3m2!1sid!2sid!4v1709230000000!5m2!1sid!2sid" 
                        width="100%" 
                        height="100%" 
                        style={{border:0}} 
                        allowFullScreen 
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                   </div>
                </div>
                
                {/* Decorative Circles */}
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
             </div>

             {/* RIGHT: CONTACT FORM */}
             <div className="p-8 md:p-12 bg-white">
                {isSuccess ? (
                   <div className="h-full flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in zoom-in duration-300">
                      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                         <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Pesan Terkirim!</h3>
                      <p className="text-gray-500 max-w-sm">
                         Terima kasih telah menghubungi kami. Tim Humas akan membalas pesan Anda melalui email dalam waktu 1x24 jam.
                      </p>
                      <button 
                        onClick={() => setIsSuccess(false)}
                        className="mt-6 px-6 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
                      >
                         Kirim Pesan Lain
                      </button>
                   </div>
                ) : (
                   <form onSubmit={handleSubmit} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-900">Kirim Pesan</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Nama Lengkap</label>
                            <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-unsil-primary" placeholder="Budi Santoso" required />
                         </div>
                         <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Email</label>
                            <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-unsil-primary" placeholder="email@contoh.com" required />
                         </div>
                      </div>
                      
                      <div className="space-y-2">
                         <label className="text-sm font-bold text-gray-700">Subjek</label>
                         <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-unsil-primary">
                            <option>Informasi Pendaftaran Mahasiswa Baru</option>
                            <option>Kendala Teknis Website</option>
                            <option>Permohonan Kerjasama</option>
                            <option>Lainnya</option>
                         </select>
                      </div>

                      <div className="space-y-2">
                         <label className="text-sm font-bold text-gray-700">Pesan</label>
                         <textarea rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-unsil-primary resize-none" placeholder="Tulis pesan Anda di sini..." required></textarea>
                      </div>

                      <button 
                         type="submit" 
                         disabled={isSubmitting}
                         className="w-full py-4 bg-unsil-dark text-white font-bold rounded-xl shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                         {isSubmitting ? (
                            <> <Loader2 className="w-5 h-5 animate-spin" /> Mengirim... </>
                         ) : (
                            <> Kirim Pesan <Send className="w-4 h-4" /> </>
                         )}
                      </button>
                   </form>
                )}
             </div>

          </div>
       </div>

    </div>
  );
}