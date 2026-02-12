
import React, { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { Booking } from '../types';
import Layout from '../components/Layout';
import { useNavigate } from 'react-router-dom';

const MyBookingsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeTab, setActiveTab] = useState<'Upcoming' | 'Completed' | 'Cancelled'>('Upcoming');

  useEffect(() => {
    setBookings(storage.getBookings());
  }, []);

  const filtered = bookings.filter(b => b.status === activeTab);

  return (
    <Layout>
      <div className="bg-white p-6 sticky top-0 z-40 border-b border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">My Trips</h2>
        <div className="flex bg-slate-100 p-1 rounded-2xl">
          {(['Upcoming', 'Completed', 'Cancelled'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {filtered.length > 0 ? (
          <div className="space-y-6">
            {filtered.map(booking => (
              <div 
                key={booking.id} 
                onClick={() => navigate('/success', { state: booking })}
                className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm relative overflow-hidden active:scale-[0.98] transition-all cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-slate-800">{booking.train.name}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{booking.id}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-bold ${activeTab === 'Upcoming' ? 'bg-blue-50 text-blue-600' : activeTab === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {activeTab.toUpperCase()}
                  </div>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-lg font-bold text-slate-800">{booking.train.from}</p>
                    <p className="text-[10px] font-bold text-slate-400">{booking.date}</p>
                  </div>
                  <div className="flex-1 px-4 flex flex-col items-center">
                    <svg className="text-slate-200" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-slate-800">{booking.train.to}</p>
                    <p className="text-[10px] font-bold text-slate-400">{booking.selectedClass.type} • {booking.passengers.length} PAX</p>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-slate-50 pt-4 mt-4">
                   <div className="flex items-center gap-2">
                     <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center">
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=${booking.id}`} 
                          alt="QR" 
                          className="w-5 h-5 opacity-40"
                        />
                     </div>
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">TAP TO VIEW</span>
                   </div>
                   <p className="font-bold text-slate-800">₹{booking.totalFare}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 flex flex-col items-center">
             <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
               <svg className="text-slate-300" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
             </div>
             <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">No bookings found</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default MyBookingsScreen;
