import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell, 
  RadialBarChart, 
  RadialBar
} from 'recharts';
import { Cpu, Layers, Sparkles, Sliders, Award, Zap, CheckCircle2, Film } from 'lucide-react';

// Software & Tool Proficiency Data
interface SoftwareSkill {
  id: string;
  name: string;
  shortName: string;
  proficiency: number; // 0 - 100
  experienceYears: number;
  projectsCompleted: number;
  primaryRole: string;
  color: string;
  bgColor: string;
  borderColor: string;
  keyCapabilities: string[];
  favoritePlugins: string[];
}

const SOFTWARE_SKILLS: SoftwareSkill[] = [
  {
    id: 'davinci',
    name: 'DaVinci Resolve Studio',
    shortName: 'DaVinci Resolve',
    proficiency: 98,
    experienceYears: 5,
    projectsCompleted: 320,
    primaryRole: 'Primary NLE, Professional Color Grading, Node Workflows & Fairlight Audio',
    color: '#FDE047',
    bgColor: 'bg-amber-950/40',
    borderColor: 'border-amber-800',
    keyCapabilities: ['Color Space Transform (CST)', 'Fusion VFX & Node Trees', 'Film Grain & Halation Emulation', 'HDR & Rec.709 Cinema Mastering'],
    favoritePlugins: ['Dehancer Pro', 'FilmConvert Nitrate', 'Phantom LUTs', 'Beauty Box']
  },
  {
    id: 'aftereffects',
    name: 'Adobe After Effects',
    shortName: 'After Effects',
    proficiency: 95,
    experienceYears: 5,
    projectsCompleted: 280,
    primaryRole: 'Advanced Motion Graphics, Kinetic Typography & 3D Visual Effects',
    color: '#D8B4FE',
    bgColor: 'bg-purple-950/40',
    borderColor: 'border-purple-800',
    keyCapabilities: ['3D Camera Tracking & Matchmoving', 'Custom Kinetic Text Animation', 'Rotoscoping & Chroma Keying', 'Lower Thirds & Callout Graphics'],
    favoritePlugins: ['Element 3D', 'Red Giant Universe', 'Sapphire FX', 'Mocha Pro', 'AEJuice']
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    shortName: 'Photoshop',
    proficiency: 92,
    experienceYears: 6,
    projectsCompleted: 450,
    primaryRole: 'High-CTR YouTube Thumbnails, Asset Composition & Graphic Overlays',
    color: '#93C5FD',
    bgColor: 'bg-blue-950/40',
    borderColor: 'border-blue-800',
    keyCapabilities: ['Subject Cutouts & Rim Lighting', 'Clickable Expressive Text Design', 'Generative Masking & Relighting', 'Color Grading Overlays'],
    favoritePlugins: ['Camera Raw FX', 'Topaz Gigapixel AI', 'Phlearn Actions', 'Generative Fill']
  },
  {
    id: 'audition',
    name: 'Adobe Audition & Fairlight',
    shortName: 'Audition & Audio',
    proficiency: 85,
    experienceYears: 5,
    projectsCompleted: 220,
    primaryRole: 'Sound Design, Spectral Cleaning, SFX & Dynamic Audio Mixing',
    color: '#6EE7B7',
    bgColor: 'bg-emerald-950/40',
    borderColor: 'border-emerald-800',
    keyCapabilities: ['Spectral Noise Reduction', 'Dialogue Isolation & De-essing', 'Impact SFX & Whoosh Spatialization', 'Loudness Normalization (-14 LUFS)'],
    favoritePlugins: ['iZotope RX 10', 'FabFilter Pro-Q 3', 'Waves Clarity VX', 'Soothe2']
  }
];

// Radar Capability Matrix
const CAPABILITY_MATRIX = [
  { subject: '3-Sec Hook', A: 98, fullMark: 100 },
  { subject: 'Sales Pacing', A: 96, fullMark: 100 },
  { subject: 'Motion FX & CTAs', A: 94, fullMark: 100 },
  { subject: 'Direct Response', A: 92, fullMark: 100 },
  { subject: 'Color Grade', A: 90, fullMark: 100 },
  { subject: 'Audio & SFX', A: 88, fullMark: 100 },
];

export const SkillsSection: React.FC = () => {
  const [selectedSoftware, setSelectedSoftware] = useState<SoftwareSkill>(SOFTWARE_SKILLS[0]);
  const [chartType, setChartType] = useState<'bar' | 'radar' | 'radial'>('bar');

  // Custom Dark Recharts Tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-zinc-950 border border-zinc-800 p-3 shadow-2xl font-mono text-xs space-y-1">
          <p className="font-bold text-zinc-100 uppercase">{data.name || data.shortName || data.subject}</p>
          {data.proficiency !== undefined && (
            <p className="text-zinc-300">
              Proficiency Level: <span className="font-bold text-zinc-100">{data.proficiency}%</span>
            </p>
          )}
          {data.A !== undefined && (
            <p className="text-zinc-300">
              Mastery Score: <span className="font-bold text-zinc-100">{data.A}/100</span>
            </p>
          )}
          {data.primaryRole && (
            <p className="text-[10px] text-zinc-500 font-sans max-w-xs">{data.primaryRole}</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <section id="skills" className="py-20 bg-[#0A0A0A] border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500">
            <Cpu className="w-4 h-4 text-zinc-400" />
            <span>TECHNICAL PROFICIENCY & STACK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-zinc-100 uppercase tracking-tight">
            Software Mastery & Skills Breakdown
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Interactive breakdown of post-production software mastery, color workflows, motion graphic engines, and audio design tools used by Rafiaad Ahmed Rohaan.
          </p>
        </div>

        {/* Top Controls & Chart Type Selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-900 font-mono text-xs">
          <div className="flex items-center gap-2 text-zinc-400">
            <Sliders className="w-4 h-4 text-zinc-400" />
            <span className="uppercase tracking-wider">CHART VISUALIZATION MODE:</span>
          </div>

          <div className="flex items-center gap-2 bg-zinc-950 p-1 border border-zinc-900">
            <button
              onClick={() => setChartType('bar')}
              className={`px-3 py-1.5 font-bold uppercase tracking-wider transition-all ${
                chartType === 'bar'
                  ? 'bg-zinc-100 text-black'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Software Bar Chart
            </button>
            <button
              onClick={() => setChartType('radar')}
              className={`px-3 py-1.5 font-bold uppercase tracking-wider transition-all ${
                chartType === 'radar'
                  ? 'bg-zinc-100 text-black'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Capabilities Radar
            </button>
            <button
              onClick={() => setChartType('radial')}
              className={`px-3 py-1.5 font-bold uppercase tracking-wider transition-all ${
                chartType === 'radial'
                  ? 'bg-zinc-100 text-black'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Radial Metrics
            </button>
          </div>
        </div>

        {/* Main Grid: Chart View Left + Interactive Software Breakdown Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Chart Container (7 cols) */}
          <div className="lg:col-span-7 bg-zinc-950 border border-zinc-900 p-6 sm:p-8 flex flex-col justify-between min-h-[440px]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-mono font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-zinc-400" />
                  {chartType === 'bar' && 'Software Mastery Percentage'}
                  {chartType === 'radar' && 'Post-Production Capability Spectrum'}
                  {chartType === 'radial' && 'Tool Proficiency Gauges'}
                </h3>
                <p className="text-[11px] font-mono text-zinc-500 uppercase mt-0.5">
                  {chartType === 'bar' && 'Click any bar or software card to inspect technical stack'}
                  {chartType === 'radar' && 'Evaluated across 300+ YouTube & Commercial edits'}
                  {chartType === 'radial' && 'Relative efficiency and output speed score'}
                </p>
              </div>

              <div className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400 uppercase">
                Recharts Analytics
              </div>
            </div>

            {/* Render Recharts based on chartType */}
            <div className="w-full h-80 sm:h-96">
              {chartType === 'bar' && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={SOFTWARE_SKILLS}
                    layout="vertical"
                    margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
                    onClick={(state: any) => {
                      if (state && state.activePayload && state.activePayload.length) {
                        const clicked = state.activePayload[0].payload as SoftwareSkill;
                        setSelectedSoftware(clicked);
                      }
                    }}
                  >
                    <XAxis type="number" domain={[0, 100]} tick={{ fill: '#71717a', fontSize: 10, fontFamily: 'monospace' }} />
                    <YAxis 
                      dataKey="shortName" 
                      type="category" 
                      width={110} 
                      tick={{ fill: '#e4e4e7', fontSize: 11, fontFamily: 'monospace', fontWeight: 'bold' }} 
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: '#18181b' }} />
                    <Bar dataKey="proficiency" radius={[0, 4, 4, 0]} className="cursor-pointer">
                      {SOFTWARE_SKILLS.map((entry) => (
                        <Cell 
                          key={entry.id} 
                          fill={entry.id === selectedSoftware.id ? '#ffffff' : '#3f3f46'} 
                          stroke={entry.id === selectedSoftware.id ? '#ffffff' : '#27272a'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}

              {chartType === 'radar' && (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={CAPABILITY_MATRIX}>
                    <PolarGrid stroke="#27272a" />
                    <PolarAngleAxis 
                      dataKey="subject" 
                      tick={{ fill: '#e4e4e7', fontSize: 11, fontFamily: 'monospace' }} 
                    />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#3f3f46" tick={{ fill: '#71717a', fontSize: 9 }} />
                    <Radar 
                      name="Capabilities" 
                      dataKey="A" 
                      stroke="#ffffff" 
                      fill="#ffffff" 
                      fillOpacity={0.25} 
                    />
                    <Tooltip content={<CustomTooltip />} />
                  </RadarChart>
                </ResponsiveContainer>
              )}

              {chartType === 'radial' && (
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart 
                    cx="50%" 
                    cy="50%" 
                    innerRadius="20%" 
                    outerRadius="90%" 
                    barSize={16} 
                    data={SOFTWARE_SKILLS}
                  >
                    <RadialBar
                      label={{ position: 'insideStart', fill: '#000000', fontSize: 9, fontWeight: 'bold' }}
                      background={{ fill: '#18181b' }}
                      dataKey="proficiency"
                    >
                      {SOFTWARE_SKILLS.map((entry) => (
                        <Cell key={entry.id} fill={entry.color} />
                      ))}
                    </RadialBar>
                    <Tooltip content={<CustomTooltip />} />
                  </RadialBarChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="pt-4 border-t border-zinc-900 flex items-center justify-between font-mono text-[10px] text-zinc-500 uppercase">
              <span>Updated for 2026 YouTube & Cinema Workflows</span>
              <span>100% Industry Standard Compliance</span>
            </div>
          </div>

          {/* Software Detail Box & Selector (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Quick Software Selector Buttons */}
            <div className="grid grid-cols-1 gap-2 font-mono">
              {SOFTWARE_SKILLS.map((sw) => {
                const isSelected = selectedSoftware.id === sw.id;
                return (
                  <button
                    key={sw.id}
                    onClick={() => setSelectedSoftware(sw)}
                    className={`p-3.5 border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-zinc-100 text-black border-zinc-100 font-bold'
                        : 'bg-zinc-950 border-zinc-900 text-zinc-300 hover:border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2.5 h-2.5 rounded-none ${isSelected ? 'bg-black' : 'bg-zinc-600'}`} />
                      <div>
                        <div className="text-xs uppercase">{sw.name}</div>
                        <div className={`text-[10px] ${isSelected ? 'text-zinc-800' : 'text-zinc-500'} uppercase font-normal`}>
                          {sw.experienceYears} Yrs Exp • {sw.projectsCompleted}+ Projects
                        </div>
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs">
                      <span className="font-extrabold">{sw.proficiency}%</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Software Details Card */}
            <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-5 font-mono">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                <div>
                  <span className="text-[10px] uppercase text-zinc-500 block">SELECTED TOOLKIT</span>
                  <h4 className="text-base font-black text-zinc-100 uppercase">{selectedSoftware.name}</h4>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase text-zinc-500 block">MASTERY</span>
                  <span className="text-xl font-black text-zinc-100">{selectedSoftware.proficiency}%</span>
                </div>
              </div>

              {/* Role */}
              <div>
                <span className="text-[10px] uppercase text-zinc-500 block mb-1">PRIMARY POST-PRODUCTION ROLE</span>
                <p className="text-xs text-zinc-300 font-sans font-light leading-relaxed">
                  {selectedSoftware.primaryRole}
                </p>
              </div>

              {/* Key Capabilities */}
              <div>
                <span className="text-[10px] uppercase text-zinc-500 block mb-2">KEY CAPABILITIES</span>
                <div className="space-y-1.5">
                  {selectedSoftware.keyCapabilities.map((cap) => (
                    <div key={cap} className="flex items-start gap-2 text-xs text-zinc-300 font-sans font-light">
                      <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Favorite Plugins / Extensions */}
              <div className="pt-3 border-t border-zinc-900">
                <span className="text-[10px] uppercase text-zinc-500 block mb-2">PREFERRED PLUGINS & ACCELERATORS</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSoftware.favoritePlugins.map((plug) => (
                    <span 
                      key={plug} 
                      className="px-2 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300 text-[10px] uppercase font-mono"
                    >
                      {plug}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Banner Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 bg-zinc-950 border border-zinc-900 p-6 font-mono">
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">RAW FOOTAGE PROCESSED</span>
            <div className="text-2xl font-black text-zinc-100">1,200+ HOURS</div>
            <p className="text-[10px] text-zinc-500 font-sans font-light">4K, 10-bit LOG, RED & Sony Raw</p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">COLOR GRADES DELIVERED</span>
            <div className="text-2xl font-black text-zinc-100">450+ VIDEOS</div>
            <p className="text-[10px] text-zinc-500 font-sans font-light">Rec.709, Film Print & LUTs</p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">SOUND DESIGN TRACKS</span>
            <div className="text-2xl font-black text-zinc-100">800+ MIXES</div>
            <p className="text-[10px] text-zinc-500 font-sans font-light">Layered Foley & Dynamic EQ</p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">AVERAGE EDIT TURNAROUND</span>
            <div className="text-2xl font-black text-zinc-100">24-48 HOURS</div>
            <p className="text-[10px] text-zinc-500 font-sans font-light">High-speed project delivery</p>
          </div>
        </div>

      </div>
    </section>
  );
};
