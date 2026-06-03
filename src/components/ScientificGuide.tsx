/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BookOpen, 
  Cpu, 
  Satellite, 
  Radio, 
  HardDrive,
  ChevronDown, 
  ChevronUp, 
  Layers, 
  ShieldCheck,
  Wrench,
  HelpCircle
} from 'lucide-react';

interface GuideSection {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  content: string[];
  specs: Array<{ label: string; value: string }>;
}

export default function ScientificGuide() {
  const [expandedId, setExpandedId] = useState<string | null>('radio');

  const SECTIONS: GuideSection[] = [
    {
      id: 'radio',
      title: "RF LoRa Mesh (No-Internet Sub-GHz Waves)",
      subtitle: "How peer-to-peer radio frequency telemetry transmits coords without cellular or 5G wifi signals.",
      icon: <Radio className="w-4 h-4 text-orange-400" />,
      content: [
        "Instead of sending signals to cell towers (which require a monthly contract and are easily blanket-blocked or jammed), the wearable tracking tag transmits long-range radio signals directly to your handheld responder.",
        "Using LoRa (Long Range) modulation on the Sub-GHz ISM band (915 MHz in North America, 868 MHz in Europe), radio wave impulses bounce off trees, concrete, and soil to travel 5 to 10 kilometers.",
        "Since the frequency is lower than normal cellular, it penetrates walls and dirt much more efficiently, and doesn't rely on cloud servers to function."
      ],
      specs: [
        { label: "Frequency Range", value: "915 MHz / 868 MHz (License-free)" },
        { label: "Transit Power Peak", value: "+20 dBm (100mW limit)" },
        { label: "Effective Range", value: "Up to 10 kilometers Line-of-Sight" },
        { label: "Jam Resistance", value: "Very High (Chirp Spread Spectrum)" }
      ]
    },
    {
      id: 'gps',
      title: "How Space GPS Works Completely Offline",
      subtitle: "Why the child's tracker receives coordinates directly from satellites with zero internet required.",
      icon: <Satellite className="w-4 h-4 text-orange-400" />,
      content: [
        "Many people believe GPS requires data or cellular signals. In reality, Global Positioning System is completely receive-only.",
        "A network of orbiting GPS/GLONASS satellites continuously broadcast precise atomic time beacons. A small antenna on your child's wearable tracker receives signals from 4+ satellites and performs instant mathematical intersections to know its exact Latitude/Longitude.",
        "Once calculated, the wearable uses its tiny local RF transmitter (described in the first tab) to beam those coordinates directly back to the parent handheld base."
      ],
      specs: [
        { label: "Positioning Standard", value: "Multi-GNSS (GPS, Galileo, BeiDou)" },
        { label: "Accuracy Index", value: "Within 1.5 to 3.0 meters outdoor" },
        { label: "Startup Lock-Time", value: "29 sec (Hot Start) / 2 min (Cold)" },
        { label: "Data Charge Cost", value: "$0.00 (Free public satellite system)" }
      ]
    },
    {
      id: 'power',
      title: "Micro-Sized Long Battery Management",
      subtitle: "How we shrink the battery footprint down to button sizes while lasting for weeks.",
      icon: <Cpu className="w-4 h-4 text-orange-400" />,
      content: [
        "Traditional smartwatches consume vast power because their screens are constantly lit, wifi is searching, and cellular modems are powered.",
        "By writing efficient embedded firmware in C++/Rust, we put the tracker microchip in a 'Deep Sleep' mode 99.5% of the time, consuming only 15 micro-Amps.",
        "An internal miniature accelerometer (motion sensor) alerts the microchip to wake up only when your child takes steps. When they sit in a classroom or are sleeping, the tracker automatically shuts off its radio to extend battery life up to 10x."
      ],
      specs: [
        { label: "Deep Sleep Draw", value: "15 to 22 micro-Amps (uA)" },
        { label: "Active RF Burst Draw", value: "120 milli-Amps for ~180 milliseconds" },
        { label: "Recommended Cell", value: "CR1616 Lithium coin or bendable Li-Polymer" },
        { label: "Kinetic Helper Option", value: "Micro electromagnetic coil for step charging" }
      ]
    },
    {
      id: 'covert',
      title: "Assembling High Covert Form Factors",
      subtitle: "Why having no singular branded design is the ultimate shield against hostile spotters.",
      icon: <ShieldCheck className="w-4 h-4 text-orange-400" />,
      content: [
        "If all children wore the same obvious 'KidSafe Tracker Watch', kidnappers would immediately take a watch off and throw it on the ground, disabling tracking.",
        "True child safety requires camouflage. Because the PCB components are minuscule (smaller than an SD memory card), they can be built into common objects you already own.",
        "We recommend distributing trackers across multiple ordinary clothing items: sew one behind a traditional denim button, slip another inside an orthotic shoe sole, or disguise one as a tiny toy backpack zipper pull."
      ],
      specs: [
        { label: "Active PCB Size", value: "18 mm x 15 mm x 2 mm (Thinner than cardboard)" },
        { label: "Visual Detectability", value: "Near-Zero (Muffled inside materials)" },
        { label: "Enclosure Resilience", value: "Silicon cast (dustproof, waterproof, shockproof)" },
        { label: "Physical Camouflage", value: "Custom resin buttons, zipper casings" }
      ]
    }
  ];

  return (
    <div id="scientific_guide_panel" className="bg-slate-900/60 border border-slate-800 rounded-none p-5 shadow-2xl">
      <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-3">
        <BookOpen className="w-5 h-5 text-orange-500" />
        <div>
          <h2 className="text-xs font-bold text-slate-400 font-mono tracking-widest uppercase mb-0.5">Scientific Blueprint & Hardware Feasibility Guide</h2>
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-tight">Yes, peer-to-peer satellite child tracking can be achieved offline. Here is how:</p>
        </div>
      </div>

      <div className="space-y-3">
        {SECTIONS.map((section) => {
          const isExpanded = expandedId === section.id;
          return (
            <div 
              key={section.id} 
              className={`border transition-all duration-350 rounded-none ${
                isExpanded 
                  ? 'bg-slate-950 border-slate-800 border-l-4 border-orange-500 shadow-md' 
                  : 'bg-slate-900/40 border-slate-850 border-l-4 border-slate-800 hover:bg-slate-900'
              }`}
            >
              {/* Expand Toggle Trigger */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : section.id)}
                className="w-full p-4 flex items-start justify-between text-left focus:outline-none select-none cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-950 border border-slate-850 rounded-none shrink-0">
                    {section.icon}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
                      {section.title}
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-1 leading-relaxed font-mono uppercase tracking-tight">
                      {section.subtitle}
                    </p>
                  </div>
                </div>
                <div className="text-slate-500 hover:text-slate-300 transition shrink-0 ml-3 pt-1">
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-orange-500" /> : <ChevronDown className="w-4 h-4 text-orange-500" />}
                </div>
              </button>

              {/* Collapsible content */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-1 border-t border-slate-850/60 animate-[fadeIn_0.2s_ease-out]">
                  <div className="space-y-2.5 mb-4 font-mono text-xs text-slate-400 leading-relaxed uppercase tracking-tight">
                    {section.content.map((paragraph, index) => (
                      <p key={index} className="pl-2.5 border-l-2 border-orange-500/40">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Specifications Grid */}
                  <div className="bg-slate-900/60 border border-slate-850 rounded-none p-3.5">
                    <h4 className="text-[9px] text-orange-400 font-black uppercase font-mono tracking-widest mb-2.5 flex items-center gap-1">
                      <Wrench className="w-3 h-3" />
                      SYSTEM & HARDWARE SPECS:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {section.specs.map((spec, sidx) => (
                        <div key={sidx} className="flex justify-between text-[11px] font-mono border-b border-slate-850 pb-1.5 uppercase">
                          <span className="text-slate-500 font-bold">{spec.label}:</span>
                          <span className="text-slate-300 font-black">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-orange-500/5 text-orange-400 text-[10px] border border-orange-500/10 rounded-none flex items-center gap-2.5 font-mono uppercase tracking-tight leading-relaxed">
        <HelpCircle className="w-4 h-4 text-orange-400 shrink-0 animate-bounce" />
        <span>
          <strong>DIY Kit Suggestion:</strong> Parents can build prototype transmitters using the <strong>LilyGO T-Beam ESP32 LoRa GPS Module</strong> ($28 each) loaded with community open-source <strong>Meshtastic firmware</strong> to easily run custom offline geofence alerts.
        </span>
      </div>
    </div>
  );
}
