/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Radio, 
  Battery, 
  Activity, 
  Waves, 
  Send, 
  Zap, 
  AlertTriangle, 
  CheckCircle2, 
  Heart,
  ChevronRight,
  ShieldClose,
  Compass,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { ChildTracker, RFGateway } from '../types';
import { AppLanguage, TRANSLATIONS } from '../translations';

interface RFConsoleProps {
  trackers: ChildTracker[];
  gateway: RFGateway;
  selectedChildId: string | null;
  onSelectChild: (id: string | null) => void;
  onUpdateTrackers: (updated: ChildTracker[]) => void;
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'critical' | 'success') => void;
  lang: AppLanguage;
}

export default function RFConsole({
  trackers,
  gateway,
  selectedChildId,
  onSelectChild,
  onUpdateTrackers,
  onTriggerLog,
  lang
}: RFConsoleProps) {
  
  // Send RF interrogation ping
  const handlePingTracker = (trackerId: string, name: string) => {
    onTriggerLog(`TX BROADCAST: Sent Sub-GHz interrogation wave (0x5A packet) to node [${name.toUpperCase()}]. Waiting for RF reply...`, 'info');
    
    // Set matching tracker as actively pinging in UI
    const updatedWithPing = trackers.map((t) => {
      if (t.id === trackerId) {
        return { ...t, isPinging: true };
      }
      return t;
    });
    onUpdateTrackers(updatedWithPing);

    // Simulate reply delay
    setTimeout(() => {
      const finalUpdated = trackers.map((t) => {
        if (t.id === trackerId) {
          return { 
            ...t, 
            isPinging: false,
            lastPing: "Just now",
            signal: Math.min(-35, t.signal + Math.round(Math.random() * 8 - 4)) 
          };
        }
        return t;
      });
      onUpdateTrackers(finalUpdated);
      onTriggerLog(`RX LOCK: Received GPS acknowledgment payload from [${name}]. Latitude/Longitude offset matched local cached frame.`, 'success');
    }, 1200);
  };

  const handlePingAll = () => {
    onTriggerLog(`TX BROADCAST ALL: Initiated global Sub-GHz gateway mesh ping on frequency [${gateway.frequency} MHz]...`, 'info');
    
    const updated = trackers.map((t) => ({ ...t, isPinging: true }));
    onUpdateTrackers(updated);

    setTimeout(() => {
      const final = trackers.map((t) => ({ 
        ...t, 
        isPinging: false, 
        lastPing: "Just now" 
      }));
      onUpdateTrackers(final);
      onTriggerLog("RX GRID SYNC: All active nodes returned positive offline GPS beacons.", "success");
    }, 1500);
  };

  // Helper to render Signal Strength meter
  const getSignalMeta = (dBm: number) => {
    if (dBm > -65) return { text: "Excellent LO-S", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" };
    if (dBm > -85) return { text: "Good (P2P)", color: "text-teal-400 bg-teal-500/10 border-teal-500/20" };
    if (dBm > -105) return { text: "Weak Attenuation", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" };
    return { text: "Fringe Zone / Loss Warning", color: "text-red-400 bg-red-500/10 border-red-500/20" };
  };

  const getDisguiseLabel = (type: string) => {
    switch (type) {
      case 'sole': return '👞 Orthotic Sole';
      case 'button': return '🎛️ Coat Button';
      case 'zipper': return '🎒 Zipper Tag';
      case 'patch': return '🧵 Clothing Hem';
      default: return '🛰️ RFID Tag';
    }
  };

  return (
    <div id="rf_console_panel" className="bg-slate-900/60 border border-slate-800 rounded-none p-5 shadow-2xl flex flex-col justify-between h-full">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-orange-500 animate-pulse" />
            <h2 className="text-xs font-bold tracking-widest text-slate-400 uppercase font-mono">RF Link & Device Registry</h2>
          </div>
          <button
            id="ping_all_btn"
            onClick={handlePingAll}
            className="px-3 py-1.5 border border-slate-700 text-[9px] font-bold tracking-widest uppercase bg-slate-800 text-orange-400 hover:bg-orange-500 hover:text-slate-950 transition-all duration-200 rounded-none cursor-pointer"
          >
            INTERROGATE ALL
          </button>
        </div>

        {/* Device Rows List */}
        <div id="tracker_registry_list" className="space-y-2.5 max-h-[290px] overflow-y-auto pr-1">
          {trackers.map((tracker) => {
            const isSelected = tracker.id === selectedChildId;
            const signalMeta = getSignalMeta(tracker.signal);
            
            // Render colors dynamically based on safety status
            let statusColor = "ring-emerald-500/30 text-emerald-400";
            let statusIcon = <CheckCircle2 className="w-3.5 h-3.5" />;
            
            if (tracker.status === 'warning') {
              statusColor = "ring-amber-500/30 text-amber-400";
              statusIcon = <AlertTriangle className="w-3.5 h-3.5" />;
            } else if (tracker.status === 'critical') {
              statusColor = "ring-red-500/40 text-red-400";
              statusIcon = <AlertTriangle className="w-3.5 h-3.5" />;
            }

            return (
              <div
                key={tracker.id}
                onClick={() => onSelectChild(isSelected ? null : tracker.id)}
                className={`flex flex-col p-3 rounded-r border-y border-r cursor-pointer select-none transition duration-250 ${
                  isSelected 
                    ? 'bg-slate-900 border-slate-800 border-l-4 border-orange-500 shadow-[0_4px_12px_rgba(249,115,22,0.15)]' 
                    : 'bg-slate-900/50 border-slate-805/60 border-l-4 border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {/* Status Glow */}
                    <div className={`w-2 h-2 rounded-full ${
                      tracker.status === 'safe' ? 'bg-emerald-500 animate-pulse' :
                      tracker.status === 'warning' ? 'bg-amber-500 animate-[ping_1.5s_infinite]' :
                      'bg-red-500 animate-[ping_0.8s_infinite]'
                    }`} />
                    <span className="font-bold text-xs text-slate-200 font-mono tracking-wide">{tracker.name}</span>
                  </div>

                  {/* Disguise Label Tag */}
                  <span className="text-[10px] text-slate-400 font-mono">{getDisguiseLabel(tracker.formFactor)}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-slate-400">
                  {/* Signal Strength Column */}
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] text-slate-500">RF POWER</span>
                    <span className={`font-semibold ${tracker.signal < -95 ? 'text-red-400 font-bold' : 'text-slate-300'}`}>
                      {tracker.signal} dBm
                    </span>
                  </div>

                  {/* Battery Level Column */}
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] text-slate-500 font-mono">BATTERY LIFE</span>
                    <span className={`font-semibold flex items-center gap-1 ${tracker.battery < 20 ? 'text-red-400 font-bold' : 'text-slate-300'}`}>
                      <Battery className="w-3 h-3 text-slate-500 inline" />
                      {Math.ceil(tracker.battery)}%
                    </span>
                  </div>

                  {/* Status column */}
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] text-slate-500">RF CHANNEL STATUS</span>
                    <span className={`font-semibold capitalize truncate ${tracker.status === 'safe' ? 'text-emerald-400' : tracker.status === 'warning' ? 'text-amber-400' : 'text-red-500 font-bold'}`}>
                      {tracker.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Z-Axis Altitude sensor data section */}
                <div className="mt-2.5 pt-1.5 border-t border-slate-800/40 flex items-center justify-between text-[11px] font-mono text-slate-300">
                  <span className="text-[9px] text-slate-500 flex items-center gap-1 uppercase">
                    {tracker.altitude && tracker.altitude < 0 ? (
                      <ArrowDown className="w-3 h-3 text-rose-400 animate-pulse" />
                    ) : (
                      <ArrowUp className="w-3 h-3 text-sky-400 animate-pulse" />
                    )}
                    {TRANSLATIONS[lang].elevationLevel.split(' ')[0]} HEIGHT:
                  </span>
                  <span className={`font-bold text-[10.5px] ${tracker.altitude && tracker.altitude < 0 ? 'text-rose-400 bg-rose-500/10 px-1 rounded-sm' : 'text-slate-100'}`}>
                    {tracker.altitude?.toFixed(1)}m ({tracker.altitudeLabel})
                  </span>
                </div>

                {/* Interactive slide drawer for active child */}
                {isSelected && (
                  <div className="mt-3 pt-2 border-t border-slate-700/60 flex items-center justify-between gap-2">
                    <span className="text-[9px] text-slate-500 font-mono italic">
                      Last RF Packet: {tracker.lastPing}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // prevent closing row
                        handlePingTracker(tracker.id, tracker.name);
                      }}
                      disabled={tracker.isPinging}
                      className="px-2.5 py-1.5 bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-[10px] text-slate-950 font-extrabold rounded-none font-mono flex items-center gap-1 transition-colors uppercase tracking-wider"
                    >
                      {tracker.isPinging ? (
                        <>🛜 L-LOCK...</>
                      ) : (
                        <>
                          <Send className="w-2.5 h-2.5" />
                          QUERY PING
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Gateway Telemetry Footer stats */}
      <div className="mt-4 pt-4 border-t border-slate-800 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            Gateway Frequency:
          </span>
          <span className="text-slate-200">
            {gateway.frequency} MHz (ISM Band)
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <Waves className="w-3.5 h-3.5 text-sky-400" />
            Duty Cycle Cap:
          </span>
          <span className="text-slate-200">1.0% (Compliance Lock)</span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            Point-To-Point Hops:
          </span>
          <span className="text-slate-200">Direct RF Mesh Line</span>
        </div>
      </div>
    </div>
  );
}
