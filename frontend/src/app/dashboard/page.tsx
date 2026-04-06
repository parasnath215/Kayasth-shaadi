'use client';

import { useState } from 'react';
import { User, MessageCircle, Heart, Star, MapPin, Briefcase } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('recommendations');

  // Dummy match data
  const matches = [
    { id: 1, name: 'Ananya Srivastava', age: 26, height: "5'4", profession: 'Software Engineer', location: 'Delhi, India', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=300&q=80' },
    { id: 2, name: 'Priya Mathur', age: 28, height: "5'6", profession: 'Marketing Manager', location: 'Mumbai, India', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=300&q=80' },
    { id: 3, name: 'Neha Saxena', age: 25, height: "5'3", profession: 'Doctor', location: 'Lucknow, India', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=300&q=80' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Profile Summary */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8 flex items-center justify-between">
           <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
                 <User className="w-10 h-10 text-slate-400" />
              </div>
              <div>
                 <h1 className="text-2xl font-bold text-slate-900">Ravi Bhatnagar</h1>
                 <p className="text-slate-600">ID: KS-847291 • Basic Member</p>
                 <div className="mt-2 text-xs font-semibold px-2 py-1 bg-gold-100 text-gold-700 inline-block rounded">Upgrade to Premium</div>
              </div>
           </div>
           <div className="hidden md:flex gap-4">
              <div className="text-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                 <div className="text-2xl font-bold text-crimson-600">12</div>
                 <div className="text-xs text-slate-500 uppercase font-medium mt-1">Pending Requests</div>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                 <div className="text-2xl font-bold text-crimson-600">5</div>
                 <div className="text-xs text-slate-500 uppercase font-medium mt-1">Accepted Matches</div>
              </div>
           </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col md:flex-row gap-8">
           
           {/* Sidebar */}
           <div className="w-full md:w-64 space-y-2">
              <button 
                onClick={() => setActiveTab('recommendations')}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'recommendations' ? 'bg-crimson-50 text-crimson-700 border border-crimson-100' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                  <Star className="inline-block w-5 h-5 mr-2 opacity-70" /> Daily Recommendations
              </button>
              <button 
                onClick={() => setActiveTab('requests')}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'requests' ? 'bg-crimson-50 text-crimson-700 border border-crimson-100' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                  <Heart className="inline-block w-5 h-5 mr-2 opacity-70" /> Connection Requests
              </button>
              <Link href="/chat">
                <button className="w-full text-left px-4 py-3 rounded-xl font-medium transition-colors text-slate-600 hover:bg-slate-100">
                    <MessageCircle className="inline-block w-5 h-5 mr-2 opacity-70" /> Messages
                </button>
              </Link>
           </div>

           {/* Feed */}
           <div className="flex-1">
              <h2 className="text-xl font-bold text-slate-800 mb-6 font-serif">Your Matches for Today</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {matches.map(match => (
                    <div key={match.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100 group">
                       <div className="relative h-64 overflow-hidden bg-slate-200">
                          <img src={match.image} alt={match.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          <div className="absolute bottom-4 left-4 text-white">
                             <h3 className="text-lg font-bold">{match.name}, {match.age}</h3>
                             <p className="text-sm opacity-90">{match.height}</p>
                          </div>
                          <button className="absolute top-4 right-4 p-2 bg-black/30 backdrop-blur-sm rounded-full text-white hover:bg-black/50 transition">
                             <Star className="w-5 h-5" />
                          </button>
                       </div>
                       <div className="p-4">
                          <div className="flex items-center text-sm text-slate-600 mb-2">
                             <Briefcase className="w-4 h-4 mr-2 text-slate-400" /> {match.profession}
                          </div>
                          <div className="flex items-center text-sm text-slate-600 mb-4">
                             <MapPin className="w-4 h-4 mr-2 text-slate-400" /> {match.location}
                          </div>
                          <div className="flex gap-2">
                             <button className="flex-1 border-2 border-crimson-600 text-crimson-700 py-2 rounded-lg font-medium hover:bg-crimson-50 transition">View Full</button>
                             <button className="flex-1 bg-crimson-700 text-white py-2 rounded-lg font-medium shadow-md shadow-crimson-200 hover:bg-crimson-800 transition">Connect</button>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
