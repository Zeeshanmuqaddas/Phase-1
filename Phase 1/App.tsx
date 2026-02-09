
import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Layers, 
  Settings, 
  Play, 
  FolderTree, 
  FileText, 
  Code, 
  CheckCircle2, 
  Cpu, 
  Github, 
  ArrowRight,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { Phase, PhaseStatus, ProjectFile, GenerationStep } from './types';
import { generateProjectPhase } from './services/geminiService';

const PHASES: Phase[] = [
  {
    id: 1,
    title: "Phase I: In-Memory CLI",
    description: "Build a Python console app storing tasks in memory using UV and Spec-Kit Plus.",
    status: PhaseStatus.ACTIVE,
    tech: ["Python 3.13", "UV", "Claude Code"]
  },
  {
    id: 2,
    title: "Phase II: Persistent API",
    description: "Evolve to a FastAPI backend with PostgreSQL persistence and Dockerization.",
    status: PhaseStatus.LOCKED,
    tech: ["FastAPI", "PostgreSQL", "Docker"]
  },
  {
    id: 3,
    title: "Phase III: Distributed Cloud",
    description: "Scale to Kubernetes-managed, event-driven, AI-powered distributed system.",
    status: PhaseStatus.LOCKED,
    tech: ["K8s", "RabbitMQ", "Gemini API"]
  }
];

export default function App() {
  const [activePhase, setActivePhase] = useState<Phase>(PHASES[0]);
  const [generating, setGenerating] = useState(false);
  const [projectData, setProjectData] = useState<any>(null);
  const [activeView, setActiveView] = useState<'spec' | 'plan' | 'code' | 'readme'>('spec');
  const [logs, setLogs] = useState<string[]>(["[System] Architect Portal Initialized...", "[System] Waiting for specification command..."]);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const startGeneration = async () => {
    setGenerating(true);
    addLog("Initializing Agentic Dev Stack...");
    addLog("Step 1: Analyzing Specification Requirements...");
    
    try {
      const data = await generateProjectPhase(
        activePhase.title, 
        "Implement CRUD features (Add, Delete, Update, View, Mark Complete) for a CLI Todo app. Use UV and Python 3.13."
      );
      
      addLog("Step 2: Specification generated successfully.");
      addLog("Step 3: Development plan mapped to atomic tasks.");
      addLog("Step 4: Python implementation completed via Claude Code logic.");
      
      setProjectData(data);
      setGenerating(false);
    } catch (error) {
      addLog("Error: AI Generation failed. Please check your API key.");
      setGenerating(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-neutral-950 text-neutral-200">
      {/* Sidebar */}
      <div className="w-64 border-r border-neutral-800 bg-neutral-900/50 flex flex-col">
        <div className="p-6 border-b border-neutral-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-bold text-sm tracking-tight">EVO-ARCHITECT</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest px-2 pb-2">Evolution Map</div>
          {PHASES.map((p) => (
            <button
              key={p.id}
              onClick={() => p.status !== PhaseStatus.LOCKED && setActivePhase(p)}
              className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-all ${
                activePhase.id === p.id 
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' 
                  : p.status === PhaseStatus.LOCKED 
                    ? 'opacity-40 cursor-not-allowed' 
                    : 'hover:bg-neutral-800 text-neutral-400'
              }`}
            >
              <div className={`p-1 rounded ${activePhase.id === p.id ? 'bg-blue-600 text-white' : 'bg-neutral-800'}`}>
                {p.status === PhaseStatus.LOCKED ? <Settings className="w-3 h-3" /> : <Cpu className="w-3 h-3" />}
              </div>
              <div className="flex-1">
                <div className="text-xs font-semibold">{p.title}</div>
              </div>
              {p.status === PhaseStatus.LOCKED && <span className="text-[10px] bg-neutral-800 px-1.5 py-0.5 rounded">Lock</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-neutral-800">
          <button className="flex items-center gap-2 text-xs text-neutral-500 hover:text-white transition-colors">
            <Github className="w-4 h-4" />
            <span>Open Repository</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-neutral-800 flex items-center justify-between px-8 bg-neutral-900/30 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="text-sm font-medium text-neutral-400 flex items-center gap-2">
              <span className="text-neutral-600">Projects</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-neutral-200">Evolution of Todo</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-blue-400">{activePhase.title}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              disabled={generating}
              onClick={startGeneration}
              className={`px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-700 text-white text-xs font-semibold rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-blue-900/20`}
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              {projectData ? "Re-Generate" : "Deploy Architect Agent"}
            </button>
          </div>
        </header>

        <main className="flex-1 flex flex-col p-8 overflow-hidden">
          {generating && !projectData ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-6">
              <div className="w-16 h-16 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
              <div className="text-center">
                <h2 className="text-xl font-semibold mb-2">Agentic Workflow Active</h2>
                <p className="text-neutral-500 text-sm max-w-md mx-auto">
                  Claude Code is currently synthesizing your specifications into a production-ready Python architecture.
                </p>
              </div>
            </div>
          ) : !projectData ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-neutral-900 rounded-2xl flex items-center justify-center mb-6 border border-neutral-800">
                <Terminal className="w-12 h-12 text-neutral-700" />
              </div>
              <h2 className="text-2xl font-bold mb-3 tracking-tight">Phase I: Initial Concept</h2>
              <p className="text-neutral-500 max-w-lg mb-8">
                Welcome, Product Architect. Your mission is to evolve a basic Todo script into a cloud-native powerhouse. 
                Start Phase I by initializing the Agentic Dev Stack.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl">
                {[
                  { icon: FileText, label: "Spec-Driven", desc: "No manual code" },
                  { icon: Code, label: "Python 3.13", desc: "Latest UV stack" },
                  { icon: CheckCircle2, label: "Clean Principles", desc: "Modular architecture" }
                ].map((feature, i) => (
                  <div key={i} className="p-6 bg-neutral-900 rounded-xl border border-neutral-800 text-left">
                    <feature.icon className="w-6 h-6 text-blue-500 mb-4" />
                    <div className="text-sm font-bold mb-1">{feature.label}</div>
                    <div className="text-xs text-neutral-500">{feature.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col gap-6 overflow-hidden">
              {/* Workspace Navigation */}
              <div className="flex border-b border-neutral-800 gap-8">
                {[
                  { id: 'spec', label: 'Specification', icon: FileText },
                  { id: 'plan', label: 'Dev Plan', icon: FolderTree },
                  { id: 'code', label: 'Source (src/)', icon: Code },
                  { id: 'readme', label: 'README', icon: FileText }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveView(tab.id as any)}
                    className={`pb-4 text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-2 ${
                      activeView === tab.id ? 'text-blue-400 border-b-2 border-blue-400' : 'text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Viewport */}
              <div className="flex-1 flex gap-6 min-h-0">
                <div className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl overflow-auto p-8 relative group">
                   {/* Content Renderer */}
                   <pre className="code-font text-sm leading-relaxed whitespace-pre-wrap">
                      {activeView === 'spec' && projectData.specification}
                      {activeView === 'plan' && projectData.developmentPlan}
                      {activeView === 'code' && projectData.sourceCode}
                      {activeView === 'readme' && projectData.readme}
                   </pre>
                </div>

                {/* Status Sidebar */}
                <div className="w-80 flex flex-col gap-4">
                   <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4 flex items-center gap-2">
                        <ArrowRight className="w-3 h-3 text-blue-500" />
                        Project Context
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <div className="text-[10px] text-neutral-500 uppercase mb-1">Architecture</div>
                          <div className="text-xs font-medium">Modular CLI (In-Memory)</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-neutral-500 uppercase mb-1">Stack Tools</div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {activePhase.tech.map(t => (
                              <span key={t} className="px-2 py-0.5 bg-neutral-800 rounded text-[10px] border border-neutral-700">{t}</span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-neutral-500 uppercase mb-1">Constitution</div>
                          <p className="text-[11px] text-neutral-400 leading-relaxed italic">
                            "{projectData.constitution.substring(0, 100)}..."
                          </p>
                        </div>
                      </div>
                   </div>

                   <div className="flex-1 bg-black border border-neutral-800 rounded-xl flex flex-col min-h-0">
                      <div className="p-3 border-b border-neutral-800 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-neutral-500 uppercase">Agent Output</span>
                        <div className="flex gap-1">
                          <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                          <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                          <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                        </div>
                      </div>
                      <div className="flex-1 overflow-auto p-4 space-y-2 font-mono text-[10px]">
                        {logs.map((log, i) => (
                          <div key={i} className={`${log.includes('Error') ? 'text-red-400' : log.includes('System') ? 'text-blue-400' : 'text-neutral-500'}`}>
                            {log}
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
