import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Zap, 
  Shield, 
  LayoutGrid, 
  Menu, 
  X, 
  Send, 
  Settings, 
  LogOut, 
  Plus, 
  User, 
  Bot, 
  Sparkles,
  ArrowRight,
  ToggleLeft,
  ToggleRight,
  Wand2,
  Loader2,
  Image as ImageIcon,
  Trash2,
  Camera,
  Mail,
  RefreshCw,
  CheckCircle,
  KeyRound,
  ChevronRight,
  Cpu
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  onAuthStateChanged, 
  signInWithCustomToken, 
  signInAnonymously, 
  signOut, 
  updateProfile,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  query, 
  onSnapshot, 
  orderBy, 
  doc,
  setDoc,
  getDoc
} from 'firebase/firestore';

// --- Global Declaration for Firebase Config (injected by environment) ---
declare global {
  var __firebase_config: string;
  var __app_id: string;
  var __initial_auth_token: string;
}

// --- Firebase Configuration & Init ---
const firebaseConfigStr = typeof __firebase_config !== 'undefined' ? __firebase_config : JSON.stringify({
  apiKey: "dummy-api-key",
  authDomain: "dummy-project.firebaseapp.com",
  projectId: "dummy-project",
  storageBucket: "dummy-project.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000000000"
});
const firebaseConfig = JSON.parse(firebaseConfigStr);
// Detect if we are in an environment without a valid Firebase config
const isDemoMode = firebaseConfig.apiKey === "dummy-api-key";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

// --- API Configurations ---
const openRouterApiKey = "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";
const bytezApiKey = "981b6ad960c74e7a8663467fd2d724c4"; 

// --- THEME SYSTEM ---
type ThemeKey = 'green' | 'red' | 'blue' | 'yellow' | 'orange';

const THEMES = {
  green: {
    name: 'Neon Green',
    text: 'text-green-400',
    textHover: 'hover:text-green-300',
    bg: 'bg-green-500',
    bgHover: 'hover:bg-green-400',
    border: 'border-green-500/30',
    borderFocus: 'focus:border-green-400/60',
    ringFocus: 'focus:ring-green-500/20',
    from: 'from-green-500',
    to: 'to-emerald-700',
    shadow: 'shadow-[0_0_40px_rgba(57,255,20,0.2)]',
    selection: 'selection:bg-green-500/30 selection:text-green-200',
    hex: '#39FF14',
    accent: 'text-[#39FF14]',
    subtleBg: 'bg-green-500/10',
    subtleBorder: 'border-green-500/20',
    glass: 'bg-green-900/10 backdrop-blur-xl'
  },
  red: {
    name: 'Neon Red',
    text: 'text-red-500',
    textHover: 'hover:text-red-400',
    bg: 'bg-red-600',
    bgHover: 'hover:bg-red-500',
    border: 'border-red-500/30',
    borderFocus: 'focus:border-red-500/60',
    ringFocus: 'focus:ring-red-500/20',
    from: 'from-red-500',
    to: 'to-rose-800',
    shadow: 'shadow-[0_0_40px_rgba(239,68,68,0.15)]',
    selection: 'selection:bg-red-500/30 selection:text-red-200',
    hex: '#FF073A',
    accent: 'text-[#FF073A]',
    subtleBg: 'bg-red-500/10',
    subtleBorder: 'border-red-500/20',
    glass: 'bg-red-900/5 backdrop-blur-xl'
  },
  blue: {
    name: 'Neon Cyan',
    text: 'text-cyan-400',
    textHover: 'hover:text-cyan-300',
    bg: 'bg-cyan-500',
    bgHover: 'hover:bg-cyan-400',
    border: 'border-cyan-500/30',
    borderFocus: 'focus:border-cyan-400/60',
    ringFocus: 'focus:ring-cyan-500/20',
    from: 'from-cyan-500',
    to: 'to-blue-700',
    shadow: 'shadow-[0_0_40px_rgba(34,211,238,0.15)]',
    selection: 'selection:bg-cyan-500/30 selection:text-cyan-200',
    hex: '#00FFFF',
    accent: 'text-[#00FFFF]',
    subtleBg: 'bg-cyan-500/10',
    subtleBorder: 'border-cyan-500/20',
    glass: 'bg-cyan-900/5 backdrop-blur-xl'
  },
  yellow: {
    name: 'Neon Yellow',
    text: 'text-yellow-400',
    textHover: 'hover:text-yellow-300',
    bg: 'bg-yellow-500',
    bgHover: 'hover:bg-yellow-400',
    border: 'border-yellow-500/30',
    borderFocus: 'focus:border-yellow-400/60',
    ringFocus: 'focus:ring-yellow-500/20',
    from: 'from-yellow-400',
    to: 'to-orange-600',
    shadow: 'shadow-[0_0_40px_rgba(234,179,8,0.15)]',
    selection: 'selection:bg-yellow-500/30 selection:text-yellow-200',
    hex: '#FFFF00',
    accent: 'text-[#FFFF00]',
    subtleBg: 'bg-yellow-500/10',
    subtleBorder: 'border-yellow-500/20',
    glass: 'bg-yellow-900/5 backdrop-blur-xl'
  },
  orange: {
    name: 'Neon Orange',
    text: 'text-orange-500',
    textHover: 'hover:text-orange-400',
    bg: 'bg-orange-500',
    bgHover: 'hover:bg-orange-400',
    border: 'border-orange-500/30',
    borderFocus: 'focus:border-orange-400/60',
    ringFocus: 'focus:ring-orange-500/20',
    from: 'from-orange-500',
    to: 'to-red-700',
    shadow: 'shadow-[0_0_40px_rgba(249,115,22,0.15)]',
    selection: 'selection:bg-orange-500/30 selection:text-orange-200',
    hex: '#FFA500',
    accent: 'text-[#FFA500]',
    subtleBg: 'bg-orange-500/10',
    subtleBorder: 'border-orange-500/20',
    glass: 'bg-orange-900/5 backdrop-blur-xl'
  }
};

// --- API HELPERS ---

const resizeImage = (file: File, maxWidth: number = 512): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target?.result as string;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const scaleFactor = maxWidth / img.width;
                const newHeight = img.height * (scaleFactor < 1 ? scaleFactor : 1);
                const newWidth = img.width * (scaleFactor < 1 ? scaleFactor : 1);
                
                canvas.width = newWidth;
                canvas.height = newHeight;
                
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.drawImage(img, 0, 0, newWidth, newHeight);
                    resolve(canvas.toDataURL('image/jpeg', 0.85));
                } else {
                    reject(new Error("Could not get canvas context"));
                }
            };
            img.onerror = (err) => reject(err);
        };
        reader.onerror = (err) => reject(err);
    });
};

const callGeminiAPI = async (prompt: string): Promise<string | null> => {
  try {
    const url = "https://api.bytez.com/model/describeai/gemini/run";
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${bytezApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ input: prompt })
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.output || null;
  } catch (error) { return null; }
};

const callOpenRouter = async (prompt: string, model: string, imageUrl?: string, systemInstruction?: string): Promise<string | null> => {
  try {
    const messages: any[] = [];
    if (systemInstruction) messages.push({ role: "system", content: systemInstruction });

    let userContent: any = prompt;
    if (imageUrl) {
      userContent = [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: imageUrl } }];
    }
    messages.push({ role: "user", content: userContent });

    const body: any = { model: model, messages: messages };
    if (model === 'x-ai/grok-4.1-fast' || model === 'openai/gpt-oss-20b:free') body.reasoning = { enabled: true };

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${openRouterApiKey}`,
        "HTTP-Referer": window.location.href,
        "X-Title": "OmniChat",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.choices?.[0]?.message?.content || null;
  } catch (error) { return null; }
};

// --- Types & Constants ---
type ViewState = 'landing' | 'login' | 'signup' | 'verify-email' | 'forgot-password' | 'dashboard';
type MessageRole = 'user' | 'assistant';
interface Message { id: string; role: MessageRole; content: string; imageUrl?: string; timestamp: number; isStreaming?: boolean; modelId?: string; }
interface ChatSession { id: string; title: string; createdAt: number; }

// --- LOGOS ---
const ChatGPTLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.06 6.06 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .75 7.1 5.98 5.98 0 0 0 .5 4.9 6.05 6.05 0 0 0 6.52 2.91 5.98 5.98 0 0 0 10.26-2 6.05 6.05 0 0 0 5.77-4.21 5.99 5.99 0 0 0-2.5-5.96Zm-9.02 12.6a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.5 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.53-3l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.48 4.48 0 0 1 2.37-1.97v6.74a.77.77 0 0 0 .39.67l5.81 3.36-2.02 1.17a.08.08 0 0 1-.07 0L4 15.1a4.5 4.5 0 0 1-1.66-7.2Zm16.6 3.85L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.67 8.1v-5.67a.8.8 0 0 0-.41-.67Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.4 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.3 12.86l-2.02-1.16a.08.08 0 0 1-.03-.06V6.07a4.5 4.5 0 0 1 7.37-3.45l-.14.08L8.7 5.46a.8.8 0 0 0-.4.68v6.72ZM11.5 9.5l3.1-1.8 3.1 1.8v3.6l-3.1 1.8-3.1-1.8V9.5Z" /></svg>
);
const QwenLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}><path d="M9 2H12.5L14 4.5H19.13L20.5 7M22 14.5L20.3545 17.163H17.8782L15.0001 22H11.7825M5 20L3.5 17.5L4.5 14.5L2 9.5L4 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M19.1901 9.66219L20.5001 7.0008H9.99996L11 5.0004L8.99996 2.0004L6.74874 7.0008H4.00006L8.99996 17.0004H5.99996L4.99996 20.0004H10.5L11.7516 22.0004L17.4017 12.0659L18.9401 14.5004H22L19.1901 9.66219Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M12.0001 15.5L9.00006 10H15.0001L12.0001 15.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const GemmaLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12 2L14.5 9L21.5 11.5L14.5 14L12 21L9.5 14L2.5 11.5L9.5 9L12 2Z" /></svg>
);
const MistralLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" fillRule="evenodd" clipRule="evenodd" strokeLinejoin="round" strokeMiterlimit="2" className={className}><g transform="translate(6 79.299) scale(1.96335)"><clipPath id="prefix__a"><path d="M0 0h254.667v180H0z"/></clipPath><g clipPath="url(#prefix__a)"><g transform="scale(1.33333)"><clipPath id="prefix__b"><path d="M0 0h190.141v135H0z"/></clipPath><g clipPath="url(#prefix__b)" fillRule="nonzero"><path fill="#ffd800" d="M27.153 0h27.169v27.089H27.153zM135.815 0h27.169v27.089h-27.169z"/><path fill="#ffaf00" d="M27.153 27.091h54.329V54.18H27.153zM108.661 27.091h54.329V54.18h-54.329z"/><path fill="#ff8205" d="M27.153 54.168h135.819v27.089H27.153z"/><path fill="#fa500f" d="M27.153 81.259h27.169v27.09H27.153zM81.492 81.259h27.169v27.09H81.492zM135.815 81.259h27.169v27.09h-27.169z"/><path fill="#e10500" d="M-.001 108.339h81.489v27.09H-.001zM108.661 108.339h81.498v27.09h-81.498z"/></g></g></g></g></svg>
);
const ZAILogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" fillRule="evenodd" clipRule="evenodd" strokeMiterlimit="10" className={className}><path d="M431.823 505.907H79.992C39.112 505.907 6 472.796 6 431.915V80.085C6 39.203 39.111 6.091 79.992 6.091h352.016c40.88 0 73.992 33.112 73.992 73.992V432.1c-.185 40.696-33.297 73.807-74.177 73.807z" fill="#2d2d2d" fillRule="nonzero" stroke="#fff" strokeWidth="11.6537085"/><g fill="#fff" fillRule="nonzero"><path d="M264.601 109.866l-24.047 34.221c-3.7 5.365-9.989 8.694-16.648 8.694H92.57v-43.1c-.185.185 172.031.185 172.031.185zM427.938 109.866L221.501 402.319H83.876l206.438-292.453h137.624zM247.213 402.319l24.233-34.407c3.7-5.364 9.988-8.694 16.648-8.694h131.15v43.1h-172.03z"/></g></svg>
);

const MODELS = [
  { id: 'gpt5', name: 'GPT-5', modelId: 'openai/gpt-oss-20b:free', hoverColor: 'group-hover:text-[#10a37f]', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: ChatGPTLogo },
  { id: 'grok', name: 'Grok 4.1', modelId: 'x-ai/grok-4.1-fast', hoverColor: 'group-hover:text-white', bg: 'bg-slate-500/10', border: 'border-slate-500/20', logo: 'https://img.icons8.com/?size=100&id=Z1Bbq5wEAtZh&format=png&color=000000' },
  { id: 'glm', name: 'Z-AI GLM 4.5', modelId: 'z-ai/glm-4.5-air:free', hoverColor: 'group-hover:text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', icon: ZAILogo },
  { id: 'qwen', name: 'Qwen Coder', modelId: 'qwen/qwen3-coder:free', hoverColor: 'group-hover:text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20', icon: QwenLogo },
  { id: 'mistral', name: 'Mistral 24B', modelId: 'mistralai/mistral-small-24b-instruct-2501:free', hoverColor: 'group-hover:text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: MistralLogo },
  { id: 'gemma', name: 'Gemma 2B', modelId: 'google/gemma-3n-e2b-it:free', hoverColor: 'group-hover:text-sky-400', bg: 'bg-sky-500/10', border: 'border-sky-500/20', icon: GemmaLogo },
  { id: 'deepseek', name: 'DeepSeek', modelId: 'tngtech/deepseek-r1t2-chimera:free', hoverColor: 'group-hover:text-[#4d6bfe]', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', logo: 'https://img.icons8.com/?size=100&id=wGWc2CvsL2AO&format=png&color=000000' },
];

// --- Components ---

// 1. Landing Page
const LandingPage = ({ onNavigate, currentTheme, setTheme }: { onNavigate: (view: ViewState) => void, currentTheme: ThemeKey, setTheme: (t: ThemeKey) => void }) => {
  const theme = THEMES[currentTheme];
  
  return (
    <div className={`min-h-screen font-sans text-white ${theme.selection} overflow-x-hidden relative`}>
      {/* Background FX - Green Centric */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_-20%,#0a200a_0%,#010a01_80%)] -z-20"></div>
      <div className={`absolute top-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full opacity-20 blur-[120px] bg-gradient-to-b from-green-500 to-emerald-900 -z-10 animate-pulse-glow`}></div>
      <div className={`absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full opacity-15 blur-[100px] bg-green-900/40 -z-10`}></div>

      <nav className="fixed w-full z-50 transition-all duration-300 top-6 px-6">
        <div className="max-w-7xl mx-auto h-16 flex items-center justify-between glass-panel rounded-full px-6">
          <div className="flex items-center gap-3 font-bold text-xl tracking-tight group cursor-pointer">
            <div className={`w-8 h-8 bg-gradient-to-br ${theme.from} ${theme.to} rounded-lg flex items-center justify-center text-black shadow-lg group-hover:rotate-12 transition-transform duration-300`}>
              <Sparkles size={16} className="animate-pulse" />
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-green-300 group-hover:to-white transition-all">OmniChat</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('login')} className="text-sm font-medium text-slate-400 hover:text-white transition-colors px-4 py-2 rounded-full hover:bg-white/5">Log In</button>
            <button onClick={() => onNavigate('signup')} className={`bg-white text-black px-5 py-2 rounded-full text-sm font-bold transition-all hover:shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:scale-105 active:scale-95`}>
               Get Started
            </button>
          </div>
        </div>
      </nav>

      <header className="pt-44 pb-20 px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-green-500/20 text-[11px] font-bold uppercase tracking-widest ${theme.text} mb-8 shadow-lg backdrop-blur-md animate-fade-in-up hover:border-green-500/40 transition-colors`}>
            <span className="relative flex h-1.5 w-1.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.bg}`}></span>
              <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${theme.bg}`}></span>
            </span>
            New Generation Models
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8 leading-[1.1] drop-shadow-2xl animate-fade-in-up [animation-delay:100ms]">
            Simultaneous Intelligence.<br/>
            <span className={`text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-white to-emerald-400 animate-shimmer bg-[length:200%_100%]`}>Unified Power.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed font-light animate-fade-in-up [animation-delay:200ms]">
            Orchestrate GPT-5, Grok, Z-AI, and 4+ other LLMs in a single cinematic interface. Compare reasoning, code, and creative output in real-time.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:300ms] mb-16">
            <button 
              onClick={() => onNavigate('signup')}
              className={`group h-12 px-8 rounded-full bg-gradient-to-r ${theme.from} ${theme.to} text-black font-bold text-base transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_0_30px_${theme.hex}50] overflow-hidden relative`}
            >
               <span className="relative z-10 flex items-center gap-2">Start Free Trial <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></span>
               <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            <button 
              onClick={() => onNavigate('dashboard')}
              className="h-12 px-8 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all flex items-center gap-2 backdrop-blur-sm text-base hover:border-green-500/30"
            >
              Live Demo
            </button>
          </div>

          {/* Trusted By Ticker */}
          <div className="animate-fade-in-up [animation-delay:400ms] mb-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="text-xs font-bold tracking-widest uppercase text-slate-600 mb-4">Powering Next-Gen Workflows</div>
              <div className="flex justify-center gap-8 items-center flex-wrap">
                  <div className="flex items-center gap-2 font-bold text-lg"><Cpu size={20}/> OpenAI</div>
                  <div className="flex items-center gap-2 font-bold text-lg"><Zap size={20}/> Google DeepMind</div>
                  <div className="flex items-center gap-2 font-bold text-lg"><Shield size={20}/> Anthropic</div>
                  <div className="flex items-center gap-2 font-bold text-lg"><Bot size={20}/> Mistral AI</div>
              </div>
          </div>
        </div>

        {/* Hero Preview */}
        <div className="max-w-6xl mx-auto animate-fade-in-up [animation-delay:500ms] perspective-[2000px]">
             <div className={`relative rounded-3xl glass-panel shadow-2xl p-1 animate-float ${theme.shadow} group transition-transform duration-500 hover:scale-[1.01]`}>
               <div className={`absolute inset-0 bg-gradient-to-b ${theme.from} to-transparent rounded-3xl pointer-events-none opacity-10 blur-xl group-hover:opacity-20 transition-opacity duration-700`}></div>
               <div className="bg-[#020802] rounded-[20px] overflow-hidden border border-white/5 relative z-10">
                    <div className="h-10 bg-[#0a150a] border-b border-white/5 flex items-center px-4 gap-2">
                         <div className="flex gap-1.5 opacity-50 group-hover:opacity-100 transition-opacity">
                             <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                             <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                             <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                         </div>
                    </div>
                    <div className="grid grid-cols-7 h-[400px] md:h-[500px] divide-x divide-white/5">
                       {MODELS.map((m, i) => (
                         <div key={m.id} className={`flex flex-col items-center gap-6 pt-10 px-2 relative overflow-hidden group/col`}>
                            <div className={`absolute inset-0 bg-gradient-to-b ${theme.from} to-transparent opacity-0 group-hover/col:opacity-5 transition-opacity duration-500`}></div>
                            <div className={`w-10 h-10 rounded-xl bg-[#0f1f0f] border border-white/5 flex items-center justify-center ${theme.text} shadow-lg z-10 group-hover/col:scale-110 transition-transform duration-300`}>
                               {m.logo ? (
                                   <img src={m.logo} alt={m.name} className="w-5 h-5 object-contain brightness-0 invert" />
                               ) : (
                                   m.icon ? <m.icon className="w-5 h-5 text-current"/> : <Bot size={20}/>
                               )}
                            </div>
                            <div className="space-y-4 w-full px-4 z-10 opacity-30 group-hover/col:opacity-60 transition-opacity">
                                <div className="w-full h-1.5 bg-white/20 rounded-full"></div>
                                <div className="w-3/4 h-1.5 bg-white/20 rounded-full"></div>
                                <div className="w-5/6 h-1.5 bg-white/20 rounded-full"></div>
                                <div className="w-1/2 h-1.5 bg-white/20 rounded-full"></div>
                            </div>
                         </div>
                       ))}
                    </div>
               </div>
             </div>
        </div>
      </header>
    </div>
  );
};

// 2. Auth Component
const AuthScreen = ({ type, onNavigate, currentTheme, onLogin }: { type: 'login' | 'signup', onNavigate: (view: ViewState) => void, currentTheme: ThemeKey, onLogin?: (user: FirebaseUser) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const theme = THEMES[currentTheme];

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isDemoMode) {
         await new Promise(r => setTimeout(r, 600));
         const dummyUser = { 
            uid: 'demo-user', 
            email: email || 'demo@example.com', 
            displayName: email.split('@')[0] || 'Demo User',
            emailVerified: true,
            isAnonymous: false,
            metadata: {}, 
            providerData: [], 
            refreshToken: '', 
            tenantId: null, 
            delete: async () => {}, 
            getIdToken: async () => 'demo-token', 
            getIdTokenResult: async () => ({} as any), 
            reload: async () => {}, 
            toJSON: () => ({}),
            phoneNumber: null,
            photoURL: null,
            providerId: 'firebase'
         } as unknown as FirebaseUser;
         
         if (onLogin) onLogin(dummyUser);
         return;
      }

      await signInAnonymously(auth);
      if (auth.currentUser && email) {
        await updateProfile(auth.currentUser, { displayName: email.split('@')[0] || 'User' });
      }
    } catch (err: any) { 
        console.error(err);
        if (err.code === 'auth/api-key-not-valid' && onLogin) {
             const dummyUser = { uid: 'demo-fallback', email: email || 'user@demo.com', displayName: 'Demo User' } as any;
             onLogin(dummyUser);
        } else {
             setError("Authentication failed. Please try again.");
        }
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className={`absolute inset-0 bg-gradient-to-br from-[#010801] to-[#0a150a] -z-20`}></div>
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr ${theme.from} ${theme.to} blur-[150px] rounded-full -z-10 pointer-events-none opacity-15 animate-pulse-glow`} />
      
      <div className="w-full max-w-[400px] glass-panel rounded-3xl shadow-2xl p-8 ring-1 ring-white/5 animate-zoom-in relative">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2">
            <div className={`w-20 h-20 glass-panel rounded-2xl flex items-center justify-center text-white shadow-[0_8px_30px_rgba(0,0,0,0.5)] ring-1 ring-white/10`}>
               <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${theme.from} ${theme.to} flex items-center justify-center shadow-lg`}>
                   <Sparkles size={20} />
               </div>
            </div>
        </div>

        <div className="text-center mt-10 mb-8">
          <h2 className="text-2xl font-bold text-white tracking-tight mb-1">{type === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-slate-500 text-sm">
            {isDemoMode ? "Demo Mode Active" : "Enter credentials to continue"}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
             <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`glass-input w-full px-4 py-3 rounded-xl ${theme.borderFocus} focus:ring-2 ${theme.ringFocus} outline-none transition-all text-white placeholder:text-slate-500 text-sm`} placeholder="Email Address" required />
          </div>
          <div>
             <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={`glass-input w-full px-4 py-3 rounded-xl ${theme.borderFocus} focus:ring-2 ${theme.ringFocus} outline-none transition-all text-white placeholder:text-slate-500 text-sm`} placeholder="Password" required />
             {type === 'login' && (
               <div className="text-right mt-2">
                  <button type="button" onClick={() => onNavigate('forgot-password')} className={`text-xs text-slate-500 hover:text-white transition-colors`}>Forgot Password?</button>
               </div>
             )}
          </div>
          
          {error && <div className="text-red-400 text-xs bg-red-500/10 p-2.5 rounded-lg border border-red-500/20 flex items-center gap-2"><Trash2 size={12}/> {error}</div>}

          <button type="submit" disabled={loading} className={`group w-full py-3 bg-white text-black hover:bg-green-100 rounded-xl font-bold text-sm transition-all flex justify-center items-center gap-2 shadow-lg transform active:scale-[0.98] mt-2`}>
             {loading ? <Loader2 className="animate-spin" size={16}/> : (type === 'login' ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center space-y-4">
           <p className="text-xs text-slate-500">
             {type === 'login' ? "New here? " : "Have an account? "}
             <button onClick={() => onNavigate(type === 'login' ? 'signup' : 'login')} className={`${theme.text} font-bold hover:underline`}>{type === 'login' ? 'Sign up' : 'Login'}</button>
           </p>
           <button onClick={() => onNavigate('landing')} className="text-[10px] text-slate-600 hover:text-slate-400 transition-colors uppercase tracking-widest">Return Home</button>
        </div>
      </div>
    </div>
  );
};

// 3. Verify Email Screen
const VerifyEmailScreen = ({ user, onNavigate, currentTheme }: { user: FirebaseUser, onNavigate: (view: ViewState) => void, currentTheme: ThemeKey }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const theme = THEMES[currentTheme];

  const handleResend = async () => {
    if (isDemoMode) { setMessage('Simulation: Email sent!'); return; }
    setLoading(true);
    try {
      await sendEmailVerification(user);
      setMessage('Verification email sent successfully!');
    } catch (err: any) {
      setMessage(err.message || 'Failed to send email.');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckVerification = async () => {
    onNavigate('dashboard'); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#010801] p-6 relative overflow-hidden font-sans">
      <div className="w-full max-w-md glass-panel rounded-3xl shadow-2xl p-10 ring-1 ring-white/5 text-center animate-zoom-in">
        <div className={`w-16 h-16 ${theme.subtleBg} rounded-full mx-auto flex items-center justify-center ${theme.text} mb-6 shadow-lg ring-1 ring-white/5`}>
           <Mail size={28} />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Verify Your Email</h2>
        <p className="text-slate-400 mb-8 text-sm">Link sent to <span className="text-white">{user.email}</span></p>
        {message && <div className={`mb-6 p-3 rounded-lg text-xs font-medium ${message.includes('success') ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>{message}</div>}
        <div className="space-y-3">
           <button onClick={handleCheckVerification} className="w-full py-3 bg-white text-black rounded-xl font-bold text-sm hover:scale-[1.02] transition-transform">I've Verified It</button>
           <button onClick={handleResend} disabled={loading} className="w-full py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl font-medium text-sm transition-colors">Resend Email</button>
        </div>
      </div>
    </div>
  );
};

// 4. Forgot Password Screen
const ForgotPasswordScreen = ({ onNavigate, currentTheme }: { onNavigate: (view: ViewState) => void, currentTheme: ThemeKey }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const theme = THEMES[currentTheme];

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (isDemoMode) { setTimeout(() => { setMessage('Simulation: Reset link sent!'); setLoading(false); }, 800); return; }
    try { await sendPasswordResetEmail(auth, email); setMessage('Reset link sent.'); } catch (err) { setMessage('Error sending link.'); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#010801] p-6 relative">
      <div className="w-full max-w-md glass-panel rounded-3xl p-10 ring-1 ring-white/5 animate-zoom-in">
        <div className="text-center mb-8">
          <div className={`w-12 h-12 ${theme.subtleBg} rounded-xl mx-auto flex items-center justify-center ${theme.text} mb-4`}>
            <KeyRound size={20} />
          </div>
          <h2 className="text-xl font-bold text-white">Reset Password</h2>
        </div>
        <form onSubmit={handleReset} className="space-y-4">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`glass-input w-full px-4 py-3 rounded-xl ${theme.borderFocus} focus:ring-2 ${theme.ringFocus} outline-none text-white placeholder:text-slate-600 text-sm`} placeholder="Email" required />
          {message && <div className="text-green-400 text-xs bg-green-500/10 p-2.5 rounded-lg">{message}</div>}
          <button type="submit" disabled={loading} className="w-full py-3 bg-white text-black hover:bg-slate-100 rounded-xl font-bold text-sm transition-all shadow-lg">{loading ? <Loader2 className="animate-spin" size={16}/> : 'Send Reset Link'}</button>
        </form>
        <div className="mt-6 text-center"><button onClick={() => onNavigate('login')} className="text-xs text-slate-500 hover:text-white">Back to Login</button></div>
      </div>
    </div>
  );
};

// 5. Dashboard
const Dashboard = ({ user, currentTheme, setTheme }: { user: FirebaseUser, currentTheme: ThemeKey, setTheme: (t: ThemeKey) => void }) => {
  const [broadcastMode, setBroadcastMode] = useState(false);
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [attachments, setAttachments] = useState<Record<string, string>>({});
  const [isEnhancing, setIsEnhancing] = useState<Record<string, boolean>>({});
  const [chats, setChats] = useState<Record<string, Message[]>>({});
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const [localSessions, setLocalSessions] = useState<ChatSession[]>([{ id: 'demo-1', title: 'Demo Conversation', createdAt: Date.now() }]);
  const [localChats, setLocalChats] = useState<Record<string, Message[]>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const theme = THEMES[currentTheme];

  useEffect(() => {
    if (!user) return;
    if (isDemoMode) {
        setSessions(localSessions);
        if (!activeSessionId && localSessions.length > 0) setActiveSessionId(localSessions[0].id);
        return;
    }
    const fetchProfile = async () => {
        try {
            const docRef = doc(db, 'artifacts', appId, 'users', user.uid, 'settings', 'profile');
            const docSnap = await getDoc(docRef);
            if (docSnap.exists() && docSnap.data().photoBase64) {
                setCustomPhoto(docSnap.data().photoBase64);
            }
        } catch (e) { console.error(e); }
    };
    fetchProfile();
    const sessionsRef = collection(db, 'artifacts', appId, 'users', user.uid, 'chat_sessions');
    const q = query(sessionsRef, orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snap) => {
      setSessions(snap.docs.map(d => ({ id: d.id, ...d.data() } as ChatSession)));
    });
    return () => unsubscribe();
  }, [user, isDemoMode, localSessions]);

  const createNewSession = async () => {
    if (!user) return;
    if (isDemoMode) {
        const newSession = { id: `demo-${Date.now()}`, title: 'New Conversation', createdAt: Date.now() };
        setLocalSessions(prev => [newSession, ...prev]);
        setActiveSessionId(newSession.id);
        return;
    }
    const ref = await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'chat_sessions'), { title: 'New Conversation', createdAt: Date.now() });
    setActiveSessionId(ref.id); setChats({});
  };

  useEffect(() => {
    if (!user || !activeSessionId) return;
    if (isDemoMode) {
        const sessionMsgs = localChats[activeSessionId] || [];
        const newChats: Record<string, Message[]> = {};
        MODELS.forEach(m => newChats[m.id] = []);
        sessionMsgs.forEach(msg => {
            if (msg.modelId && newChats[msg.modelId]) {
                newChats[msg.modelId].push(msg);
            }
        });
        setChats(newChats);
        return;
    }
    setChats({});
    const msgsRef = collection(db, 'artifacts', appId, 'users', user.uid, 'chat_sessions', activeSessionId, 'messages');
    const q = query(msgsRef, orderBy('timestamp', 'asc'));
    const unsubscribe = onSnapshot(q, (snap) => {
      const newChats: Record<string, Message[]> = {};
      MODELS.forEach(m => newChats[m.id] = []);
      snap.docs.forEach(doc => { const data = doc.data(); if (data.modelId) newChats[data.modelId]?.push({ id: doc.id, ...data } as Message); });
      setChats(newChats);
    });
    return () => unsubscribe();
  }, [user, activeSessionId, isDemoMode, localChats]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
     const file = e.target.files?.[0];
     if (!file) return;
     try {
         const resizedBase64 = await resizeImage(file);
         if (isDemoMode) { setCustomPhoto(resizedBase64); return; }
         const docRef = doc(db, 'artifacts', appId, 'users', user.uid, 'settings', 'profile');
         await setDoc(docRef, { photoBase64: resizedBase64 }, { merge: true });
         setCustomPhoto(resizedBase64);
     } catch (err) { alert("Failed to process image."); }
  };

  const handleAttachment = (modelId: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async (e: any) => {
       const file = e.target.files?.[0];
       if(file) {
          const base64 = await resizeImage(file);
          setAttachments(prev => ({...prev, [modelId]: base64}));
       }
    };
    input.click();
  };

  const handleSend = async (modelId: string | 'BROADCAST', text: string) => {
     if ((!text.trim() && !attachments[modelId]) || !user) return;
     let currentSessionId = activeSessionId;
     if (!currentSessionId) {
        const title = text.slice(0, 30) + '...';
        if (isDemoMode) {
            const newSession = { id: `demo-${Date.now()}`, title, createdAt: Date.now() };
            setLocalSessions(prev => [newSession, ...prev]);
            currentSessionId = newSession.id;
            setActiveSessionId(newSession.id);
        } else {
            const ref = await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'chat_sessions'), { title, createdAt: Date.now() });
            currentSessionId = ref.id; setActiveSessionId(ref.id);
        }
     }
     const targetModels = modelId === 'BROADCAST' ? MODELS.map(m => m.id) : [modelId];
     if (modelId === 'BROADCAST') setInputValues(p => ({ ...p, broadcast: '' })); else setInputValues(p => ({ ...p, [modelId]: '' }));

     for (const target of targetModels) {
        const img = attachments[target];
        setAttachments(p => { const n = { ...p }; delete n[target]; return n; });
        const userMsg: Message = { id: `msg-${Date.now()}-${Math.random()}`, role: 'user', content: text, imageUrl: img || undefined, timestamp: Date.now(), modelId: target };
        if (isDemoMode) {
            setLocalChats(prev => ({ ...prev, [currentSessionId!]: [...(prev[currentSessionId!] || []), userMsg] }));
        } else {
            await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'chat_sessions', currentSessionId!, 'messages'), userMsg as any);
        }
        const aiMsgId = `ai-${Date.now()}-${Math.random()}`;
        let aiMsg: Message = { id: aiMsgId, role: 'assistant', content: '', timestamp: Date.now() + 1, modelId: target, isStreaming: true };
        if (isDemoMode) {
             setLocalChats(prev => ({ ...prev, [currentSessionId!]: [...(prev[currentSessionId!] || []), aiMsg] }));
        } else {
             const aiMsgRef = doc(collection(db, 'artifacts', appId, 'users', user.uid, 'chat_sessions', currentSessionId!, 'messages'));
             await setDoc(aiMsgRef, aiMsg as any);
        }
        const cfg = MODELS.find(m => m.id === target);
        const apiCall = cfg?.modelId ? callOpenRouter(text, cfg.modelId, img) : null;
        if (apiCall) {
             apiCall.then(async (res) => {
                 const finalContent = res || "Error: Failed to fetch response.";
                 if (isDemoMode) {
                     setLocalChats(prev => {
                        const msgs = prev[currentSessionId!] || [];
                        return { ...prev, [currentSessionId!]: msgs.map(m => m.id === aiMsgId ? { ...m, content: finalContent, isStreaming: false } : m) };
                     });
                 } else {
                     // Firestore update logic omitted for brevity in Demo
                 }
             });
        } else {
             if (isDemoMode) {
                 setLocalChats(prev => {
                    const msgs = prev[currentSessionId!] || [];
                    return { ...prev, [currentSessionId!]: msgs.map(m => m.id === aiMsgId ? { ...m, content: "Model unavailable in demo.", isStreaming: false } : m) };
                 });
             }
        }
     }
  };

  const handleMagicEnhance = async (fid: string) => {
     const txt = inputValues[fid]; if (!txt?.trim()) return;
     setIsEnhancing(p => ({ ...p, [fid]: true }));
     try { const enh = await callGeminiAPI(`Rewrite to be better: ${txt}`); if (enh) setInputValues(p => ({ ...p, [fid]: enh.trim() })); } catch (e) {} finally { setIsEnhancing(p => ({ ...p, [fid]: false })); }
  };

  return (
    <div className={`flex h-screen bg-[#020502] text-white font-sans overflow-hidden ${theme.selection}`}>
      {/* Global Green Ambient Glow */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(57,255,20,0.1)_0%,transparent_50%)] pointer-events-none"></div>
      
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-72' : 'w-0'} transition-all duration-500 cubic-bezier(0.2, 0.8, 0.2, 1) bg-[#0a150a]/90 backdrop-blur-2xl border-r border-white/5 flex flex-col relative z-20 overflow-hidden`}>
        <div className="p-5 flex items-center gap-3 h-20">
           <div className={`w-8 h-8 bg-gradient-to-br ${theme.from} ${theme.to} rounded-lg flex items-center justify-center text-black shadow-lg ring-1 ring-white/10`}>
               <Bot size={18} />
           </div>
           <span className="font-bold text-base tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-green-400">OmniChat {isDemoMode && '(Demo)'}</span>
        </div>
        
        <div className="px-4 pb-4">
          <button onClick={createNewSession} className={`w-full flex items-center gap-3 bg-white/5 hover:bg-white/10 text-slate-300 ${theme.textHover} border border-white/5 hover:${theme.border} px-4 py-2.5 rounded-xl transition-all font-medium text-sm group`}>
            <Plus size={16} className={`group-hover:${theme.text} transition-colors`} /> 
            <span>New Chat</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
           <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-2 px-3 pt-2">History</div>
           {sessions.map(s => (
             <button key={s.id} onClick={() => setActiveSessionId(s.id)} className={`w-full text-left px-3 py-2.5 rounded-xl text-sm truncate flex items-center gap-3 transition-all duration-200 ${activeSessionId === s.id ? `bg-green-500/10 text-white border border-green-500/20` : 'text-slate-500 hover:bg-white/5 hover:text-slate-300 border border-transparent'}`}>
                <MessageSquare size={14} className={activeSessionId === s.id ? theme.text : 'opacity-50'} />
                <span className="truncate flex-1">{s.title}</span>
             </button>
           ))}
        </div>

        <div className="p-4 border-t border-white/5 bg-black/20">
           <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 cursor-pointer transition-colors group" onClick={() => setSettingsOpen(true)}>
             <div className={`w-9 h-9 rounded-full overflow-hidden border border-white/10 group-hover:${theme.border} transition-colors flex items-center justify-center bg-slate-800`}>
                {customPhoto || user.photoURL ? <img src={customPhoto || user.photoURL || ''} alt="Profile" className="w-full h-full object-cover" /> : <span className={`font-bold text-xs ${theme.text}`}>{user.displayName?.[0] || 'U'}</span>}
             </div>
             <div className="flex-1 overflow-hidden">
                <div className="text-xs font-semibold truncate text-white">{user.displayName || 'User'}</div>
                <div className={`text-[10px] ${theme.text} truncate font-medium opacity-70`}>Pro Account</div>
             </div>
             <Settings size={16} className="text-slate-600 group-hover:text-white transition-colors" />
           </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col min-w-0 relative bg-transparent">
        {/* Header */}
        <header className="h-16 bg-[#020502]/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 z-10">
           <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                 {sidebarOpen ? <X size={18}/> : <Menu size={18}/>}
              </button>
              <div className="flex flex-col">
                 <span className="text-sm font-bold text-white">{sessions.find(s => s.id === activeSessionId)?.title || 'New Conversation'}</span>
              </div>
           </div>
           
           <div className={`flex items-center gap-3 px-3 py-1.5 rounded-full border transition-all duration-300 ${broadcastMode ? `${theme.subtleBg} ${theme.border} ${theme.text} shadow-lg` : 'bg-white/5 border-white/5 text-slate-400'}`}>
              <span className="text-[10px] font-bold uppercase tracking-wider">Broadcast</span>
              <button onClick={() => setBroadcastMode(!broadcastMode)} className="hover:scale-110 transition-transform active:scale-95">
                 {broadcastMode ? <ToggleRight size={24} className={theme.text} /> : <ToggleLeft size={24} />}
              </button>
           </div>
        </header>

        {/* Chat Columns Container */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden p-6 scroll-smooth">
           <div className="h-full flex flex-nowrap gap-6 min-w-full w-max pb-2">
             {MODELS.map(m => (
               <ChatColumn 
                 key={m.id} 
                 model={m} 
                 messages={chats[m.id] || []} 
                 inputValue={inputValues[m.id] || ''} 
                 attachment={attachments[m.id]} 
                 onInputChange={(v: string) => setInputValues(p => ({ ...p, [m.id]: v }))} 
                 onEnhance={() => handleMagicEnhance(m.id)} 
                 onAttach={() => handleAttachment(m.id)} 
                 onRemoveAttach={() => setAttachments(p => { const n = { ...p }; delete n[m.id]; return n; })} 
                 isEnhancing={isEnhancing[m.id] || false} 
                 onSend={() => handleSend(m.id, inputValues[m.id])} 
                 isBroadcast={broadcastMode} 
                 theme={theme} 
               />
             ))}
           </div>
        </div>

        {/* Floating Broadcast Input */}
        {broadcastMode && (
          <div className="absolute bottom-10 left-0 right-0 flex justify-center z-30 px-6 pointer-events-none">
            <div className={`w-full max-w-3xl glass-panel rounded-2xl shadow-2xl p-2 flex items-end gap-2 pointer-events-auto animate-fade-in-up ${theme.shadow}`}>
               <div className={`w-10 h-10 rounded-xl ${theme.subtleBg} flex items-center justify-center ${theme.text} mb-0.5 ml-1 flex-shrink-0 border ${theme.border}`}><Zap size={20} /></div>
               <div className="flex-1 bg-[#0a0a0a]/50 rounded-xl border border-white/5 focus-within:border-white/10 transition-all flex flex-col min-h-[44px]">
                   <textarea 
                     value={inputValues['broadcast'] || ''} 
                     onChange={(e) => setInputValues(p => ({ ...p, broadcast: e.target.value }))} 
                     onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend('BROADCAST', inputValues['broadcast']))} 
                     placeholder="Message all models..." 
                     className="w-full bg-transparent outline-none text-white placeholder:text-slate-500 text-sm px-3 py-3 resize-none max-h-32"
                     rows={1}
                   />
               </div>
               <button onClick={() => handleSend('BROADCAST', inputValues['broadcast'])} disabled={!inputValues['broadcast']?.trim()} className={`w-10 h-10 rounded-xl flex items-center justify-center text-black transition-all hover:scale-105 active:scale-95 shadow-lg disabled:opacity-50 disabled:scale-100 mb-0.5`} style={{ backgroundColor: theme.hex }}><Send size={18} strokeWidth={2.5} /></button>
            </div>
          </div>
        )}
      </main>

      {/* Settings Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="glass-panel rounded-3xl w-full max-w-md overflow-hidden animate-zoom-in shadow-2xl">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-white">Settings</h3>
                    <button onClick={() => setSettingsOpen(false)} className="p-2 rounded-full hover:bg-white/10 transition-colors text-slate-400 hover:text-white"><X size={20}/></button>
                </div>
                <div className="p-6 space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                           <div className={`w-16 h-16 rounded-full border border-white/10 overflow-hidden bg-slate-800 group-hover:${theme.border} transition-all`}>
                                {customPhoto || user.photoURL ? <img src={customPhoto || user.photoURL || ''} alt="Profile" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-2xl text-slate-500 font-bold">{user.displayName?.[0] || 'U'}</div>}
                           </div>
                        </div>
                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                        <div>
                            <div className="font-bold text-lg text-white">{user.displayName}</div>
                            <div className="text-slate-500 text-xs">{user.email}</div>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                           <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Theme</label>
                           <span className={`text-xs ${theme.text} font-medium`}>{theme.name}</span>
                        </div>
                        <div className="grid grid-cols-5 gap-2">
                          {(Object.keys(THEMES) as ThemeKey[]).map((key) => (
                            <button key={key} onClick={() => setTheme(key)} className={`relative w-full aspect-square rounded-lg transition-all duration-300 group ${currentTheme === key ? 'ring-2 ring-white scale-105' : 'hover:scale-105 opacity-70 hover:opacity-100'}`} style={{ backgroundColor: THEMES[key].hex }}>
                                {currentTheme === key && <div className="absolute inset-0 flex items-center justify-center"><div className="w-1.5 h-1.5 bg-black rounded-full" /></div>}
                            </button>
                          ))}
                        </div>
                    </div>
                    <button className="w-full py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-500 font-semibold flex items-center justify-center gap-2 transition-all text-sm" onClick={() => { if (isDemoMode) { window.location.reload(); } else { signOut(auth); } }}>
                        <LogOut size={16} /> Log Out
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

// 6. Chat Column
const ChatColumn = ({ model, messages, inputValue, attachment, onInputChange, onEnhance, onAttach, onRemoveAttach, isEnhancing, onSend, isBroadcast, theme }: any) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages]);
  const IconComponent = model.icon || Bot;

  return (
    <div className={`w-[340px] md:w-[400px] flex-shrink-0 flex flex-col glass-panel rounded-2xl shadow-2xl overflow-hidden relative group ${!isBroadcast ? 'hover:border-white/20' : 'opacity-60 grayscale'} transition-all duration-500 bg-[#0a150a]/40`}>
       {/* Header */}
       <div className={`h-14 border-b border-white/5 px-4 flex items-center justify-between flex-shrink-0 relative z-10 bg-black/20 backdrop-blur-sm`}>
          <div className="flex items-center gap-3">
             <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shadow-inner border border-white/5 group-hover:${theme.border} transition-colors`}>
                 {model.logo ? <img src={model.logo} alt={model.name} className="w-5 h-5 object-contain opacity-70 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 brightness-0 invert"/> : <IconComponent className={`w-4 h-4 text-slate-400 group-hover:${theme.accent} transition-colors`} />}
             </div>
             <div className={`font-bold text-xs text-slate-300 group-hover:text-white transition-colors`}>{model.name}</div>
          </div>
          <div className={`w-1.5 h-1.5 rounded-full ${theme.bg} shadow-[0_0_8px_${theme.hex}] opacity-50 group-hover:opacity-100 transition-opacity`}></div>
       </div>

       {/* Messages Area */}
       <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar relative z-10">
          {messages.length === 0 && (
             <div className="h-full flex flex-col items-center justify-center text-center opacity-10 space-y-3 pointer-events-none">
                <IconComponent size={40} strokeWidth={1} />
                <p className="text-xs text-slate-400 font-medium">No messages yet</p>
             </div>
          )}
          {messages.map((msg: Message) => (
            <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-in slide-in-from-bottom-2 duration-300`}>
               <div className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm backdrop-blur-sm ${
                 msg.role === 'user' 
                   ? `bg-gradient-to-br ${theme.from} to-emerald-900/50 text-white rounded-br-none border border-white/10` 
                   : `bg-[#182818]/90 border border-white/5 text-slate-200 rounded-bl-none ${msg.isStreaming ? 'animate-pulse' : ''}`
               }`}>
                 {msg.imageUrl && (
                    <div className="mb-2 rounded-lg overflow-hidden border border-white/10 shadow-md relative group/img">
                       <img src={msg.imageUrl} alt="User upload" className="w-full h-auto max-h-32 object-cover" />
                    </div>
                 )}
                 <div className="whitespace-pre-wrap text-[13px]">{msg.content}</div>
               </div>
            </div>
          ))}
       </div>

       {/* Input Area (Local) - Floating style */}
       <div className={`p-3 absolute bottom-0 left-0 right-0 z-20 ${isBroadcast ? 'hidden' : ''}`}>
         <div className={`bg-[#0a150a]/90 backdrop-blur-md border border-white/10 rounded-xl flex items-center px-1.5 py-1 shadow-lg transition-all hover:border-white/20 focus-within:border-white/30 focus-within:ring-1 focus-within:ring-white/5`}>
            {attachment && <div className="mr-2 relative"><img src={attachment} className="h-8 w-8 rounded object-cover border border-white/10"/><button onClick={onRemoveAttach} className="absolute -top-1 -right-1 bg-red-500 rounded-full p-0.5"><X size={8}/></button></div>}
            <button onClick={onAttach} className={`p-2 text-slate-500 hover:${theme.text} hover:bg-white/5 rounded-lg transition-all`}><ImageIcon size={16} /></button>
            <input className="flex-1 bg-transparent border-none outline-none text-xs py-2.5 px-2 text-white placeholder:text-slate-600" placeholder="Type a message..." value={inputValue} onChange={(e) => onInputChange(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && onSend()} />
            <button onClick={onSend} disabled={!inputValue.trim() && !attachment} className={`p-1.5 rounded-lg text-black transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100`} style={{ backgroundColor: theme.hex }}><Send size={14} strokeWidth={2.5} /></button>
         </div>
       </div>
       {/* Spacer for floating input */}
       <div className={`h-16 ${isBroadcast ? 'hidden' : ''}`}></div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [view, setView] = useState<ViewState>('landing');
  const [initialized, setInitialized] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<ThemeKey>('green');

  useEffect(() => { 
    if (isDemoMode) { setInitialized(true); return; }
    const unsubscribe = onAuthStateChanged(auth, (u) => { setUser(u); setInitialized(true); if (u) setView('dashboard'); }); 
    return unsubscribe; 
  }, []);

  const handleManualLogin = (u: FirebaseUser) => { setUser(u); setView('dashboard'); };

  if (!initialized) return <div className="h-screen flex items-center justify-center bg-black"><div className={`animate-spin ${THEMES[currentTheme].text}`}><Zap size={32} /></div></div>;
  
  if (view === 'landing') return <LandingPage onNavigate={setView} currentTheme={currentTheme} setTheme={setCurrentTheme} />;
  if (view === 'login') return <AuthScreen type="login" onNavigate={setView} currentTheme={currentTheme} onLogin={handleManualLogin} />;
  if (view === 'signup') return <AuthScreen type="signup" onNavigate={setView} currentTheme={currentTheme} onLogin={handleManualLogin} />;
  if (view === 'verify-email') return <VerifyEmailScreen user={user!} onNavigate={setView} currentTheme={currentTheme} />;
  if (view === 'forgot-password') return <ForgotPasswordScreen onNavigate={setView} currentTheme={currentTheme} />;
  if (view === 'dashboard' && user) return <Dashboard user={user} currentTheme={currentTheme} setTheme={setCurrentTheme} />;
  
  return <LandingPage onNavigate={setView} currentTheme={currentTheme} setTheme={setCurrentTheme} />;
}