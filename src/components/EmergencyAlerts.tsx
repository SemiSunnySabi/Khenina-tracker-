/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldAlert, 
  MapPin, 
  Copy, 
  Check, 
  AlertOctagon, 
  BellRing, 
  Trash2, 
  Share2, 
  Volume2, 
  VolumeX,
  Compass
} from 'lucide-react';
import { ChildTracker, SystemLog } from '../types';

interface EmergencyAlertsProps {
  logs: SystemLog[];
  trackers: ChildTracker[];
  selectedChildId: string | null;
  onClearLogs: () => void;
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'critical' | 'success') => void;
}

export default function EmergencyAlerts({
  logs,
  trackers,
  selectedChildId,
  onClearLogs,
  onTriggerLog
}: EmergencyAlertsProps) {
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Grab the coordinates of the selected child, or the first child, to export
  const selectedTracker = trackers.find(t => t.id === selectedChildId) || trackers[0];

  // Convert simulated coordinate offset to realistic GPS format: e.g. -33.8688° S, 151.2093° E
  const getSimulatedGPSCoords = (tracker: ChildTracker) => {
    // Generate realistic relative coordinates based on offset
    const latBase = -33.8688 + (tracker.lat / 100000);
    const lngBase = 151.2093 + (tracker.lng / 100000);
    return {
      lat: latBase.toFixed(6),
      lng: lngBase.toFixed(6),
      rawDMS: `${Math.abs(Math.floor(latBase))}°${Math.floor((Math.abs(latBase) % 1) * 60)}'N, ${Math.abs(Math.floor(lngBase))}°${Math.floor((Math.abs(lngBase) % 1) * 60)}'E`
    };
  };

  const gpsData = selectedTracker ? getSimulatedGPSCoords(selectedTracker) : { lat: '0.000000', lng: '0.000000', rawDMS: '' };

  const handleCopyCoordinates = () => {
    const textToCopy = `LATITUDE: ${gpsData.lat}, LONGITUDE: ${gpsData.lng} - SATELLITE RF SEARCH LOCATOR (DMS ${gpsData.rawDMS})`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedIndex(selectedTracker.id);
    onTriggerLog(`SYSTEM: Exported offline coordinates for [${selectedTracker.name.toUpperCase()}] to clipboard dashboard layer. Ready for VHF/UHF voice transmission or SMS payload.`, 'success');
    
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  return (
    <div id="emergency_alerts_panel" className="bg-slate-900/60 border border-slate-800 rounded-none p-5 shadow-2xl flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-orange-500 animate-[pulse_1.5s_infinite]" />
            <h2 className="text-xs font-bold tracking-widest text-slate-400 uppercase font-mono">Emergency Alert & GPS Decoder</h2>
          </div>
          <button
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              onTriggerLog(`AUDIO: Secure handheld warning beeps turned ${!soundEnabled ? 'ON' : 'SILENCED'}.`, 'info');
            }}
            className="p-1 px-2.5 border border-slate-700 bg-slate-800 text-[10px] font-mono font-bold tracking-wider hover:text-orange-500 transition text-slate-300 flex items-center gap-1 rounded-none cursor-pointer"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-orange-500" />
                <span>ALARM ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-slate-500">MUTED</span>
              </>
            )}
          </button>
        </div>

        {/* Decoder / Emergency GPS Broadcast Module */}
        <div className="bg-slate-950/90 border border-slate-850 rounded-none p-4 mb-4 space-y-3 relative overflow-hidden">
          <div className="absolute top-1.5 right-1.5 text-[8px] font-mono px-1.5 py-0.5 bg-orange-500/10 text-orange-400 border border-orange-500/15 rounded-none flex items-center gap-1 uppercase tracking-widest font-extrabold">
            <AlertOctagon className="w-3 h-3" />
            STANDALONE OFFLINE EXPORT
          </div>

          <p className="text-[10px] text-slate-500 font-mono tracking-widest leading-relaxed uppercase">
            🔍 RECON COORDINATES OVER VHF AMATEUR VOICE DISPATCH:
          </p>

          <div className="bg-slate-900/60 border border-slate-850 p-2.5 text-[11px] font-mono rounded-none space-y-1.5 text-slate-300">
            <div className="flex justify-between">
              <span>ACTIVE TARGET ID:</span>
              <strong className="text-orange-400 font-black font-mono">{selectedTracker?.name?.toUpperCase() || "N/A"}</strong>
            </div>
            <div className="flex justify-between">
              <span>GPS LATITUDE:</span>
              <strong className="text-slate-100 font-bold">{gpsData.lat}</strong>
            </div>
            <div className="flex justify-between">
              <span>GPS LONGITUDE:</span>
              <strong className="text-slate-100 font-bold">{gpsData.lng}</strong>
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-850">
              <span>MGRS/DMS GRID:</span>
              <span className="text-slate-400 font-semibold">{gpsData.rawDMS}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="copy_coords_btn"
              onClick={handleCopyCoordinates}
              className="flex-1 py-1.5 bg-orange-500 hover:bg-orange-400 text-[10px] text-slate-950 font-black font-mono rounded-none border border-orange-600 flex items-center justify-center gap-1.5 transition uppercase tracking-wider cursor-pointer shadow-[0_3px_10px_rgba(249,115,22,0.1)]"
            >
              {copiedIndex === selectedTracker?.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-slate-950" />
                  <span className="text-slate-950">COPIED TO CLIPBOARD!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>COPY SECURE GPS STRINGS</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Telemetry Event Logs Log */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
            <span className="font-bold uppercase tracking-widest text-slate-400">SYSTEM EVENT LOG (LOCAL BUFFER)</span>
            {logs.length > 0 && (
              <button 
                onClick={onClearLogs}
                className="text-slate-500 hover:text-slate-300 flex items-center gap-0.5 cursor-pointer uppercase font-bold text-[9px] tracking-wider"
              >
                <Trash2 className="w-3 h-3 text-orange-500" />
                Clear
              </button>
            )}
          </div>

          <div id="telemetry_logs_buffer" className="h-[125px] overflow-y-auto bg-slate-950 rounded-none p-2.5 border border-slate-850 font-mono text-[10px] space-y-1.5">
            {logs.length === 0 ? (
              <p className="text-slate-600 italic text-center py-8">Static noise. All sub-GHz radio links quiet and locked.</p>
            ) : (
              logs.map((log) => {
                let logColor = "text-slate-400";
                if (log.type === 'critical') logColor = "text-red-400 border-l-2 border-red-500 pl-1.5 font-bold";
                else if (log.type === 'warning') logColor = "text-amber-400 border-l-2 border-amber-500 pl-1.5";
                else if (log.type === 'success') logColor = "text-orange-400 pl-1.5";
                
                return (
                  <div key={log.id} className={`pb-1 border-b border-slate-900 last:border-0 ${logColor}`}>
                    <span className="text-slate-500 mr-1">[{log.timestamp}]</span>
                    {log.message}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-850 text-[10px] text-slate-500 font-mono leading-relaxed bg-slate-950/40 p-2.5 rounded-none border border-slate-850/60">
        ⚠️ <strong>Offline Protocol:</strong> In kidnapper scenarios, a cellular-dependent tracker can be disabled with simple RF signal jammers (cellular bands are easy to target). Standard VHF sub-GHz LoPy/RF waves are much harder to cover without broad spectrum jammers, making this peer-to-peer approach extremely safe and resilient.
      </div>
    </div>
  );
}
