
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { Activity, Users, AlertTriangle, FileText, Share2, Settings, BarChart2, TrendingUp, PieChart as PieIcon, Calendar, Clock, CheckCircle, MoreHorizontal, Database, Lock, Server, ChevronDown } from 'lucide-react';

interface DashboardProps {
  role?: 'DOCTOR' | 'PATIENT' | 'RESEARCHER' | 'ADMIN' | null;
  userName?: string;
}

const initialData = [
  { name: 'Jan', Allopathic: 400, Ayurveda: 240, Unani: 100 },
  { name: 'Feb', Allopathic: 300, Ayurveda: 139, Unani: 200 },
  { name: 'Mar', Allopathic: 200, Ayurveda: 980, Unani: 150 },
  { name: 'Apr', Allopathic: 278, Ayurveda: 390, Unani: 180 },
  { name: 'May', Allopathic: 189, Ayurveda: 480, Unani: 210 },
];

const trendData = [
  { day: 'Mon', risk: 20 },
  { day: 'Tue', risk: 35 },
  { day: 'Wed', risk: 25 },
  { day: 'Thu', risk: 65 }, // Spike
  { day: 'Fri', risk: 45 },
  { day: 'Sat', risk: 30 },
  { day: 'Sun', risk: 25 },
];

// Mock Patient History Data for Doctors
const patientHistoryData: Record<string, any[]> = {
  'Rahul Sharma': [
    { date: 'Week 1', vitality: 65, symptoms: 45 },
    { date: 'Week 2', vitality: 68, symptoms: 42 },
    { date: 'Week 3', vitality: 75, symptoms: 35 },
    { date: 'Week 4', vitality: 82, symptoms: 25 },
    { date: 'Week 5', vitality: 80, symptoms: 28 },
    { date: 'Week 6', vitality: 88, symptoms: 15 },
  ],
  'Sarah Jenkins': [
    { date: 'Week 1', vitality: 85, symptoms: 20 },
    { date: 'Week 2', vitality: 82, symptoms: 25 },
    { date: 'Week 3', vitality: 78, symptoms: 35 },
    { date: 'Week 4', vitality: 70, symptoms: 55 },
    { date: 'Week 5', vitality: 65, symptoms: 60 },
    { date: 'Week 6', vitality: 72, symptoms: 45 },
  ],
  'Amit Patel': [
    { date: 'Week 1', vitality: 50, symptoms: 60 },
    { date: 'Week 2', vitality: 55, symptoms: 58 },
    { date: 'Week 3', vitality: 60, symptoms: 55 },
    { date: 'Week 4', vitality: 65, symptoms: 50 },
    { date: 'Week 5', vitality: 68, symptoms: 48 },
    { date: 'Week 6', vitality: 70, symptoms: 45 },
  ],
  'Priya Singh': [
    { date: 'Week 1', vitality: 90, symptoms: 10 },
    { date: 'Week 2', vitality: 88, symptoms: 12 },
    { date: 'Week 3', vitality: 92, symptoms: 8 },
    { date: 'Week 4', vitality: 85, symptoms: 15 },
    { date: 'Week 5', vitality: 88, symptoms: 10 },
    { date: 'Week 6', vitality: 90, symptoms: 10 },
  ]
};

// Mock Appointments Data
const appointments = [
  { id: 1, name: 'Rahul Sharma', time: '09:30 AM', date: 'Today', type: 'Follow-up', status: 'Confirmed', img: 'https://i.pravatar.cc/150?u=rahul' },
  { id: 2, name: 'Sarah Jenkins', time: '11:00 AM', date: 'Today', type: 'New Consult', status: 'Waiting', img: 'https://i.pravatar.cc/150?u=sarah' },
  { id: 3, name: 'Amit Patel', time: '02:15 PM', date: 'Tomorrow', type: 'Therapy', status: 'Confirmed', img: 'https://i.pravatar.cc/150?u=amit' },
  { id: 4, name: 'Priya Singh', time: '04:00 PM', date: 'Tomorrow', type: 'Report Review', status: 'Pending', img: 'https://i.pravatar.cc/150?u=priya' },
];

const Dashboard: React.FC<DashboardProps> = ({ role = 'DOCTOR', userName = 'User' }) => {
  const [chartType, setChartType] = useState<'bar' | 'line' | 'area'>('bar');
  const [showGrid, setShowGrid] = useState(true);
  
  // State for Interactive Patient Chart
  const [selectedPatient, setSelectedPatient] = useState('Rahul Sharma');

  // Medical Green Theme Colors
  const colors = {
      allo: '#059669', // Emerald 600
      ayu: '#34d399',  // Emerald 400
      unani: '#10b981',// Emerald 500
      risk: '#f59e0b'  // Amber 500
  };

  const renderMainChart = () => {
    const CommonAxis = <><XAxis dataKey="name" stroke="#525252" /><YAxis stroke="#525252" /><Tooltip contentStyle={{ backgroundColor: '#064e3b', borderColor: '#059669', color: '#fff' }} cursor={{fill: 'rgba(255,255,255,0.05)'}} /><Legend /></>;
    const Grid = showGrid ? <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} /> : null;

    if (chartType === 'line') {
      return (
        <LineChart data={initialData}>
          {Grid}
          {CommonAxis}
          <Line type="monotone" dataKey="Allopathic" stroke={colors.allo} strokeWidth={3} dot={{r: 4, fill: colors.allo}} />
          <Line type="monotone" dataKey="Ayurveda" stroke={colors.ayu} strokeWidth={3} dot={{r: 4, fill: colors.ayu}} />
          <Line type="monotone" dataKey="Unani" stroke={colors.unani} strokeWidth={3} dot={{r: 4, fill: colors.unani}} />
        </LineChart>
      );
    }
    if (chartType === 'area') {
      return (
        <AreaChart data={initialData}>
          <defs>
            <linearGradient id="colorAllo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors.allo} stopOpacity={0.8}/>
              <stop offset="95%" stopColor={colors.allo} stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorAyu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors.ayu} stopOpacity={0.8}/>
              <stop offset="95%" stopColor={colors.ayu} stopOpacity={0}/>
            </linearGradient>
          </defs>
          {Grid}
          {CommonAxis}
          <Area type="monotone" dataKey="Allopathic" stroke={colors.allo} fillOpacity={1} fill="url(#colorAllo)" />
          <Area type="monotone" dataKey="Ayurveda" stroke={colors.ayu} fillOpacity={1} fill="url(#colorAyu)" />
          <Area type="monotone" dataKey="Unani" stroke={colors.unani} fillOpacity={0.3} fill={colors.unani} />
        </AreaChart>
      );
    }
    return (
      <BarChart data={initialData}>
        {Grid}
        {CommonAxis}
        <Bar dataKey="Allopathic" fill={colors.allo} radius={[4, 4, 0, 0]} />
        <Bar dataKey="Ayurveda" fill={colors.ayu} radius={[4, 4, 0, 0]} />
        <Bar dataKey="Unani" fill={colors.unani} fillOpacity={0.6} radius={[4, 4, 0, 0]} />
      </BarChart>
    );
  };

  return (
    <div className="p-6 space-y-6 text-gray-100">
      
      {/* Personalized Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 rounded-xl p-8 shadow-2xl border border-emerald-700 relative overflow-hidden animate-in fade-in slide-in-from-top-5">
        <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome Back, {role === 'DOCTOR' ? `Dr. ${userName}` : userName}
          </h1>
          <p className="text-emerald-200 max-w-xl">
            {role === 'DOCTOR' && "Your centralized hub for integrative patient care. You have 4 critical alerts and 3 new patient merges pending review."}
            {role === 'PATIENT' && "Your health journey is looking positive. View your latest integrated reports below."}
            {role === 'RESEARCHER' && "Access to 45,000+ anonymized records for cross-system efficacy studies enabled."}
            {role === 'ADMIN' && "System operational at 99.9% uptime. 4 new node authorizations pending."}
          </p>
        </div>
      </div>

      {/* Role Specific Panels */}
      {role === 'DOCTOR' && (
        <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-gray-800 shadow-lg overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-black/20">
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-fusion-main" />
              Upcoming Appointments
            </h3>
            <button className="text-xs text-fusion-main hover:underline">View Calendar</button>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {appointments.map((apt) => (
              <div key={apt.id} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-4">
                  <img src={apt.img} alt={apt.name} className="w-10 h-10 rounded-full border-2 border-gray-200 dark:border-gray-700" />
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{apt.name}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                         {apt.type}
                      </span>
                      <span>• {apt.status}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-gray-900 dark:text-white font-mono font-bold">
                    <Clock className="w-3 h-3 text-fusion-main" />
                    {apt.time}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{apt.date}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 text-emerald-600 rounded transition-colors" title="Start Consult">
                    <CheckCircle className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 rounded transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-dark-card border-l-4 border-fusion-main p-4 rounded shadow-lg hover:shadow-xl transition cursor-pointer group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 uppercase font-bold">
                {role === 'RESEARCHER' ? 'Datasets' : role === 'ADMIN' ? 'Active Users' : 'Total Patients'}
              </p>
              <p className="text-2xl font-mono font-bold text-gray-900 dark:text-white">
                {role === 'RESEARCHER' ? '45' : '12,453'}
              </p>
            </div>
            <Users className="text-fusion-main w-8 h-8 group-hover:scale-110 transition-transform" />
          </div>
          <p className="text-xs text-fusion-light mt-2 flex items-center font-bold">
             ▲ 12% from last month
          </p>
        </div>

        <div className="bg-white dark:bg-dark-card border-l-4 border-fusion-light p-4 rounded shadow-lg hover:shadow-xl transition cursor-pointer group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 uppercase font-bold">
                 {role === 'ADMIN' ? 'Server Load' : 'Merged Records'}
              </p>
              <p className="text-2xl font-mono font-bold text-gray-900 dark:text-white">
                 {role === 'ADMIN' ? '34%' : '8,932'}
              </p>
            </div>
            {role === 'ADMIN' ? <Server className="text-fusion-light w-8 h-8 group-hover:scale-110 transition-transform" /> : <FileText className="text-fusion-light w-8 h-8 group-hover:scale-110 transition-transform" />}
          </div>
           <p className="text-xs text-gray-500 mt-2">
             {role === 'ADMIN' ? 'Optimal performance' : 'Data fusion active'}
          </p>
        </div>

        <div className="bg-white dark:bg-dark-card border-l-4 border-orange-500 p-4 rounded shadow-lg hover:shadow-xl transition cursor-pointer group">
           <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 uppercase font-bold">
                {role === 'ADMIN' ? 'Security Incidents' : 'Alerts'}
              </p>
              <p className="text-2xl font-mono font-bold text-gray-900 dark:text-white">
                {role === 'ADMIN' ? '0' : '3 Critical'}
              </p>
            </div>
            <AlertTriangle className="text-orange-500 w-8 h-8 animate-pulse group-hover:rotate-12 transition-transform" />
          </div>
           <p className="text-xs text-orange-500 mt-2">
             {role === 'ADMIN' ? 'Firewall active' : 'Dengue outbreak detected'}
          </p>
        </div>

        <div className="bg-white dark:bg-dark-card border-l-4 border-teal-600 p-4 rounded shadow-lg hover:shadow-xl transition cursor-pointer group">
           <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 uppercase font-bold">
                {role === 'RESEARCHER' ? 'Citations' : 'Active Sessions'}
              </p>
              <p className="text-2xl font-mono font-bold text-gray-900 dark:text-white">
                {role === 'RESEARCHER' ? '28' : '142'}
              </p>
            </div>
            <Share2 className="text-teal-600 w-8 h-8 group-hover:scale-110 transition-transform" />
          </div>
           <p className="text-xs text-gray-500 mt-2">
             Real-time metrics
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Main Chart: System Metrics or General Comparison */}
        <div className="bg-white dark:bg-dark-card p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-xl relative">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-fusion-main flex items-center gap-2">
              <Activity className="w-5 h-5" />
              {role === 'RESEARCHER' ? 'Efficacy Comparison' : role === 'ADMIN' ? 'System Latency' : 'Treatment Adoption'}
            </h3>
            <div className="flex gap-2 bg-gray-100 dark:bg-black/50 p-1 rounded border border-gray-200 dark:border-gray-800">
              <button 
                onClick={() => setChartType('bar')} 
                className={`p-1.5 rounded ${chartType === 'bar' ? 'bg-fusion-main text-white' : 'text-gray-400 hover:text-fusion-main'}`}
                title="Bar Chart"
              >
                <BarChart2 size={16} />
              </button>
              <button 
                onClick={() => setChartType('line')} 
                className={`p-1.5 rounded ${chartType === 'line' ? 'bg-fusion-main text-white' : 'text-gray-400 hover:text-fusion-main'}`}
                title="Line Chart"
              >
                <TrendingUp size={16} />
              </button>
              <button 
                onClick={() => setChartType('area')} 
                className={`p-1.5 rounded ${chartType === 'area' ? 'bg-fusion-main text-white' : 'text-gray-400 hover:text-fusion-main'}`}
                title="Area Chart"
              >
                <PieIcon size={16} />
              </button>
              <button 
                onClick={() => setShowGrid(!showGrid)} 
                className={`p-1.5 rounded ${showGrid ? 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white' : 'text-gray-400'}`}
                title="Toggle Grid"
              >
                <Settings size={16} />
              </button>
            </div>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              {renderMainChart()}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Interactive Patient Trend Chart (For Doctors) OR Regional Risk (For others) */}
        {role === 'DOCTOR' ? (
          <div className="bg-white dark:bg-dark-card p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-xl flex flex-col">
             <div className="flex justify-between items-center mb-4">
               <h3 className="text-lg font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Patient Health Trends
               </h3>
               <div className="relative">
                 <select 
                   value={selectedPatient} 
                   onChange={(e) => setSelectedPatient(e.target.value)}
                   className="bg-gray-100 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-emerald-500 appearance-none pr-8 cursor-pointer hover:bg-gray-200 dark:hover:bg-white/5 transition-colors"
                 >
                   {Object.keys(patientHistoryData).map(p => <option key={p} value={p}>{p}</option>)}
                 </select>
                 <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
               </div>
             </div>
             
             <div className="h-80">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={patientHistoryData[selectedPatient]}>
                    <defs>
                       <linearGradient id="colorVitality" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#059669" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                       </linearGradient>
                       <linearGradient id="colorSymptoms" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                    <XAxis dataKey="date" stroke="#525252" />
                    <YAxis stroke="#525252" />
                    <Tooltip 
                       contentStyle={{ backgroundColor: '#064e3b', borderColor: '#34d399', color: '#fff' }} 
                       cursor={{stroke: '#34d399', strokeWidth: 1}}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="vitality" 
                      name="Health Score" 
                      stroke="#059669" 
                      fillOpacity={1} 
                      fill="url(#colorVitality)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="symptoms" 
                      name="Symptom Index" 
                      stroke="#ef4444" 
                      fillOpacity={1} 
                      fill="url(#colorSymptoms)" 
                    />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
             <p className="text-xs text-gray-500 mt-2 text-center">Showing 6-week integrated health vs symptom progression</p>
          </div>
        ) : (
          // Fallback Chart for Non-Doctors (Admin/Researcher)
          <div className="bg-white dark:bg-dark-card p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-xl">
            <h3 className="text-lg font-bold mb-4 text-orange-500 flex items-center gap-2">
               <AlertTriangle className="w-5 h-5" />
               {role === 'ADMIN' ? 'Error Rate' : 'Regional Risk Index (Real-time)'}
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                   <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                  <XAxis dataKey="day" stroke="#525252" />
                  <YAxis stroke="#525252" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#064e3b', borderColor: '#f59e0b', color: '#fff' }} 
                  />
                  <Area type="monotone" dataKey="risk" stroke="#f59e0b" fillOpacity={1} fill="url(#colorRisk)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
