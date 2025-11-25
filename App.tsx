
import React, { useState, useEffect } from 'react';
import { Activity, Database, Globe, Layout, Menu, Search, Shield, User, X, Zap, QrCode, LogIn, Lock, UserPlus, CheckCircle, Apple, MessagesSquare, Eye, EyeOff, Server, FileText, Users, Download, ArrowRight } from 'lucide-react';
import Dashboard from './components/Dashboard';
import KnowledgeGraph from './components/KnowledgeGraph';
import Loader from './components/Loader';
import ClinicoxChat from './components/ClinicoxChat';
import ThemeSwitch from './components/ThemeSwitch';
import Checkbox from './components/Checkbox'; // Reusing the checkbox
import DietPortal from './components/DietPortal';
import RoleBadge from './components/RoleBadge';
import { analyzeDiseaseTrends, getSmartRemedies, translateToWHOStandards } from './services/geminiService';
import { RemedyRecommendation } from './types';

enum Tab {
  HOME = 'HOME',
  DASHBOARD = 'DASHBOARD',
  GRAPH = 'GRAPH',
  REMEDY = 'REMEDY',
  PATIENTS = 'PATIENTS',
  DIET = 'DIET',
  DATASETS = 'DATASETS', // Researcher
  SYSTEM = 'SYSTEM', // Admin
}

enum UserRole {
  DOCTOR = 'DOCTOR',
  PATIENT = 'PATIENT',
  RESEARCHER = 'RESEARCHER',
  ADMIN = 'ADMIN'
}

// Samhita Medical Logo - 3D Ready
const SamhitaLogo = ({ className }: { className?: string }) => (
  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Medical Cross Base */}
    <rect x="35" y="10" width="30" height="80" rx="5" fill="currentColor" opacity="0.8" />
    <rect x="10" y="35" width="80" height="30" rx="5" fill="currentColor" opacity="0.8" />
    {/* Leaf Overlay (Fusion Symbol) */}
    <path d="M50 50 C 50 20, 80 20, 80 50 C 80 80, 50 80, 50 50" fill="#10b981" fillOpacity="0.6" />
    <path d="M50 50 C 50 20, 20 20, 20 50 C 20 80, 50 80, 50 50" fill="#059669" fillOpacity="0.6" />
  </svg>
);

const App: React.FC = () => {
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Login State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [authMode, setAuthMode] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');
  
  // Login Form Inputs
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.PATIENT);
  const [loginError, setLoginError] = useState('');

  // Signup Form Inputs
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPass, setSignupPass] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false);

  // Patient Specific
  const [isPublicProfile, setIsPublicProfile] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // System Boot State
  const [isBooting, setIsBooting] = useState(false); 

  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  
  // AI State
  const [symptomInput, setSymptomInput] = useState('');
  const [remedies, setRemedies] = useState<RemedyRecommendation[]>([]);
  const [isLoadingRemedies, setIsLoadingRemedies] = useState(false);
  
  const [trendAlert, setTrendAlert] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Translation State
  const [translateInput, setTranslateInput] = useState('');
  const [translatedText, setTranslatedText] = useState('');

  // Simulated QR
  const [showQR, setShowQR] = useState(false);

  // Effect to handle Theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Reset state on logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setLoginUser('');
    setLoginPass('');
    setLoginError('');
    setActiveTab(Tab.HOME);
    setIsPublicProfile(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!loginUser || !loginPass) {
      setLoginError('Please enter credentials.');
      return;
    }

    // Simulation Logic
    setIsBooting(true);
    setTimeout(() => {
      setIsBooting(false);
      setIsLoggedIn(true);
      setUserRole(selectedRole);
      setActiveTab(Tab.HOME);
    }, 2000);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if(signupName && signupEmail && signupPass) {
        setSignupSuccess(true);
        setTimeout(() => {
            setAuthMode('LOGIN');
            setSignupSuccess(false);
            setLoginError('Account created! Please log in.');
            setLoginUser(signupName.toLowerCase().replace(/\s/g, '')); // Simulate username
        }, 1500);
    }
  };

  const handleAnalyzeTrends = async () => {
    setIsAnalyzing(true);
    const mockSummary = "Increased cases of high fever and joint pain in District 9. 40% increase in herbal supplement sales for immunity. 15% decrease in hospital admissions for flu.";
    const result = await analyzeDiseaseTrends(mockSummary);
    setTrendAlert(result);
    setIsAnalyzing(false);
  };

  const handleGetRemedies = async () => {
    if (!symptomInput) return;
    setIsLoadingRemedies(true);
    const results = await getSmartRemedies(symptomInput);
    setRemedies(results);
    setIsLoadingRemedies(false);
  };

  const handleDownloadPDF = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert("Health Record PDF Downloaded Successfully!");
    }, 2000);
  };

  const renderRoleCard = (role: UserRole, icon: React.ReactNode, label: string, colorClass: string, bgClass: string) => (
    <div 
      onClick={() => setSelectedRole(role)}
      className={`cursor-pointer relative p-4 rounded-xl border transition-all duration-300 flex flex-col items-center gap-3 group ${selectedRole === role ? `${colorClass} ${bgClass} scale-105 shadow-lg` : 'border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-white/5'}`}
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${selectedRole === role ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
        {icon}
      </div>
      <span className={`text-xs font-bold uppercase tracking-wider ${selectedRole === role ? 'text-current' : 'text-gray-500'}`}>{label}</span>
      {selectedRole === role && (
        <div className="absolute top-2 right-2">
          <CheckCircle className="w-4 h-4" />
        </div>
      )}
    </div>
  );

  // 3D LOGO COMPONENT
  const Moving3DLogo = () => (
    <div className="relative w-32 h-32 md:w-48 md:h-48 perspective-1000">
      <div className="w-full h-full relative animate-[spin-slow_10s_linear_infinite] transform-style-preserve-3d">
        {/* Layer 1 */}
        <div className="absolute inset-0 transform translate-z-0">
          <SamhitaLogo className="text-fusion-main w-full h-full drop-shadow-lg" />
        </div>
        {/* Layer 2 */}
        <div className="absolute inset-0 transform translate-z-[-10px] opacity-50">
          <SamhitaLogo className="text-emerald-800 w-full h-full" />
        </div>
        {/* Layer 3 */}
        <div className="absolute inset-0 transform translate-z-[-20px] opacity-30">
           <SamhitaLogo className="text-emerald-900 w-full h-full" />
        </div>
      </div>
    </div>
  );

  if (isBooting) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center transition-colors duration-500">
        <Loader />
      </div>
    );
  }

  // AUTHENTICATION SCREEN
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-500 scene-container">
         {/* 3D Floor Grid */}
         <div className="floor-grid"></div>

         {/* Theme Toggle Fixed Top Right */}
         <div className="absolute top-6 right-6 z-20">
            <ThemeSwitch isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
         </div>

         <div className="w-full max-w-4xl bg-white/90 dark:bg-dark-card border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl dark:shadow-[0_0_40px_rgba(5,150,105,0.15)] backdrop-blur-lg relative z-10 transition-all overflow-hidden flex flex-col md:flex-row h-[650px] animate-float">
            
            {/* Left Side: Brand & Info */}
            <div className="w-full md:w-1/2 bg-gradient-to-br from-emerald-900 to-black p-8 flex flex-col justify-between text-white relative overflow-hidden">
               <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                     <div className="p-2 bg-white/10 rounded-lg backdrop-blur"><SamhitaLogo className="text-emerald-400 w-8 h-8" /></div>
                     <span className="font-bold tracking-wider text-emerald-400">SAMHITA FUSION</span>
                  </div>
                  <h1 className="text-4xl font-black leading-tight mb-4 text-3d">Unifying Medical Systems</h1>
                  <p className="text-emerald-200/70 text-sm leading-relaxed">
                    A revolutionary platform merging Allopathic, Ayurveda, Unani, and Siddha data into a single, cohesive health intelligence engine.
                  </p>
               </div>
               
               {/* Abstract Visuals */}
               <div className="absolute bottom-0 right-0 opacity-20 translate-x-1/4 translate-y-1/4">
                  <Moving3DLogo />
               </div>

               <div className="relative z-10">
                  <div className="flex gap-4 text-xs text-emerald-400/60 font-mono">
                    <span>SECURE</span>
                    <span>•</span>
                    <span>ENCRYPTED</span>
                    <span>•</span>
                    <span>INTEGRATED</span>
                  </div>
               </div>
            </div>

            {/* Right Side: Dynamic Form */}
            <div className="w-full md:w-1/2 p-8 flex flex-col relative">
              <div className="flex mb-6 bg-gray-100 dark:bg-black/40 p-1 rounded-lg">
                  <button 
                      onClick={() => setAuthMode('LOGIN')}
                      className={`flex-1 py-2 text-sm font-bold rounded-md transition-all duration-300 ${authMode === 'LOGIN' ? 'bg-white dark:bg-gray-700 shadow text-fusion-main dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
                  >
                      Log In
                  </button>
                  <button 
                      onClick={() => setAuthMode('SIGNUP')}
                      className={`flex-1 py-2 text-sm font-bold rounded-md transition-all duration-300 ${authMode === 'SIGNUP' ? 'bg-white dark:bg-gray-700 shadow text-fusion-main dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
                  >
                      Sign Up
                  </button>
              </div>

              {/* Role Selection Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                 {renderRoleCard(UserRole.PATIENT, <User />, 'Patient', 'border-blue-500 text-blue-600 dark:text-blue-400', 'bg-blue-50 dark:bg-blue-900/20')}
                 {renderRoleCard(UserRole.DOCTOR, <Activity />, 'Doctor', 'border-emerald-500 text-emerald-600 dark:text-emerald-400', 'bg-emerald-50 dark:bg-emerald-900/20')}
                 {renderRoleCard(UserRole.RESEARCHER, <Globe />, 'Researcher', 'border-purple-500 text-purple-600 dark:text-purple-400', 'bg-purple-50 dark:bg-purple-900/20')}
                 {renderRoleCard(UserRole.ADMIN, <Shield />, 'Admin', 'border-orange-500 text-orange-600 dark:text-orange-400', 'bg-orange-50 dark:bg-orange-900/20')}
              </div>

              {/* Animated Form Container */}
              <div className="relative flex-1 overflow-hidden">
                 {/* Login Form */}
                 <form 
                    onSubmit={handleLogin} 
                    className={`absolute inset-0 transition-all duration-500 transform ${authMode === 'LOGIN' ? 'translate-x-0 opacity-100 pointer-events-auto' : '-translate-x-full opacity-0 pointer-events-none'}`}
                 >
                    <div className="space-y-4">
                        <div className="relative">
                            <User className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                            <input 
                                type="text" 
                                value={loginUser}
                                onChange={(e) => setLoginUser(e.target.value)}
                                className="w-full bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 p-3 pl-10 rounded text-gray-900 dark:text-white focus:border-fusion-main outline-none transition-colors placeholder:text-gray-400"
                                placeholder="Username / ID"
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                            <input 
                                type="password" 
                                value={loginPass}
                                onChange={(e) => setLoginPass(e.target.value)}
                                className="w-full bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 p-3 pl-10 rounded text-gray-900 dark:text-white focus:border-fusion-main outline-none transition-colors placeholder:text-gray-400"
                                placeholder="Password"
                            />
                        </div>
                        {loginError && <p className="text-red-500 text-xs text-center animate-pulse">{loginError}</p>}
                        <button type="submit" className="w-full py-3 bg-gray-900 dark:bg-white text-white dark:text-black font-bold tracking-wide uppercase rounded hover:opacity-90 transition-all shadow-lg mt-4 animate-pulse-glow hover:scale-[1.02] active:scale-95">
                            Access Portal
                        </button>
                    </div>
                 </form>

                 {/* Signup Form */}
                 <form 
                    onSubmit={handleSignup}
                    className={`absolute inset-0 transition-all duration-500 transform ${authMode === 'SIGNUP' ? 'translate-x-0 opacity-100 pointer-events-auto' : 'translate-x-full opacity-0 pointer-events-none'}`}
                 >
                    <div className="space-y-3">
                        {signupSuccess ? (
                           <div className="text-center py-12 animate-in fade-in zoom-in">
                               <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                               <h3 className="text-xl font-bold text-gray-900 dark:text-white">Welcome Aboard!</h3>
                               <p className="text-gray-500 text-sm">Redirecting to login...</p>
                           </div>
                        ) : (
                           <>
                             <input 
                                type="text" 
                                value={signupName}
                                onChange={(e) => setSignupName(e.target.value)}
                                className="w-full bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 p-3 rounded text-gray-900 dark:text-white focus:border-fusion-main outline-none"
                                placeholder="Full Name"
                                required
                            />
                             <input 
                                type="email" 
                                value={signupEmail}
                                onChange={(e) => setSignupEmail(e.target.value)}
                                className="w-full bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 p-3 rounded text-gray-900 dark:text-white focus:border-fusion-main outline-none"
                                placeholder="Email Address"
                                required
                            />
                             <input 
                                type="password" 
                                value={signupPass}
                                onChange={(e) => setSignupPass(e.target.value)}
                                className="w-full bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 p-3 rounded text-gray-900 dark:text-white focus:border-fusion-main outline-none"
                                placeholder="Create Password"
                                required
                            />
                            <button type="submit" className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold tracking-wide uppercase rounded hover:opacity-90 transition-opacity shadow-lg mt-2">
                                Create Account
                            </button>
                           </>
                        )}
                    </div>
                 </form>
              </div>
            </div>
         </div>
      </div>
    );
  }

  // PATIENT VIEW
  if (userRole === UserRole.PATIENT) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-gray-900 dark:text-gray-200 font-sans relative overflow-hidden transition-colors duration-500">
        <ClinicoxChat />
        
        {/* Navbar */}
        <nav className="bg-white/90 dark:bg-black/80 border-b border-gray-200 dark:border-gray-800 p-4 flex justify-between items-center sticky top-0 z-40 backdrop-blur shadow-sm">
          <div className="flex items-center gap-2">
             <SamhitaLogo className="text-fusion-main dark:text-fusion-accent w-8 h-8" />
             <span className="font-bold text-xl tracking-tight text-emerald-700 dark:text-emerald-400">SAMHITA</span>
             {/* Applied the RoleBadge Shine Animation */}
             <RoleBadge text="PATIENT" />
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden md:flex gap-4 mr-4">
                <button onClick={() => setActiveTab(Tab.HOME)} className={`text-sm font-medium hover:text-emerald-500 ${activeTab === Tab.HOME ? 'text-emerald-600' : 'text-gray-500'}`}>Home</button>
                <button onClick={() => setActiveTab(Tab.DIET)} className={`text-sm font-medium hover:text-emerald-500 ${activeTab === Tab.DIET ? 'text-emerald-600' : 'text-gray-500'}`}>Diet & Chat</button>
                <button onClick={() => setActiveTab(Tab.REMEDY)} className={`text-sm font-medium hover:text-emerald-500 ${activeTab === Tab.REMEDY ? 'text-emerald-600' : 'text-gray-500'}`}>Remedies</button>
             </div>
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
               {isPublicProfile ? <Eye size={14} className="text-emerald-500" /> : <EyeOff size={14} className="text-gray-500" />}
               <Checkbox 
                 checked={isPublicProfile} 
                 onChange={() => setIsPublicProfile(!isPublicProfile)} 
                 label={isPublicProfile ? "Public" : "Private"} 
               />
            </div>
            <ThemeSwitch isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
            <button onClick={handleLogout} className="text-sm text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors">Log Out</button>
          </div>
        </nav>

        <main className="p-6 max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-5 pb-20">
          {activeTab === Tab.HOME && (
            <>
              {/* Welcome Card */}
              <div className="bg-gradient-to-r from-emerald-100 to-teal-50 dark:from-emerald-900/20 dark:to-black border border-emerald-200 dark:border-emerald-500/30 p-6 rounded-xl flex justify-between items-center shadow-lg">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Namaste, {loginUser || 'Rahul'}</h1>
                  <p className="text-emerald-700 dark:text-emerald-400 text-sm">Your vitals indicate balanced Prakriti today.</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-500 border border-emerald-500/50">
                  <Activity />
                </div>
              </div>

              {/* Quick Links */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div onClick={() => setActiveTab(Tab.DIET)} className="bg-white dark:bg-dark-card p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-emerald-500 cursor-pointer transition shadow-sm group">
                      <div className="flex items-center gap-3 mb-2">
                         <Apple className="w-6 h-6 text-orange-500" />
                         <h3 className="font-bold text-gray-900 dark:text-white">Diet Log & Doctor Chat</h3>
                      </div>
                      <p className="text-sm text-gray-500">Upload your meals and chat with Dr. Anjali directly.</p>
                  </div>
                  
                  <div className="bg-white dark:bg-dark-card p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-emerald-500 cursor-pointer transition shadow-sm">
                       <div className="flex items-center gap-3 mb-2">
                         <Activity className="w-6 h-6 text-emerald-500" />
                         <h3 className="font-bold text-gray-900 dark:text-white">Vitals & Reports</h3>
                      </div>
                      <p className="text-sm text-gray-500">View your latest lab reports and health trends.</p>
                  </div>

                  <div onClick={() => setActiveTab(Tab.REMEDY)} className="bg-white dark:bg-dark-card p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-emerald-500 cursor-pointer transition shadow-sm">
                       <div className="flex items-center gap-3 mb-2">
                         <Zap className="w-6 h-6 text-yellow-500" />
                         <h3 className="font-bold text-gray-900 dark:text-white">Smart Remedies</h3>
                      </div>
                      <p className="text-sm text-gray-500">AI-powered suggestions for common ailments.</p>
                  </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-dark-card p-4 rounded-lg border border-gray-200 dark:border-gray-800 text-center shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-gray-500 text-xs uppercase">Heart Rate</p>
                  <p className="text-2xl font-mono text-gray-900 dark:text-white">72 <span className="text-xs text-gray-500">bpm</span></p>
                </div>
                <div className="bg-white dark:bg-dark-card p-4 rounded-lg border border-gray-200 dark:border-gray-800 text-center shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-gray-500 text-xs uppercase">Blood Pressure</p>
                  <p className="text-2xl font-mono text-gray-900 dark:text-white">120/80</p>
                </div>
                <div className="bg-white dark:bg-dark-card p-4 rounded-lg border border-gray-200 dark:border-gray-800 text-center shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-gray-500 text-xs uppercase">Prakriti</p>
                  <p className="text-xl font-bold text-orange-600 dark:text-orange-400">Pitta-Vata</p>
                </div>
                <div className="bg-white dark:bg-dark-card p-4 rounded-lg border border-gray-200 dark:border-gray-800 text-center shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-gray-500 text-xs uppercase">Next Visit</p>
                  <p className="text-lg text-emerald-600 dark:text-emerald-400 font-bold">12 Oct</p>
                </div>
              </div>

              {/* QR & Download Section */}
              <div className="flex flex-col md:flex-row gap-6 justify-center items-center mt-8">
                <div className="bg-white p-6 rounded-xl text-center shadow-xl border border-gray-200 w-64">
                  <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Samhita-Patient-${loginUser || 'Rahul'}-9021-${isPublicProfile ? 'PUBLIC' : 'PRIVATE'}`} alt="QR" className="mx-auto" />
                  <p className="text-black font-bold mt-4">Scan at Reception</p>
                  <p className={`text-xs mt-1 ${isPublicProfile ? 'text-emerald-600 font-bold' : 'text-red-500 font-bold'}`}>
                    ID: {isPublicProfile ? '#P-9021 (Public)' : 'PRIVATE PROFILE'}
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                   <button 
                      onClick={handleDownloadPDF}
                      disabled={isDownloading}
                      className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-lg flex items-center gap-3 font-bold transition transform hover:scale-105 disabled:opacity-70 disabled:scale-100"
                   >
                      {isDownloading ? <Loader /> : <Download size={24} />}
                      {isDownloading ? 'Generating PDF...' : 'Download Health Record'}
                   </button>
                   <p className="text-xs text-gray-500 max-w-xs text-center">
                      Securely download your unified health history including allopathic logs, ayurvedic constitution, and diet charts.
                   </p>
                </div>
              </div>
            </>
          )}

          {activeTab === Tab.DIET && (
            <DietPortal role="PATIENT" userName={loginUser} />
          )}

          {activeTab === Tab.REMEDY && (
             <div className="bg-white dark:bg-dark-card p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-xl animate-in fade-in">
                <div className="flex items-center gap-3 mb-6">
                   <Zap className="w-8 h-8 text-yellow-500" />
                   <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Smart Remedy Assistant</h2>
                </div>
                <div className="flex gap-2 mb-8">
                  <input 
                    type="text"
                    className="flex-1 bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 p-4 rounded-xl text-gray-900 dark:text-white focus:border-emerald-500 outline-none transition-colors"
                    placeholder="Describe your symptoms (e.g., headache, cold, joint pain)..."
                    value={symptomInput}
                    onChange={(e) => setSymptomInput(e.target.value)}
                  />
                  <button 
                    onClick={handleGetRemedies}
                    disabled={isLoadingRemedies}
                    className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-500 transition disabled:opacity-50"
                  >
                    Find Remedies
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {isLoadingRemedies && <div className="col-span-2 flex justify-center"><Loader /></div>}
                   {!isLoadingRemedies && remedies.length > 0 && remedies.map((rec, idx) => (
                       <div key={idx} className="p-5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5">
                          <div className="flex justify-between items-start mb-2">
                             <span className="px-2 py-1 rounded text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
                               {rec.system}
                             </span>
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{rec.remedy}</h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">{rec.description}</p>
                       </div>
                   ))}
                </div>
             </div>
          )}
        </main>
      </div>
    );
  }

  // MAIN APP LAYOUT (DOCTOR / RESEARCHER / ADMIN)
  const getRoleColor = () => {
    if (userRole === UserRole.DOCTOR) return 'emerald';
    if (userRole === UserRole.RESEARCHER) return 'purple';
    if (userRole === UserRole.ADMIN) return 'orange';
    return 'gray';
  };

  const roleColor = getRoleColor();

  const renderContent = () => {
    switch (activeTab) {
      case Tab.HOME:
        return (
          <div className="relative min-h-[90vh] flex flex-col justify-center items-center text-center p-10 overflow-hidden scene-container">
            
            {/* 3D Background Elements */}
            <div className="floor-grid"></div>
            
            {/* Floating Knowledge Graph (Background Layer) */}
            <div className="absolute inset-0 z-0 opacity-30 dark:opacity-40 pointer-events-none scale-110 world-3d">
               <div className="transform translate-z-[-100px] rotate-x-12">
                 <KnowledgeGraph width={1400} height={900} transparent={true} />
               </div>
            </div>
            
            {/* Welcome Overlay in 3D */}
            <div className="z-10 max-w-6xl mx-auto space-y-10 animate-in fade-in duration-1000 slide-in-from-bottom-10 flex flex-col items-center world-3d">
              
              {/* 3D Rotating Logo */}
              <div className="mb-8">
                 <Moving3DLogo />
              </div>

              <div className={`transform translate-z-[50px] inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-mono tracking-widest mb-4 shadow-lg backdrop-blur-sm glass-panel text-${roleColor}-400 border-${roleColor}-700`}>
                <span className="relative flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-${roleColor}-500 opacity-75`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 bg-${roleColor}-600 dark:bg-${roleColor}-400`}></span>
                </span>
                SYSTEM OPERATIONAL
              </div>
              
              <h1 className="transform translate-z-[100px] text-6xl md:text-9xl font-black tracking-tighter text-gray-900 dark:text-white text-3d drop-shadow-2xl">
                WELCOME BACK <br/>
                <span className={`text-transparent bg-clip-text bg-gradient-to-r from-${roleColor}-400 to-teal-300`}>
                   {userRole === UserRole.DOCTOR && `Dr. ${loginUser || 'Anjali'}`}
                   {userRole === UserRole.RESEARCHER && `Rsr. ${loginUser || 'Dev'}`}
                   {userRole === UserRole.ADMIN && `Admin ${loginUser || 'SysOp'}`}
                </span>
              </h1>
              
              {/* Floating Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 w-full perspective-1000">
                 <div onClick={() => setActiveTab(Tab.DASHBOARD)} className="glass-panel p-8 rounded-2xl cursor-pointer hover:bg-white/10 transition transform hover:translate-y-[-20px] hover:rotate-x-6 duration-500 group">
                    <Activity className={`w-12 h-12 text-${roleColor}-400 mb-4 group-hover:scale-110 transition`} />
                    <h3 className="text-2xl font-bold text-white mb-2">Dashboard</h3>
                    <p className="text-gray-400">Real-time analytics and system fusion metrics.</p>
                 </div>
                 
                 <div onClick={() => setActiveTab(Tab.GRAPH)} className="glass-panel p-8 rounded-2xl cursor-pointer hover:bg-white/10 transition transform hover:translate-y-[-20px] hover:rotate-x-6 duration-500 group delay-100">
                    <Database className="w-12 h-12 text-teal-400 mb-4 group-hover:scale-110 transition" />
                    <h3 className="text-2xl font-bold text-white mb-2">Knowledge Graph</h3>
                    <p className="text-gray-400">Interactive 3D visualization of medical entities.</p>
                 </div>

                 <div onClick={() => setActiveTab(Tab.PATIENTS)} className="glass-panel p-8 rounded-2xl cursor-pointer hover:bg-white/10 transition transform hover:translate-y-[-20px] hover:rotate-x-6 duration-500 group delay-200">
                    <Users className="w-12 h-12 text-orange-400 mb-4 group-hover:scale-110 transition" />
                    <h3 className="text-2xl font-bold text-white mb-2">Patients</h3>
                    <p className="text-gray-400">Manage records and secure tele-consultations.</p>
                 </div>
              </div>

              <div className="mt-12 transform translate-z-[60px]">
                <button 
                  onClick={() => setActiveTab(Tab.DASHBOARD)}
                  className={`group relative px-12 py-6 bg-white dark:bg-${roleColor}-600 text-black dark:text-white rounded-full hover:bg-gray-200 dark:hover:bg-${roleColor}-500 transition-all font-bold tracking-widest uppercase shadow-[0_0_40px_rgba(5,150,105,0.4)] hover:shadow-[0_0_60px_rgba(5,150,105,0.6)] flex items-center gap-3`}
                >
                  Enter Console <ArrowRight className="group-hover:translate-x-2 transition" />
                </button>
              </div>
            </div>
          </div>
        );

      case Tab.DASHBOARD:
        return (
          <div className="animate-in fade-in">
            <div className="flex justify-between items-center mb-6 px-6 pt-4">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white border-l-4 border-fusion-main pl-4">
                Mission Control
              </h2>
              {userRole !== 'ADMIN' && (
                <button 
                  onClick={handleAnalyzeTrends}
                  disabled={isAnalyzing}
                  className="flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border border-orange-500 dark:border-orange-500 rounded hover:bg-orange-200 dark:hover:bg-orange-900/40 transition disabled:opacity-50 font-bold"
                >
                  <Zap className="w-4 h-4" />
                  {isAnalyzing ? 'Scanning Global Data...' : 'Run AI Trend Detection'}
                </button>
              )}
            </div>
             {isAnalyzing ? (
                <div className="h-40 flex items-center justify-center bg-gray-100 dark:bg-black/30 border border-gray-200 dark:border-gray-800 rounded-xl mx-6 mb-6">
                   <Loader />
                </div>
             ) : trendAlert && (
               <div className="mx-6 mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-500 rounded-lg text-red-800 dark:text-red-100 flex items-start gap-3 animate-in slide-in-from-top-5">
                 <Shield className="w-6 h-6 shrink-0" />
                 <div>
                   <h4 className="font-bold">AI Anomaly Alert</h4>
                   <p>{trendAlert}</p>
                 </div>
               </div>
            )}
            <Dashboard role={userRole} userName={loginUser} />
          </div>
        );

      case Tab.GRAPH:
        return (
          <div className="h-[calc(100vh-100px)] p-4 animate-in fade-in flex flex-col">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 border-l-4 border-teal-500 dark:border-teal-400 pl-4">Visual Knowledge Graph</h2>
            <div className="flex-1 bg-white dark:bg-transparent rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800">
              <KnowledgeGraph height={700} />
            </div>
          </div>
        );

      case Tab.REMEDY:
        return (
          <div className="p-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in">
            <div className="space-y-6">
              <div className="bg-white dark:bg-dark-card p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-xl shadow-emerald-500/5">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Search className="text-emerald-600 dark:text-emerald-400" />
                  Smart Heritage Remedy Recommender
                </h2>
                <div className="flex gap-2">
                  <input 
                    type="text"
                    className="flex-1 bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 p-3 rounded text-gray-900 dark:text-white focus:border-emerald-500 outline-none transition-colors"
                    placeholder="e.g., Chronic Migraine, Type 2 Diabetes..."
                    value={symptomInput}
                    onChange={(e) => setSymptomInput(e.target.value)}
                  />
                  <button 
                    onClick={handleGetRemedies}
                    disabled={isLoadingRemedies}
                    className="px-6 py-3 bg-emerald-600 dark:bg-emerald-500 text-white dark:text-white font-bold rounded hover:bg-emerald-500 dark:hover:bg-emerald-400 transition disabled:opacity-50"
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>
            <div className="space-y-4 overflow-y-auto h-[calc(100vh-150px)] pr-2 custom-scrollbar">
               {isLoadingRemedies ? (
                 <div className="flex items-center justify-center h-64">
                   <Loader />
                 </div>
               ) : remedies.length === 0 ? (
                 <div className="flex flex-col items-center justify-center h-full text-gray-400 dark:text-gray-600 border-2 border-dashed border-gray-300 dark:border-gray-800 rounded-xl">
                    <Activity className="w-16 h-16 mb-4 opacity-20" />
                    <p>Awaiting Input...</p>
                 </div>
               ) : (
                 remedies.map((rec, idx) => (
                   <div key={idx} className="bg-white dark:bg-dark-card p-5 rounded-xl border-l-4 border-gray-300 dark:border-gray-700 hover:border-emerald-500 dark:hover:border-emerald-400 transition shadow-lg group">
                      <div className="flex justify-between items-start mb-2">
                         <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                          rec.system === 'Allopathic' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                          rec.system === 'Ayurveda' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200' :
                          'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                        }`}>
                          {rec.system}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{rec.remedy}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{rec.description}</p>
                   </div>
                 ))
               )}
            </div>
          </div>
        );
      
      case Tab.PATIENTS:
        return (
            <div className="p-6 animate-in fade-in">
                 <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 border-l-4 border-fusion-main pl-4">Patient Collaborative Workspace</h2>
                 
                 <div className="bg-white dark:bg-dark-card rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-xl">
                    <table className="w-full text-left text-gray-600 dark:text-gray-400">
                        <thead className="bg-gray-100 dark:bg-black text-gray-800 dark:text-gray-200 uppercase text-xs font-bold">
                            <tr>
                                <th className="p-4">Patient ID</th>
                                <th className="p-4">Name</th>
                                <th className="p-4">Diagnosis</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                            <tr className="hover:bg-gray-50 dark:hover:bg-white/5 transition">
                                <td className="p-4 font-mono text-fusion-main">#P-9021</td>
                                <td className="p-4 font-bold text-gray-900 dark:text-white">Rahul Sharma</td>
                                <td className="p-4">Arthritis</td>
                                <td className="p-4"><span className="bg-yellow-100 dark:bg-yellow-900/50 text-yellow-600 dark:text-yellow-500 px-2 py-1 rounded text-xs">Monitoring</span></td>
                                <td className="p-4 flex gap-2">
                                    <button className="p-2 hover:bg-gray-200 dark:hover:bg-white/10 rounded" title="View Details"><User className="w-4 h-4" /></button>
                                    <button 
                                      className="p-2 hover:bg-gray-200 dark:hover:bg-white/10 rounded text-emerald-600 dark:text-emerald-400" 
                                      title="Generate QR"
                                      onClick={() => setShowQR(true)}
                                    >
                                      <QrCode className="w-4 h-4" />
                                    </button>
                                    <button className="p-2 hover:bg-gray-200 dark:hover:bg-white/10 rounded text-blue-500" title="Download Report"><Download className="w-4 h-4" /></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                 </div>
                  {/* QR Modal */}
                 {showQR && (
                   <div className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-center justify-center p-4" onClick={() => setShowQR(false)}>
                      <div className="bg-white dark:bg-dark-card border border-emerald-500 dark:border-emerald-400 p-8 rounded-xl max-w-sm w-full text-center relative animate-in zoom-in-95 shadow-2xl" onClick={e => e.stopPropagation()}>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Patient Secure Profile</h3>
                          <div className="bg-gray-100 p-4 rounded-lg inline-block mb-4">
                             <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Samhita-Patient-9021`} alt="QR" />
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Scan to access anonymized medical history.</p>
                          <button onClick={() => setShowQR(false)} className="w-full py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 rounded text-gray-900 dark:text-white transition">Close</button>
                      </div>
                   </div>
                 )}
            </div>
        );
      
      case Tab.DIET:
        return <DietPortal role="DOCTOR" userName={loginUser} />;
    }
  };

  // Sidebar Navigation Items based on Role
  const getNavItems = () => {
    const common = [
        { tab: Tab.HOME, icon: Globe, label: 'Global View' },
        { tab: Tab.DASHBOARD, icon: Layout, label: 'Dashboard' },
    ];

    if (userRole === UserRole.DOCTOR) {
        return [...common, 
            { tab: Tab.GRAPH, icon: Activity, label: 'Knowledge Graph' },
            { tab: Tab.REMEDY, icon: Zap, label: 'Smart Remedies' },
            { tab: Tab.PATIENTS, icon: Database, label: 'Patient Records' },
            { tab: Tab.DIET, icon: MessagesSquare, label: 'Diet & Chat' },
        ];
    }

    if (userRole === UserRole.RESEARCHER) {
        return [...common,
            { tab: Tab.GRAPH, icon: Activity, label: 'Graph Analysis' },
            { tab: Tab.REMEDY, icon: Zap, label: 'Efficacy Search' },
        ];
    }

    if (userRole === UserRole.ADMIN) {
        return [...common,
            { tab: Tab.GRAPH, icon: Server, label: 'Node Status' },
            { tab: Tab.PATIENTS, icon: Users, label: 'User Management' },
        ];
    }

    return common;
  };

  return (
    <div className="flex min-h-screen bg-light-bg dark:bg-dark-bg font-sans text-gray-900 dark:text-gray-200 selection:bg-emerald-200 dark:selection:bg-emerald-900 selection:text-black transition-colors duration-500">
      <ClinicoxChat />
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 bg-white/90 dark:bg-black/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-800 flex flex-col sticky top-0 h-screen z-40 shadow-2xl`}>
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && (
            <div className="flex items-center gap-2">
                <SamhitaLogo className={`text-${roleColor}-500 dark:text-${roleColor}-400 w-10 h-10`} />
                <div className="flex flex-col">
                    <span className={`font-bold text-xl tracking-tight text-${roleColor}-700 dark:text-${roleColor}-400 drop-shadow-sm`}>SAMHITA</span>
                    {/* Added RoleBadge here for Sidebar (Non-Patient Roles) */}
                    <RoleBadge text={userRole || 'USER'} />
                </div>
            </div>
          )}
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded text-gray-500 dark:text-gray-400 transition">
             {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        
        <nav className="flex-1 mt-4 px-3 space-y-2">
          {getNavItems().map(item => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                activeTab === item.tab 
                  ? `bg-${roleColor}-50 dark:bg-${roleColor}-900/20 text-${roleColor}-700 dark:text-${roleColor}-400 shadow-sm dark:shadow-[0_0_10px_rgba(5,150,105,0.2)] border-r-4 border-${roleColor}-600 dark:border-${roleColor}-400` 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <item.icon size={20} className={`${activeTab === item.tab ? 'animate-pulse' : 'group-hover:text-gray-900 dark:group-hover:text-white'}`} />
              {isSidebarOpen && <span className="font-medium tracking-wide">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-black/40">
            <div className="flex flex-col gap-3">
                <div className="flex justify-center">
                    <ThemeSwitch isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
                </div>
                <div className={`flex items-center gap-3 ${!isSidebarOpen && 'justify-center'}`}>
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-tr from-${roleColor}-500 to-teal-500 flex items-center justify-center font-bold text-white text-xs shadow-lg`}>
                        {userRole?.charAt(0)}
                    </div>
                    {isSidebarOpen && (
                        <div className="flex-1">
                            <p className="text-sm font-bold text-gray-900 dark:text-white">{loginUser || 'User'}</p>
                            <button onClick={handleLogout} className="text-[10px] text-gray-500 dark:text-gray-400 hover:text-red-500 transition">Log Out</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden relative">
         {/* Background Elements */}
         <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
             <div className={`absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-${roleColor}-300/10 dark:bg-${roleColor}-900/10 rounded-full blur-[120px] animate-pulse-glow`}></div>
             <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-teal-300/10 dark:bg-teal-900/10 rounded-full blur-[120px] animate-pulse-glow" style={{animationDelay: '2s'}}></div>
             {/* Grid Overlay */}
             <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
         </div>

        {renderContent()}
      </main>
    </div>
  );
};

export default App;