
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

interface ProfileScreenProps {
  onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onLogout }) => {
  const navigate = useNavigate();

  const handlePreferenceClick = (title: string) => {
    navigate('/preference', { state: { title } });
  };

  return (
    <Layout>
      <div className="bg-blue-600 px-6 pt-12 pb-20 rounded-b-[40px] text-white flex flex-col items-center">
        <div className="relative">
          <img src="https://picsum.photos/seed/user1/100/100" alt="Avatar" className="w-24 h-24 rounded-full border-4 border-white/20 shadow-xl" />
          <button className="absolute bottom-0 right-0 bg-orange-500 p-2 rounded-full border-2 border-blue-600">
            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="white"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4"/></svg>
          </button>
        </div>
        <h2 className="mt-4 text-xl font-bold">Alexander Wright</h2>
        <p className="text-blue-200 text-sm font-medium">alex.wright@railswift.com</p>
      </div>

      <div className="px-6 -mt-10 space-y-4">
        <div className="bg-white rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
               <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
             </div>
             <div className="flex-1">
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Account Type</p>
               <p className="font-bold text-slate-800">Premium Member</p>
             </div>
             <div className="bg-orange-100 text-orange-600 px-2 py-1 rounded-lg text-[10px] font-bold">PRO</div>
          </div>

          <div className="flex items-center gap-4">
             <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center">
               <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
             </div>
             <div className="flex-1">
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Phone</p>
               <p className="font-bold text-slate-800">+1 202 555 0192</p>
             </div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-slate-800 text-sm uppercase tracking-widest ml-4">Preferences</h3>
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm divide-y divide-slate-50">
             {['Notifications', 'Language', 'Privacy Settings', 'Help Center'].map(item => (
               <button 
                key={item} 
                onClick={() => handlePreferenceClick(item)}
                className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors active:bg-slate-100"
               >
                 <span className="font-bold text-slate-700">{item}</span>
                 <svg className="text-slate-300" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"/></svg>
               </button>
             ))}
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="w-full text-red-500 font-bold py-6 hover:bg-red-50 rounded-2xl transition-all uppercase text-xs tracking-widest"
        >
          Logout Session
        </button>
      </div>
    </Layout>
  );
};

export default ProfileScreen;
