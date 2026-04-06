'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, Phone, Video, Info, User } from 'lucide-react';
// import { io, Socket } from 'socket.io-client';

export default function ChatPage() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<{id: string, text: string, sender: 'me' | 'them', time: string}[]>([
    { id: '1', text: 'Hi Ravi! I saw your profile and we seem to have similar interests.', sender: 'them', time: '10:42 AM' },
    { id: '2', text: 'Hello Neha, nice to connect with you! Yes, I noticed you are also based in Delhi.', sender: 'me', time: '10:45 AM' },
  ]);
  
  // const socketRef = useRef<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // // Socket.io Mock Initialization
    // socketRef.current = io('http://localhost:5000', {
    //   auth: { token: 'mock-jwt-token' }
    // });
    // 
    // socketRef.current.on('receive_message', (msg) => {
    //   setMessages(prev => [...prev, { id: Date.now().toString(), text: msg, sender: 'them', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
    // });
    //
    // return () => { socketRef.current?.disconnect(); }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // socketRef.current?.emit('send_message', message);
    
    setMessages(prev => [...prev, { 
       id: Date.now().toString(), 
       text: message, 
       sender: 'me', 
       time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
    }]);
    
    setMessage('');

    // Mock auto reply
    setTimeout(() => {
       setMessages(prev => [...prev, { 
          id: (Date.now()+1).toString(), 
          text: 'That sounds great! Would you like to meet up sometime this weekend?', 
          sender: 'them', 
          time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
       }]);
    }, 2000);
  };

  return (
    <div className="flex h-[calc(100vh-80px)] bg-slate-50 overflow-hidden">
      
      {/* Sidebar - Contacts */}
      <div className="hidden md:flex flex-col w-80 bg-white border-r border-slate-200">
         <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-800">
            Messages
         </div>
         <div className="flex-1 overflow-y-auto">
            {['Neha Saxena', 'Priya Mathur', 'Aditi Srivastava'].map((name, i) => (
              <div key={i} className={`p-4 border-b border-slate-100 cursor-pointer transition flex items-center gap-3 ${i === 0 ? 'bg-crimson-50 border-l-4 border-l-crimson-600' : 'hover:bg-slate-50 border-l-4 border-l-transparent'}`}>
                 <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt={name} className="w-full h-full object-cover" />
                 </div>
                 <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 text-sm">{name}</h4>
                    <p className="text-xs text-slate-500 truncate mt-1">Hello, nice to connect...</p>
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[#f0ede6]">
         {/* Chat Header */}
         <div className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
                   <img src="https://i.pravatar.cc/150?img=10" alt="Avatar" className="w-full h-full object-cover" />
               </div>
               <div>
                  <h3 className="font-bold text-slate-900 border-none">Neha Saxena</h3>
                  <p className="text-xs text-green-500 font-medium tracking-wide">Online</p>
               </div>
            </div>
            <div className="flex gap-4 text-slate-500">
               <button className="hover:text-crimson-600 transition"><Phone className="w-5 h-5"/></button>
               <button className="hover:text-crimson-600 transition"><Video className="w-5 h-5"/></button>
               <button className="hover:text-crimson-600 transition"><Info className="w-5 h-5"/></button>
            </div>
         </div>

         {/* Messages */}
         <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {messages.map((msg) => (
               <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'them' && (
                     <div className="w-8 h-8 rounded-full bg-slate-200 mr-2 flex-shrink-0 overflow-hidden">
                         <img src="https://i.pravatar.cc/150?img=10" alt="Avatar" />
                     </div>
                  )}
                  <div className={`max-w-[70%] sm:max-w-md ${msg.sender === 'me' ? 'bg-crimson-700 text-white rounded-l-2xl rounded-tr-2xl' : 'bg-white border border-slate-200 text-slate-800 rounded-r-2xl rounded-tl-2xl'} p-4 shadow-sm relative group`}>
                      <span className="block">{msg.text}</span>
                      <span className={`text-[10px] mt-1 block ${msg.sender === 'me' ? 'text-crimson-200 text-right' : 'text-slate-400 text-left'}`}>{msg.time}</span>
                  </div>
               </div>
            ))}
            <div ref={messagesEndRef} />
         </div>

         {/* Message Input */}
         <div className="p-4 bg-white border-t border-slate-200">
            <form onSubmit={handleSend} className="max-w-4xl mx-auto flex items-center gap-3">
               <input 
                 type="text" 
                 placeholder="Type a message..." 
                 className="flex-1 bg-slate-100 border-transparent focus:bg-white focus:border-crimson-500 focus:ring-2 focus:ring-crimson-200 rounded-full px-6 py-3 text-slate-800 transition shadow-inner"
                 value={message}
                 onChange={e => setMessage(e.target.value)}
                 autoFocus
               />
               <button 
                 type="submit" 
                 disabled={!message.trim()}
                 className="bg-gold-500 hover:bg-gold-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-slate-900 rounded-full w-12 h-12 flex items-center justify-center transition shadow-md"
               >
                  <Send className="w-5 h-5 ml-1" />
               </button>
            </form>
         </div>
      </div>

    </div>
  );
}
