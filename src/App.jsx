import React, { useState, useEffect } from 'react';

const getCurrentTime = () => Date.now();
import {
  Brain,
  Cpu,
  ShieldAlert,
  Activity,
  GitMerge,
  Settings,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Zap,
  Briefcase,
  FileText,
  Megaphone,
  MonitorPlay,
  TrendingDown,
  TrendingUp,
  AlertOctagon
} from 'lucide-react';

const Card = ({ children, className = "" }) => (
  <div className={`bg-slate-900/40 border border-slate-700/50 rounded-xl p-6 shadow-2xl backdrop-blur-md hover:bg-slate-900/60 transition-colors ${className}`}>
    {children}
  </div>
);

export default function InteractivePaper() {
  const [activeTab, setActiveTab] = useState('paradigm');

  return (
    <div
      className="w-full min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-900 selection:text-cyan-100 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.45), rgba(15, 23, 42, 0.85)), url('${import.meta.env.BASE_URL}bg.png')` }}
    >
      {/* Header */}
      <header className="border-b border-cyan-900/30 bg-slate-950/50 sticky top-0 z-50 backdrop-blur-xl supports-[backdrop-filter]:bg-slate-950/40">
        <div className="w-[95%] max-w-[1800px] mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-3 text-cyan-400 mb-2">
            <Brain className="w-6 h-6" />
            <span className="font-semibold tracking-wider text-sm uppercase">Interactive Research Exhibit</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4 text-white">
            Human-AI Collaboration & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Agentic Business Orchestration
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-3xl">
            Based on the WiKKI26 paper by Dr. Svetlana Meissner. Exploring the phase transition from deterministic algorithmic execution (DevOps) to probabilistic socio-technical orchestration (AgentOps).
          </p>
        </div>

        {/* Navigation */}
        <div className="w-[95%] max-w-[1800px] mx-auto px-4 sm:px-6 flex overflow-x-auto hide-scrollbar">
          {[
            { id: 'paradigm', label: '1. The Paradigm Shift', icon: GitMerge },
            { id: 'verification', label: '2. Verification Crisis', icon: Activity },
            { id: 'stoicism', label: '3. Epistemic Stoicism', icon: Brain },
            { id: 'resilience', label: '4. Friction-by-Design', icon: ShieldAlert },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === tab.id
                ? 'border-cyan-400 text-cyan-300 bg-cyan-950/30 shadow-[inset_0_-2px_10px_rgba(34,211,238,0.1)]'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="w-[95%] max-w-[1800px] mx-auto px-4 sm:px-6 py-12">
        {activeTab === 'paradigm' && <TabParadigm />}
        {activeTab === 'verification' && <TabVerification />}
        {activeTab === 'stoicism' && <TabStoicism />}
        {activeTab === 'resilience' && <TabResilience />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-24 py-12 text-center text-slate-500 text-sm">
        <p>A Joint Cognitive System Demonstration © 2026</p>
        <p className="mt-2">"We are no longer required to calculate; we are required to choose."</p>
      </footer>
    </div>
  );
}

// --- TAB 1: PARADIGM SHIFT ---
function TabParadigm() {
  const [toolProgress, setToolProgress] = useState(0);
  const [agentProgress, setAgentProgress] = useState(0);
  const [isAgentRunning, setIsAgentRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isAgentRunning && agentProgress < 100) {
      interval = setInterval(() => {
        setAgentProgress(p => {
          const next = Math.min(p + 2, 100);
          if (next >= 100) {
            setIsAgentRunning(false);
          }
          return next;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isAgentRunning, agentProgress]);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">Reasoning the World vs. Reasoning its Beauty</h2>
        <p className="text-slate-300 leading-relaxed text-lg">
          We persist in the delusion that artificial intelligence is merely a sophisticated tool.
          A tool waits for kinetic energy; an autonomous agent perceives, plans, and acts.
          We are crossing a threshold where we build systems that reason the structural mechanics of the world.
        </p>
      </section>

      {/* Interactive Simulation: Tool vs Agent */}
      <div className="grid md:grid-cols-2 gap-8">
        <Card className="flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <Settings className="text-slate-400 w-6 h-6" />
            <h3 className="text-xl font-medium text-white">The Tool (DevOps)</h3>
          </div>
          <p className="text-sm text-slate-400 mb-6 flex-grow">
            Requires continuous human cognitive/kinetic energy to execute deterministic steps. You must supply both the <strong>intent</strong> and the <strong>execution</strong>.
          </p>
          <div className="space-y-4">
            <div className="h-4 bg-slate-900 rounded-full overflow-hidden border border-slate-700">
              <div
                className="h-full bg-slate-500 transition-all duration-200"
                style={{ width: `${toolProgress}%` }}
              />
            </div>
            <button
              onClick={() => setToolProgress(p => Math.min(p + 10, 100))}
              disabled={toolProgress >= 100}
              className="w-full py-3 px-4 bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              {toolProgress >= 100 ? 'Execution Complete' : 'Expend Kinetic Energy (Click)'}
            </button>
            {toolProgress >= 100 && (
              <button onClick={() => setToolProgress(0)} className="text-xs text-slate-400 w-full hover:text-white">Reset Tool</button>
            )}
          </div>
        </Card>

        <Card className="flex flex-col border-cyan-900/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl rounded-full" />
          <div className="flex items-center gap-3 mb-4">
            <Cpu className="text-cyan-400 w-6 h-6" />
            <h3 className="text-xl font-medium text-white">The Agent (AgentOps)</h3>
          </div>
          <p className="text-sm text-slate-400 mb-6 flex-grow">
            Amputates human execution. You provide the <strong>intent</strong> (goal state); the agent supplies the cognitive energy to navigate the probability space.
          </p>
          <div className="space-y-4">
            <div className="h-4 bg-slate-900 rounded-full overflow-hidden border border-cyan-900">
              <div
                className="h-full bg-cyan-500 transition-all duration-75 relative"
                style={{ width: `${agentProgress}%` }}
              >
                {isAgentRunning && (
                  <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-r from-transparent to-white/30 animate-pulse" />
                )}
              </div>
            </div>
            <button
              onClick={() => { setAgentProgress(0); setIsAgentRunning(true); }}
              disabled={isAgentRunning || agentProgress >= 100}
              className="w-full py-3 px-4 bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-400 text-white rounded-lg font-bold transition-colors disabled:opacity-50"
            >
              {agentProgress >= 100 ? 'State Achieved' : isAgentRunning ? 'Agent Navigating Probability Space...' : 'Define Intent (Deploy Agent)'}
            </button>
            {agentProgress >= 100 && (
              <button onClick={() => setAgentProgress(0)} className="text-xs text-slate-400 w-full hover:text-white">Reset Agent</button>
            )}
          </div>
        </Card>
      </div>

      {/* Table from Paper */}
      <Card className="mt-12 overflow-x-auto">
        <h3 className="text-xl font-medium text-white mb-6">Architectural Shifts: Deterministic vs. Agentic</h3>
        <table className="w-full text-left border-collapse backdrop-blur-sm bg-slate-950/40 rounded-lg overflow-hidden">
          <thead>
            <tr className="border-b border-cyan-900/50 text-cyan-100 bg-slate-900/50">
              <th className="py-4 px-4 font-semibold tracking-wide">System Attribute</th>
              <th className="py-4 px-4 font-semibold tracking-wide text-slate-300">Traditional DevOps</th>
              <th className="py-4 pl-4 font-semibold tracking-wide text-cyan-400">AgentOps (Joint Cognitive Systems)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/30">
            {[
              { attr: "Locus of Control", dev: "Human-Driven, Tool-Executed", agent: "Distributed Co-Agency" },
              { attr: "Cognitive Focus", dev: "Execution of the Mechanics", agent: "Evaluation of the Aesthetics/Value" },
              { attr: "Variety Regulation", dev: "Micromanagement / Hard-coding", agent: "Constraint Mapping / Calibration" },
              { attr: "Primary Bottleneck", dev: "Speed of Human Execution", agent: "Clarity of Intent and Verification" }
            ].map((row, i) => (
              <tr key={i} className="group hover:bg-cyan-950/20 transition-colors">
                <td className="py-4 px-4 text-slate-200 font-medium">{row.attr}</td>
                <td className="py-4 px-4 text-slate-400">{row.dev}</td>
                <td className="py-4 pl-4 text-cyan-300 group-hover:text-cyan-200 font-medium transition-colors">{row.agent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// --- TAB 2: VERIFICATION CRISIS ---
const TASK_TYPES = [
  { type: "Legal", icon: FileText, title: "Negotiate Enterprise SLA", desc: "Automated redlining of Liability Clauses in Vendor Contract A-77.", metric: "-14% Risk Exposure", risk: "Med" },
  { type: "Strategy", icon: Briefcase, title: "Supply Chain Pivot", desc: "Rerouting Q3 logistics to circumvent projected port strikes in SEA.", metric: "+$2.4M Margins", risk: "High" },
  { type: "Marketing", icon: Megaphone, title: "Generative Ad Campaign", desc: "Deploy 10,000 synthesized video creative variants targeting Gen-Z.", metric: "+11% Conversion", risk: "Low" },
  { type: "Engineering", icon: MonitorPlay, title: "DB Migration Script", desc: "Zero-downtime execution scheme for user-data shards to AWS.", metric: "99.99% Uptime", risk: "High" },
];

function TabVerification() {
  const [inbox, setInbox] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [score, setScore] = useState({ verified: 0, overloaded: 0, blind: 0 });
  const [crisisLevel, setCrisisLevel] = useState(0);
  const [lastActionTime, setLastActionTime] = useState(() => getCurrentTime());
  const [warningMessage, setWarningMessage] = useState("");

  // Simulation loop
  useEffect(() => {
    let interval;
    if (isSimulating) {
      interval = setInterval(() => {
        setInbox(prev => {
          if (prev.length > 8) { // Gridlock hits faster
            setCrisisLevel(100);
            return prev;
          }
          const newLevel = Math.min((prev.length / 8) * 100, 100);
          setCrisisLevel(newLevel);

          const template = TASK_TYPES[Math.floor(Math.random() * TASK_TYPES.length)];
          return [{
            id: getCurrentTime() + Math.random(),
            template,
            confidence: Math.floor(Math.random() * 10 + 90) // 90-99%
          }, ...prev];
        });
      }, Math.max(800, 2500 - score.verified * 150)); // Gets radically faster as Jevons takes hold
    }
    return () => clearInterval(interval);
  }, [isSimulating, score.verified]);

  const handleVerify = (id, approved) => {
    const now = getCurrentTime();
    const timeToDecide = now - lastActionTime;

    // Blind Assent Check (Less than 800ms between clicks is mechanically just spamming)
    if (approved && timeToDecide < 800) {
      setScore(s => ({ ...s, blind: s.blind + 1 }));
      setWarningMessage("WARNING: Insufficient Sygkatathesis. You are rubber-stamping state changes. Liability risk increased!");
      setTimeout(() => setWarningMessage(""), 2500);
    }

    setLastActionTime(now);
    setInbox(prev => prev.filter(item => item.id !== id));
    if (approved && timeToDecide >= 800) {
      setScore(s => ({ ...s, verified: s.verified + 1 }));
    }
    setCrisisLevel(prev => Math.max(0, prev - 12));
  };

  const startSimulation = () => {
    setInbox([]);
    setScore({ verified: 0, overloaded: 0, blind: 0 });
    setCrisisLevel(0);
    setIsSimulating(true);
    setLastActionTime(getCurrentTime());
  };

  const stopSimulation = () => {
    setIsSimulating(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">The Verification Crisis (Jevons Paradox)</h2>
        <p className="text-slate-300 leading-relaxed text-lg">
          As agentic AI makes the execution of logic radically cheaper, the demand for these outputs hyper-inflates.
          The bottleneck of the firm shifts entirely to <strong>human validation</strong>. Organizations will be paralyzed not by a lack of ideas, but by a surplus of unverified machine execution.
        </p>
      </section>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 flex flex-col justify-between relative overflow-hidden">
          {score.blind > 3 && (
            <div className="absolute inset-0 bg-red-900/10 pointer-events-none animate-pulse border-2 border-red-500 rounded-xl" />
          )}
          <div>
            <h3 className="text-xl font-medium text-white mb-2">Agent Execution Engine</h3>
            <p className="text-sm text-slate-400 mb-6">
              Cost of generation: near $0.00.<br />
              Velocity: Scales exponentially as you clear the queue.
            </p>

            <div className="mb-8">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400">Cognitive Gridlock Level</span>
                <span className={crisisLevel > 80 ? 'text-red-400 font-bold' : 'text-cyan-400'}>
                  {Math.round(crisisLevel)}%
                </span>
              </div>
              <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${crisisLevel > 80 ? 'bg-red-500' : crisisLevel > 50 ? 'bg-yellow-500' : 'bg-cyan-500'}`}
                  style={{ width: `${crisisLevel}%` }}
                />
              </div>
              {crisisLevel > 80 && (
                <p className="text-red-400 text-xs mt-2 flex items-center gap-1 animate-pulse">
                  <AlertTriangle className="w-3 h-3" /> System Paralyzed by Unverified Executions
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-700">
                <span className="text-slate-500 text-xs block mb-1">Reasoned Assents</span>
                <span className="text-xl font-bold text-cyan-400">{score.verified}</span>
              </div>
              <div className={`bg-slate-900 p-3 rounded-lg border ${score.blind > 0 ? 'border-red-900/50' : 'border-slate-700'}`}>
                <span className="text-slate-500 text-xs block mb-1">Blind Approvals</span>
                <span className={`text-xl font-bold ${score.blind > 0 ? 'text-red-400' : 'text-slate-300'}`}>{score.blind}</span>
              </div>
            </div>

            {!isSimulating ? (
              <button
                onClick={startSimulation}
                className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" /> Ignite Jevons Engine
              </button>
            ) : (
              <button
                onClick={stopSimulation}
                className="w-full py-3 bg-red-900/50 hover:bg-red-900 text-red-200 border border-red-800 font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <AlertOctagon className="w-5 h-5" /> Halt Generation
              </button>
            )}

            {warningMessage && (
              <div className="text-red-400 text-xs text-center animate-pulse bg-red-950/30 p-2 rounded border border-red-900/50">
                {warningMessage}
              </div>
            )}
          </div>
        </Card>

        <Card className={`lg:col-span-2 bg-slate-900 flex flex-col h-[550px] transition-colors duration-300 ${crisisLevel > 90 ? 'border-red-900/50 shadow-[0_0_30px_rgba(220,38,38,0.1)]' : 'border-slate-800'}`}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-medium text-white flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-400" /> Human Sygkatathesis Queue
            </h3>
            <span className="text-xs font-mono text-slate-500 bg-slate-950 py-1 px-3 rounded-full border border-slate-800">
              {inbox.length} pending state changes
            </span>
          </div>

          <div className="flex-grow overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {inbox.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-4">
                <CheckCircle className="w-12 h-12 opacity-20" />
                <p>Awaiting probabilistic execution traces...</p>
                {isSimulating && <p className="text-xs text-cyan-700 animate-pulse">Agent reasoning...</p>}
              </div>
            )}

            {inbox.map((task) => {
              const Icon = task.template.icon;
              return (
                <div key={task.id} className="bg-slate-800 p-5 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-6 animate-in slide-in-from-left-4 fade-in duration-300 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Icon className="w-24 h-24" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-slate-900 text-slate-400 border border-slate-700">
                        {task.template.type}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border ${task.template.risk === 'High' ? 'bg-red-950/30 text-red-400 border-red-900/30' :
                        task.template.risk === 'Med' ? 'bg-yellow-950/30 text-yellow-400 border-yellow-900/30' :
                          'bg-green-950/30 text-green-400 border-green-900/30'
                        }`}>
                        Risk: {task.template.risk}
                      </span>
                    </div>
                    <h4 className="text-white font-medium text-lg leading-snug">{task.template.title}</h4>
                    <p className="text-sm text-slate-400 mt-1 max-w-sm">{task.template.desc}</p>

                    <div className="flex items-center gap-4 mt-3 text-xs">
                      <div className="flex items-center gap-1 text-cyan-400" title="Machine Confidence">
                        <Cpu className="w-3 h-3" /> {task.confidence}% Conf.
                      </div>
                      <div className="flex items-center gap-1 text-green-400" title="Proxy Metric Projection">
                        <TrendingUp className="w-3 h-3" /> {task.template.metric}
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2 shrink-0 relative z-10 w-full sm:w-auto">
                    <button
                      onClick={() => handleVerify(task.id, true)}
                      className="flex-1 py-2 px-4 rounded bg-cyan-900/30 text-cyan-400 hover:bg-cyan-600 hover:text-slate-950 transition-colors flex items-center justify-center gap-2 border border-cyan-900/50 hover:border-cyan-500 font-medium"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Assent
                    </button>
                    <button
                      onClick={() => handleVerify(task.id, false)}
                      className="flex-1 py-1.5 px-4 rounded hover:bg-red-900/30 text-slate-500 hover:text-red-400 transition-colors border border-transparent hover:border-red-900/30 text-sm flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-3 h-3" /> Reject
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

// --- TAB 3: EPISTEMIC STOICISM ---
function TabStoicism() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">Epistemic Stoicism & Symbiogenesis</h2>
        <p className="text-slate-300 leading-relaxed text-lg">
          The solution to the probabilistic black-box is Epistemic Stoicism. We must divide cognition into <strong>Phantasia</strong> (the impression/data generated by the machine) and <strong>Sygkatathesis</strong> (the act of giving assent/value judgment by the human).
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        <Card className="border-cyan-900/50 flex flex-col">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 rounded-full bg-cyan-900/30 flex items-center justify-center border border-cyan-500/30">
              <Cpu className="w-10 h-10 text-cyan-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-center text-white mb-2">The Silicon Symbiote</h3>
          <h4 className="text-cyan-400 text-center font-medium tracking-widest uppercase text-sm mb-6">Phantasia (The Impression)</h4>

          <ul className="space-y-4 text-slate-300 flex-grow">
            <li className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
              <span>Reasons the <strong>mechanics</strong> of the world.</span>
            </li>
            <li className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
              <span>Generates high-dimensional state changes and probabilities.</span>
            </li>
            <li className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
              <span>Highly efficient, but lacks axiological grounding (values/ethics).</span>
            </li>
          </ul>
        </Card>

        <Card className="border-purple-900/50 flex flex-col">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 rounded-full bg-purple-900/30 flex items-center justify-center border border-purple-500/30">
              <Brain className="w-10 h-10 text-purple-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-center text-white mb-2">The Carbon Host</h3>
          <h4 className="text-purple-400 text-center font-medium tracking-widest uppercase text-sm mb-6">Sygkatathesis (The Assent)</h4>

          <ul className="space-y-4 text-slate-300 flex-grow">
            <li className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
              <span>Reasons the <strong>beauty, meaning, and value</strong> of the world.</span>
            </li>
            <li className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
              <span>Sovereign node of intent; absorbs legal and ethical liability.</span>
            </li>
            <li className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
              <span>Curates boundary objects to keep the silicon symbiote aligned.</span>
            </li>
          </ul>
        </Card>
      </div>

      <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-gradient-to-r from-cyan-900/20 via-purple-900/20 to-cyan-900/20 blur-3xl rounded-full" />
        <h3 className="text-xl font-bold text-white relative z-10 mb-4">Corporate Symbiogenesis</h3>
        <p className="text-slate-400 max-w-2xl mx-auto relative z-10">
          Organizations that attempt to treat agents as external software tools will fail. The winners will internalize them, fully integrating agentic execution into the cellular wall of the firm, creating a higher-order biological super-organism.
        </p>
      </div>
    </div>
  );
}

// --- TAB 4: FRICTION BY DESIGN (RESILIENCE) ---
function TabResilience() {
  const [calibration, setCalibration] = useState(80);
  const [eventLog, setEventLog] = useState([]);
  const [isAutoDegrading, setIsAutoDegrading] = useState(true);

  // Degradation over time (Epistemic Deskilling)
  useEffect(() => {
    if (!isAutoDegrading) return;
    const interval = setInterval(() => {
      setCalibration(prev => {
        const newVal = prev - 2;
        if (newVal <= 0) {
          setIsAutoDegrading(false);
          addLog("CATASTROPHIC FAILURE: Human operator deskilled. Unable to resolve Black Swan event.", "error");
          return 0;
        }
        return newVal;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isAutoDegrading]);

  const addLog = (msg, type = "info") => {
    setEventLog(prev => [{ id: Date.now(), msg, type, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 5));
  };

  const handleRedTeam = () => {
    if (calibration <= 0) return; // Can't recover from catastrophe easily

    const boost = Math.floor(Math.random() * 15) + 15;
    setCalibration(prev => Math.min(prev + boost, 100));
    addLog(`Adversarial Injection (Red-Teaming). Calibration restored +${boost}%`, "success");
  };

  const handleRoutineApprove = () => {
    if (calibration <= 0) return;
    addLog("Routine execution approved. (Zero friction, cognitive atrophy continues)", "warning");
    // Doesn't help calibration, might even hurt it faster in reality, but we'll just log it.
  };

  const resetSystem = () => {
    setCalibration(100);
    setIsAutoDegrading(true);
    setEventLog([]);
    addLog("System reset. New human operator deployed.", "info");
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">The Steel-Man Challenge: Epistemic Deskilling</h2>
        <p className="text-slate-300 leading-relaxed text-lg">
          If agents do 99% of the work perfectly, humans lose the tacit knowledge required to understand the domain.
          When a "black swan" event occurs, the deskilled human will fail catastrophically. The solution is <strong>Friction-by-Design</strong>.
        </p>
      </section>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 md:p-8 relative overflow-hidden">
        {calibration <= 0 && (
          <div className="absolute inset-0 bg-red-950/80 z-20 flex flex-col items-center justify-center backdrop-blur-sm">
            <AlertTriangle className="w-20 h-20 text-red-500 mb-4 animate-bounce" />
            <h3 className="text-3xl font-bold text-white mb-2">System Catastrophe</h3>
            <p className="text-red-200 mb-6 max-w-md text-center">The agent encountered an edge case. The human operator lacked the epistemic calibration to intervene.</p>
            <button onClick={resetSystem} className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg">
              Deploy New Operator (Reset)
            </button>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-8 items-start">

          {/* Chart/Gauge Side */}
          <div className="w-full md:w-1/2 space-y-6">
            <div>
              <h3 className="text-xl font-medium text-white mb-1">Human Epistemic Calibration (E_c)</h3>
              <p className="text-sm text-slate-400 mb-4">Degrades naturally without operational friction.</p>

              {/* Equation Display */}
              <div className="bg-slate-950 py-3 px-4 rounded-lg font-mono text-cyan-400 border border-slate-800 text-center mb-6 shadow-inner">
                E_c = f(T_t) + ∫ R_a dt
              </div>

              <div className="relative h-12 bg-slate-800 rounded-lg overflow-hidden border border-slate-700">
                <div
                  className={`absolute top-0 left-0 h-full transition-all duration-500 ${calibration > 60 ? 'bg-cyan-500' : calibration > 30 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                  style={{ width: `${calibration}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-shadow">
                  {Math.round(calibration)}% Calibration
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleRoutineApprove}
                className="py-4 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors border border-slate-700 text-center"
              >
                Approve Perfect Execution<br />
                <span className="text-xs text-slate-500">(Frictionless)</span>
              </button>

              <button
                onClick={handleRedTeam}
                className="py-4 px-4 bg-purple-900/40 hover:bg-purple-800/60 text-purple-300 rounded-lg text-sm font-bold transition-colors border border-purple-700/50 text-center flex flex-col items-center justify-center gap-1 group"
              >
                <ShieldAlert className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Inject Red-Team Failure<br />
                <span className="text-xs text-purple-400/70">(Practice "Getting Up")</span>
              </button>
            </div>
          </div>

          {/* Log Side */}
          <div className="w-full md:w-1/2 bg-slate-950 rounded-lg border border-slate-800 h-[300px] flex flex-col">
            <div className="p-3 border-b border-slate-800 bg-slate-900/50 text-sm font-medium text-slate-400 flex items-center gap-2">
              <Activity className="w-4 h-4" /> Agentic Feedback Loop Logs
            </div>
            <div className="p-4 flex-grow overflow-y-auto space-y-3 font-mono text-xs custom-scrollbar">
              {eventLog.map(log => (
                <div key={log.id} className={`p-2 rounded border ${log.type === 'error' ? 'bg-red-950/50 border-red-900/50 text-red-400' :
                  log.type === 'success' ? 'bg-purple-950/30 border-purple-900/30 text-purple-300' :
                    log.type === 'warning' ? 'bg-yellow-950/20 border-yellow-900/20 text-yellow-500' :
                      'bg-slate-900 border-slate-800 text-slate-400'
                  }`}>
                  <span className="opacity-50 mr-2">[{log.time}]</span>
                  {log.msg}
                </div>
              ))}
              {eventLog.length === 0 && (
                <div className="text-slate-600 italic">Monitoring operator calibration...</div>
              )}
            </div>
          </div>

        </div>
      </div>

      <p className="text-center text-slate-400 italic text-sm mt-8">
        "It doesn't matter how many times you fall, what matters is how many times you get up."<br />
        This must be engineered into the system.
      </p>
    </div>
  );
}