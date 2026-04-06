'use client';

import { useState } from 'react';
import { Search, MapPin, Briefcase } from 'lucide-react';

export default function SearchPage() {
  const [results, setResults] = useState([1,2,3,4,5,6]); // Dummy array

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* Search Header */}
      <div className="bg-crimson-900 border-b border-crimson-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center bg-white/10 backdrop-blur-md p-2 rounded-xl">
               <input placeholder="Keyword (e.g. Doctor, Delhi, Srivastava)" className="flex-1 bg-transparent text-white placeholder-crimson-200 px-4 py-2 outline-none w-full" />
               <button className="bg-gold-500 text-slate-900 px-6 py-2 rounded-lg font-bold hover:bg-gold-600 transition flex items-center gap-2">
                 <Search className="w-4 h-4" /> Search
               </button>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
         
         {/* Advanced Filters */}
         <div className="w-full lg:w-72 flex-shrink-0">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
               <h3 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Advanced Filters</h3>
               
               <div className="space-y-6">
                 <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Age Range</label>
                    <div className="flex gap-2">
                       <input type="number" placeholder="20" className="w-1/2 p-2 border rounded" />
                       <input type="number" placeholder="40" className="w-1/2 p-2 border rounded" />
                    </div>
                 </div>
                 
                 <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Sub-caste</label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                       {['Asthana','Bhatnagar','Mathur','Nigam','Saxena','Srivastava'].map(caste => (
                          <label key={caste} className="flex items-center gap-2 text-sm text-slate-600">
                             <input type="checkbox" className="rounded text-crimson-600 focus:ring-crimson-500" /> {caste}
                          </label>
                       ))}
                    </div>
                 </div>

                 <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Location</label>
                    <select className="w-full p-2 border border-slate-300 text-slate-700 rounded-md">
                       <option>Any Location</option>
                       <option>Delhi NCR</option>
                       <option>Mumbai</option>
                       <option>Lucknow</option>
                       <option>Bengaluru</option>
                    </select>
                 </div>
                 
                 <button className="w-full py-2 bg-slate-900 text-white rounded-lg hover:bg-black font-medium transition">Apply Filters</button>
               </div>
            </div>
         </div>

         {/* Results */}
         <div className="flex-1">
            <div className="mb-4 flex justify-between items-center text-slate-600 text-sm">
               <span>Showing 42 matches found</span>
               <select className="border border-slate-300 rounded-md p-1 bg-transparent">
                  <option>Sort by Relevance</option>
                  <option>Newest Profiles</option>
               </select>
            </div>
            
            <div className="space-y-4">
               {results.map(item => (
                  <div key={item} className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-6 items-center sm:items-start group hover:border-crimson-200 transition">
                     <div className="w-32 h-32 rounded-full sm:rounded-xl bg-slate-200 flex-shrink-0 overflow-hidden">
                         <img src={`https://i.pravatar.cc/300?img=${item + 30}`} alt="avatar" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                     </div>
                     <div className="flex-1 text-center sm:text-left">
                         <h3 className="text-xl font-bold text-slate-900">KS-4927{item}</h3>
                         <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-slate-600 justify-center sm:justify-start">
                             <span>27 years, 5'5"</span>
                             <span className="hidden sm:inline">•</span>
                             <span>Mathur</span>
                             <span className="hidden sm:inline">•</span>
                             <span>Software Engineer</span>
                         </div>
                         <div className="flex items-center text-sm text-slate-500 mt-2 justify-center sm:justify-start">
                             <MapPin className="w-4 h-4 mr-1 text-slate-400" /> Delhi NCR
                         </div>
                         <p className="mt-4 text-sm text-slate-600 line-clamp-2">"I am a career-oriented person looking for a partner with similar values. Enjoy traveling and reading..."</p>
                     </div>
                     <div className="flex sm:flex-col gap-2 w-full sm:w-auto self-center lg:self-stretch justify-center">
                         <button className="px-6 py-2 bg-crimson-600 hover:bg-crimson-700 text-white font-medium shadow-md transition rounded-xl">Send Interest</button>
                         <button className="px-6 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium transition rounded-xl">View Details</button>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
