import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 animate-pulse">
      
      {/* HEADER SKELETON */}
      <div className="flex justify-between items-center">
        <div className="space-y-2">
           <div className="h-8 w-48 bg-gray-200 rounded-lg"></div>
           <div className="h-4 w-64 bg-gray-100 rounded-lg"></div>
        </div>
        <div className="h-10 w-32 bg-gray-200 rounded-xl"></div>
      </div>

      {/* CARDS GRID SKELETON */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 bg-white border border-gray-100 rounded-2xl p-6 space-y-4">
               <div className="flex justify-between items-start">
                  <div className="h-12 w-12 bg-gray-100 rounded-full"></div>
                  <div className="h-6 w-16 bg-gray-100 rounded-lg"></div>
               </div>
               <div className="space-y-2">
                  <div className="h-6 w-24 bg-gray-200 rounded-lg"></div>
                  <div className="h-4 w-full bg-gray-100 rounded-lg"></div>
               </div>
            </div>
         ))}
      </div>

      {/* TABLE/CONTENT SKELETON */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 space-y-6">
         <div className="flex justify-between items-center mb-6">
            <div className="h-6 w-32 bg-gray-200 rounded-lg"></div>
            <div className="h-8 w-8 bg-gray-100 rounded-full"></div>
         </div>
         
         <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
               <div key={i} className="flex items-center gap-4">
                  {/* FIX: flex-shrink-0 menjadi shrink-0 */}
                  <div className="h-12 w-12 bg-gray-100 rounded-lg shrink-0"></div>
                  <div className="flex-1 space-y-2">
                     <div className="h-4 w-3/4 bg-gray-100 rounded"></div>
                     <div className="h-3 w-1/2 bg-gray-50 rounded"></div>
                  </div>
                  <div className="h-8 w-20 bg-gray-100 rounded-lg"></div>
               </div>
            ))}
         </div>
      </div>

      {/* CENTER SPINNER (Optional overlay) */}
      <div className="fixed bottom-8 right-8 flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur border border-gray-200 rounded-full shadow-lg text-xs font-bold text-gray-500">
         <Loader2 className="w-4 h-4 animate-spin text-unsil-primary" />
         Memuat Data...
      </div>

    </div>
  );
}