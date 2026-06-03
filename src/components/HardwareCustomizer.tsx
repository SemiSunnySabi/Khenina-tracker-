/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  Sliders, 
  Info, 
  Battery, 
  Weight, 
  EyeOff, 
  Zap, 
  Check, 
  TrendingUp, 
  SlidersHorizontal 
} from 'lucide-react';
import { HardwareFormFactor } from '../types';

interface DisguiseProfile {
  id: HardwareFormFactor;
  name: string;
  tagline: string;
  stealth: number; // 0-100
  comfort: number; // 0-100
  batteryLifeDays: number;
  weightGrams: number;
  bestFitProducts: string;
  rfRangeRating: string;
  installationDescription: string;
  recommendedBattery: string;
}

const DISGUISE_PROFILES: DisguiseProfile[] = [
  {
    id: 'sole',
    name: "Orthotic Shoe Sole Insert",
    tagline: "Unnoticeable step-activated tracking enclosed under standard orthotic foam.",
    stealth: 99,
    comfort: 95,
    batteryLifeDays: 45, // larger space for battery
    weightGrams: 14,
    bestFitProducts: "School Sneakers, Boots, Athletic Shoes",
    rfRangeRating: "Medium-High (Utilizes ground reflections)",
    installationDescription: "The ultra-thin flexible PCB & coin antenna are slipped beneath the fabric liner of a replacement comfort orthotic sole. Fully sealed against sweat/water.",
    recommendedBattery: "3.7V Ultra-Thin Lithium-Polymer (LiPo) Foil 240mAh cell."
  },
  {
    id: 'button',
    name: "Coat / Denim Disguised Button",
    tagline: "Looks exactly like a classic 25mm dark double-rim composite button.",
    stealth: 96,
    comfort: 98,
    batteryLifeDays: 14, // small coin cell
    weightGrams: 7,
    bestFitProducts: "Winter Coats, Sweaters, Denim Jackets",
    rfRangeRating: "High (High elevation on clothing body)",
    installationDescription: "Sews directly on standard coat placement hole threads. Outer layer is customized resin printed matching typical horn/wood textures to bypass kidnapper visual search.",
    recommendedBattery: "CR1025 or CR1220 3.0V High-Density Lithium Coin Battery."
  },
  {
    id: 'zipper',
    name: "Decorative Backpack Zipper Charm",
    tagline: "Disguised as a typical plastic zipper toggle or small toy charm.",
    stealth: 82,
    comfort: 100,
    batteryLifeDays: 30,
    weightGrams: 11,
    bestFitProducts: "School Backpacks, Lunch Boxes, Soft Pencil Cases",
    rfRangeRating: "Excellent (Hangs directly in open air)",
    installationDescription: "Clips directly to the metal slider of any backpack zipper. The loop uses thin stainless steel reinforced cable that resists generic pull removal.",
    recommendedBattery: "Dual layered parallel CR1616 cells with low power regulator."
  },
  {
    id: 'patch',
    name: "Iron-On Waistband Fabric Patch",
    tagline: "A comfortable, bendable fabric-encased tracker sewn into clothes.",
    stealth: 94,
    comfort: 90,
    batteryLifeDays: 21,
    weightGrams: 9,
    bestFitProducts: "School Trousers, Jeans, Skirts, Inner Collar",
    rfRangeRating: "Medium (Body attenuation affects sub-GHz signal slightly)",
    installationDescription: "Ironed or stitched directly onto the inside waistband or collar. The housing is made of a breathable, waterproof TPU capsule protecting the circuitry during washes.",
    recommendedBattery: "Flexible Solid-State Polymer battery (Lithium Ceramic)."
  }
];

interface HardwareCustomizerProps {
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'critical' | 'success') => void;
}

export default function HardwareCustomizer({ onTriggerLog }: HardwareCustomizerProps) {
  const [selectedFactor, setSelectedFactor] = useState<HardwareFormFactor>('sole');
  const [powerMode, setPowerMode] = useState<'stealth' | 'balanced' | 'interval'>('balanced');
  const [antennaType, setAntennaType] = useState<'flexible' | 'ceramic' | 'helical'>('flexible');
  
  const activeProfile = DISGUISE_PROFILES.find(p => p.id === selectedFactor) || DISGUISE_PROFILES[0];

  // Calculations based on modes
  let batteryMultiplier = 1;
  let rfRangePenalty = "";
  let sleepIntervalLabel = "";

  if (powerMode === 'stealth') {
    batteryMultiplier = 1.8;
    rfRangePenalty = "Slightly reduced power to preserve batteries";
    sleepIntervalLabel = "Active on motion only; idle sleep intervals of 4 mins.";
  } else if (powerMode === 'interval') {
    batteryMultiplier = 2.4;
    rfRangePenalty = "Sustained optimal RF signal bursts";
    sleepIntervalLabel = "Smart Sleep: Multi-sensor step analysis triggers transmission only upon location shift.";
  } else {
    batteryMultiplier = 1.0;
    rfRangePenalty = "Full +20dBm Sub-GHz transmission power";
    sleepIntervalLabel = "Continuous: Heartbeat beacon every 30 seconds.";
  }

  const handleApplyDisguise = () => {
    onTriggerLog(`SYSTEM CONFIG: Successfully locked Disguise Profile: [${activeProfile.name}]. Simulated telemetry variables updated.`, 'success');
  };

  return (
    <div id="hardware_customizer_panel" className="bg-slate-900/60 border border-slate-800 rounded-none p-5 shadow-2xl flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sliders className="w-5 h-5 text-orange-500" />
          <h2 className="text-xs font-bold tracking-widest text-slate-400 uppercase font-mono">Discreet Tracker Designer</h2>
        </div>

        <p className="text-xs text-slate-400 mb-4 leading-relaxed font-mono">
          To combat risk of immediate removal by unauthorized third parties, secure children trackers should lack identifying brand tags. Select different stealth profile casings below:
        </p>

        {/* Casing Tabs */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          {DISGUISE_PROFILES.map((p) => {
            const isSelected = p.id === selectedFactor;
            return (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedFactor(p.id);
                  onTriggerLog(`HARDWARE: Simulating physical hardware enclosure profile swap to [${p.name}]`, 'info');
                }}
                className={`py-2 px-3 text-left rounded-none border text-xs transition duration-200 cursor-pointer ${
                  isSelected 
                    ? 'bg-slate-900 border-l-4 border-orange-500 border-y border-r border-slate-800 text-orange-400 shadow-md' 
                    : 'bg-slate-950 border-slate-850 text-slate-400 hover:bg-slate-900'
                }`}
              >
                <div className="font-bold flex items-center justify-between font-mono uppercase tracking-wider">
                  <span>{p.name.split(' ')[1] || p.name}</span>
                  {isSelected && <div className="w-1.5 h-1.5 bg-orange-500 rounded-none animate-pulse" />}
                </div>
                <div className="text-[10px] text-slate-500 line-clamp-1 mt-0.5 font-mono">{p.name}</div>
              </button>
            );
          })}
        </div>

        {/* Active Profile Info */}
        <div className="bg-slate-950/80 border border-slate-850 rounded-none p-4.5 mb-5 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-300 font-mono tracking-widest">{activeProfile.name.toUpperCase()}</h3>
              <p className="text-[10px] text-orange-400 mt-1 italic font-mono uppercase tracking-tight">{activeProfile.tagline}</p>
            </div>
            <span className="text-[9px] px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-none font-mono">
              WEIGHT: {activeProfile.weightGrams}G
            </span>
          </div>

          {/* Rating meters */}
          <div className="grid grid-cols-2 gap-4">
            {/* Stealth meter */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>Stealth Rating:</span>
                <span className="text-emerald-400 font-bold">{activeProfile.stealth}%</span>
              </div>
              <div className="w-full bg-slate-800 h-1 rounded-none overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-none transition-all duration-500" 
                  style={{ width: `${activeProfile.stealth}%` }} 
                />
              </div>
            </div>

            {/* Comfort Meter */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>Child Comfort Index:</span>
                <span className="text-orange-400 font-bold">{activeProfile.comfort}%</span>
              </div>
              <div className="w-full bg-slate-800 h-1 rounded-none overflow-hidden">
                <div 
                  className="bg-orange-500 h-full rounded-none transition-all duration-500" 
                  style={{ width: `${activeProfile.comfort}%` }} 
                />
              </div>
            </div>
          </div>

          {/* Detailed specifications */}
          <div className="border-t border-slate-850 pt-3 space-y-2 text-[11px] font-mono leading-relaxed">
            <div className="flex justify-between text-slate-400">
              <span>Best-Fit Placement:</span>
              <span className="text-slate-300 text-right max-w-[150px] truncate">{activeProfile.bestFitProducts}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Sub-GHz Ant. Output:</span>
              <span className="text-slate-300 text-right">{activeProfile.rfRangeRating}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Recommended Battery:</span>
              <span className="text-orange-400 text-right max-w-[150px] truncate" title={activeProfile.recommendedBattery}>{activeProfile.recommendedBattery}</span>
            </div>
            <div className="text-slate-500 text-[10px] mt-1.5 italic border-l-2 border-slate-800 pl-2 uppercase tracking-tight">
              <strong>Integration Steps:</strong> {activeProfile.installationDescription}
            </div>
          </div>
        </div>

        {/* Battery Power Management Settings */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono text-slate-300 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-orange-500" />
              MICRO-POWER PROFILES
            </span>
            <span className="text-[9px] px-1.5 py-0.5 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-none font-mono tracking-wider">
              EST. BATTERY: {Math.round(activeProfile.batteryLifeDays * batteryMultiplier)} DAYS
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {/* balanced */}
            <button
              onClick={() => {
                setPowerMode('balanced');
                onTriggerLog("HARDWARE: Selected Continuous Heartbeat Profile. Radio packets sent at static 30s rate.", "info");
              }}
              className={`p-2 rounded-none border text-left transition select-none cursor-pointer ${
                powerMode === 'balanced' 
                  ? 'bg-slate-900 border-l-4 border-orange-500 border-y border-r border-slate-800 text-slate-200' 
                  : 'bg-slate-950 border-slate-850 text-slate-500 hover:text-slate-300'
              }`}
            >
              <div className="font-bold text-[9px] uppercase font-mono tracking-wider">Continuous</div>
              <div className="text-[8px] text-slate-500 mt-0.5 leading-tight">Every 30s</div>
            </button>

            {/* smart standby */}
            <button
              onClick={() => {
                setPowerMode('interval');
                onTriggerLog("HARDWARE: Enabled Motion Triggered Sleep Cycle. Internal accelerometer disables RF radio when child sits still.", "success");
              }}
              className={`p-2 rounded-none border text-left transition select-none cursor-pointer ${
                powerMode === 'interval' 
                  ? 'bg-slate-900 border-l-4 border-orange-500 border-y border-r border-slate-800 text-orange-400' 
                  : 'bg-slate-950 border-slate-850 text-slate-500 hover:text-slate-300'
              }`}
            >
              <div className="font-bold text-[9px] uppercase font-mono tracking-wider text-orange-400">Smart Step</div>
              <div className="text-[8px] text-slate-500 mt-0.5 leading-tight">Kinetic Walk</div>
            </button>

            {/* extreme power saver */}
            <button
              onClick={() => {
                setPowerMode('stealth');
                onTriggerLog("HARDWARE: Initiated Ultra Stealth Deep sleep profile. Radio signals burst coordinates only during active emergency ping queries.", "warning");
              }}
              className={`p-2 rounded-none border text-left transition select-none cursor-pointer ${
                powerMode === 'stealth' 
                  ? 'bg-slate-900 border-l-4 border-orange-500 border-y border-r border-slate-800 text-yellow-400' 
                  : 'bg-slate-950 border-slate-850 text-slate-500 hover:text-slate-300'
              }`}
            >
              <div className="font-bold text-[9px] uppercase font-mono tracking-wider text-yellow-500 font-semibold">Eco-Silent</div>
              <div className="text-[8px] text-slate-500 mt-0.5 leading-tight">Emergency</div>
            </button>
          </div>

          <div className="p-2.5 bg-slate-950 rounded-none text-[10px] font-mono text-slate-400 border border-slate-850 leading-relaxed uppercase tracking-tight">
            <span className="text-orange-500 font-bold uppercase tracking-wider">RF BROADCAST DUTY LEVEL:</span> {sleepIntervalLabel}
            <br />
            <span className="text-slate-500">SIGNAL IMPACT: {rfRangePenalty}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-800 pt-4">
        <button
          onClick={handleApplyDisguise}
          className="w-full py-2.5 bg-orange-500 hover:bg-orange-400 text-slate-950 font-black text-xs rounded-none font-mono flex items-center justify-center gap-1.5 transition uppercase tracking-widest cursor-pointer shadow-[0_4px_15px_rgba(249,115,22,0.15)]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          SYNC DESIGN TO HARDWARE NODE
        </button>
      </div>
    </div>
  );
}
