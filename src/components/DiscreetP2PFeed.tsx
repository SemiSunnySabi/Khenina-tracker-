/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  Flame, 
  Heart, 
  AlertOctagon, 
  Share2, 
  Award, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle2, 
  Siren, 
  Users, 
  Trash2, 
  HeartHandshake, 
  Eye, 
  Play, 
  Square, 
  ThumbsUp, 
  Mic, 
  Radio, 
  Lock, 
  GitFork,
  Smartphone,
  Mail,
  Copy
} from 'lucide-react';
import { P2PPost } from '../types';

interface DiscreetP2PFeedProps {
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'critical' | 'success') => void;
}

// Proudly South African default mock reports for local child-safety & whistleblower P2P network
const INITIAL_POSTS: P2PPost[] = [
  {
    id: 'p1',
    author: 'Anonymous Responder (Jozi Mesh Node #42)',
    text: 'Suspicious unmarked white van idling near the main gate of Hope High on Jan Smuts Ave. No visible plate on front bumper. Coordinates cached into our local offline geofence buffer for direct trace query.',
    timestamp: '15 mins ago',
    location: 'Johannesburg (GP)',
    reactions: { like: 12, love: 2, why: 4, eyeroll: 1, burn: 18, sad: 5, indecisive: 2, excuse: 8, angry: 14 },
    reported: true,
    reporterReason: 'Unmasked vehicle stalking schools - continuous observation matching crime pattern GPA-41.',
    threatLevel: 'critical'
  },
  {
    id: 'p2',
    author: 'Safety Warden (Durban Beachfront Node #08)',
    text: 'Meshtastic backup relay fully installed on top of Durban Point lighthouse. Parents can now broad-cast satellite tracking telemetry over sub-GHz frequency without cellular towers or ISP subscription.',
    timestamp: '1 hour ago',
    location: 'Durban (KZN)',
    reactions: { like: 34, love: 18, why: 0, eyeroll: 0, burn: 1, sad: 0, indecisive: 1, excuse: 0, angry: 0 },
    reported: false
  },
  {
    id: 'p3',
    author: 'Anonymous Parent (Cape Flats Community Net)',
    text: 'Active drone tracker offline geoproximity test successful in Mitchells Plain! Placed our child in ortho sole tracker casing and got solid signal reply from 4.8km away across dense structural housing.',
    timestamp: '3 hours ago',
    location: 'Cape Town (WC)',
    reactions: { like: 45, love: 28, why: 1, eyeroll: 0, burn: 0, sad: 1, indecisive: 3, excuse: 1, angry: 0 },
    reported: false
  },
  {
    id: 'p4',
    author: 'Whistleblower (Anonymized RF Sector 3)',
    text: 'Evidence logs matching a recurrent child trafficking route bypassing border security in Musina. Suspect coordinates point to abandoned warehouse near river coordinates. Request immediate law enforcement pattern sync.',
    timestamp: '5 hours ago',
    location: 'Musina (LP)',
    reactions: { like: 8, love: 1, why: 3, eyeroll: 0, burn: 29, sad: 11, indecisive: 4, excuse: 12, angry: 25 },
    reported: true,
    reporterReason: 'Verifiable physical GPS data matched with border anomalies. Logged for police corroboration.',
    threatLevel: 'critical'
  }
];

export default function DiscreetP2PFeed({ onTriggerLog }: DiscreetP2PFeedProps) {
  const [posts, setPosts] = useState<P2PPost[]>(INITIAL_POSTS);
  const [activeSubTab, setActiveSubTab] = useState<'feed' | 'web' | 'monetize'>('feed');
  
  // Custom posting states
  const [newText, setNewText] = useState('');
  const [newLocation, setNewLocation] = useState('Johannesburg (GP)');
  const [authorHandle, setAuthorHandle] = useState('Anonymous Shield');
  
  // Voice note simulator states
  const [isRecording, setIsRecording] = useState(false);
  const [voiceSeconds, setVoiceSeconds] = useState(0);
  const recordingInterval = useRef<NodeJS.Timeout | null>(null);

  // Investigative Board reports Filter state (shows spider-web nodes)
  const [selectedWebNode, setSelectedWebNode] = useState<string | null>(null);
  
  // Custom Report Form Modal / Pop-out State
  const [reportingPostId, setReportingPostId] = useState<string | null>(null);
  const [reportReasonText, setReportReasonText] = useState('');
  const [reportThreatLevel, setReportThreatLevel] = useState<'low' | 'medium' | 'critical'>('critical');

  // South African Holiday dynamic tracker state
  const [holidayInquiry, setHolidayInquiry] = useState({
    name: 'Youth Day (June 16)',
    durationDays: 1,
    threatAusterity: 'high',
    activeProtocol: 'Strict Geofence Buffer (1.5x expand on all children trackers to combat holiday crowding risks)'
  });

  // --- INTEGRATED SPONSORSHIP & SELF-MARKETING CORE PORTAL STATES ---
  const [selectedProductId, setSelectedProductId] = useState<string>('covert_sole');
  const [orderQuantity, setOrderQuantity] = useState<number>(2);
  const [orderRecipientType, setOrderRecipientType] = useState<'personal' | 'school_charity'>('school_charity');
  const [charityLocationId, setCharityLocationId] = useState<string>('soweto_primary');
  
  const [impactPledgeSlider, setImpactPledgeSlider] = useState<number>(1200); // Rands
  const [customSponsorName, setCustomSponsorName] = useState<string>('');
  const [customSponsorMessage, setCustomSponsorMessage] = useState<string>('');
  
  // Real-time dynamic contributors list
  const [activeContributors, setActiveContributors] = useState<Array<{name: string, role: string, description: string, amount?: string, highlighted?: boolean}>>([
    { name: 'JOHAN V.D. MERWE', role: 'Cape Mesh Relay Dev', description: 'Donated 15 solar routers near Mitchells Plain', amount: 'R18,000' },
    { name: 'NOMPUMELELO DLAMINI', role: 'Musina Border Sponsor', description: 'Sponsoring 45 covert sole inserts for Musina border run crossings', amount: 'R20,000', highlighted: true },
    { name: 'SABATHELIHLE FOUNDATION', role: 'National Child Safety Trustee', description: 'Continuous deployment coverage backing', amount: 'R55,000' }
  ]);

  // Track the current visual pitch deck slide/tab inside outreach center
  const [marketingPitchTab, setMarketingPitchTab] = useState<'sustainable' | 'financial' | 'outreach'>('sustainable');

  // Interactive copy email states
  const [selectedEmailTemplateType, setSelectedEmailTemplateType] = useState<'corporate' | 'donor' | 'school'>('corporate');
  const [copiedEmailText, setCopiedEmailText] = useState(false);

  // Track the voice note timer during recording
  useEffect(() => {
    if (isRecording) {
      recordingInterval.current = setInterval(() => {
        setVoiceSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }
      setVoiceSeconds(0);
    }
    return () => {
      if (recordingInterval.current) clearInterval(recordingInterval.current);
    };
  }, [isRecording]);

  const toggleRecording = () => {
    if (isRecording) {
      // Stop and publish voice note post
      setIsRecording(false);
      const postText = `🎤 Anonymized voice alert transmission decrypted on sub-GHz. Critical child escort path updates & local grid telemetry logged.`;
      const newPost: P2PPost = {
        id: `voice_${Date.now()}`,
        author: `${authorHandle} (Voice Link)`,
        text: postText,
        timestamp: 'Just now',
        location: newLocation,
        reactions: { like: 1, love: 1, why: 0, eyeroll: 0, burn: 0, sad: 0, indecisive: 0, excuse: 0, angry: 0 },
        isVoiceNote: true,
        voiceDuration: `${Math.floor(voiceSeconds / 60)}:${String(voiceSeconds % 60).padStart(2, '0')}`,
        reported: false
      };
      setPosts([newPost, ...posts]);
      onTriggerLog(`P2P-COMM: Registered decentralized voice telemetry note from [${authorHandle}] lasting ${voiceSeconds}s. Shared with offline relays.`, 'success');
    } else {
      // Start recording
      setIsRecording(true);
      onTriggerLog('AUDIO: Activating standalone on-device microphone sensor. Capturing analog telemetry...', 'info');
    }
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const newPost: P2PPost = {
      id: `post_${Date.now()}`,
      author: `${authorHandle || 'Anonymous Guardian'} (Mesh P2P)`,
      text: newText,
      timestamp: 'Just now',
      location: newLocation,
      reactions: { like: 0, love: 0, why: 0, eyeroll: 0, burn: 0, sad: 0, indecisive: 0, excuse: 0, angry: 0 },
      reported: false
    };

    setPosts([newPost, ...posts]);
    setNewText('');
    onTriggerLog(`SUCCESS: Transmitted offline text packet broadcast to sub-GHz mesh topology under signature [${authorHandle}]`, 'success');
  };

  const handleReact = (postId: string, reactionType: keyof P2PPost['reactions']) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          reactions: {
            ...post.reactions,
            [reactionType]: post.reactions[reactionType] + 1
          }
        };
      }
      return post;
    }));
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportingPostId) return;

    setPosts(prev => prev.map(post => {
      if (post.id === reportingPostId) {
        return {
          ...post,
          reported: true,
          reporterReason: reportReasonText || 'General crowd warning flag for legal corroboration.',
          threatLevel: reportThreatLevel
        };
      }
      return post;
    }));

    onTriggerLog(`ALERT_INVEST: Transmitted suspicious report telemetry to state cop board. Threat level: ${reportThreatLevel.toUpperCase()}. Pattern analyzer matching active.`, 'critical');
    setReportingPostId(null);
    setReportReasonText('');
  };

  const getThreatBadge = (level?: string) => {
    switch (level) {
      case 'critical': return 'bg-red-500/20 text-red-400 border border-red-500/30';
      case 'medium': return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
      default: return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
    }
  };

  // List of reported articles mapped as "spider-web" investigation nodes
  const reportedPosts = posts.filter(p => p.reported);

  return (
    <div id="discreet_p2p_feedback_root" className="bg-slate-900/60 border border-slate-800 rounded-none p-5 shadow-2xl flex flex-col justify-between">
      
      {/* Proud South African Branding Overlay Bar */}
      <div className="bg-orange-500 text-slate-950 px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-black font-mono tracking-widest mb-4">
        <span>🇿🇦 PROUDLY SOUTH AFRICAN CHILD-SAFETY ARCHITECTURE</span>
        <span className="bg-slate-950 text-orange-400 px-2 py-0.5 rounded-none font-bold">100% Standalone / Offline Mesh Priority</span>
      </div>

      {/* Header & Mode Select Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-3 gap-3">
        <div className="flex items-center gap-2">
          <Siren className="w-5 h-5 text-orange-500 animate-pulse" />
          <div>
            <h2 className="text-xs font-bold tracking-widest text-slate-300 uppercase font-mono">Discreet P2P Community & investigation board</h2>
            <p className="text-[10px] text-slate-500 font-mono tracking-tight uppercase">Whistleblower Stream - Pattern Synaptic Red-String Analysis</p>
          </div>
        </div>

        {/* Action Toggle buttons */}
        <div className="flex bg-slate-950 border border-slate-850 p-0.5 self-stretch sm:self-auto font-mono text-[9px] font-semibold uppercase tracking-wider">
          <button 
            onClick={() => setActiveSubTab('feed')}
            className={`px-3 py-1.5 cursor-pointer transition ${activeSubTab === 'feed' ? 'bg-orange-500 text-slate-950 font-black' : 'text-slate-450 hover:text-slate-200'}`}
          >
            💬 Mesh Feed
          </button>
          <button 
            onClick={() => {
              setActiveSubTab('web');
              onTriggerLog('SYSTEM: Initialized spiderweb analysis system layer. Rendered 2D coordinates for reported incidents.', 'info');
            }}
            className={`px-3 py-1.5 cursor-pointer relative transition ${activeSubTab === 'web' ? 'bg-orange-500 text-slate-950 font-black' : 'text-slate-450 hover:text-slate-200'}`}
          >
            🕸️ Spider-Web Board
            {reportedPosts.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-slate-100 text-[8px] px-1 rounded-full animate-bounce">
                {reportedPosts.length}
              </span>
            )}
          </button>
          <button 
            onClick={() => setActiveSubTab('monetize')}
            className={`px-3 py-1.5 cursor-pointer transition ${activeSubTab === 'monetize' ? 'bg-orange-500 text-slate-950 font-black' : 'text-slate-450 hover:text-slate-200'}`}
          >
            🇿🇦 Safe-Network Trust
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: MESH FEED */}
      {activeSubTab === 'feed' && (
        <div className="mt-4 space-y-4">
          
          {/* Post and voice note creator panel */}
          <form onSubmit={handleCreatePost} className="bg-slate-950/80 border border-slate-850 p-4 space-y-3">
            <div className="text-[9px] font-bold text-slate-400 font-mono uppercase tracking-widest flex items-center justify-between">
              <span>🚀 BROADCAST ANONYMOUS MESH INTELLIGENCE</span>
              <span className="text-orange-500 flex items-center gap-1"><Smartphone className="w-3 h-3" /> OFFLINE LINK</span>
            </div>

            {/* Form Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[8px] font-mono text-slate-500 uppercase">Pseudonym / Operator Signature</label>
                <input 
                  type="text"
                  value={authorHandle}
                  onChange={(e) => setAuthorHandle(e.target.value)}
                  placeholder="e.g. Durban West Parent"
                  className="w-full bg-slate-900 border border-slate-800 p-2 text-xs font-mono text-slate-200 tracking-wider focus:outline-none focus:border-orange-500 rounded-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[8px] font-mono text-slate-500 uppercase">Sector / Neighborhood Node</label>
                <select 
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 p-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-orange-500 rounded-none cursor-pointer"
                >
                  <option value="Johannesburg (GP)">Johannesburg (GP)</option>
                  <option value="Durban (KZN)">Durban (KZN)</option>
                  <option value="Cape Town (WC)">Cape Town (WC)</option>
                  <option value="Pretoria (GP)">Pretoria (GP)</option>
                  <option value="Musina (LP)">Musina (LP)</option>
                  <option value="Soweto (GP)">Soweto (GP)</option>
                </select>
              </div>
            </div>

            {/* Comment Body Input */}
            <div className="space-y-1">
              <label className="text-[8px] font-mono text-slate-500 uppercase">Incident Log & Coordinate Alerts Text</label>
              <textarea 
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                placeholder="Share coordinates, suspicion logs, or mesh hardware configurations discreetly here..."
                rows={2}
                className="w-full bg-slate-900 border border-slate-800 p-2 text-xs font-mono text-slate-200 tracking-wide focus:outline-none focus:border-orange-500 rounded-none resize-none"
              />
            </div>

            {/* Action buttons (Post, Simulation Voice Notes recorder) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              
              {/* Voice Note Button simulation */}
              <button
                type="button"
                onClick={toggleRecording}
                className={`py-1.5 px-3 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-widest border transition cursor-pointer ${
                  isRecording 
                    ? 'bg-red-500 border-red-600 text-slate-100 animate-pulse font-bold' 
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-orange-400 hover:border-orange-500/20'
                }`}
              >
                <Mic className="w-3.5 h-3.5 text-orange-500" />
                {isRecording ? `🛑 RECORDING: ${voiceSeconds}s (CLICK TO POST)` : '🎙️ RECORD ANONYMOUS VOICE NOTE'}
              </button>

              <button 
                type="submit"
                className="py-1.5 px-5 bg-orange-500 hover:bg-orange-400 text-slate-950 font-black text-[10px] font-mono uppercase tracking-widest transition cursor-pointer"
              >
                PROMPT MESH BROADCAST
              </button>
            </div>
          </form>

          {/* Social feed timeline list */}
          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
            {posts.map((post) => (
              <div 
                key={post.id} 
                className={`p-4 bg-slate-950/60 border rounded-none transition ${
                  post.reported 
                    ? 'border-red-500/40 bg-red-950/5 shadow-md shadow-red-950/10' 
                    : 'border-slate-850 hover:border-slate-800'
                }`}
              >
                
                {/* Meta details */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-[9px]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-none" />
                    <span className="font-bold text-slate-350">{post.author}</span>
                    <span className="text-slate-600">({post.location})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">{post.timestamp}</span>
                    {post.reported && (
                      <span className={`px-2 py-0.5 font-bold uppercase tracking-wider ${getThreatBadge(post.threatLevel)}`}>
                        FLAGGED: {post.threatLevel?.toUpperCase()} RISK
                      </span>
                    )}
                  </div>
                </div>

                {/* Body Text */}
                <p className="text-xs text-slate-300 font-mono tracking-tight leading-relaxed uppercase mb-3">
                  {post.text}
                </p>

                {/* Simulated Voice Note player if present */}
                {post.isVoiceNote && (
                  <div className="bg-slate-900 border border-slate-800/80 p-2 mb-3 flex items-center justify-between gap-3 max-w-sm rounded-none">
                    <button 
                      type="button"
                      onClick={() => onTriggerLog(`AUDIO: Playing decrypted P2P voice alert packet lasting [${post.voiceDuration} seconds].`, 'info')}
                      className="p-1.5 bg-orange-500 hover:bg-orange-400 text-slate-950 rounded-none cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-slate-950" />
                    </button>
                    {/* Simulated visual sound waves */}
                    <div className="flex-1 flex items-end gap-[2px] h-6 overflow-hidden">
                      {Array.from({ length: 24 }).map((_, idx) => {
                        const heightPercent = [10, 40, 80, 20, 60, 40, 90, 30, 70, 50, 20, 95, 30, 80, 40, 60, 20, 75, 50, 90, 30, 60, 80, 10][idx];
                        return (
                          <div 
                            key={idx} 
                            style={{ height: `${heightPercent}%` }} 
                            className="w-[3px] bg-orange-500/65 rounded-none"
                          />
                        );
                      })}
                    </div>
                    <span className="text-[9px] font-mono text-slate-400">{post.voiceDuration}</span>
                  </div>
                )}

                {/* Reported justification display */}
                {post.reported && post.reporterReason && (
                  <div className="p-2.5 bg-red-500/5 border-l-2 border-red-500 mb-3 text-[10px] font-mono text-red-400 uppercase tracking-tight leading-relaxed">
                    <strong>Report Pattern Analyzed:</strong> {post.reporterReason}
                  </div>
                )}

                {/* Interaction Actions Rows */}
                <div className="border-t border-slate-900 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  
                  {/* Reactions Pills Panel (9 elements) */}
                  <div className="flex flex-wrap gap-1.5">
                    {/* Like */}
                    <button 
                      onClick={() => handleReact(post.id, 'like')}
                      className="px-2 py-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-[9px] font-mono text-slate-400 hover:text-slate-100 flex items-center gap-1 cursor-pointer transition"
                    >
                      👍 <span>{post.reactions.like}</span>
                    </button>
                    {/* Love */}
                    <button 
                      onClick={() => handleReact(post.id, 'love')}
                      className="px-2 py-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-[9px] font-mono text-slate-400 hover:text-slate-100 flex items-center gap-1 cursor-pointer transition"
                    >
                      ❤️ <span>{post.reactions.love}</span>
                    </button>
                    {/* Why */}
                    <button 
                      onClick={() => handleReact(post.id, 'why')}
                      className="px-2 py-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-[9px] font-mono text-slate-400 hover:text-slate-100 flex items-center gap-1 cursor-pointer transition"
                    >
                      ❓ <span>{post.reactions.why}</span>
                    </button>
                    {/* Eyeroll */}
                    <button 
                      onClick={() => handleReact(post.id, 'eyeroll')}
                      className="px-2 py-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-[9px] font-mono text-slate-400 hover:text-slate-100 flex items-center gap-1 cursor-pointer transition"
                    >
                      🙄 <span>{post.reactions.eyeroll}</span>
                    </button>
                    {/* Burn */}
                    <button 
                      onClick={() => handleReact(post.id, 'burn')}
                      className="px-2 py-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-[9px] font-mono text-slate-400 hover:text-red-400 flex items-center gap-1 cursor-pointer transition"
                      title="Burn the world reaction"
                    >
                      🔥 <span>{post.reactions.burn}</span>
                    </button>
                    {/* Sad */}
                    <button 
                      onClick={() => handleReact(post.id, 'sad')}
                      className="px-2 py-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-[9px] font-mono text-slate-400 hover:text-slate-100 flex items-center gap-1 cursor-pointer transition"
                    >
                      😢 <span>{post.reactions.sad}</span>
                    </button>
                    {/* Indecisive */}
                    <button 
                      onClick={() => handleReact(post.id, 'indecisive')}
                      className="px-2 py-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-[9px] font-mono text-slate-400 hover:text-slate-100 flex items-center gap-1 cursor-pointer transition"
                    >
                      🤔 <span>{post.reactions.indecisive}</span>
                    </button>
                    {/* Excuse me */}
                    <button 
                      onClick={() => handleReact(post.id, 'excuse')}
                      className="px-2 py-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-[9px] font-mono text-slate-400 hover:text-slate-100 flex items-center gap-1 cursor-pointer transition"
                    >
                      🤨 <span>{post.reactions.excuse}</span>
                    </button>
                    {/* Angry */}
                    <button 
                      onClick={() => handleReact(post.id, 'angry')}
                      className="px-2 py-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-[9px] font-mono text-slate-400 hover:text-red-400 flex items-center gap-1 cursor-pointer transition"
                    >
                      😡 <span>{post.reactions.angry}</span>
                    </button>
                  </div>

                  {/* Share / Flag-Report Controls */}
                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <button
                      onClick={() => {
                        onTriggerLog(`SHARE: Compiled offline P2P encryption keys for message [${post.id}]. Copied short packet layout to transfer.`, 'success');
                        navigator.clipboard.writeText(`SA_SECURE_P2P::${post.author}::${post.text}`);
                      }}
                      className="p-1 px-2 border border-slate-800 hover:border-slate-705 bg-slate-950/70 hover:bg-slate-900 text-slate-450 hover:text-orange-400 text-[9px] font-mono flex items-center gap-1 transition-all cursor-pointer"
                      title="Share / Export Post Data"
                    >
                      <Share2 className="w-3 h-3" />
                      <span>SHARE</span>
                    </button>

                    {!post.reported && (
                      <button
                        onClick={() => {
                          setReportingPostId(post.id);
                          onTriggerLog(`SYSTEM: Prompted investigation board manual entry for reported message [${post.id}].`, 'info');
                        }}
                        className="p-1 px-2 border border-red-950 hover:border-red-500/20 bg-red-950/10 hover:bg-red-950/20 text-red-400 text-[9px] font-mono flex items-center gap-1 transition-all cursor-pointer"
                      >
                        <AlertOctagon className="w-3 h-3" />
                        <span>FLAG SYSTEM</span>
                      </button>
                    )}
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      )}


      {/* SUB-TAB 2: INVESTIGATION SPIDER-WEB (Cop-board Node system) */}
      {activeSubTab === 'web' && (
        <div className="mt-4 space-y-4">
          
          <div className="bg-slate-950/90 border border-slate-850 p-4 rounded-none space-y-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-500 animate-pulse" />
              <div>
                <h3 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-widest">CO-CRIMINAL SPIDER-WEB ANALYSIS PROTOCOL</h3>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-tight leading-relaxed">
                  Decentralized investigation matrix correlating flagged stalker anomalies. Click suspect nodes to pinpoint red strings.
                </p>
              </div>
            </div>

            {/* Simulated 2D Canvas / Web interactive vector node builder */}
            <div className="h-[210px] bg-slate-900 border border-slate-850 relative overflow-hidden flex items-center justify-center select-none">
              
              {/* Radar Grid circles for investigative precision */}
              <div className="absolute inset-0 border border-slate-850/30 flex items-center justify-center pointer-events-none">
                <div className="w-[180px] h-[180px] rounded-full border border-slate-850/20 animate-pulse" />
                <div className="w-[100px] h-[100px] rounded-full border border-slate-800/20" />
                {/* Horizontal x-axis lines */}
                <div className="h-[1px] w-full bg-slate-850/10 absolute top-1/2 left-0" />
                {/* Vertical y-axis lines */}
                <div className="w-[1px] h-full bg-slate-850/10 absolute left-1/2 top-0" />
              </div>

              {/* Spider thread vector lines (red strings of string chart) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Draw string connecting GPS Nodes */}
                {reportedPosts.length >= 2 && (
                  reportedPosts.map((node, index) => {
                    if (index === reportedPosts.length - 1) return null;
                    const nextNode = reportedPosts[index + 1];
                    const x1 = 50 + (index * 60);
                    const y1 = 45 + (index * 35);
                    const x2 = 50 + ((index + 1) * 60);
                    const y2 = 45 + ((index + 1) * 35);
                    return (
                      <g key={node.id}>
                        <line 
                          x1={`${x1}`} 
                          y1={`${y1}`} 
                          x2={`${x2}`} 
                          y2={`${y2}`} 
                          stroke="#ef4444" 
                          strokeWidth="1.5"
                          strokeDasharray="2,3"
                          className="animate-pulse"
                        />
                        {/* Red Wool pin string link label */}
                        <text x={(x1+x2)/2} y={(y1+y2)/2 - 5} fill="#f43f5e" fontSize="7" fontFamily="monospace" textAnchor="middle" className="uppercase font-bold">
                          LINK CORRELATION PATH
                        </text>
                      </g>
                    );
                  })
                )}
              </svg>

              {/* Nodes representing bad reports on mapping board */}
              {reportedPosts.length === 0 ? (
                <p className="text-[10px] text-slate-650 font-mono uppercase text-center max-w-xs z-10 leading-relaxed">
                  No critical alerts currently reported or flagged. All local coordinates safe. To test, click "Mesh Feed" and trigger "FLAG SYSTEM" on active logs.
                </p>
              ) : (
                reportedPosts.map((post, idx) => {
                  const nodeX = 50 + (idx * 60);
                  const nodeY = 45 + (idx * 35);
                  const isSelected = selectedWebNode === post.id;
                  
                  return (
                    <button
                      key={post.id}
                      onClick={() => {
                        setSelectedWebNode(isSelected ? null : post.id);
                        onTriggerLog(`DESK_OPS: Pinpointed suspicious incident telemetry record [${post.author.toUpperCase()}] at investigation coords.`, 'info');
                      }}
                      style={{ left: `${nodeX}px`, top: `${nodeY}px` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-none border font-mono text-[8px] flex flex-col items-center gap-1 cursor-pointer transition z-10 ${
                        isSelected 
                          ? 'bg-red-500 border-red-600 text-slate-950 font-black scale-105 shadow-[0_0_12px_rgba(239,68,68,0.5)]' 
                          : 'bg-slate-950 border-red-500/25 text-red-400 hover:border-red-400'
                      }`}
                    >
                      <span className="font-extrabold uppercase animate-pulse">⚙️ GP-NODE {idx + 1}</span>
                      <span className="text-[7px] text-slate-450 truncate max-w-[55px]">{post.location}</span>
                    </button>
                  );
                })
              )}

              {/* Central base anchor pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 bg-orange-500/10 border border-orange-500/30 p-1 px-2 pointer-events-none">
                <span className="text-[7px] font-black font-mono text-orange-400 uppercase tracking-widest animate-pulse">🕸️ LAW CO-OPS DECRYPT</span>
              </div>
            </div>

            {/* Active Node spec card */}
            {selectedWebNode && (
              (() => {
                const activeNode = posts.find(p => p.id === selectedWebNode);
                if (!activeNode) return null;
                return (
                  <div className="p-3.5 bg-red-950/20 border border-red-500/25 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono text-xs text-red-400 font-extrabold pb-1.5 border-b border-red-550/20">
                      <span>SUSPECT THREAT TARGET PROFILE:</span>
                      <button onClick={() => setSelectedWebNode(null)} className="text-slate-500 hover:text-red-400 font-mono text-[9px] cursor-pointer">CLOSE ×</button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-4 text-[11px] font-mono leading-tight">
                      <div>
                        <span className="text-slate-500 uppercase">INCIDENT NODE: </span>
                        <strong className="text-slate-300 font-bold">{activeNode.author}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 uppercase">EPICENTER ZONE: </span>
                        <strong className="text-slate-300 font-bold">{activeNode.location} (SOUTH AFRICA)</strong>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-slate-500 uppercase font-black">STALKING PATTERN FLAG: </span>
                        <p className="text-slate-350 text-[10px] italic leading-relaxed mt-1">{activeNode.text}</p>
                      </div>
                      <div className="sm:col-span-2 text-[9px] text-red-400 mt-1 uppercase tracking-tight">
                        📢 <strong>Dormant Law Enforcement Handshake:</strong> This report gets verified alongside telemetry patterns to auto-corroborate suspicious stalking, creating a permanent visual spider-web map of South African crime hot-spots.
                      </div>
                    </div>
                  </div>
                );
              })()
            )}
          </div>

          {/* Dynamic Holiday Inquiry Section (With sensitivity controls) */}
          <div className="p-3 bg-slate-950/60 border border-slate-850 space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="font-bold text-slate-300 uppercase tracking-wider">SENSITIVE HOLIDAYS ENQUIRY ENGINE</span>
            </div>
            
            <p className="text-[10px] text-slate-500 uppercase leading-relaxed tracking-tight">
              Due to crowd surges during South African cultural holidays (e.g. Youth Day, Heritage Day, Freedom Day), geofencing risks dramatically amplify. Check protocol levels below:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div className="p-2.5 bg-slate-900 border border-slate-850">
                <span className="text-[8px] text-slate-500 uppercase block mb-1">SELECTED CULTURAL EVENT</span>
                <input 
                  type="text" 
                  value={holidayInquiry.name} 
                  onChange={(e) => setHolidayInquiry({...holidayInquiry, name: e.target.value})}
                  className="bg-transparent text-slate-200 font-bold font-mono text-xs focus:outline-none focus:border-b border-b border-transparent w-full uppercase"
                />
              </div>
              
              <div className="p-2.5 bg-slate-900 border border-slate-850">
                <span className="text-[8px] text-slate-500 uppercase block mb-1">DURATION WITH DETAILS</span>
                <div className="flex items-center gap-1 select-none">
                  <button 
                    type="button"
                    onClick={() => setHolidayInquiry({...holidayInquiry, durationDays: Math.max(1, holidayInquiry.durationDays - 1)})}
                    className="p-1 px-2.5 bg-slate-950 hover:bg-slate-800 text-[11px] hover:text-orange-400 transition cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-bold font-mono text-xs text-orange-400 flex-1 text-center">{holidayInquiry.durationDays} DAYS</span>
                  <button 
                    type="button"
                    onClick={() => setHolidayInquiry({...holidayInquiry, durationDays: Math.min(7, holidayInquiry.durationDays + 1)})}
                    className="p-1 px-2.5 bg-slate-950 hover:bg-slate-800 text-[11px] hover:text-orange-400 transition cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="p-2.5 bg-slate-900 border border-slate-850">
                <span className="text-[8px] text-slate-500 uppercase block mb-1">AUSTERITY PRIORITY LEVEL</span>
                <select 
                  value={holidayInquiry.threatAusterity}
                  onChange={(e) => setHolidayInquiry({...holidayInquiry, threatAusterity: e.target.value})}
                  className="bg-transparent text-xs text-orange-400 font-bold focus:outline-none w-full uppercase cursor-pointer"
                >
                  <option value="low">Standard Safe Buffer</option>
                  <option value="medium">Warning Buffer Expand</option>
                  <option value="high">Strict Risk Override</option>
                </select>
              </div>
            </div>

            <div className="p-2 bg-slate-950 border border-slate-850/80 text-[10px] uppercase font-mono text-slate-400">
              ⚡ <strong>Active Operational Profile:</strong> {holidayInquiry.activeProtocol} inside the South African Sub-GHz registry.
            </div>
          </div>

        </div>
      )}


      {/* SUB-TAB 3: MONETIZATION & TRUST PARITY */}
      {activeSubTab === 'monetize' && (
        <div className="mt-4 space-y-6">
          
          {/* Sponsoring detail */}
          <div className="p-5 bg-slate-950 border border-slate-850 space-y-5 text-xs font-mono">
            <div className="flex items-center gap-3 border-b border-slate-900 pb-3">
              <Award className="w-6 h-6 text-orange-500 animate-pulse" />
              <div>
                <h3 className="text-sm font-black text-slate-100 tracking-wider uppercase">OMNI-TRACE OUTREACH & SUSTAINABLE MONETIZATION</h3>
                <p className="text-[10px] text-slate-500 uppercase tracking-tight">
                  How our software is free, decentralized, and funded purely via direct hardware sale & trust sponsorships.
                </p>
              </div>
            </div>

            {/* STRATEGIC PITCH SLIDES (Interactive Deck Tab) */}
            <div className="bg-slate-900/60 border border-slate-850 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-[10px] font-bold text-orange-400 uppercase tracking-wider">💡 STRATEGIC MISSION BRIEFING</span>
                <div className="flex gap-1.5 text-[9px] uppercase">
                  <button 
                    type="button"
                    onClick={() => setMarketingPitchTab('sustainable')}
                    className={`px-2 py-0.5 border transition cursor-pointer ${marketingPitchTab === 'sustainable' ? 'bg-orange-500 text-slate-950 font-bold border-orange-500' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'}`}
                  >
                    Free Software Tech
                  </button>
                  <button 
                    type="button"
                    onClick={() => setMarketingPitchTab('financial')}
                    className={`px-2 py-0.5 border transition cursor-pointer ${marketingPitchTab === 'financial' ? 'bg-orange-500 text-slate-950 font-bold border-orange-500' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'}`}
                  >
                    Vessel Revenue Model
                  </button>
                  <button 
                    type="button"
                    onClick={() => setMarketingPitchTab('outreach')}
                    className={`px-2 py-0.5 border transition cursor-pointer ${marketingPitchTab === 'outreach' ? 'bg-orange-500 text-slate-950 font-bold border-orange-500' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'}`}
                  >
                    Community Impact
                  </button>
                </div>
              </div>

              {marketingPitchTab === 'sustainable' && (
                <div className="space-y-2 leading-relaxed text-[11px] text-slate-350">
                  <p>
                    <strong className="text-slate-200">100% ZERO SERVER MAINTENANCE FEASIBILITY:</strong> Omni-Trace bypasses standard corporate databases, heavy cloud subscriptions, and expensive APIs. All geofence analytics run directly on the handheld user device.
                  </p>
                  <p>
                    Because telemetry vectors are broadcasted over shared <strong className="text-orange-400">P2P Sub-GHz Meshtastic networks</strong>, the application generates <strong className="text-slate-100">R0.00 internet billing traffic costs</strong> during dormant phases, guaranteeing perpetual security without continuous fees.
                  </p>
                </div>
              )}

              {marketingPitchTab === 'financial' && (
                <div className="space-y-2 leading-relaxed text-[11px] text-slate-350">
                  <p>
                    <strong className="text-slate-200">Vessel Ownership Framework:</strong> Our monetization centers strictly around raw physical craftsmanship. We sell ruggedized tracking "vessels" (covert shoes, sole casings, satchel tags) designed to withstand extreme conditions.
                  </p>
                  <p>
                    Parents who buy a physical vessel directly cross-subsidize license-free firmware development and hardware kits donated to high-crime public schools, creating an self-scaling circle of reciprocal trust.
                  </p>
                </div>
              )}

              {marketingPitchTab === 'outreach' && (
                <div className="space-y-2 leading-relaxed text-[11px] text-slate-350">
                  <p>
                    <strong className="text-slate-200">Cooperative Emergency Handshake:</strong> By partnering with local community policing forums (CPFs) and security relays, our physical tracker nodes auto-trigger instant high-priority vectors when a breach happens, bypassing broken public warning infrastructure.
                  </p>
                  <p>
                    Sponsors receive permanent real-time feedback of their mesh deployment, ensuring transparent oversight of how direct funding blank-covers high-crime grids.
                  </p>
                </div>
              )}
            </div>

            {/* 1. INTERACTIVE PHYSICAL CO-OP SALES STORE (Markets itself) */}
            <div className="border border-orange-500/20 bg-slate-900/40 p-4 space-y-4">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-orange-400" />
                <span className="font-bold text-slate-200 uppercase tracking-widest text-[11px]">
                  🛒 INTERACTIVE PHYSICAL CO-OP VESSEL CATALOG
                </span>
              </div>

              <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-tight">
                Buy direct physical hardware to track your children offline, or direct us to manufacture and donate units to vulnerable children in South African high-risk townships.
              </p>

              {/* Product Grid selection */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'covert_sole', name: 'Shockproof Casing', type: 'Ortho Sole Insert', price: 450, desc: 'Ultra-thin rugged Sub-GHz tracker disguised underneath shoe insoles.' },
                  { id: 'satchel_toy', name: 'Teddy plush patch', type: 'Toy Satchel Tag', price: 320, desc: 'Concealed high-gain antenna tag that looks like a normal zipper ornament.' },
                  { id: 'solar_relay', name: 'Solar Router relay', type: 'Corridor Solar Relay', price: 1250, desc: 'Heavy weatherproof solar node backup router to expand township coverage.' }
                ].map((prod) => {
                  const isCur = selectedProductId === prod.id;
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => {
                        setSelectedProductId(prod.id);
                        onTriggerLog(`CATALOG: Selected ${prod.type.toUpperCase()} product for simulated invoice. Unit price R${prod.price}.00`, 'info');
                      }}
                      className={`text-left p-3 border transition flex flex-col justify-between h-full cursor-pointer hover:bg-slate-900 ${isCur ? 'bg-slate-950 border-orange-500/80 shadow-[0_0_10px_rgba(249,115,22,0.15)]' : 'bg-slate-900/60 border-slate-850 text-slate-400'}`}
                    >
                      <div>
                        <div className="flex justify-between items-start text-[8px] uppercase tracking-wider text-slate-500 mb-1">
                          <span>{prod.type}</span>
                          {isCur && <span className="text-orange-400 font-bold">● ACTIVE</span>}
                        </div>
                        <h4 className="font-black text-xs text-slate-200 uppercase">{prod.name}</h4>
                        <p className="text-[9px] text-slate-450 mt-1.5 leading-tight">{prod.desc}</p>
                      </div>
                      <div className="text-right mt-3 text-xs font-mono font-black text-orange-400 pt-2 border-t border-slate-950">
                        ZAR R{prod.price}.00
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic quantity and checkout configuration */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 border-t border-slate-900">
                <div className="p-2 sm:p-2.5 bg-slate-950 border border-slate-850">
                  <span className="text-[8px] text-slate-500 uppercase block mb-1">ORDER QUANTITY</span>
                  <div className="flex items-center gap-1 select-none">
                    <button 
                      type="button"
                      onClick={() => setOrderQuantity(prev => Math.max(1, prev - 1))}
                      className="p-1 px-2 bg-slate-900 hover:bg-slate-800 text-[11px] cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-bold text-xs text-orange-400 flex-1 text-center">{orderQuantity} UNITS</span>
                    <button 
                      type="button"
                      onClick={() => setOrderQuantity(prev => Math.min(50, prev + 1))}
                      className="p-1 px-2 bg-slate-900 hover:bg-slate-800 text-[11px] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-2 sm:p-2.5 bg-slate-950 border border-slate-850">
                  <span className="text-[8px] text-slate-500 uppercase block mb-1">RECIPIENT ROUTE</span>
                  <select 
                    value={orderRecipientType}
                    onChange={(e) => setOrderRecipientType(e.target.value as any)}
                    className="bg-transparent text-xs text-orange-400 font-bold focus:outline-none w-full uppercase cursor-pointer"
                  >
                    <option value="school_charity">Donate & Sponsor high-risk community</option>
                    <option value="personal">Ship to my physical address directly</option>
                  </select>
                </div>

                {orderRecipientType === 'school_charity' ? (
                  <div className="p-2 sm:p-2.5 bg-slate-950 border border-slate-850">
                    <span className="text-[8px] text-slate-500 uppercase block mb-1">TARGET HIGH-RISK SCHOOL</span>
                    <select 
                      value={charityLocationId}
                      onChange={(e) => setCharityLocationId(e.target.value)}
                      className="bg-transparent text-xs text-orange-400 font-bold focus:outline-none w-full uppercase cursor-pointer"
                    >
                      <option value="soweto_primary">Soweto Upliftment Primary School</option>
                      <option value="mitchells_plain">Mitchells Plain Youth Shelter</option>
                      <option value="musina_border">Musina Child Transit Alliance Corridor</option>
                    </select>
                  </div>
                ) : (
                  <div className="p-2 sm:p-2.5 bg-slate-950 border border-slate-850">
                    <span className="text-[8px] text-slate-500 uppercase block mb-1">DESTINATION POSTAL CODE</span>
                    <input 
                      type="text" 
                      placeholder="e.g. 2001 Johannesburg" 
                      className="bg-transparent text-slate-200 text-xs focus:outline-none font-bold placeholder-slate-700 w-full uppercase"
                    />
                  </div>
                )}
              </div>

              {/* CALCULATE SUM / SUBSTATION PROMOTION */}
              <div className="p-3 bg-slate-950 border border-slate-850 flex flex-col md:flex-row justify-between items-center gap-3">
                <div className="text-[10px] uppercase text-slate-400 leading-tight">
                  💰 <strong className="text-slate-100">PROPOSED PLEDGE VALUATION:</strong> R{selectedProductId === 'covert_sole' ? 450 : selectedProductId === 'satchel_toy' ? 320 : 1250} × {orderQuantity} units = <strong className="text-orange-400 font-black text-xs">R{(selectedProductId === 'covert_sole' ? 450 : selectedProductId === 'satchel_toy' ? 320 : 1250) * orderQuantity}.00 ZAR</strong>
                  {orderRecipientType === 'school_charity' && (
                    <span className="text-[8px] text-emerald-400 block mt-0.5">Includes full embedded license-free firmware flashing under donor endorsement program.</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const totalVal = (selectedProductId === 'covert_sole' ? 450 : selectedProductId === 'satchel_toy' ? 320 : 1250) * orderQuantity;
                    onTriggerLog(`INVOICE: Generated offline invoice pledge code [ZA-ORD-${Math.floor(Math.random() * 900000 + 100000)}] totaling R${totalVal}.00. Sponsoring child safety pathways!`, 'success');
                  }}
                  className="w-full md:w-auto py-2 px-5 bg-orange-500 hover:bg-orange-400 text-slate-950 font-black text-[10px] tracking-widest uppercase transition cursor-pointer"
                >
                  🚀 EXECUTE simulated CO-OP PLEDGE
                </button>
              </div>

            </div>

            {/* 2. SPONSORSHIP OUTREACH & DONOR DYNAMIC IMPACT CALCULATOR */}
            <div className="border border-slate-850 bg-slate-900/40 p-4 space-y-4">
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-slate-200 uppercase tracking-widest text-[11px]">
                  💡 SPONSOR OUTREACH & LIVE IMPACT CALCULATOR
                </span>
              </div>

              <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-tight">
                Use our real-time formula mapping to see how corporate or private sponsorship grants establish robust, off-grid safety corridors. Set your budget support contribution below:
              </p>

              {/* RANGE SLIDER INPUT */}
              <div className="p-4 bg-slate-950 border border-slate-850 space-y-3">
                <div className="flex justify-between items-center text-[10px] uppercase">
                  <span className="text-slate-400">SUPPORT GRANT VALUATION</span>
                  <span className="text-emerald-400 font-black text-sm">R{impactPledgeSlider.toLocaleString()}.00 ZAR</span>
                </div>
                
                <input 
                  type="range"
                  min="300"
                  max="15000"
                  step="300"
                  value={impactPledgeSlider}
                  onChange={(e) => setImpactPledgeSlider(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />

                <div className="flex justify-between text-[8px] text-slate-500">
                  <span>MIN: R300</span>
                  <span>MID-TIER RELAY SYSTEM: R7 500</span>
                  <span>ENTERPRISE SHIELD: R15 000+</span>
                </div>
              </div>

              {/* CALCULATED OUTREACH RESULTS */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-center uppercase">
                <div className="p-2 border border-slate-850 bg-slate-950 leading-tight">
                  <span className="text-[8px] text-slate-400 block">CHILDREN FUNDED</span>
                  <strong className="text-emerald-400 text-sm font-black mt-1 block">
                    {Math.floor(impactPledgeSlider / 320)} KIDS
                  </strong>
                  <span className="text-[7px] text-slate-550">Discreet Toy Tag equipped</span>
                </div>

                <div className="p-2 border border-slate-850 bg-slate-950 leading-tight">
                  <span className="text-[8px] text-slate-400 block">SOLAR ROUTERS BOUGHT</span>
                  <strong className="text-emerald-400 text-sm font-black mt-1 block">
                    {Math.floor(impactPledgeSlider / 1250)} STATIONS
                  </strong>
                  <span className="text-[7px] text-slate-550">Full autonomy mesh</span>
                </div>

                <div className="p-2 border border-slate-850 bg-slate-950 leading-tight">
                  <span className="text-[8px] text-slate-400 block">SHIELD COVERAGE RANGE</span>
                  <strong className="text-emerald-400 text-sm font-black mt-1 block">
                    {(Math.max(1, Math.floor(impactPledgeSlider / 1250)) * 1.5).toFixed(1)} KM²
                  </strong>
                  <span className="text-[7px] text-slate-550">Total grid sector blanket</span>
                </div>

                <div className="p-2 border border-slate-850 bg-slate-950 leading-tight">
                  <span className="text-[8px] text-slate-400 block">MAPPED PEER THREADS</span>
                  <strong className="text-emerald-400 text-sm font-black mt-1 block">
                    {Math.floor(impactPledgeSlider / 150)} STRINGS
                  </strong>
                  <span className="text-[7px] text-slate-550">Police alert corridor logs</span>
                </div>
              </div>

              {/* LIVE BENFACTOR PLEDGING FORM */}
              <div className="p-3.5 bg-slate-950 border border-slate-850 space-y-3">
                <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest border-b border-slate-900 pb-1.5 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-orange-400" />
                  <span>REGISTER PLEDGE & ADD TO HONOURS BOARD</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px]">
                  <div>
                    <label className="text-[8px] text-slate-500 block uppercase mb-1">Benefactor / Corporate Partner Name</label>
                    <input 
                      type="text"
                      placeholder="e.g. CAPE SAFE SECURITY CO."
                      value={customSponsorName}
                      onChange={(e) => setCustomSponsorName(e.target.value)}
                      className="bg-slate-900 border border-slate-800 focus:border-orange-500/50 p-2 text-slate-300 w-full focus:outline-none uppercase"
                    />
                  </div>

                  <div>
                    <label className="text-[8px] text-slate-500 block uppercase mb-1">Outreach Message of Solidary</label>
                    <input 
                      type="text"
                      placeholder="e.g. Sponsoring free network mesh for Durban coastline patrol."
                      value={customSponsorMessage}
                      onChange={(e) => setCustomSponsorMessage(e.target.value)}
                      className="bg-slate-900 border border-slate-800 focus:border-orange-500/50 p-2 text-slate-300 w-full focus:outline-none uppercase"
                    />
                  </div>
                </div>

                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => {
                      if (!customSponsorName.trim()) {
                        onTriggerLog("PLEDGE ERROR: Please enter a Benefactor Name to register on the direct board.", "warning");
                        return;
                      }
                      const newContributor = {
                        name: customSponsorName.toUpperCase(),
                        role: "Corporate Trust Partner",
                        description: customSponsorMessage || `Pledged mesh relays supporting local child protection corridors`,
                        amount: `R${impactPledgeSlider.toLocaleString()}`,
                        highlighted: true
                      };
                      setActiveContributors(prev => [newContributor, ...prev]);
                      onTriggerLog(`AMBASSADOR: Thank you! ${newContributor.name} joined the proudly South African child safety alliance board with a support grant of ${newContributor.amount}!`, 'success');
                      setCustomSponsorName('');
                      setCustomSponsorMessage('');
                    }}
                    className="py-2 px-5 bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black text-[10px] uppercase tracking-widest transition cursor-pointer"
                  >
                    💖 BROADCAST DONOR PLEDGE LIVE
                  </button>
                </div>
              </div>

            </div>

            {/* DYNAMIC CONTRIBUTORS HONOURS BOARD */}
            <div className="border border-slate-850 p-3 bg-slate-950 text-xs">
              <div className="text-[10px] text-slate-450 font-bold uppercase tracking-widest block mb-2">
                🏆 ACTIVE SPONSORS & CONTRIBUTORS HONOURS BOARD
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[10px] uppercase font-mono">
                {activeContributors.map((contributor, idx) => (
                  <div 
                    key={idx} 
                    className={`p-2.5 border flex flex-col justify-between transition duration-300 ${
                      contributor.highlighted 
                        ? 'border-orange-500 bg-orange-500/10 shadow-[0_0_10px_rgba(249,115,22,0.1)] text-slate-100' 
                        : 'border-slate-850 bg-slate-900/50 text-slate-400'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-extrabold text-slate-200 block truncate max-w-[130px]">{contributor.name}</span>
                        <span className="text-[8px] bg-slate-950 text-orange-400 px-1 py-0.5 font-bold shrink-0">{contributor.amount || 'Contributor'}</span>
                      </div>
                      <span className="text-[7px] text-slate-500 block mb-1">{contributor.role}</span>
                      <p className="text-[8px] text-slate-350 leading-normal lowercase first-letter:uppercase italic">{contributor.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. DYNAMIC SPONSORSHIP OUTREACH COPY-PASTE EMAIL CENTER */}
            <div className="border border-slate-850 bg-slate-900/60 p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-orange-400" />
                  <span className="font-bold text-slate-200 uppercase tracking-widest text-[11px]">
                    📬 SPONSORSHIP & OUTREACH COPY-PASTE EMAIL CREATOR
                  </span>
                </div>
                <span className="text-[8px] bg-slate-950 text-slate-450 px-2 py-0.5 border border-slate-850 font-bold uppercase">
                  READY TO SEND
                </span>
              </div>

              <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-tight">
                Instantly generate a tailored outreach template to pitch corporate CSR managers, local donors, or Community Policing Forums. Adjust the slider above to auto-scale statistics and targets inside the message!
              </p>

              {/* Template Category Selector buttons */}
              <div className="flex flex-wrap gap-1.5 text-[9px] uppercase font-bold">
                {[
                  { type: 'corporate', label: '💼 Corporate CSI Pitch', desc: 'Sponsorship focus' },
                  { type: 'donor', label: '💖 Private Donor Invitation', desc: 'Direct township shield' },
                  { type: 'school', label: '🏫 School Governing SGB/CPF', desc: 'Local security coop' }
                ].map((item) => (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => {
                      setSelectedEmailTemplateType(item.type as any);
                      onTriggerLog(`OUTREACH: Generated pitch targeting ${item.label.toUpperCase()}`, 'info');
                    }}
                    className={`px-3 py-1.5 border transition cursor-pointer flex-1 text-center ${selectedEmailTemplateType === item.type ? 'bg-orange-500 text-slate-950 border-orange-500 font-extrabold shadow-md' : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Dynamic Email Generated content Box */}
              <div className="relative">
                <textarea
                  readOnly
                  rows={13}
                  value={(() => {
                    const kidCount = Math.max(1, Math.floor(impactPledgeSlider / 320));
                    const relayCount = Math.max(1, Math.floor(impactPledgeSlider / 1250));
                    const coverage = (relayCount * 1.5).toFixed(1);

                    if (selectedEmailTemplateType === 'corporate') {
                      return `Subject: Dual-Impact Partnership Proposal: Child Safety & Decentralized Community Mesh Infrastructure

Dear CSR & Public Relations Director,

I am writing on behalf of Omni-Trace, a South African public safety grassroots mesh initiative. We develop standalone, license-free Sub-GHz mesh networks designed exclusively to protect tracking school children and pedestrians offline.

Our network runs 100% independently of cell carrier failures, internet subscription packages, or paid client APIs. The companion geofence alerts and coordinate tracking software is free. 

We are seeking active corporate partnerships to manufacture and sponsor localized "Vessels" (shockproof tracker insoles and zipper tags) to protect vulnerable children travelling across high-risk locations (Soweto, Mitchells Plain, or Musina). 

Your proposed R${impactPledgeSlider.toLocaleString()} CSR allocation can fund:
- Equipped Beacons: Raw manufacturing for ${kidCount} orthotic insole trackers.
- Solar Infrastructure: ${relayCount} weatherproof sub-GHz router relay nodes.
- Total Coverage: Absolute coverage spanning a ${coverage} km² area of community transit paths.

We would love to present a brief 10-minute preview on how our offline mesh connects families securely.

Best regards,
[Your Name]
Omni-Trace Safety Network`;
                    }

                    if (selectedEmailTemplateType === 'donor') {
                      return `Subject: Direct Child Protection Sponsorship Initiative

Dear Supporter,

Every child in South African communities should have access to proactive, reliable safety nets during peak transit hours. Unfortunately, standard tools rely on smart data packages, continuous cellular connection, and battery-heavy devices.

The Omni-Trace framework operates strictly on open-source Meshtastic P2P protocols. It is completely free for parents, giving them real-time geofence warnings on their handhelds. 

To expand this blanket shield, we manufacture trackers at bare material costs here in South Africa. A direct private donor pledge of R${impactPledgeSlider.toLocaleString()} allows us to package, configure, and hand-deliver ${kidCount} discreet tracking zipper tags or insoles to kids in our designated target areas.

Can you help us build this grassroots mesh? Let us know if you would like to sponsor a family node or view the live diagnostic coordinates.

Warm regards,
[Your Name]
Omni-Trace Core Volunteer`;
                    }

                    return `Subject: Community Safety Cooperation Proposal: Independent P2P Radio Buffer

Dear School Governing Body & Local Community Policing Forum,

In light of local transit corridor risk patterns, we must establish robust safety systems that operate independently of commercial cellular outages or network blackouts.

Omni-Trace is an offline safety mesh implementing encrypted radio tracking beacons hidden within child shoe soles or backpack tags. We transmit sub-GHz distress vectors directly to parental base gateways without expensive monthly data rates.

We propose a cooperation program:
1. Rooftop Hub: Erect one solar-powered corridor relay router at your campus.
2. Safe Zone: Establish an automatic ${coverage} km² safe-boundary geofence.
3. Distribution: Issue ${kidCount} covert tracking vessels for prioritized children.

Please let us know your availability for a practical deployment demonstration showing how our local coordinates link activates during incident alarms.

Sincerely,
[Your Name]
Omni-Trace Technical Liaison`;
                  })()}
                  className="w-full text-[10px] font-mono p-3 bg-slate-950 border border-slate-850 text-slate-300 leading-relaxed focus:outline-none focus:border-slate-800 focus:ring-0 rounded-none cursor-text resize-none text-left"
                />

                <button
                  type="button"
                  onClick={() => {
                    const kidCount = Math.max(1, Math.floor(impactPledgeSlider / 320));
                    const relayCount = Math.max(1, Math.floor(impactPledgeSlider / 1250));
                    const coverage = (relayCount * 1.5).toFixed(1);
                    let txt = '';
                    if (selectedEmailTemplateType === 'corporate') {
                      txt = `Subject: Dual-Impact Partnership Proposal: Child Safety & Decentralized Community Mesh Infrastructure\n\nDear CSR & Public Relations Director,\n\nI am writing on behalf of Omni-Trace, a South African public safety grassroots mesh initiative. We develop standalone, license-free Sub-GHz mesh networks designed exclusively to protect tracking school children and pedestrians offline.\n\nOur network runs 100% independently of cell carrier failures, internet subscription packages, or paid client APIs. The companion geofence alerts and coordinate tracking software is free. \n\nWe are seeking active corporate partnerships to manufacture and sponsor localized "Vessels" (shockproof tracker insoles and zipper tags) to protect vulnerable children travelling across high-risk locations (Soweto, Mitchells Plain, or Musina).\n\nYour proposed R${impactPledgeSlider.toLocaleString()} CSR allocation can fund:\n- Equipped Beacons: Raw manufacturing for ${kidCount} orthotic insole trackers.\n- Solar Infrastructure: ${relayCount} weatherproof sub-GHz router relay nodes.\n- Total Coverage: Absolute coverage spanning a ${coverage} km² area of community transit paths.\n\nWe would love to present a brief 10-minute preview on how our offline mesh connects families securely.\n\nBest regards,\n[Your Name]\nOmni-Trace Safety Network`;
                    } else if (selectedEmailTemplateType === 'donor') {
                      txt = `Subject: Direct Child Protection Sponsorship Initiative\n\nDear Supporter,\n\nEvery child in South African communities should have access to proactive, reliable safety nets during peak transit hours. Unfortunately, standard tools rely on smart data packages, continuous cellular connection, and battery-heavy devices.\n\nThe Omni-Trace framework operates strictly on open-source Meshtastic P2P protocols. It is completely free for parents, giving them real-time geofence warnings on their handhelds. \n\nTo expand this blanket shield, we manufacture trackers at bare material costs here in South Africa. A direct private donor pledge of R${impactPledgeSlider.toLocaleString()} allows us to package, configure, and hand-deliver ${kidCount} discreet tracking zipper tags or insoles to kids in our designated target areas.\n\nCan you help us build this grassroots mesh? Let us know if you would like to sponsor a family node or view the live diagnostic coordinates.\n\nWarm regards,\n[Your Name]\nOmni-Trace Core Volunteer`;
                    } else {
                      txt = `Subject: Community Safety Cooperation Proposal: Independent P2P Radio Buffer\n\nDear School Governing Body & Local Community Policing Forum,\n\nIn light of local transit corridor risk patterns, we must establish robust safety systems that operate independently of commercial cellular outages or network blackouts.\n\nOmni-Trace is an offline safety mesh implementing encrypted radio tracking beacons hidden within child shoe soles or backpack tags. We transmit sub-GHz distress vectors directly to parental base gateways without expensive monthly data rates.\n\nWe propose a cooperation program:\n1. Rooftop Hub: Erect one solar-powered corridor relay router at your campus.\n2. Safe Zone: Establish an automatic ${coverage} km² safe-boundary geofence.\n3. Distribution: Issue ${kidCount} covert tracking vessels for prioritized children.\n\nPlease let us know your availability for a practical deployment demonstration showing how our local coordinates link activates during incident alarms.\n\nSincerely,\n[Your Name]\nOmni-Trace Technical Liaison`;
                    }

                    try {
                      if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(txt);
                        setCopiedEmailText(true);
                        setTimeout(() => setCopiedEmailText(false), 2000);
                        onTriggerLog("COPIED: Succeed in writing outreach email template over to clipboard buffer!", "success");
                      } else {
                        throw new Error();
                      }
                    } catch {
                      // Fallback
                      const textarea = document.createElement('textarea');
                      textarea.value = txt;
                      textarea.style.position = 'fixed';
                      textarea.style.opacity = '0';
                      document.body.appendChild(textarea);
                      textarea.select();
                      document.execCommand('copy');
                      document.body.removeChild(textarea);
                      setCopiedEmailText(true);
                      setTimeout(() => setCopiedEmailText(false), 2000);
                      onTriggerLog("COPIED: Outreach template written over buffer fallback selection.", "success");
                    }
                  }}
                  className={`absolute right-3.5 bottom-3.5 py-1.5 px-4 font-black font-mono text-[9px] uppercase transition flex items-center gap-1.5 shadow-lg select-none cursor-pointer border ${copiedEmailText ? 'bg-emerald-500 text-slate-950 border-emerald-500' : 'bg-orange-500 text-slate-950 border-orange-500 hover:bg-orange-450'}`}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedEmailText ? '✓ COPIED TO CLIPBOARD' : '📋 COPY OUTREACH LETTER'}</span>
                </button>
              </div>
            </div>

            {/* Simulated external sharing links and fundraiser launcher */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <p className="text-[9px] text-slate-500 uppercase max-w-sm font-mono leading-relaxed">
                * Note: All sponsorship funds trigger manufacturing tasks to flash custom firmware directly in our local Durban / Joburg assembly stations, establishing true grassroots child protection grids.
              </p>

              <button
                type="button"
                onClick={() => {
                  onTriggerLog("SYSTEM: Loading digital GoFundMe outreach structure in testing mode. Generated parent tracker donation ID [EPIC-OMNI-ZA-2026]. Shared live awareness links to campaign.", "success");
                }}
                className="py-1.5 px-4 bg-orange-500 hover:bg-orange-400 text-slate-950 font-black text-[10px] font-mono tracking-wider uppercase flex items-center justify-center gap-1 rounded-none cursor-pointer border border-transparent"
              >
                <GitFork className="w-3.5 h-3.5" />
                ➕ BROADCAST CAMPAIGN TO DEPLOY MORE MESH
              </button>
            </div>

          </div>

        </div>
      )}


      {/* MODAL / FORM CHIP FOR INCIDENT REPORT MANIFEST TYPE */}
      {reportingPostId && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form 
            onSubmit={handleReportSubmit} 
            className="bg-slate-900 border border-slate-700 max-w-md w-full p-5 space-y-4 font-mono shadow-2xl relative"
          >
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800 text-red-400 font-extrabold text-xs">
              <AlertOctagon className="w-5 h-5 animate-pulse" />
              <span>FLAG INCIDENT TO INVESTIGATION SPIDER-WEB</span>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] text-slate-550 block uppercase">Describe Suspicion Pattern (Incident, Stalker Vehicle, etc.)</label>
              <textarea 
                required
                value={reportReasonText}
                onChange={(e) => setReportReasonText(e.target.value)}
                placeholder="Pinpoint specific correlation details, vehicle colors, plate digits, timeline triggers..."
                rows={3}
                className="w-full bg-slate-950 border border-slate-805 p-2 text-xs text-slate-200 tracking-wide focus:outline-none focus:border-red-500 rounded-none resize-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[9px] text-slate-550 block uppercase">Assessed Threat Level (Austerity Boundary)</label>
              <select 
                value={reportThreatLevel}
                onChange={(e) => setReportThreatLevel(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-805 p-2 text-xs text-red-400 focus:outline-none focus:border-red-500 rounded-none cursor-pointer"
              >
                <option value="low">Low Risk / Precautionary Observation</option>
                <option value="medium">Medium Risk / Recurrent Presence</option>
                <option value="critical">Critical Border Threat / Potential Snatching</option>
              </select>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button 
                type="button" 
                onClick={() => setReportingPostId(null)}
                className="flex-1 py-2 bg-slate-800 hover:bg-slate-755 text-slate-350 font-bold text-[10px] uppercase tracking-wider transition cursor-pointer"
              >
                Abate Flagging
              </button>
              <button 
                type="submit" 
                className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-slate-100 font-black text-[10px] uppercase tracking-widest transition cursor-pointer"
              >
                Sync with Board
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
