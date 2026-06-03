/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from 'react';
import { 
  Compass, 
  ZoomIn, 
  ZoomOut, 
  Radio, 
  ShieldAlert, 
  Navigation,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  RefreshCw,
  Locate,
  Download,
  Database,
  Trash2,
  Plus,
  X,
  Layers,
  Globe,
  MapPin,
  Flower
} from 'lucide-react';
import { ChildTracker, RFGateway, SafeZone } from '../types';
import { AppLanguage, TRANSLATIONS, REGIONS } from '../translations';

interface InteractiveMapProps {
  trackers: ChildTracker[];
  gateway: RFGateway;
  onUpdateTrackers: (updated: ChildTracker[]) => void;
  onUpdateGateway: (updated: RFGateway) => void;
  selectedChildId: string | null;
  onSelectChild: (id: string | null) => void;
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'critical' | 'success') => void;
  safeZones: SafeZone[];
  onUpdateSafeZones: (zones: SafeZone[]) => void;
  lang: AppLanguage;
  regionId: string;
}

export default function InteractiveMap({
  trackers,
  gateway,
  onUpdateTrackers,
  onUpdateGateway,
  selectedChildId,
  onSelectChild,
  onTriggerLog,
  safeZones,
  onUpdateSafeZones,
  lang,
  regionId
}: InteractiveMapProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  const [zoom, setZoom] = useState(1.2);
  const [pan, setPan] = useState({ x: 250, y: 200 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [draggedTrackerId, setDraggedTrackerId] = useState<string | null>(null);
  const [isDrawingGeofence, setIsDrawingGeofence] = useState(false);
  const [showTerrainType, setShowTerrainType] = useState<'tactical' | 'satellite' | 'grid'>('tactical');
  const [pingPulseIndex, setPingPulseIndex] = useState(0);

  // New offline mapping & geofencing configurations
  const [activeTab, setActiveTab] = useState<'zones' | 'offline_maps'>('zones');
  const [isPlacingZone, setIsPlacingZone] = useState(false);
  const [downloadingPackId, setDownloadingPackId] = useState<string | null>(null);

  interface MapPack {
    id: string;
    name: string;
    sizeMb: number;
    tilesCount: number;
    status: 'not_downloaded' | 'downloading' | 'cached';
    progress: number;
  }

  const [mapPacks, setMapPacks] = useState<MapPack[]>([
    { id: 'downtown', name: 'Downtown Core Sector Grid', sizeMb: 12.4, tilesCount: 1420, status: 'cached', progress: 100 },
    { id: 'woodlands', name: 'North Woodlands & Trails', sizeMb: 8.6, tilesCount: 940, status: 'not_downloaded', progress: 0 },
    { id: 'lakefront', name: 'East Reservoir Safe Grid', sizeMb: 15.2, tilesCount: 1180, status: 'not_downloaded', progress: 0 },
  ]);

  const [totalCacheSize, setTotalCacheSize] = useState(12.4);
  const [totalTiles, setTotalTiles] = useState(1420);

  const startDownload = (packId: string) => {
    if (downloadingPackId) return;
    
    setMapPacks(prev => prev.map(pack => pack.id === packId ? { ...pack, status: 'downloading', progress: 0 } : pack));
    setDownloadingPackId(packId);
    
    const packObj = mapPacks.find(p => p.id === packId);
    onTriggerLog(`OF-GIS: Initializing raw offline vector tile caching transmission from orbit link for [${packObj?.name}]`, 'info');

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 14) + 12;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        setMapPacks(prev => prev.map(pack => pack.id === packId ? { ...pack, status: 'cached', progress: 100 } : pack));
        setTotalCacheSize(prev => parseFloat((prev + (packObj?.sizeMb || 0)).toFixed(1)));
        setTotalTiles(prev => prev + (packObj?.tilesCount || 0));
        setDownloadingPackId(null);
        
        onTriggerLog(`SUCCESS: Sync completed. 100% vector parity checks matched. Stored [${packObj?.name}] raw topology in solid-state internal flash cache.`, 'success');
      } else {
        setMapPacks(prev => prev.map(pack => pack.id === packId ? { ...pack, progress: currentProgress } : pack));
        if (Math.random() < 0.25) {
          onTriggerLog(`OF-GIS: Syncing sector data packets... ${currentProgress}% cached...`, 'info');
        }
      }
    }, 450);
  };

  // Animate RF Ping waves on the map
  useEffect(() => {
    const pulseTimer = setInterval(() => {
      setPingPulseIndex((prev) => (prev + 1) % 100);
    }, 40);
    return () => clearInterval(pulseTimer);
  }, []);

  // Set initial canvas size based on container and keep it square responsive
  const [canvasSize, setCanvasSize] = useState({ width: 500, height: 400 });

  useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width } = entry.contentRect;
        // Make height proportional
        const h = Math.max(380, Math.min(500, width * 0.7));
        setCanvasSize({ width: width, height: h });
      }
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Simple game loop to animate smooth children drifting
  useEffect(() => {
    const loop = setInterval(() => {
      let changed = false;
      const updated = trackers.map((t) => {
        // Only drift children if they are not currently dragged
        if (t.id === draggedTrackerId) return t;

        // Apply a tiny natural random walk
        let vx = t.velocity.x + (Math.random() - 0.5) * 0.1;
        let vy = t.velocity.y + (Math.random() - 0.5) * 0.1;
        
        // Clamp velocity
        vx = Math.max(-1.2, Math.min(1.2, vx));
        vy = Math.max(-1.2, Math.min(1.2, vy));

        let newLat = t.lat + vx * 0.4;
        let newLng = t.lng + vy * 0.4;

        // Soft leash children so they stay in mapped neighborhood boundaries
        const distFromCenter = Math.sqrt(newLat * newLat + newLng * newLng);
        if (distFromCenter > 350) {
          vx = -newLat / 350 + (Math.random() - 0.5) * 0.5;
          vy = -newLng / 350 + (Math.random() - 0.5) * 0.5;
        }

        // Check if crossed geofence zone dynamically
        const distanceToGateway = Math.sqrt(newLat * newLat + newLng * newLng);
        const insideBase = distanceToGateway <= gateway.geofenceRadius;
        
        const matchingSafeZone = safeZones.find(zone => {
          if (!zone.isActive) return false;
          const dx = newLat - zone.lat;
          const dy = newLng - zone.lng;
          const dist = Math.sqrt(dx * dx + dy * dy);
          return dist <= zone.radius;
        });
        
        const insideZone = !!matchingSafeZone;
        let status: 'safe' | 'warning' | 'critical' = 'safe';
        
        if (insideBase || insideZone) {
          status = 'safe';
        } else {
          // Check if within warning range (1.3x safe threshold buffer envelope)
          const nearBase = distanceToGateway <= gateway.geofenceRadius * 1.3;
          const nearZone = safeZones.some(zone => {
            if (!zone.isActive) return false;
            const dx = newLat - zone.lat;
            const dy = newLng - zone.lng;
            const dist = Math.sqrt(dx * dx + dy * dy);
            return dist <= zone.radius * 1.3;
          });

          if (nearBase || nearZone) {
            status = 'warning';
          } else {
            status = 'critical';
          }
        }

        // Trigger log on state change
        if (t.status !== status) {
          changed = true;
          if (status === 'critical') {
            onTriggerLog(`ALERT: Sub-GHz Mesh reports ${t.name.toUpperCase()} breached ALL safe boundaries! Active search protocol requested.`, 'critical');
          } else if (status === 'warning') {
            onTriggerLog(`MONITOR: ${t.name} is drifting outside designated safe parameters. RF signal dropping.`, 'warning');
          } else {
            const locLabel = matchingSafeZone ? `custom zone [${matchingSafeZone.name}]` : "base home station";
            onTriggerLog(`STABLE: Node ${t.name} secure core matched inside ${locLabel}. Link is clear.`, 'success');
          }
        }

        // Calculate direct radio link dBm based on physical distance (simulation of path loss)
        // dBm is around -40 inside, drops toward -115 at range limits
        const targetdBm = Math.round(-40 - (distanceToGateway / 420) * 75 + (Math.random() - 0.5) * 4);
        const signal = Math.max(-118, Math.min(-35, targetdBm));

        // Battery drainage (slow simulation)
        const batterySub = Math.random() < 0.05 ? 0.01 : 0;
        const finalBattery = Math.max(1, t.battery - batterySub);

        // Barometric Z-Axis elevation drift simulation
        let currentAlt = t.altitude ?? 1.5;
        let altLabel = t.altitudeLabel ?? "Civic Ground Level";
        if (t.id === 'lucas') {
          // Ground level flat walk
          currentAlt = Math.max(0.5, Math.min(4.5, currentAlt + (Math.random() - 0.5) * 0.15));
          altLabel = `Ground Level (Flat: ${currentAlt.toFixed(1)}m)`;
        } else if (t.id === 'mia') {
          // Apartment high rise walk (floors 6 through 10)
          currentAlt = Math.max(18.0, Math.min(30.0, currentAlt + (Math.random() - 0.5) * 0.3));
          const approxFloor = Math.round(currentAlt / 3.1);
          altLabel = `Apartment High-rise (Floor ${approxFloor}: ${currentAlt.toFixed(1)}m)`;
        } else if (t.id === 'noah') {
          // Deep subway underground transit walk
          currentAlt = Math.min(-1.5, Math.max(-14.5, currentAlt + (Math.random() - 0.5) * 0.25));
          altLabel = `Subway Transit (Underground Level: ${currentAlt.toFixed(1)}m)`;
        }

        return {
          ...t,
          lat: newLat,
          lng: newLng,
          velocity: { x: vx, y: vy },
          status,
          signal,
          battery: parseFloat(finalBattery.toFixed(2)),
          altitude: currentAlt,
          altitudeLabel: altLabel
        };
      });

      if (changed || Math.random() < 0.1) {
        onUpdateTrackers(updated);
      }
    }, 1200);

    return () => clearInterval(loop);
  }, [trackers, gateway.geofenceRadius, draggedTrackerId, safeZones]);

  // Handle map canvas drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear background - Soft civilian colors based on Google styles
    if (showTerrainType === 'tactical') {
      // Warm Google Maps light-beige/paper theme
      ctx.fillStyle = '#f5f3ee';
    } else if (showTerrainType === 'satellite') {
      // Slate dark forest-green topographic look
      ctx.fillStyle = '#0a1a15';
    } else {
      // Standard grid view slate
      ctx.fillStyle = '#0f172a';
    }
    ctx.fillRect(0, 0, canvasSize.width, canvasSize.height);

    // Grid lines pattern (Offline GIS Coordinates)
    ctx.save();
    ctx.strokeStyle = showTerrainType === 'tactical' ? 'rgba(0, 0, 0, 0.05)' : '#1e293b';
    ctx.lineWidth = 1;
    const gridSpacing = 40 * zoom;
    const offsetX = pan.x % gridSpacing;
    const offsetY = pan.y % gridSpacing;

    // Vertical grid
    for (let x = offsetX; x < canvasSize.width; x += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvasSize.height);
      ctx.stroke();
    }
    // Horizontal grid
    for (let y = offsetY; y < canvasSize.height; y += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvasSize.width, y);
      ctx.stroke();
    }

    // Concentric coordinate circles around Gateway base-station (Parent)
    const gatewayX = gateway.lat * zoom + pan.x;
    const gatewayY = gateway.lng * zoom + pan.y;

    ctx.strokeStyle = showTerrainType === 'tactical' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.08)'; // Fine emerald circles
    for (let r = 100; r <= 500; r += 100) {
      ctx.beginPath();
      ctx.arc(gatewayX, gatewayY, r * zoom, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // DRAW TERRAIN SIMULATION VECTORS (For offline map mode)
    ctx.save();
    if (showTerrainType === 'tactical' || showTerrainType === 'satellite') {
      // 1. River running through neighborhood - Google Map Blue
      ctx.strokeStyle = showTerrainType === 'tactical' ? 'rgba(56, 189, 248, 0.5)' : 'rgba(56, 189, 248, 0.2)';
      ctx.lineWidth = 18 * zoom;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const points = [
        { x: -300, y: -200 },
        { x: -100, y: -50 },
        { x: 100, y: 50 },
        { x: 400, y: 150 }
      ];
      ctx.moveTo(points[0].x * zoom + pan.x, points[0].y * zoom + pan.y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x * zoom + pan.x, points[i].y * zoom + pan.y);
      }
      ctx.stroke();

      // 2. Playland / Geofenced Park Zone - Soft Google Green
      ctx.fillStyle = showTerrainType === 'tactical' ? 'rgba(34, 197, 94, 0.14)' : 'rgba(16, 185, 129, 0.04)';
      ctx.beginPath();
      ctx.rect(-180 * zoom + pan.x, -120 * zoom + pan.y, 220 * zoom, 190 * zoom);
      ctx.fill();
      ctx.strokeStyle = showTerrainType === 'tactical' ? 'rgba(34, 197, 94, 0.25)' : 'rgba(16, 185, 129, 0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();
      
      ctx.fillStyle = showTerrainType === 'tactical' ? '#15803d' : '#86efac';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText('❀ CIVIC FLORAL PEACELAND', -170 * zoom + pan.x, -100 * zoom + pan.y);

      // Roads - Styled like Google Maps standard routes
      ctx.strokeStyle = showTerrainType === 'tactical' ? '#ffffff' : '#334155';
      ctx.lineWidth = 5 * zoom;
      
      // Horizontal Road
      ctx.beginPath();
      ctx.moveTo(-400 * zoom + pan.x, -40 * zoom + pan.y);
      ctx.lineTo(400 * zoom + pan.x, -40 * zoom + pan.y);
      ctx.stroke();

      // Vertical Road
      ctx.beginPath();
      ctx.moveTo(50 * zoom + pan.x, -300 * zoom + pan.y);
      ctx.lineTo(50 * zoom + pan.x, 300 * zoom + pan.y);
      ctx.stroke();

      // Side streets / Blocks
      ctx.strokeStyle = showTerrainType === 'tactical' ? '#e5e7eb' : '#1e293b';
      ctx.lineWidth = 2 * zoom;
      ctx.beginPath();
      ctx.moveTo(-120 * zoom + pan.x, -300 * zoom + pan.y);
      ctx.lineTo(-120 * zoom + pan.x, 300 * zoom + pan.y);
      ctx.moveTo(-400 * zoom + pan.x, 100 * zoom + pan.y);
      ctx.lineTo(400 * zoom + pan.x, 100 * zoom + pan.y);
      ctx.stroke();
    }
    
    // 3. DRAW DYNAMIC REGION LANDMARKS (Clickable reference points to navigate quicker)
    const activeRegion = REGIONS[regionId] || REGIONS.johannesburg;
    activeRegion.landmarks.forEach((mark) => {
      const markX = mark.lat * zoom + pan.x;
      const markY = mark.lng * zoom + pan.y;

      // Filter off-screen
      if (markX < 0 || markX > canvasSize.width || markY < 0 || markY > canvasSize.height) return;

      // Draw beautiful soft-glowing map marker
      ctx.beginPath();
      ctx.arc(markX, markY, 6 * zoom, 0, Math.PI * 2);
      ctx.fillStyle = mark.type === 'school' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(245, 158, 11, 0.4)';
      ctx.fill();

      // Standard map pin icon
      ctx.beginPath();
      ctx.arc(markX, markY, 3 * zoom, 0, Math.PI * 2);
      ctx.fillStyle = showTerrainType === 'tactical' ? '#475569' : '#cbd5e1';
      ctx.fill();

      // Write landmark Name & Altitude details on the map grid
      ctx.font = '9px sans-serif';
      ctx.fillStyle = showTerrainType === 'tactical' ? '#0f172a' : '#cbd5e1';
      ctx.fillText(mark.name, markX + 8, markY + 3);
      
      // Secondary supporting detail label
      ctx.font = '8px monospace';
      ctx.fillStyle = showTerrainType === 'tactical' ? '#64748b' : '#64748b';
      const secondaryTxt = mark.altitudeLabel ? `[${mark.altitudeLabel}]` : `(${activeRegion.scaleLabel})`;
      ctx.fillText(secondaryTxt, markX + 8, markY + 12);
    });

    // 4. DRAW CIVILIANS EXCEPTION ACCENTS: Floating Rose Petals 🌸
    ctx.fillStyle = 'rgba(244, 63, 94, 0.3)'; // Pretty rose petal color
    const petalOffsets = [
      { x: -140, y: -230 },
      { x: 210, y: -190 },
      { x: -280, y: 70 },
      { x: 320, y: 220 },
      { x: -50, y: 250 }
    ];
    petalOffsets.forEach((p) => {
      const px = p.x * zoom + pan.x;
      const py = p.y * zoom + pan.y;
      if (px < 0 || px > canvasSize.width || py < 0 || py > canvasSize.height) return;

      // Draw custom 5-petal flower shape
      for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5;
        const petalX = px + Math.cos(angle) * 4 * zoom;
        const petalY = py + Math.sin(angle) * 4 * zoom;
        ctx.beginPath();
        ctx.arc(petalX, petalY, 2.5 * zoom, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(px, py, 1.8 * zoom, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.6)'; // Yellow center
      ctx.fill();
      ctx.fillStyle = 'rgba(244, 63, 94, 0.3)'; // reset
    });

    ctx.restore();

    // DRAW THE GEOFENCE SECURE AREA (Circular boundary around Parent Base)
    ctx.save();
    const geofenceRadiusPixels = gateway.geofenceRadius * zoom;
    
    // Fill safe zone - friendly green
    ctx.fillStyle = showTerrainType === 'tactical' ? 'rgba(34, 197, 94, 0.05)' : 'rgba(16, 185, 129, 0.04)';
    ctx.beginPath();
    ctx.arc(gatewayX, gatewayY, geofenceRadiusPixels, 0, Math.PI * 2);
    ctx.fill();

    // Boundary edge line - non-military friendly green dashes
    ctx.strokeStyle = 'rgba(34, 197, 94, 0.8)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.arc(gatewayX, gatewayY, geofenceRadiusPixels, 0, Math.PI * 2);
    ctx.stroke();

    // Warning buffer range line (1.3x radius)
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)'; // Soft Amber Warning
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.arc(gatewayX, gatewayY, geofenceRadiusPixels * 1.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // DRAW BASE STATION (Gateway/Parent Location)
    ctx.save();
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#10b981';
    
    // Draw pulsing RF wave concentric circles from base station
    ctx.strokeStyle = `rgba(16, 185, 129, ${1 - pingPulseIndex / 100})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(gatewayX, gatewayY, (pingPulseIndex * 3) * zoom, 0, Math.PI * 2);
    ctx.stroke();

    // Gateway main node
    ctx.fillStyle = '#10b981'; // Vibrant emerald
    ctx.beginPath();
    ctx.arc(gatewayX, gatewayY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Gateway Icon/Label
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 11px sans-serif';
    ctx.shadowBlur = 0;
    ctx.fillText('PARENT HANDHELD (BASE)', gatewayX + 12, gatewayY + 4);
    ctx.restore();

    // DRAW CUSTOM RECON SAFE GEOFENCE ZONES
    ctx.save();
    safeZones.forEach((zone) => {
      const zoneX = zone.lat * zoom + pan.x;
      const zoneY = zone.lng * zoom + pan.y;
      const radiusPixels = zone.radius * zoom;

      if (zone.isActive) {
        // Draw comfortable light orange bubble
        ctx.fillStyle = 'rgba(249, 115, 22, 0.05)';
        ctx.beginPath();
        ctx.arc(zoneX, zoneY, radiusPixels, 0, Math.PI * 2);
        ctx.fill();

        // Warning envelope dashed boundary outer zone radius * 1.3
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.15)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(zoneX, zoneY, radiusPixels * 1.3, 0, Math.PI * 2);
        ctx.stroke();

        // Core secure boundary
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.arc(zoneX, zoneY, radiusPixels, 0, Math.PI * 2);
        ctx.stroke();

        // Center dot anchor
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(zoneX, zoneY, 3.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Muted grey inactive style zone
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.25)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.arc(zoneX, zoneY, radiusPixels, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Safe zone label tag floating
      ctx.fillStyle = zone.isActive ? '#cbd5e1' : '#64748b';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(`ZONE: ${zone.name.toUpperCase()}`, zoneX - 35, zoneY + radiusPixels - 8);
      ctx.font = '8px monospace';
      ctx.fillStyle = '#64748b';
      ctx.fillText(`${zone.radius}m`, zoneX - 10, zoneY + radiusPixels + 4);
    });
    ctx.restore();

    // DRAW DIRECT CLIENT RF CONNECTIONS AND MARKERS (Children)
    trackers.forEach((tracker) => {
      const childX = tracker.lat * zoom + pan.x;
      const childY = tracker.lng * zoom + pan.y;
      const isSelected = tracker.id === selectedChildId;

      // Calculate state-related colors
      let stateColor = '#10b981'; // safe -> green
      let glowColor = 'rgba(16, 185, 129, 0.3)';
      if (tracker.status === 'warning') {
        stateColor = '#f59e0b'; // warning -> amber
        glowColor = 'rgba(245, 158, 11, 0.4)';
      } else if (tracker.status === 'critical') {
        stateColor = '#ef4444'; // critical -> neon red
        glowColor = 'rgba(239, 68, 68, 0.5)';
      }

      // Draw dashed Sub-GHz RF radio wave line-of-sight path back to base
      ctx.save();
      ctx.strokeStyle = stateColor;
      ctx.lineWidth = isSelected ? 2 : 1;
      // Fade distant signals or style differently
      ctx.globalAlpha = tracker.signal < -100 ? 0.35 : 0.75;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(gatewayX, gatewayY);
      ctx.lineTo(childX, childY);
      ctx.stroke();
      ctx.restore();

      // Show real-time direct RF transmission wave from child
      if (tracker.isPinging || (Math.random() < 0.15)) {
        ctx.save();
        ctx.strokeStyle = stateColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const pulseSize = (Date.now() % 1000) / 1000 * 25 * zoom;
        ctx.arc(childX, childY, pulseSize, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Trackers crumbs history line (Shows offline walk path)
      if (tracker.history && tracker.history.length > 0) {
        ctx.save();
        ctx.strokeStyle = stateColor;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        const firstPoint = tracker.history[0];
        ctx.moveTo(firstPoint.lat * zoom + pan.x, firstPoint.lng * zoom + pan.y);
        tracker.history.forEach((hist) => {
          ctx.lineTo(hist.lat * zoom + pan.x, hist.lng * zoom + pan.y);
        });
        ctx.stroke();
        ctx.restore();
      }

      // Draw outer indicator container for the child tag
      ctx.save();
      ctx.shadowBlur = isSelected ? 12 : 6;
      ctx.shadowColor = stateColor;

      // Outer locator circle
      ctx.fillStyle = stateColor;
      ctx.beginPath();
      ctx.arc(childX, childY, isSelected ? 11 : 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a'; // dark border
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // Inner white core
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(childX, childY, isSelected ? 4.5 : 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Draw floating badge card for child tag
      ctx.save();
      ctx.fillStyle = isSelected ? '#1e293b' : 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = isSelected ? stateColor : '#334155';
      ctx.lineWidth = 1.5;
      
      const badgeW = 124;
      const badgeH = 36;
      const badgeX = childX - badgeW / 2;
      const badgeY = childY - (isSelected ? 48 : 44);

      // Draw custom mini rounded badge
      ctx.beginPath();
      ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      // Text labels inside the float badge
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(tracker.name.toUpperCase(), badgeX + 6, badgeY + 11);

      // Battery level and Signal indicator
      ctx.fillStyle = tracker.battery < 20 ? '#f87171' : '#cbd5e1';
      ctx.font = '8px monospace';
      const batteryText = `${Math.round(tracker.battery)}%`;
      const signalText = `${tracker.signal}dBm`;
      ctx.fillText(`🔋 ${batteryText}`, badgeX + 6, badgeY + 21);
      ctx.fillText(`📡 ${signalText}`, badgeX + badgeW - 54, badgeY + 21);
      
      // Z-Axis Barometric Altitude level row
      const altVal = tracker.altitude ?? 0;
      const altSymbol = altVal < 0 ? '▼' : altVal > 10 ? '▲' : '∿';
      ctx.fillStyle = altVal < 0 ? '#f87171' : altVal > 10 ? '#38bdf8' : '#a7f3d0';
      ctx.fillText(`${altSymbol} Z: ${altVal.toFixed(1)}m (${altVal < 0 ? 'Sub-Ground' : altVal > 10 ? 'Elevated' : 'Ground'})`, badgeX + 6, badgeY + 31);
      
      ctx.restore();
    });

    // Real-time non-intrusive Zoom Scale Percentage Indicator in bottom-right corner
    ctx.save();
    ctx.fillStyle = showTerrainType === 'tactical' ? '#1e293b' : '#94a3b8';
    ctx.font = 'bold 9px font-mono';
    const zoomText = `SCALE: ${Math.round(zoom * 100)}%`;
    ctx.fillText(zoomText, canvasSize.width - 86, canvasSize.height - 12);
    ctx.restore();

  }, [canvasSize, zoom, pan, trackers, gateway, selectedChildId, showTerrainType, pingPulseIndex]);

  // Convert canvas pixel position back into simulation coordinate offset
  const getSimCoordsFromEvent = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Invert the pan and zoom projection: SimCoord = (PixelCoord - Pan) / Zoom
    const simX = (x - pan.x) / zoom;
    const simY = (y - pan.y) / zoom;
    return { x: simX, y: simY };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return; // Left click only

    const simCoords = getSimCoordsFromEvent(e);

    // If placing a custom geofence safe zone
    if (isPlacingZone) {
      const zoneName = `Safe Zone ${String.fromCharCode(65 + safeZones.length)}`;
      const newZone: SafeZone = {
        id: `zone_${Date.now()}`,
        name: zoneName,
        lat: Math.round(simCoords.x),
        lng: Math.round(simCoords.y),
        radius: 70,
        isActive: true
      };
      onUpdateSafeZones([...safeZones, newZone]);
      setIsPlacingZone(false);
      onTriggerLog(`RECON CONFIG: Deployed custom offline safe zone '${newZone.name.toUpperCase()}' at coordinates [${newZone.lat}E, ${newZone.lng}N] over Sub-GHz frequency link.`, 'success');
      return;
    }
    
    // Check if the user is clicking on any child tracker pin to drag-and-test it
    let clickedTrackerId: string | null = null;
    trackers.forEach((tracker) => {
      const dx = tracker.lat - simCoords.x;
      const dy = tracker.lng - simCoords.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      // Touch target tolerance (18 units simulated distance)
      if (dist < 22) {
        clickedTrackerId = tracker.id;
      }
    });

    if (clickedTrackerId) {
      setDraggedTrackerId(clickedTrackerId);
      onSelectChild(clickedTrackerId);
      onTriggerLog(`PHYSICAL DISPLACEMENT: Simulated manual movement of tracker associated with ${trackers.find(t => t.id === clickedTrackerId)?.name}. Offline GPS recalibration triggered.`, 'info');
    } else {
      // Otherwise, the user clicked empty space, toggle panning mode
      setIsDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (draggedTrackerId) {
      // Manual tracker relocation simulation
      const simCoords = getSimCoordsFromEvent(e);
      const updated = trackers.map((t) => {
        if (t.id === draggedTrackerId) {
          // Push current coords to simulated crumbs walk list
          const history = [...t.history, { lat: t.lat, lng: t.lng }].slice(-15);
          return {
            ...t,
            lat: simCoords.x,
            lng: simCoords.y,
            history
          };
        }
        return t;
      });
      onUpdateTrackers(updated);
    } else if (isDragging) {
      // Perform screen panning
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    if (draggedTrackerId) {
      onTriggerLog(`LINK VERIFIED: Offline RF lock stabilized for ${trackers.find(t => t.id === draggedTrackerId)?.name}. Telemetry packet payload synced successfully.`, 'success');
    }
    setDraggedTrackerId(null);
    setIsDragging(false);
  };

  const zoomIn = () => setZoom((z) => Math.min(2.5, z + 0.15));
  const zoomOut = () => setZoom((z) => Math.max(0.6, z - 0.15));
  const resetMap = () => {
    setZoom(1.1);
    setPan({ x: canvasSize.width / 2, y: canvasSize.height / 2 });
    onTriggerLog("SYSTEM: Recalibrated parent telemetry orientation vector (Home center).", "info");
  };

  return (
    <div id="offline_map_widget" className="bg-slate-900/40 border border-slate-800 rounded-none overflow-hidden shadow-2xl flex flex-col h-full">
      {/* Map Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 bg-slate-900/80 border-b border-slate-800 gap-3">
        <div className="flex items-center gap-2">
          <div className="p-1 px-2.5 text-[9px] bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-none font-mono font-bold tracking-widest flex items-center gap-1.5 animate-pulse uppercase">
            <Radio className="w-3 h-3" />
            915 MHZ RADIO MESH
          </div>
          <span className="text-[11px] text-slate-400 font-mono tracking-wider uppercase">
            | DESIGNATED EPITOPES: <strong className="text-slate-200">{1 + safeZones.length} ACTIVE</strong>
          </span>
        </div>

        {/* Tactical Map Selectors */}
        <div className="flex items-center gap-1 text-[10px]">
          <button 
            onClick={() => setShowTerrainType('tactical')}
            className={`px-3 py-1 rounded-none font-mono font-bold tracking-widest uppercase transition-all cursor-pointer ${showTerrainType === 'tactical' ? 'bg-orange-500 text-slate-950 font-black' : 'bg-slate-800 text-slate-400 hover:bg-slate-900 border border-slate-700/60'}`}
          >
            Tactical
          </button>
          <button 
            onClick={() => setShowTerrainType('satellite')}
            className={`px-3 py-1 rounded-none font-mono font-bold tracking-widest uppercase transition-all cursor-pointer ${showTerrainType === 'satellite' ? 'bg-orange-500 text-slate-950 font-black' : 'bg-slate-800 text-slate-400 hover:bg-slate-900 border border-slate-700/60'}`}
          >
            Satel-Map
          </button>
          <button 
            onClick={() => setShowTerrainType('grid')}
            className={`px-3 py-1 rounded-none font-mono font-bold tracking-widest uppercase transition-all cursor-pointer ${showTerrainType === 'grid' ? 'bg-orange-500 text-slate-950 font-black' : 'bg-slate-800 text-slate-400 hover:bg-slate-900 border border-slate-700/60'}`}
          >
            Only Grid
          </button>
        </div>
      </div>

      {/* Map Content View */}
      <div ref={containerRef} className="relative flex-1 min-h-[300px] cursor-grab active:cursor-grabbing bg-slate-950">
        <canvas
          id="tactical_map_canvas"
          ref={canvasRef}
          width={canvasSize.width}
          height={canvasSize.height}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="block w-full h-full"
        />

        {/* Floating Controls overlaid on canvas map */}
        <div className="absolute right-3 bottom-3 flex flex-col gap-1.5 z-10">
          <div 
            id="map_zoom_percent_label" 
            className="px-1 py-1.5 bg-slate-900/95 border border-slate-705 text-[9px] font-mono text-center text-slate-300 font-bold select-none shadow-md rounded-md"
            title="Current Map Zoom Level Percentage"
          >
            {Math.round(zoom * 100)}%
          </div>
          <button 
            id="map_zoom_in_btn"
            onClick={zoomIn} 
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg shadow-lg flex items-center justify-center transition cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button 
            id="map_zoom_out_btn"
            onClick={zoomOut} 
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg shadow-lg flex items-center justify-center transition cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button 
            id="map_reset_btn"
            onClick={resetMap} 
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg shadow-lg flex items-center justify-center transition cursor-pointer"
            title="Recenter Map"
          >
            <Locate className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Instructions Badge overlay */}
        <div className="absolute left-3 bottom-3 pointer-events-none bg-slate-900/95 py-2 px-3 border border-slate-700/60 max-w-[245px] hidden sm:block">
          <p className="text-[10px] text-slate-350 font-mono leading-relaxed uppercase tracking-tight">
            💡 <strong>FIELD SIMULATION ENGINE:</strong> Drag standard trackers outward across the circular dashed lines to simulate real-time signal dropout and alert triggering.
          </p>
        </div>

        {/* Compass visual indicator */}
        <div className="absolute top-3 right-3 pointer-events-none opacity-40 hover:opacity-100 transition duration-300 bg-slate-900/60 p-1.5 rounded-full border border-slate-700">
          <Compass className="w-6 h-6 text-emerald-500 animate-[spin_10s_linear_infinite]" />
        </div>

        {/* Dynamic Zone Placement Hover Overlay */}
        {isPlacingZone && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm z-20 flex flex-col items-center justify-center p-6 text-center transition duration-300">
            <div className="p-5 bg-slate-900 border border-orange-500 rounded-none max-w-sm space-y-4 shadow-2xl">
              <MapPin className="w-8 h-8 text-orange-500 mx-auto animate-bounce" />
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-orange-400 font-mono tracking-widest uppercase">PERIMETER PLACEMENT ENGINE ACTIVE</h4>
                <p className="text-[10px] text-slate-400 font-mono leading-relaxed uppercase tracking-tight">
                  Click directly on any location inside the radar coordinates field map grid to deploy a custom geofence safe zone parameter there.
                </p>
              </div>
              <button 
                onClick={() => setIsPlacingZone(false)}
                className="w-full py-1.5 bg-slate-800 hover:bg-slate-705 text-slate-350 font-mono text-[10px] uppercase tracking-wider font-bold transition cursor-pointer"
              >
                Abate Zone Location Setup
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Selector Tabs for Geofence & Offline GIS Packs */}
      <div className="flex border-t border-slate-800 bg-slate-950 text-xs font-mono">
        <button
          onClick={() => setActiveTab('zones')}
          className={`flex-1 py-3 text-center transition font-bold uppercase tracking-widest border-r border-slate-850 flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'zones' ? 'bg-orange-500 text-slate-950 font-black shadow-inner' : 'bg-slate-950 text-slate-400 hover:bg-slate-900'
          }`}
        >
          <Compass className="w-4 h-4" />
          Perimeter Safe Zones ({1 + safeZones.length})
        </button>
        <button
          onClick={() => setActiveTab('offline_maps')}
          className={`flex-1 py-3 text-center transition font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'offline_maps' ? 'bg-orange-500 text-slate-950 font-black shadow-inner' : 'bg-slate-950 text-slate-400 hover:bg-slate-900'
          }`}
        >
          <Database className="w-4 h-4" />
          Offline Map Storage ({totalCacheSize} MB)
        </button>
      </div>

      {/* Tab Panel Body */}
      <div className="bg-slate-900/40 p-4.5 border-t border-slate-800 space-y-4">
        
        {/* Tab 1: Secure Safe Zones / Geofences */}
        {activeTab === 'zones' && (
          <div className="space-y-4">
            {/* Primary Base Station Geofence Radius slider */}
            <div className="p-3.5 bg-slate-950/70 border border-slate-850 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 font-mono text-xs">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-orange-500" />
                  <span className="text-slate-250 font-bold uppercase tracking-wider">PRIMARY GATEWAY BASE LIMITS</span>
                </div>
                <p className="text-[10px] text-slate-500 uppercase tracking-tight leading-none">Main radial boundary limits broadcasting from handheld base station.</p>
              </div>

              <div className="flex items-center gap-2 px-1">
                <span className="text-slate-600 text-[9px]">100M</span>
                <input
                  id="geofence_slider"
                  type="range"
                  min="100"
                  max="300"
                  step="10"
                  value={gateway.geofenceRadius}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    onUpdateGateway({ ...gateway, geofenceRadius: val });
                    onTriggerLog(`HARDWARE: Re-cached offline hardware geofence zone parameter to radius of [${val} meters]. Sync command broadcasted over SUB-GHz RF.`, 'success');
                  }}
                  className="w-[120px] h-1 bg-slate-800 appearance-none cursor-pointer accent-orange-500"
                />
                <span className="text-slate-600 text-[9px] mr-1.5">300M</span>
                <span className="text-white font-extrabold text-[10px] border border-orange-500/20 px-2.5 py-0.5 bg-orange-500/10 font-mono tracking-widest uppercase">{gateway.geofenceRadius}M</span>
              </div>
            </div>

            {/* Sub-Zones Header & Add trigger */}
            <div className="flex items-center justify-between border-b border-slate-850 pb-2">
              <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-widest flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-orange-500" />
                SECONDARY MESH ZONE PARAMETERS
              </span>
              <button
                onClick={() => {
                  setIsPlacingZone(true);
                  onTriggerLog("SYSTEM: Manual geofence coordinates placement engine loaded in state. Parent can now select point on tactical map.", "info");
                }}
                className="px-2.5 py-1 bg-orange-500 hover:bg-orange-400 text-slate-950 font-black text-[9px] font-mono uppercase tracking-widest flex items-center gap-1 transition cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                ➕ RE-DEPLOY SAFE ZONE
              </button>
            </div>

            {/* List custom safe zones */}
            {safeZones.length === 0 ? (
              <div className="py-6 text-center border border-dashed border-slate-800">
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-tight leading-relaxed">No secondary security sectors specified. Using home geofence fallback only.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[160px] overflow-y-auto pr-1">
                {safeZones.map((zone) => (
                  <div key={zone.id} className="p-3 bg-slate-950 border border-slate-850 flex flex-col justify-between gap-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {/* Name input */}
                        <input
                          type="text"
                          value={zone.name}
                          onChange={(e) => {
                            onUpdateSafeZones(safeZones.map(z => z.id === zone.id ? { ...z, name: e.target.value } : z));
                          }}
                          className="bg-transparent text-slate-200 font-bold font-mono text-xs focus:text-orange-400 focus:outline-none focus:border-b focus:border-orange-500 border-b border-transparent uppercase w-full max-w-[170px]"
                          title="Click to rename zone"
                        />
                        <div className="text-[9px] text-slate-500 font-mono mt-1.5 uppercase tracking-tighter">EPICENTER: {zone.lat}E, {zone.lng}N</div>
                      </div>

                      {/* Delete button */}
                      <button
                        onClick={() => {
                          onUpdateSafeZones(safeZones.filter(z => z.id !== zone.id));
                          onTriggerLog(`RECON: Purged custom offline safe zone [${zone.name}]. Parameters cleared.`, 'warning');
                        }}
                        className="text-slate-600 hover:text-red-400 transition cursor-pointer"
                        title="Delete Safe Zone"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-850">
                      {/* Radius Slider */}
                      <div className="flex items-center gap-1.5 flex-1 select-none">
                        <span className="text-[8px] text-slate-500 font-mono uppercase font-bold">SIZE:</span>
                        <input
                          type="range"
                          min="40"
                          max="150"
                          step="5"
                          value={zone.radius}
                          onChange={(e) => {
                            onUpdateSafeZones(safeZones.map(z => z.id === zone.id ? { ...z, radius: parseInt(e.target.value) } : z));
                          }}
                          className="flex-1 h-0.5 bg-slate-800 appearance-none cursor-pointer accent-orange-500 min-w-[50px]"
                        />
                        <span className="text-[9px] font-mono text-orange-400 font-black w-9 text-right">{zone.radius}M</span>
                      </div>

                      {/* Active Toggle Button */}
                      <button
                        onClick={() => {
                          onUpdateSafeZones(safeZones.map(z => z.id === zone.id ? { ...z, isActive: !z.isActive } : z));
                          onTriggerLog(`RECON: Custom safe sector [${zone.name}] status changed to [${!zone.isActive ? 'OPERATIONAL' : 'INACTIVE'}].`, zone.isActive ? 'warning' : 'success');
                        }}
                        className={`px-2 py-0.5 text-[8px] font-mono tracking-widest font-black uppercase cursor-pointer border ${
                          zone.isActive 
                            ? 'bg-orange-500/10 border-orange-500/30 text-orange-400' 
                            : 'bg-slate-900 border-slate-800 text-slate-500'
                        }`}
                      >
                        {zone.isActive ? 'ACTIVE' : 'MUTED'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Offline Map Packs / GIS Storage */}
        {activeTab === 'offline_maps' && (
          <div className="space-y-4">
            {/* Storage details panel */}
            <div className="p-3 bg-slate-950/80 border border-slate-850 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs leading-relaxed uppercase">
              <div className="flex items-center gap-2.5">
                <Database className="w-4 h-4 text-orange-500" />
                <div>
                  <div className="text-slate-300 font-bold font-mono tracking-wider">SOLID-STATE FLASH MAP SSD STORAGE (OFFLINE)</div>
                  <div className="text-[9px] text-slate-500 mt-0.5 font-mono tracking-tight lowercase">100% standalone caching engine. GIS raw satellite maps sync via peer-to-peer telemetry loop.</div>
                </div>
              </div>

              <div className="text-[9px] font-mono text-slate-400 bg-slate-950 border border-slate-850 py-1 px-2.5 uppercase tracking-wider text-right shrink-0">
                ACTIVE CACHE ALLOCATED: <strong className="text-orange-400">{totalCacheSize} MB</strong> <br />
                STORED SECTOR TILES: <strong className="text-orange-400">{totalTiles} TILES</strong>
              </div>
            </div>

            {/* Offline Sector Lists */}
            <div className="space-y-2">
              <div className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-850 pb-2">
                <Globe className="w-3.5 h-3.5 text-orange-500 animate-spin" style={{ animationDuration: '6s' }} />
                NEIGHBORHOOD TOPO SECTOR CACHE REGISTRY
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {mapPacks.map((pack) => (
                  <div key={pack.id} className="p-3 bg-slate-950 border border-slate-850 flex flex-col justify-between h-full gap-3 font-mono">
                    <div>
                      <div className="text-xs font-bold text-slate-300 uppercase leading-snug tracking-wider">{pack.name}</div>
                      <div className="flex justify-between text-[9px] text-slate-500 mt-1 uppercase font-semibold">
                        <span>SIZE: {pack.sizeMb} MB</span>
                        <span>TILES: {pack.tilesCount}</span>
                      </div>
                    </div>

                    <div>
                      {pack.status === 'cached' ? (
                        <div className="flex items-center justify-between text-[9px] text-emerald-400 border border-emerald-500/25 bg-emerald-500/5 py-1 px-2 uppercase font-bold tracking-widest font-mono">
                          <span>✔ STABLE CACHE</span>
                          <span>100% ONLINE</span>
                        </div>
                      ) : pack.status === 'downloading' ? (
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[8px] text-orange-400 tracking-wider">
                            <span className="animate-pulse">GNSS TRANSFERS...</span>
                            <span>{pack.progress}%</span>
                          </div>
                          <div className="w-full bg-slate-900 h-1 overflow-hidden">
                            <div className="bg-orange-500 h-full transition-all duration-300" style={{ width: `${pack.progress}%` }}></div>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => startDownload(pack.id)}
                          disabled={!!downloadingPackId}
                          className={`w-full py-1.5 text-center font-bold text-[9px] uppercase tracking-widest flex items-center justify-center gap-1.5 border transition cursor-pointer ${
                            !!downloadingPackId 
                              ? 'bg-slate-950 text-slate-700 border-slate-900 cursor-not-allowed' 
                              : 'bg-orange-500/10 hover:bg-orange-500 border-orange-500/25 text-orange-400 hover:text-slate-950 hover:font-black'
                          }`}
                        >
                          <Download className="w-3.5 h-3.5" />
                          DOWNLOAD SECTOR
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
