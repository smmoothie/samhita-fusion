
import React, { useState } from 'react';
import { Send, Clock, Camera, User, MapPin, Hash, MessageCircle, Calendar, Video, Mic, MicOff, PhoneOff, VideoOff, Maximize2 } from 'lucide-react';
import Checkbox from './Checkbox';
import { DietEntry, ChatMessage, DoctorProfile } from '../types';

interface DietPortalProps {
  role: 'DOCTOR' | 'PATIENT';
  userName: string;
}

// Mock Data
const MOCK_DOCTOR: DoctorProfile = {
  name: "Dr. Anjali Desai",
  id: "DOC-8839-XJ",
  address: "Room 304, Holistic Healing Center, Indiranagar, Bangalore",
  specialization: "Integrative Medicine & Ayurveda",
  image: "https://i.pravatar.cc/150?u=dr_anjali"
};

const MOCK_PATIENTS = [
  { id: 'P-9021', name: 'Rahul Sharma', img: 'https://i.pravatar.cc/150?u=rahul' },
  { id: 'P-9022', name: 'Sarah Jenkins', img: 'https://i.pravatar.cc/150?u=sarah' },
];

const DietPortal: React.FC<DietPortalProps> = ({ role, userName }) => {
  const [selectedPatientId, setSelectedPatientId] = useState<string>(MOCK_PATIENTS[0].id);
  const [inputMeal, setInputMeal] = useState('');
  const [inputCals, setInputCals] = useState('');
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);
  
  const [dietLogs, setDietLogs] = useState<DietEntry[]>([
    { id: '1', timestamp: '08:30 AM', foodItem: 'Oats with Almonds', calories: 350, reviewed: true },
    { id: '2', timestamp: '01:15 PM', foodItem: 'Khichdi & Curd', calories: 450, reviewed: false },
  ]);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'Doctor', text: 'Please keep track of your sugar intake today.', timestamp: '09:00 AM' },
    { id: '2', sender: 'Patient', text: 'Sure doctor, I skipped the sweet lassi.', timestamp: '09:15 AM' },
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleAddMeal = () => {
    if (!inputMeal) return;
    const newLog: DietEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      foodItem: inputMeal,
      calories: parseInt(inputCals) || 0,
      reviewed: false
    };
    setDietLogs([newLog, ...dietLogs]);
    setInputMeal('');
    setInputCals('');
  };

  const toggleReview = (id: string) => {
    if (role !== 'DOCTOR') return;
    setDietLogs(dietLogs.map(log => log.id === id ? { ...log, reviewed: !log.reviewed } : log));
  };

  const sendMessage = () => {
    if (!chatInput) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: role === 'DOCTOR' ? 'Doctor' : 'Patient',
      text: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMsg]);
    setChatInput('');
  };

  const startVideoCall = () => {
    setIsVideoCallActive(true);
  };

  return (
    <div className="p-6 animate-in fade-in max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-100px)] relative">
      
      {/* Video Call Modal Overlay */}
      {isVideoCallActive && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 animate-in zoom-in-95">
          <div className="relative w-full max-w-4xl bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-800 aspect-video">
            {/* Main Feed (Doctor) */}
            <img 
              src={role === 'PATIENT' ? MOCK_DOCTOR.image : MOCK_PATIENTS.find(p => p.id === selectedPatientId)?.img} 
              alt="Main Feed" 
              className="w-full h-full object-cover opacity-80"
            />
            
            <div className="absolute top-4 left-4 bg-black/50 backdrop-blur px-4 py-2 rounded-lg text-white flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="font-mono font-bold">REC 00:12:45</span>
            </div>

            {/* PiP (Self) */}
            <div className="absolute bottom-24 right-4 w-48 h-36 bg-black rounded-xl border-2 border-gray-700 overflow-hidden shadow-xl">
              <img 
                 src={role === 'PATIENT' ? MOCK_PATIENTS[0].img : MOCK_DOCTOR.image} 
                 alt="Self" 
                 className="w-full h-full object-cover"
              />
            </div>

            {/* Controls */}
            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 to-transparent flex justify-center items-center gap-6">
               <button className="p-4 rounded-full bg-gray-700 hover:bg-gray-600 text-white transition"><MicOff /></button>
               <button className="p-4 rounded-full bg-gray-700 hover:bg-gray-600 text-white transition"><Video /></button>
               <button 
                 onClick={() => setIsVideoCallActive(false)}
                 className="p-4 rounded-full bg-red-600 hover:bg-red-700 text-white transition shadow-lg shadow-red-600/30 scale-110"
               >
                 <PhoneOff />
               </button>
               <button className="p-4 rounded-full bg-gray-700 hover:bg-gray-600 text-white transition"><MessageCircle /></button>
            </div>
          </div>
          <p className="text-white mt-4 font-mono text-sm">Secured via Samhita TeleHealth Encryption</p>
        </div>
      )}

      {/* Left Column: Doctor Info (Patient View) OR Patient List (Doctor View) */}
      <div className="space-y-6">
        {role === 'PATIENT' ? (
          <div className="bg-white dark:bg-dark-card rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-xl relative overflow-hidden group">
            {/* Visual Doctor ID Card */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
            <div className="flex items-start gap-4 mb-4">
              <div className="relative">
                 <img src={MOCK_DOCTOR.image} alt="Dr" className="w-20 h-20 rounded-lg object-cover border-2 border-white dark:border-gray-700 shadow-md" />
                 <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full border border-white dark:border-dark-card">ONLINE</div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{MOCK_DOCTOR.name}</h3>
                <p className="text-emerald-600 dark:text-emerald-400 text-sm font-medium">{MOCK_DOCTOR.specialization}</p>
                <div className="flex items-center gap-1 text-gray-400 text-xs mt-1">
                   <Hash size={12} />
                   <span className="font-mono">{MOCK_DOCTOR.id}</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-black/20 p-4 rounded-lg border border-gray-100 dark:border-gray-800">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-fusion-main shrink-0" />
                <span>{MOCK_DOCTOR.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-fusion-main shrink-0" />
                <span>Available: 09:00 AM - 05:00 PM</span>
              </div>
            </div>
            
            <div className="flex gap-2 mt-4">
                <button className="flex-1 py-2 bg-fusion-main/10 hover:bg-fusion-main/20 text-fusion-main rounded-lg font-bold text-sm transition">
                Profile
                </button>
                <button 
                  onClick={startVideoCall}
                  className="flex-1 py-2 bg-fusion-main text-white rounded-lg font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg hover:shadow-emerald-500/20"
                >
                  <Video size={16} /> Call
                </button>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-gray-800 shadow-lg overflow-hidden flex flex-col h-full">
             <div className="p-4 bg-gray-50 dark:bg-black/20 border-b border-gray-200 dark:border-gray-800">
               <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                 <User className="w-4 h-4" /> My Patients
               </h3>
             </div>
             <div className="flex-1 overflow-y-auto">
               {MOCK_PATIENTS.map(p => (
                 <div 
                    key={p.id} 
                    onClick={() => setSelectedPatientId(p.id)}
                    className={`p-4 flex items-center gap-3 cursor-pointer border-b border-gray-100 dark:border-gray-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition ${selectedPatientId === p.id ? 'bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-l-emerald-500' : ''}`}
                 >
                    <img src={p.img} alt={p.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="font-bold text-sm text-gray-900 dark:text-white">{p.name}</p>
                      <p className="text-xs text-gray-500">{p.id}</p>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        )}
      </div>

      {/* Middle Column: Diet Logs */}
      <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-gray-800 shadow-lg flex flex-col overflow-hidden h-full">
        <div className="p-4 bg-gray-50 dark:bg-black/20 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-orange-500" /> Daily Diet Log
          </h3>
          {role === 'PATIENT' && <span className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-600 px-2 py-1 rounded-full">Today</span>}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
           {/* Add Meal Input (Patient Only) */}
           {role === 'PATIENT' && (
             <div className="bg-orange-50 dark:bg-orange-900/10 p-4 rounded-lg border border-orange-200 dark:border-orange-800/30 mb-4">
               <p className="text-xs font-bold text-orange-700 dark:text-orange-400 mb-2 uppercase">Log a Meal</p>
               <div className="flex gap-2 mb-2">
                 <input 
                    type="text" 
                    placeholder="What did you eat?" 
                    className="flex-1 p-2 rounded border border-orange-200 dark:border-gray-700 bg-white dark:bg-black text-sm outline-none focus:border-orange-500"
                    value={inputMeal}
                    onChange={e => setInputMeal(e.target.value)}
                 />
                 <button className="p-2 bg-gray-200 dark:bg-gray-700 rounded text-gray-500 hover:text-gray-900 dark:hover:text-white"><Camera size={18} /></button>
               </div>
               <div className="flex gap-2">
                 <input 
                    type="number" 
                    placeholder="Cals" 
                    className="w-20 p-2 rounded border border-orange-200 dark:border-gray-700 bg-white dark:bg-black text-sm outline-none focus:border-orange-500"
                    value={inputCals}
                    onChange={e => setInputCals(e.target.value)}
                 />
                 <button onClick={handleAddMeal} className="flex-1 bg-orange-500 hover:bg-orange-600 text-white rounded font-bold text-sm transition">Add Entry</button>
               </div>
             </div>
           )}

           {/* List of Meals */}
           {dietLogs.map((log) => (
             <div key={log.id} className={`flex items-center justify-between p-4 rounded-lg border transition-all ${log.reviewed ? 'bg-emerald-50/50 dark:bg-emerald-900/5 border-emerald-200 dark:border-emerald-900/30' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'}`}>
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded bg-gray-100 dark:bg-black text-gray-500">
                     <span className="text-xs font-bold">{log.timestamp.split(' ')[0]}</span>
                     <span className="text-[10px] uppercase">{log.timestamp.split(' ')[1]}</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{log.foodItem}</p>
                    <p className="text-xs text-gray-500">{log.calories} kcal</p>
                  </div>
                </div>
                
                {/* Review Checkbox */}
                <div className="flex flex-col items-end gap-1">
                   {role === 'DOCTOR' ? (
                     <Checkbox 
                        checked={log.reviewed} 
                        onChange={() => toggleReview(log.id)} 
                        label="Review"
                     />
                   ) : (
                     log.reviewed && (
                       <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900 text-emerald-600 px-2 py-1 rounded-full font-bold">
                         REVIEWED
                       </span>
                     )
                   )}
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Right Column: Chat */}
      <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-gray-800 shadow-lg flex flex-col overflow-hidden h-full">
        <div className="p-4 bg-gray-50 dark:bg-black/20 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-fusion-main" /> 
            {role === 'PATIENT' ? 'Chat with Dr. Anjali' : `Chat with ${MOCK_PATIENTS.find(p => p.id === selectedPatientId)?.name}`}
          </h3>
          {/* Video Call Trigger for Doctor */}
          <button 
             onClick={startVideoCall}
             className="p-2 bg-fusion-main/10 text-fusion-main rounded-full hover:bg-fusion-main hover:text-white transition"
             title="Start Video Call"
          >
             <Video size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-100 dark:bg-black/50 custom-scrollbar">
           {messages.map(msg => (
             <div key={msg.id} className={`flex ${msg.sender === (role === 'DOCTOR' ? 'Doctor' : 'Patient') ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-xl text-sm shadow-sm ${
                  msg.sender === (role === 'DOCTOR' ? 'Doctor' : 'Patient')
                    ? 'bg-fusion-main text-white rounded-br-none'
                    : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-bl-none'
                }`}>
                  <p>{msg.text}</p>
                  <p className={`text-[10px] mt-1 text-right ${msg.sender === (role === 'DOCTOR' ? 'Doctor' : 'Patient') ? 'text-emerald-100' : 'text-gray-400'}`}>{msg.timestamp}</p>
                </div>
             </div>
           ))}
        </div>

        <div className="p-3 bg-white dark:bg-dark-surface border-t border-gray-200 dark:border-gray-800 flex gap-2">
          <input 
            type="text" 
            placeholder="Type a message..."
            className="flex-1 bg-gray-100 dark:bg-black border border-gray-300 dark:border-gray-700 rounded p-2 text-sm text-gray-900 dark:text-white outline-none focus:border-fusion-main"
            value={chatInput}
            onChange={e => setChatInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage} className="p-2 bg-fusion-main text-white rounded hover:bg-emerald-600 transition">
            <Send size={18} />
          </button>
        </div>
      </div>

    </div>
  );
};

export default DietPortal;
