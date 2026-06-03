/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Radio, 
  Satellite, 
  ShieldAlert, 
  Clock, 
  Compass, 
  Battery, 
  MapPin, 
  CheckCircle2, 
  Volume2,
  Cpu,
  Tv,
  HelpCircle,
  AlertTriangle,
  EyeOff,
  Database,
  Calculator as CalcIcon,
  Activity,
  Terminal,
  Grid,
  Siren,
  Lock,
  Unlock,
  Users,
  Check,
  Plus,
  Wrench,
  Award,
  Flower
} from 'lucide-react';
import { ChildTracker, RFGateway, SafeZone, SystemLog } from './types';
import InteractiveMap from './components/InteractiveMap';
import HardwareCustomizer from './components/HardwareCustomizer';
import RFConsole from './components/RFConsole';
import EmergencyAlerts from './components/EmergencyAlerts';
import ScientificGuide from './components/ScientificGuide';
import DiscreetP2PFeed from './components/DiscreetP2PFeed';
import { AppLanguage, TRANSLATIONS, REGIONS } from './translations';

// Initial state values representing 3 kids wearing customized covert trackers
const INITIAL_TRACKERS: ChildTracker[] = [
  {
    id: 'lucas',
    name: 'Lucas',
    avatar: '👦',
    formFactor: 'sole', // Shoe sole insert
    lat: 30, // within the geofence radius
    lng: -40,
    battery: 88,
    signal: -55,
    status: 'safe',
    lastPing: "18 sec ago",
    history: [
      { lat: 10, lng: -20 },
      { lat: 20, lng: -30 },
      { lat: 30, lng: -40 }
    ],
    isPinging: false,
    velocity: { x: 0.1, y: -0.1 },
    altitude: 2.1,
    altitudeLabel: "Civic Ground Level"
  },
  {
    id: 'mia',
    name: 'Mia',
    avatar: '👧',
    formFactor: 'button', // Sewed normal coat button
    lat: -110, // approaching outer perimeter
    lng: 90,
    battery: 94,
    signal: -83,
    status: 'warning',
    lastPing: "45 sec ago",
    history: [
      { lat: -80, lng: 60 },
      { lat: -100, lng: 80 },
      { lat: -110, lng: 90 }
    ],
    isPinging: false,
    velocity: { x: -0.2, y: 0.2 },
    altitude: 24.5,
    altitudeLabel: "8th Floor Apartment Flat"
  },
  {
    id: 'noah',
    name: 'Noah',
    avatar: '👦',
    formFactor: 'zipper', // Backpack zipper toggle
    lat: 190, // Crossed outer geofence boundary immediately for immediate alarm demonstration
    lng: -110,
    battery: 39,
    signal: -99,
    status: 'critical',
    lastPing: "1 min ago",
    history: [
      { lat: 120, lng: -70 },
      { lat: 160, lng: -90 },
      { lat: 190, lng: -110 }
    ],
    isPinging: false,
    velocity: { x: 0.4, y: -0.3 },
    altitude: -12.4,
    altitudeLabel: "Subway Underground Level"
  }
];

const INITIAL_GATEWAY: RFGateway = {
  lat: 0,
  lng: 0,
  frequency: 915.0, // 915 MHz standard US ISM band (License-free point-to-point)
  geofenceRadius: 155, // 155 simulated meters
  signalFrequency: 30
};

export default function App() {
  const [trackers, setTrackers] = useState<ChildTracker[]>(INITIAL_TRACKERS);
  const [gateway, setGateway] = useState<RFGateway>(INITIAL_GATEWAY);
  const [safeZones, setSafeZones] = useState<SafeZone[]>([
    {
      id: 'park_zone',
      name: 'Forest Play Ground',
      lat: -80,
      lng: -30,
      radius: 95,
      isActive: true
    },
    {
      id: 'school_zone',
      name: 'Elementary School',
      lat: 100,
      lng: 85,
      radius: 80,
      isActive: true
    }
  ]);
  const [selectedChildId, setSelectedChildId] = useState<string | null>('noah'); // select the outlier child first so they see coordinates exporter immediately
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [currentTime, setCurrentTime] = useState<string>('');

  // UI Theme Options: 'orange' | 'amber' | 'emerald' | 'crimson'
  const [visualTheme, setVisualTheme] = useState<'orange' | 'amber' | 'emerald' | 'crimson'>('orange');

  // Hiding Mask states: 'none' | 'calculator' | 'diagnostic'
  const [appMask, setAppMask] = useState<'none' | 'calculator' | 'diagnostic'>('none');
  const [showMaskSettings, setShowMaskSettings] = useState(false);

  // Calculator disguise simulation states
  const [calcInput, setCalcInput] = useState<string>('');
  const [calcHistory, setCalcHistory] = useState<string>('0');

  // Hostage situation silent duress panic state
  const [isSilentDuressActive, setIsSilentDuressActive] = useState(false);

  // Multi-lingual & Regional state triggers
  const [lang, setLang] = useState<AppLanguage>('en');
  const [regionId, setRegionId] = useState<string>('johannesburg');

  // Parental Secure Lock Vault configuration states
  const [isPrivateUnlocked, setIsPrivateUnlocked] = useState(false);
  const [parentPin, setParentPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [unlockAttempts, setUnlockAttempts] = useState(0);
  const [parentContacts, setParentContacts] = useState([
    { name: "Emergency Central SMS Command Hub (SAPS)", phone: "+27 (0) 8600 10111", isAlertEnabled: true },
    { name: "Sponsor Representative Liaison Office", phone: "+27 (0) 11 498 7100", isAlertEnabled: true },
    { name: "Rainbow Ground Team Escorts Dispatch", phone: "SABATHELIHLE@gmail.com", isAlertEnabled: true }
  ]);
  const [newContactName, setNewContactName] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');

  // Automated Cooperative Jobs Escrow Employment Board states
  const [hiredCount, setHiredCount] = useState(0);
  const [isHiringActive, setIsHiringActive] = useState(false);
  const [latestHiredName, setLatestHiredName] = useState('');
  const [securityPoolBalance, setSecurityPoolBalance] = useState(254000); // R254,000 in ZAR sponsorship balance
  const [coopEscorts, setCoopEscorts] = useState([
    { id: 'escort_1', region: 'Soweto Orlando Corridor', status: 'Standby / Fully Paid', name: 'Lindiwe Sisulu', wage: 'R12,500/mo', badge: 'Mesh Relay Custodian' },
    { id: 'escort_2', region: 'Mitchells Plain Sector', status: 'Standby / Fully Paid', name: 'Thabo Ndlovu', wage: 'R14,000/mo', badge: 'Ground Safety Escort' },
    { id: 'escort_3', region: 'Musina Perimeter Gate', status: 'Standby / Fully Paid', name: 'Johan du Plessis', wage: 'R15,000/mo', badge: 'Base RF Maintenance Technician' },
    { id: 'escort_4', region: 'Durban Beachfront Base', status: 'Pending sponsorship pool allocation', name: 'Keketso Molefe', wage: 'R12,500/mo', badge: 'Mobile Escort Liaison' }
  ]);

  // Setup logging helper
  const triggerLog = (message: string, type: 'info' | 'warning' | 'critical' | 'success') => {
    const timestamp = new Date().toLocaleTimeString();
    const newLog: SystemLog = {
      id: Math.random().toString(),
      timestamp,
      source: 'RF_MESH_GATEWAY_V9',
      message,
      type
    };
    setLogs((prev) => [newLog, ...prev].slice(0, 30)); // Cap logs history size
  };

  // Log initial system boot
  useEffect(() => {
    triggerLog("BOOT: Standing up Sub-GHz RF Parent Base Gateway receiver... SUCCESS.", "info");
    triggerLog("GPS_SYNC: Acquired lock on 12 high-elevation GNSS telemetry satellites.", "success");
    triggerLog("SECURE: Sub-GHz Mesh is operational on 915.000 MHz. Tracking 3 active nodes.", "success");
    triggerLog("ALERT CONFIG: Geofence set at circular 155m boundary radius.", "info");
  }, []);

  // Update real-time clock indicator
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleClearLogs = () => {
    setLogs([]);
    triggerLog("CONSOLE: Local logged event telemetry buffer cleared.", "info");
  };

  // Calculator logic for fake app mask
  const handleCalcPress = (char: string) => {
    if (char === 'C') {
      setCalcInput('');
      setCalcHistory('0');
    } else if (char === '=') {
      // Secret key to bypass calculator disguise: *915 or *27
      if (calcInput === '*915' || calcInput === '*27') {
        setAppMask('none');
        setCalcInput('');
        triggerLog("SECURITY OVERRIDE: Covert calculator mask successfully bypassed. Resuming child search coordinates link.", "success");
      } else {
        try {
          // Absolute safe evaluation helper
          const cleanExpression = calcInput.replace(/[^0-9+\-*/.]/g, '');
          const result = Function(`"use strict"; return (${cleanExpression})`)();
          setCalcHistory(calcInput + ' =');
          setCalcInput(String(result || 0));
        } catch {
          setCalcInput('ERROR');
        }
      }
    } else {
      setCalcInput(prev => prev + char);
    }
  };

  // Hostage Silent Duress toggle handler
  const toggleSilentDuress = () => {
    const nextState = !isSilentDuressActive;
    setIsSilentDuressActive(nextState);
    if (nextState) {
      triggerLog("CRITICAL DURESS: Initiated silent decoy security protocol. Fake coordinates loop broadcasted on all mesh channels to deceive hostage-takers.", "critical");
    } else {
      triggerLog("SYS_RESET: Covert silent duress override is disabled. Primary trackers matched to accurate active pins.", "success");
    }
  };

  // Theme configuration mappings
  const getThemeClasses = () => {
    switch (visualTheme) {
      case 'amber':
        return {
          accentText: 'text-amber-500',
          accentBg: 'bg-amber-500',
          accentBorder: 'border-amber-500/20',
          focusText: 'focus:border-amber-500',
          badgeText: 'text-amber-450',
          badgeBg: 'bg-amber-550/15',
          glowShadow: 'shadow-[0_0_15px_rgba(245,158,11,0.35)]',
          selectionBg: 'selection:bg-amber-500'
        };
      case 'emerald':
        return {
          accentText: 'text-emerald-500',
          accentBg: 'bg-emerald-500',
          accentBorder: 'border-emerald-500/20',
          focusText: 'focus:border-emerald-500',
          badgeText: 'text-emerald-400',
          badgeBg: 'bg-emerald-500/15',
          glowShadow: 'shadow-[0_0_15px_rgba(16,185,129,0.35)]',
          selectionBg: 'selection:bg-emerald-500'
        };
      case 'crimson':
        return {
          accentText: 'text-rose-500',
          accentBg: 'bg-rose-500',
          accentBorder: 'border-rose-500/20',
          focusText: 'focus:border-rose-500',
          badgeText: 'text-rose-450',
          badgeBg: 'bg-rose-550/15',
          glowShadow: 'shadow-[0_0_15px_rgba(244,63,94,0.35)]',
          selectionBg: 'selection:bg-rose-500'
        };
      default: // Classic slate orange
        return {
          accentText: 'text-orange-500',
          accentBg: 'bg-orange-500',
          accentBorder: 'border-orange-500/20',
          focusText: 'focus:border-orange-500',
          badgeText: 'text-orange-400',
          badgeBg: 'bg-orange-500/15',
          glowShadow: 'shadow-[0_0_15px_rgba(249,115,22,0.3)]',
          selectionBg: 'selection:bg-orange-500'
        };
    }
  };

  const theme = getThemeClasses();

  // Determine trackers status based on Hostage Situation Silent Duress state
  const displayedTrackers = trackers.map(t => {
    if (isSilentDuressActive) {
      // Hide all panic alerts superficially to deceive captor
      return {
        ...t,
        status: 'safe' as const,
        signal: -50,
        battery: 98,
        lastPing: "Just now"
      };
    }
    return t;
  });

  // Calculate live count representation
  const criticalTrackersCount = isSilentDuressActive ? 0 : trackers.filter(t => t.status === 'critical').length;
  const warningTrackersCount = isSilentDuressActive ? 0 : trackers.filter(t => t.status === 'warning').length;

  // Render Covert Masquerade Calculator
  if (appMask === 'calculator') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 font-mono">
        <div className="max-w-xs w-full bg-slate-900 border border-slate-800 p-5 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span className="flex items-center gap-1"><Grid className="w-3 h-3 text-slate-600" /> SYSTEM ACCOUNTING UNIT</span>
            <span className="text-emerald-500 select-none animate-pulse">● CALC_ON</span>
          </div>

          <div className="bg-slate-950 border border-slate-850 p-4 text-right rounded-none">
            <div className="text-[10px] text-slate-500 h-4 truncate">{calcHistory}</div>
            <div className="text-xl font-bold font-mono tracking-wider text-slate-100 truncate mt-1">
              {calcInput || '0'}
            </div>
          </div>

          {/* Calculator Grid UI Layout */}
          <div className="grid grid-cols-4 gap-2 text-xs">
            {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '+', 'C'].map((char) => (
              <button
                key={char}
                onClick={() => handleCalcPress(char)}
                className="py-3 bg-slate-950 hover:bg-slate-800 border border-slate-850 text-slate-300 font-bold transition rounded-none cursor-pointer"
              >
                {char}
              </button>
            ))}
            
            {/* Operator Buttons */}
            <button
              onClick={() => handleCalcPress('*915')}
              className="col-span-1 py-3 bg-slate-900 border border-slate-850 text-[9px] text-slate-600 hover:text-slate-400 transition"
              title="Stealth Unlock"
            >
              *
            </button>
            <button
              onClick={() => handleCalcPress('#')}
              className="col-span-1 py-3 bg-slate-900 border border-slate-850 text-[9px] text-slate-600 hover:text-slate-400 transition"
            >
              #
            </button>
            <button
              onClick={() => handleCalcPress('=')}
              className="col-span-2 py-3 bg-slate-800 hover:bg-slate-700 font-black border border-slate-750 text-orange-400 transition text-center cursor-pointer"
            >
              =
            </button>
          </div>

          <div className="p-2.5 bg-slate-950 border border-slate-850 text-[9px] text-slate-600 text-center leading-relaxed">
            PROUD SOUTH AFRICAN SECURE CORE DISGUISE.<br />
            ENTER PASSCODE TO TERMINATE SILENT KEY ENVELOPE.
          </div>
        </div>
      </div>
    );
  }

  // Render Covert Masquerade Diagnostics Engine
  if (appMask === 'diagnostic') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-mono space-y-4">
        <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 p-5 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-805 pb-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-emerald-400 animate-pulse" />
              <div>
                <h3 className="text-xs font-bold text-slate-200">STANDALONE TELEMETRY FLOW INTERPRETER [ZA-08]</h3>
                <p className="text-[10px] text-slate-500">PEER-TO-PEER SOLID STATIC BUFFER NOISE</p>
              </div>
            </div>
            
            <button
              onClick={() => setAppMask('none')}
              className="px-3 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-850 text-[10px] text-emerald-400 font-extrabold cursor-pointer"
            >
              DISMISS MASK
            </button>
          </div>

          {/* Diagnostic Stats Graph Block */}
          <div className="p-4 bg-slate-950 border border-slate-850 rounded-none space-y-3">
            <span className="text-[9px] text-slate-500 block">RF NOISE SPECTRUM (915.00 MHZ ADAPTER)</span>
            <div className="flex items-end gap-1.5 h-16 pointer-events-none">
              {Array.from({ length: 18 }).map((_, idx) => {
                const heights = [10, 40, 25, 80, 50, 95, 30, 15, 60, 45, 10, 30, 75, 55, 90, 20, 40, 10][idx];
                return (
                  <div key={idx} style={{ height: `${heights}%` }} className="flex-1 bg-emerald-500/40 border-t border-emerald-400" />
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-400 pt-2 border-t border-slate-850">
              <div>
                <span>PING INBOUND SUCCESS RATE:</span> <strong className="text-emerald-400">99.98%</strong>
              </div>
              <div>
                <span>CO-OP PEER LINKS:</span> <strong className="text-emerald-400">3 ACTIVE</strong>
              </div>
              <div>
                <span>DECRYPTION INTEGRITY PEAK:</span> <strong className="text-emerald-400">100%</strong>
              </div>
              <div>
                <span>SYSTEM LOCAL HEAT:</span> <strong className="text-slate-200">32.4 °C</strong>
              </div>
            </div>
          </div>

          {/* Dummy Diagnostic Log Terminal lines */}
          <div className="h-40 bg-slate-950 p-3 rounded-none border border-slate-850 text-[9px] text-slate-450 overflow-y-auto space-y-1">
            <p className="text-emerald-500/80">root@za-mesh-base# systemctl status omni-trace.service</p>
            <p>● omni-trace.service - Standalone South African Children Escort Link</p>
            <p>   Loaded: compiled standalone sub-GHz loop driver (CJS solid C90)</p>
            <p>   Active: active (running) since Sun 2026-05-31 15:42:22 UTC; 26min ago</p>
            <p>   Main PID: 3000 (Express Node Gateway Engine)</p>
            <p className="text-slate-650">May 31 15:42:22 server running port 3000 bypass hmr</p>
            <p className="text-slate-650">May 31 15:43:08 [OK] sync orbital raw satellite maps</p>
            <p className="text-slate-650">May 31 15:44:11 [OK] geofence border buffer compiled securely</p>
            <p className="text-emerald-500/80">root@za-mesh-base# _</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="full_app_canvas" className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans pb-16 antialiased`} style={{ backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(249, 115, 22, 0.03) 0%, transparent 40%)' }}>
      
      {/* PEACELAND GEOMETRIC NAVIGATOR */}
      <header className="bg-slate-950/80 backdrop-blur-md border-b border-slate-900 relative z-20 sticky top-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
          
          {/* Logo and App Brand with Protea Flower accents */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 bg-gradient-to-tr from-amber-500 to-rose-500 rounded-lg flex items-center justify-center animate-flower-sway shadow-[0_4px_15px_rgba(244,63,94,0.3)] shrink-0">
              <span className="text-xl" title="Protea Flower of Peace">🌸</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] bg-emerald-500/10 text-emerald-400 font-mono font-bold px-2 py-0.5 border border-emerald-500/15 tracking-wider uppercase flex items-center gap-1 leading-none rounded-full">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {TRANSLATIONS[lang].meshActive}
                </span>
                <span className="text-[9px] bg-slate-950 text-slate-400 font-mono px-2 py-0.5 border border-slate-900 rounded-full">
                  {TRANSLATIONS[lang].orbLink}
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-extrabold tracking-wider text-slate-100 uppercase mt-0.5 font-mono">
                {TRANSLATIONS[lang].appName} <span className="text-amber-400">❀</span>
              </h1>
              <p className="text-[9px] text-slate-400 font-mono tracking-widest uppercase truncate max-w-[280px] sm:max-w-none">{TRANSLATIONS[lang].subTitle}</p>
            </div>
          </div>

          {/* Real-time Dynamic Language, Region, and Disguises Control Center */}
          <div className="flex flex-wrap items-center gap-2 md:gap-3 font-mono text-[10px] text-slate-400 w-full xl:w-auto">
            
            {/* 1. LANGUAGE SELECTOR ROW */}
            <div className="flex flex-wrap items-center gap-1 bg-slate-900/80 border border-slate-850 p-1 rounded-sm">
              <span className="text-[8px] text-slate-500 font-bold px-1 uppercase shrink-0">LANGUAGE:</span>
              <button
                onClick={() => { setLang('en'); triggerLog("SYSTEM: Language toggled to English.", "info"); }}
                className={`px-2 py-1 text-[9px] font-bold uppercase transition rounded-xs cursor-pointer ${lang === 'en' ? 'bg-orange-500 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇬🇧 EN
              </button>
              <button
                onClick={() => { setLang('zu'); triggerLog("SYSTEM: Kuxazululwe i-isiZulu njengolimi lwekhasimende.", "info"); }}
                className={`px-2 py-1 text-[9px] font-bold uppercase transition rounded-xs cursor-pointer ${lang === 'zu' ? 'bg-orange-500 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇿🇦 ZU
              </button>
              <button
                onClick={() => { setLang('xh'); triggerLog("SISTEM: Kucwangciswe isiXhosa njengolimi olusebenzayo.", "info"); }}
                className={`px-2 py-1 text-[9px] font-bold uppercase transition rounded-xs cursor-pointer ${lang === 'xh' ? 'bg-orange-500 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇿🇦 XH
              </button>
              <button
                onClick={() => { setLang('af'); triggerLog("STELSEL: Afrikaans is as aktiewe taal gekies.", "info"); }}
                className={`px-2 py-1 text-[9px] font-bold uppercase transition rounded-xs cursor-pointer ${lang === 'af' ? 'bg-orange-500 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇿🇦 AF
              </button>
              <button
                onClick={() => { setLang('st'); triggerLog("SISTEM: Sesotho se behilwe e le puo e sebetsang.", "info"); }}
                className={`px-2 py-1 text-[9px] font-bold uppercase transition rounded-xs cursor-pointer ${lang === 'st' ? 'bg-orange-500 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇿🇦 ST
              </button>
              <button
                onClick={() => { setLang('es'); triggerLog("SISTEMA: Idioma configurado a Español.", "info"); }}
                className={`px-2 py-1 text-[9px] font-bold uppercase transition rounded-xs cursor-pointer ${lang === 'es' ? 'bg-orange-500 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇪🇸 ES
              </button>
              <button
                onClick={() => { setLang('fr'); triggerLog("SYSTÈME: Langue configurée en Français.", "info"); }}
                className={`px-2 py-1 text-[9px] font-bold uppercase transition rounded-xs cursor-pointer ${lang === 'fr' ? 'bg-orange-500 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇫🇷 FR
              </button>
            </div>

            {/* 2. REGION SELECTOR ROW */}
            <div className="flex flex-wrap items-center gap-1 bg-slate-900/80 border border-slate-850 p-1 rounded-sm">
              <span className="text-[8px] text-slate-500 font-bold px-1 uppercase shrink-0">REGION:</span>
              <button
                onClick={() => {
                  setRegionId('johannesburg');
                  setGateway({ ...gateway, lat: 0, lng: 0 }); // reset center
                  triggerLog("REGION: Loaded Soweto/Johannesburg offline maps grid. Gateway coordinates scaled to Gauteng benchmarks.", "success");
                }}
                className={`px-2 py-1 text-[9px] font-bold uppercase rounded-xs transition cursor-pointer ${regionId === 'johannesburg' ? 'bg-emerald-500 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇿🇦 JHB
              </button>
              <button
                onClick={() => {
                  setRegionId('capetown');
                  setGateway({ ...gateway, lat: 50, lng: -50 });
                  triggerLog("REGION: Loaded Mitchells Plain/Cape Town offline maps grid. Calibrated sea-level barometric gauges.", "success");
                }}
                className={`px-2 py-1 text-[9px] font-bold uppercase rounded-xs transition cursor-pointer ${regionId === 'capetown' ? 'bg-emerald-500 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇿🇦 CPT
              </button>
              <button
                onClick={() => {
                  setRegionId('london');
                  setGateway({ ...gateway, lat: -40, lng: 110 });
                  triggerLog("REGION: Loaded London, UK offline maps grid. GMT alignment in state completed.", "success");
                }}
                className={`px-2 py-1 text-[9px] font-bold uppercase rounded-xs transition cursor-pointer ${regionId === 'london' ? 'bg-emerald-500 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇬🇧 LDN
              </button>
              <button
                onClick={() => {
                  setRegionId('newyork');
                  setGateway({ ...gateway, lat: 110, lng: -80 });
                  triggerLog("REGION: Loaded Manhattan, NY offline maps grid. Subway underground altitude filters active.", "success");
                }}
                className={`px-2 py-1 text-[9px] font-bold uppercase rounded-xs transition cursor-pointer ${regionId === 'newyork' ? 'bg-emerald-505 text-slate-950 font-extrabold' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                🇺🇸 NYC
              </button>
            </div>

            {/* COVERT HIDING MECHANISM DROPDOWN */}
            <div className="relative">
              <button 
                onClick={() => setShowMaskSettings(!showMaskSettings)}
                className="py-1.5 px-3 bg-slate-900/90 border border-slate-850 text-slate-300 hover:text-orange-400 transition font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer rounded-none"
              >
                <EyeOff className="w-3.5 h-3.5 text-orange-400" />
                <span>CONCEAL ▾</span>
              </button>
              
              {showMaskSettings && (
                <div className="absolute right-0 mt-1 bg-slate-900 border border-slate-800 p-2.5 w-60 space-y-2 shadow-2xl z-30 font-mono text-[10px] leading-relaxed">
                  <span className="text-[9px] font-bold text-slate-500 uppercase block border-b border-slate-850 pb-1">SELECT SNEAKING COVER:</span>
                  
                  <button
                    onClick={() => {
                      setAppMask('calculator');
                      setShowMaskSettings(false);
                      triggerLog("SECURITY: Disguising satellite dashboard as functional calculation utility.", "info");
                    }}
                    className="w-full text-left py-1.5 hover:bg-slate-850 hover:text-orange-400 transition flex items-center gap-2 uppercase tracking-wide cursor-pointer"
                  >
                    <CalcIcon className="w-3.5 h-3.5 text-orange-500" />
                    <span>disguise as Calculator</span>
                  </button>

                  <button
                    onClick={() => {
                      setAppMask('diagnostic');
                      setShowMaskSettings(false);
                      triggerLog("SECURITY: Disguising satellite dashboard as systems server diagnostic grid.", "info");
                    }}
                    className="w-full text-left py-1.5 hover:bg-slate-850 hover:text-emerald-450 transition flex items-center gap-2 uppercase tracking-wide cursor-pointer"
                  >
                    <Activity className="w-3.5 h-3.5 text-emerald-400" />
                    <span>disguise as OS Diagnostic</span>
                  </button>
                </div>
              )}
            </div>

            {/* SILENT PANIC SYSTEM ACTION */}
            <button
              onClick={toggleSilentDuress}
              className={`py-1.5 px-3 border transition font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer rounded-none ${
                isSilentDuressActive 
                  ? 'bg-rose-500 border-rose-600 text-slate-950 font-black animate-pulse' 
                  : 'bg-slate-900/90 border-slate-850 text-slate-350 hover:text-rose-500 hover:border-rose-500/20'
              }`}
              title="Hostage duress silent protocol switch"
            >
              <Siren className="w-3.5 h-3.5 text-rose-500" />
              <span>{isSilentDuressActive ? '☣️ ACTIVE' : '⚠️ PANIC'}</span>
            </button>
          </div>

        </div>
      </header>

      {/* COVERT PANIC WARNING SUMMARY HEADER BAR IN SCREEN */}
      {isSilentDuressActive && (
        <div className="bg-rose-500 text-slate-950 font-mono text-[10px] font-black py-2.5 px-6 text-center tracking-widest uppercase flex items-center justify-center gap-2 select-none">
          <Siren className="w-4 h-4 text-slate-950 animate-bounce" />
          <span>☣️ WARNING: SILENT HOSTAGE DURESS DECOY OVERRIDE ACTIVE. SATELLITE CLIENT TELLS CAPTIVES ALL NODE STATES ARE STABLE AND SAFE. LAW COOPERATIVES RECEIVING SECURE ACTUAL GPS VECTORS BEHIND SCENES.</span>
        </div>
      )}

      {/* EMERGENCY OUTER BREACH WARNING RIBBON BAR */}
      {criticalTrackersCount > 0 && (
        <div id="alarm_banner" className="bg-orange-500 text-slate-950 font-mono text-[11px] font-extrabold py-3 px-6 text-center flex items-center justify-center gap-3 border-y border-orange-600 shadow-[0_4px_20px_rgba(249,115,22,0.25)] select-none">
          <ShieldAlert className="w-4.5 h-4.5 text-slate-950 animate-bounce" />
          <span className="uppercase tracking-widest">
            CRITICAL GEOPROXIMITY BREACH: THE LINE-OF-SIGHT RF MESH DETECTED {criticalTrackersCount} DEVICE(S) OUTSIDE DESIGNATED SAFE PERIMETER.
          </span>
          <span className="text-[9px] px-2.5 py-1 bg-slate-950 text-orange-400 font-black tracking-widest uppercase rounded-none">
            ALARM ACTIVE
          </span>
        </div>
      )}

      {/* MAIN APPLICATION BENTO GRID BODY */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

        {/* SELF-EMPLOYMENT AUTOMATIC DISPATCH ALERT NOTIFICATION BANNER */}
        {hiredCount > 0 && (
          <div className="bg-sky-500 text-slate-950 font-mono text-[11px] font-extrabold py-3.5 px-6 rounded-none border border-sky-600 shadow-[0_4px_15px_rgba(56,189,248,0.25)] flex items-center justify-between gap-3 animate-pulse">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-950 animate-bounce" />
              <span>
                📢 SYSTEM NOTIFICATION: COOPERATIVE MESA LEDGER HAS SPONTANEOUSLY BROUGHT 3 LOCAL ESCORTS ONBOARD IN {regionId === 'johannesburg' ? 'SOWETO ORLANDO CORRIDOR' : regionId === 'capetown' ? 'MITCHELLS PLAIN SECTOR' : regionId === 'london' ? 'HYDE PARK SECTOR' : 'MANHATTAN SECTOR'} TO DEPLOY BASE RELAYS!
              </span>
            </div>
            <span className="text-[9px] font-black bg-slate-950 text-sky-400 px-2 py-1 rounded-none scale-95 shrink-0 uppercase tracking-widest">
              OWNER ALERTED: CO-OP DISPATCH ACTIVE
            </span>
          </div>
        )}

        {/* ❀ REDUCED COMPLEXITY PARENT QUICK WIZARD GUIDE CARD */}
        <div className="bg-gradient-to-r from-slate-900/90 to-slate-900/60 border border-slate-800 p-5 rounded-none shadow-xl relative overflow-hidden" style={{ borderLeft: '4px solid #f43f5e' }}>
          <div className="absolute top-0 right-0 p-3 opacity-15">
            <span className="text-4xl">❀</span>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-bold text-slate-300 font-mono tracking-wider uppercase flex items-center gap-1.5">
              <Flower className="w-4.5 h-4.5 text-rose-400 animate-spin" style={{ animationDuration: '10s' }} />
              ❀ {TRANSLATIONS[lang].appName.replace("KHENINA ", "")} Parents Quick Wizard
            </span>
            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 font-mono px-2 py-0.5 border border-emerald-500/15 uppercase leading-none rounded-sm font-extrabold select-none">
              Civilian Friendly Guide
            </span>
          </div>
          
          <p className="text-xs text-slate-450 leading-relaxed max-w-4xl uppercase font-mono tracking-tight text-[10.5px]">
            We swapped out complex military metrics for soft, easy civic safety controllers! Here is how to trace your children in 3 simple steps:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4.5 mt-4 text-[11px] font-mono leading-normal text-slate-350">
            <div className="bg-slate-950/40 p-3 border border-slate-850 rounded-xs space-y-1">
              <span className="font-extrabold text-orange-400 block uppercase">1. SET TONGUE & DISTRICT 🇿🇦</span>
              <p className="text-slate-400 uppercase text-[9px] leading-relaxed">
                Choose any South African or global language at the very top. Changing the region instantly loads local Google Maps landmarks to navigate quicker!
              </p>
            </div>
            <div className="bg-slate-950/40 p-3 border border-slate-850 rounded-xs space-y-1">
              <span className="font-extrabold text-sky-400 block uppercase">2. READ FLIGHT ALTITUDE ▲▼</span>
              <p className="text-slate-400 uppercase text-[9px] leading-relaxed">
                Click on Mia or Noah in the device registry. The barometric sensor automatically reports if a child is deep underground in subways or elevated high up in flat apartments!
              </p>
            </div>
            <div className="bg-slate-950/40 p-3 border border-slate-850 rounded-xs space-y-1">
              <span className="font-extrabold text-rose-400 block uppercase">3. UNLOCK PRIVATE VAULT 🔐</span>
              <p className="text-slate-400 uppercase text-[9px] leading-relaxed">
                Tap on the Parental Secure Vault at the bottom! Enter default PIN <strong className="text-white">1234</strong> to manage hardware blueprints, emergency contacts, and cooperative jobs!
              </p>
            </div>
          </div>
        </div>
        
        {/* UPPER BENTO COMPONENT WRAPPER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* 1. LARGE MAP ELEMENT GRID: SPAN 7 of 12 */}
          <div className="lg:col-span-7 flex flex-col h-full min-h-[480px]">
            <InteractiveMap
              trackers={displayedTrackers}
              gateway={gateway}
              onUpdateTrackers={setTrackers}
              onUpdateGateway={setGateway}
              selectedChildId={selectedChildId}
              onSelectChild={setSelectedChildId}
              onTriggerLog={triggerLog}
              safeZones={safeZones}
              onUpdateSafeZones={setSafeZones}
              lang={lang}
              regionId={regionId}
            />
          </div>

          {/* 2. SECONDARY CONTROLS & REGISTER SIDE PANEL: SPAN 5 of 12 */}
          <div className="lg:col-span-5 flex flex-col gap-6 h-full justify-between">
            
            {/* Direct Channel list panel */}
            <div className="flex-1 min-h-[300px]">
              <RFConsole
                trackers={displayedTrackers}
                gateway={gateway}
                selectedChildId={selectedChildId}
                onSelectChild={setSelectedChildId}
                onUpdateTrackers={setTrackers}
                onTriggerLog={triggerLog}
                lang={lang}
              />
            </div>

            {/* Offline GPS Decoder Panel */}
            <div className="flex-1 min-h-[220px]">
              <EmergencyAlerts
                logs={logs}
                trackers={displayedTrackers}
                selectedChildId={selectedChildId}
                onClearLogs={handleClearLogs}
                onTriggerLog={triggerLog}
              />
            </div>

          </div>

        </div>

        {/* LOWER SECTION: PHYSICAL DISGUISED HARDWARE DESIGNER & SCIENTIFIC FEASIBILITY GUIDE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Casing Customizer Disguises */}
          <div>
            <HardwareCustomizer onTriggerLog={triggerLog} />
          </div>

          {/* Scientific blueprint knowledge base educational cards */}
          <div>
            <ScientificGuide />
          </div>

        </div>

        {/* ANONYMOUS P2P FEED & INVESTIGATIVE BOARD */}
        <div className="w-full">
          <DiscreetP2PFeed onTriggerLog={triggerLog} />
        </div>

        {/* 🔐 PRIVATE SECTION: PARENTAL SECURE LOCK VAULT (PIN: 1234) */}
        <div id="parental_private_vault" className="bg-slate-900 border border-slate-800 p-6 rounded-none shadow-2xl relative" style={{ borderTop: '4px solid #f59e0b' }}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-800 pb-4 gap-3.5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-amber-500/10 flex items-center justify-center text-amber-500 font-mono">
                {isPrivateUnlocked ? <Unlock className="w-5 h-5 animate-bounce" /> : <Lock className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="text-sm font-extrabold uppercase font-mono tracking-widest text-slate-100 flex items-center gap-2">
                  🔐 {TRANSLATIONS[lang].privateTitle}
                </h3>
                <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">{TRANSLATIONS[lang].privateBtn}</p>
              </div>
            </div>

            {/* Locked vs Unlocked Pin controls */}
            {!isPrivateUnlocked ? (
              <div className="flex items-center gap-2.5 font-mono">
                <span className="text-[9px] text-slate-500 uppercase">ACCESS CODE:</span>
                <input
                  id="vault_password_input"
                  type="password"
                  placeholder="Enter PIN (1234)"
                  value={parentPin}
                  onChange={(e) => {
                    setParentPin(e.target.value);
                    setPinError('');
                  }}
                  className="bg-slate-950 border border-slate-850 px-3 py-1.5 text-xs text-center text-orange-400 focus:outline-none focus:border-amber-500 font-bold max-w-[130px] rounded"
                />
                <button
                  onClick={() => {
                    if (parentPin === '1234') {
                      setIsPrivateUnlocked(true);
                      setPinError('');
                      triggerLog("SECURITY: Handheld satellite secure parental vault unlocked successfully using standard Parent PIN.", "success");
                    } else {
                      setUnlockAttempts(prev => prev + 1);
                      setPinError("INCORRECT COMBINATION CODE");
                      triggerLog(`SECURITY WARNING: Unsuccessful attempt to decrypt parental private partition. Attempts: ${unlockAttempts + 1}`, "critical");
                    }
                  }}
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-widest transition cursor-pointer rounded"
                >
                  UNLOCK
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setIsPrivateUnlocked(false);
                  setParentPin('');
                  triggerLog("SECURITY: Manual partition lock initiated. Handheld unit variables successfully cleared from browser cache.", "info");
                }}
                className="px-3.5 py-1.5 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-[9px] text-slate-400 font-mono tracking-widest uppercase cursor-pointer rounded"
              >
                🔒 SECURE PARTITION
              </button>
            )}
          </div>

          {pinError && (
            <div className="mt-3 p-2 bg-rose-950/40 border border-rose-900/30 text-[9px] text-rose-400 font-mono text-center uppercase tracking-wide">
              ⚠ ACCESS DENIED: {pinError} (DEFAULT FOR DEMO IS "1234")
            </div>
          )}

          {/* Locked Overlay teaser */}
          {!isPrivateUnlocked && (
            <div className="py-12 text-center space-y-3 font-mono text-xs select-none">
              <span className="text-3xl filter grayscale opacity-40">🔐</span>
              <p className="text-slate-500 uppercase tracking-widest text-[9.5px] max-w-md mx-auto leading-relaxed">
                Vault offline. Please type passcode <strong className="text-slate-300">1234</strong> in key input selector to open backup guardian alerts, DIY physical tracker footprints, and autonomous co-op placement cards.
              </p>
            </div>
          )}

          {/* Unlocked Private Partition components */}
          {isPrivateUnlocked && (
            <div className="mt-6 grid grid-cols-1 xl:grid-cols-3 gap-6">

              {/* Sub-Panel 1: Private Back-up Emergency Dispatch numbers */}
              <div className="bg-slate-950/80 border border-slate-850 p-4.5 space-y-4 font-mono text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-850 pb-2.5 block flex items-center gap-1.5">
                  <span className="text-amber-500">☎</span>
                  EMERGENCY DIALERS REGISTER
                </span>

                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {parentContacts.map((contact, idx) => (
                    <div key={idx} className="p-3 bg-slate-900/50 border border-slate-850 flex items-center justify-between gap-1.5">
                      <div className="space-y-0.5">
                        <div className="font-bold text-slate-300 text-[10.5px] uppercase">{contact.name}</div>
                        <div className="text-[9.5px] text-slate-500">{contact.phone}</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={contact.isAlertEnabled}
                        onChange={() => {
                          const updated = [...parentContacts];
                          updated[idx] = { ...contact, isAlertEnabled: !contact.isAlertEnabled };
                          setParentContacts(updated);
                          triggerLog(`CONFIG: Adjusted active alerts trigger for [${contact.name}].`, "info");
                        }}
                        className="w-3.5 h-3.5 rounded accent-orange-500 cursor-pointer"
                        title="Toggle instant satellite forwarding"
                      />
                    </div>
                  ))}
                </div>

                {/* Create custom alert subscriber */}
                <div className="pt-2 border-t border-slate-850 space-y-2">
                  <span className="text-[9px] text-slate-500 uppercase block font-bold">ADD SATELLITE GUARDIAN:</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Name / Organization"
                      value={newContactName}
                      onChange={(e) => setNewContactName(e.target.value)}
                      className="bg-slate-900 border border-slate-850 text-[10px] px-2 py-1.5 text-slate-200 focus:outline-none focus:border-orange-500 w-full"
                    />
                    <input
                      type="text"
                      placeholder="Phone / Email"
                      value={newContactPhone}
                      onChange={(e) => setNewContactPhone(e.target.value)}
                      className="bg-slate-900 border border-slate-850 text-[10px] px-2 py-1.5 text-slate-200 focus:outline-none focus:border-orange-500 w-full"
                    />
                  </div>
                  <button
                    onClick={() => {
                      if (newContactName.trim() && newContactPhone.trim()) {
                        setParentContacts([...parentContacts, { name: newContactName, phone: newContactPhone, isAlertEnabled: true }]);
                        triggerLog(`SATELLITE CONFIG: Supplemented private database with new forward receiver [${newContactName}].`, "success");
                        setNewContactName('');
                        setNewContactPhone('');
                      }
                    }}
                    className="w-full py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[9.5px] text-slate-305 font-bold uppercase transition rounded cursor-pointer"
                  >
                    ADD NEW CONTACT
                  </button>
                </div>
              </div>


              {/* Sub-Panel 2: Physical Tracker Assembly Guide (Solder Blueprint) */}
              <div className="bg-slate-950/80 border border-slate-850 p-4.5 space-y-3 font-mono text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-850 pb-2.5 block flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-orange-500" />
                  🛠️ DIY PHYSICAL LORA ASSEMBLY BLUEPRINT
                </span>

                <div className="space-y-2 text-[10px] text-slate-400 leading-relaxed max-h-[280px] overflow-y-auto pr-1">
                  <div className="p-2 bg-slate-900/40 border border-slate-850 rounded">
                    <strong className="text-slate-300 block mb-0.5 uppercase">1. CHIP PARTS TO PURCHASE ($8 total):</strong>
                    - ESP32 NodeMCU Development Module (any standard microchip)<br />
                    - RFM95W LoRa Transceiver breakout board (915 MHz/868 MHz ISM)<br />
                    - 400mAh LiPo thin battery module (lasts up to 96 hours continuous)
                  </div>

                  <div className="p-2 bg-slate-900/40 border border-slate-850 rounded">
                    <strong className="text-slate-300 block mb-0.5 uppercase">2. PINOUT SOLDER DIAGRAM SCHEMATIC:</strong>
                    - <strong className="text-orange-400">GPIO 5</strong> (ESP32 Pin) → <strong className="text-slate-300">SCK</strong> (RFM95)<br />
                    - <strong className="text-orange-400">GPIO 19</strong> (ESP32 Pin) → <strong className="text-slate-300">MISO</strong> (RFM95)<br />
                    - <strong className="text-orange-405">GPIO 27</strong> (ESP32 Pin) → <strong className="text-slate-300">NSS</strong> (RFM95)<br />
                    - Connect simple copper wire loop (8.2cm) to <strong className="text-slate-300">ANT</strong> pin to act as a stealth civilian antenna!
                  </div>

                  <div className="p-2 bg-slate-900/40 border border-slate-850 rounded">
                    <strong className="text-slate-300 block mb-0.5 uppercase">3. DISPLACEMENT / ENCLOSURE SHELLS:</strong>
                    - Slip the flat soldered circuit board beneath standard orthopedic shoe inserts (orthotic heels), inside plastic backpack zipper caps, or flower design hairpins for completely covert carrying.
                  </div>

                  <div className="p-2 bg-slate-900/40 border border-slate-850 rounded">
                    <strong className="text-slate-300 block mb-1 uppercase">4. MAKERSPACE SOLDER HUBS:</strong>
                    Visit any of these neighborhood labs to solder parts collectively for free:<br />
                    📍 <strong className="text-slate-200">Woodside innovation Cape Town</strong> (Gardens)<br />
                    📍 <strong className="text-slate-200">The MakerSpace Durban Central</strong> (Berea)<br />
                    📍 <strong className="text-slate-200">Johannesburg Tanimu Solder Hub</strong> (Braamfontein)
                  </div>

                  <div className="p-2.5 bg-slate-950 border border-amber-500/10 space-y-1.5">
                    <span className="text-[9px] text-amber-500 block uppercase font-extrabold">ARDUINO MICROCODE SYSTEM FIRMWARE:</span>
                    <pre className="text-[8.5px] bg-slate-900 p-2 text-slate-300 overflow-x-auto select-all uppercase">
{`#include <SPI.h>
#include <LoRa.h>

void setup() {
  LoRa.setPins(27, 14, 26);
  if (LoRa.begin(915E6)) {
    LoRa.setTxPower(20); // Reach 4.5km line-of-sight
  }
}

void loop() {
  LoRa.beginPacket();
  LoRa.print("KHENINA_TAG01: OK,Z=" + String(readAltitude()));
  LoRa.endPacket();
  delay(15000); // Send sync packet over RF each 15 seconds
}`}
                    </pre>
                  </div>
                </div>
              </div>


              {/* Sub-Panel 3: Autonomous Mesh Co-op Jobs Placement ledger */}
              <div className="bg-slate-950/80 border border-slate-850 p-4.5 space-y-4 font-mono text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-850 pb-2.5 block flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
                  📢 DECENTRALIZED MESH COOPERATIVE JOBS LEDGER
                </span>

                <p className="text-[9px] text-slate-500 uppercase leading-relaxed leading-tight">
                  This application features a built-in decentralized escrow pool. Home gate sponsorships fund local citizens walking escort routes and maintaining active RF relay posts!
                </p>

                <div className="space-y-2 max-h-[170px] overflow-y-auto pr-1">
                  {coopEscorts.map((escort) => (
                    <div key={escort.id} className="p-2.5 bg-slate-900/60 border border-slate-850 space-y-1 rounded-sm">
                      <div className="flex items-center justify-between text-[10px]">
                        <strong className="text-slate-350">{escort.name}</strong>
                        <span className="text-[8.5px] text-emerald-400 px-1 border border-emerald-500/20 uppercase rounded-sm">{escort.status}</span>
                      </div>
                      <div className="flex items-center justify-between text-[9px] text-slate-500 uppercase font-mono">
                        <span>ROLE: {escort.badge}</span>
                        <span>{escort.wage}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-850 space-y-2.5">
                  <div className="flex items-center justify-between text-[9.5px]">
                    <span className="text-slate-550 uppercase">TOWNSHIP SPONSOR FUND:</span>
                    <strong className="text-orange-400">R{securityPoolBalance.toLocaleString()} ZAR</strong>
                  </div>

                  <button
                    onClick={() => {
                      setIsHiringActive(true);
                      setHiredCount(prev => prev + 3);
                      setLatestHiredName("Johannesburg Outer Relays Active");
                      setSecurityPoolBalance(prev => Math.max(0, prev - 41500));
                      
                      triggerLog("SYSTEM: Cooperative ledger spontaneously hired 3 vetted local escorts in Musina Corridor using sponsorship fund ledger to deploy sub-GHz gateways.", "success");
                    }}
                    className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black text-[10px] tracking-wider uppercase transition cursor-pointer rounded flex items-center justify-center gap-1"
                  >
                    🚀 ACTIVATE NEIGHBORHOOD AUTO-EMPLOYMENT
                  </button>
                  <p className="text-[8.5px] text-slate-500 text-center uppercase leading-none">
                    Funds will automatically match standby local guardians to active walk maps!
                  </p>
                </div>
              </div>

            </div>
          )}
        </div>

      </main>
    </div>
  );
}
