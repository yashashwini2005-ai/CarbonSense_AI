  
import React, { useState, useCallback } from 'react';
import { 
  Leaf, 
  BarChart3, 
  Table, 
  FileText, 
  AlertCircle, 
  ChevronRight, 
  Download,
  ShieldCheck,
  TrendingDown,
  RefreshCw,
  Copy,
  CheckCircle2,
  // Fix: Added missing Activity icon import
  Activity
} from 'lucide-react';
import { performCarbonAudit } from './services/geminiService';
import { AuditResult } from './types';
import { SAMPLE_DATA, CATEGORY_ICONS } from './constants';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

const App: React.FC = () => {
  const [inputData, setInputData] = useState(SAMPLE_DATA);
  const [loading, setLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleAudit = async () => {
    if (!inputData.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const result = await performCarbonAudit(inputData);
      setAuditResult(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (auditResult?.markdownReport) {
      navigator.clipboard.writeText(auditResult.markdownReport);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getChartData = () => {
    if (!auditResult) return [];
    const grouped: Record<string, number> = {};
    auditResult.transactions.forEach((tx) => {
      grouped[tx.category] = (grouped[tx.category] || 0) + tx.co2e;
    });
    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  };

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#64748b'];

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a]">
      {/* Header */}
      <header className="border-b border-slate-800 bg-[#0f172a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Leaf className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">CarbonSense AI</h1>
              <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">ESG Audit Engine v2.6</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> SOC2 Compliant</span>
            <span className="flex items-center gap-1.5"><TrendingDown className="w-4 h-4 text-blue-400" /> GHG Protocol Ready</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 lg:p-8 space-y-8">
        {!auditResult ? (
          <div className="grid lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Input Section */}
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <FileText className="text-emerald-500 w-6 h-6" />
                  Transaction Data
                </h2>
                <p className="text-slate-400">Input financial raw data, CSV rows, or invoice descriptions for carbon footprint analysis.</p>
              </div>

              <div className="relative group">
                <textarea
                  value={inputData}
                  onChange={(e) => setInputData(e.target.value)}
                  placeholder="Paste your transaction data here..."
                  className="w-full h-[400px] bg-slate-900 border border-slate-700 rounded-2xl p-6 text-slate-300 mono text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none resize-none"
                />
                <button
                  onClick={() => setInputData('')}
                  className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAudit}
                disabled={loading || !inputData.trim()}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-3 transition-all transform active:scale-[0.98]"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing Scope 3 Emissions...
                  </>
                ) : (
                  <>
                    <BarChart3 className="w-5 h-5" />
                    Generate ESG Audit Report
                  </>
                )}
              </button>
              
              {error && (
                <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  {error}
                </div>
              )}
            </div>

            {/* Information Cards */}
            <div className="hidden lg:flex flex-col gap-6">
              <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl space-y-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center">
                  <Activity className="text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">How it works</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Our engine uses advanced LLMs to classify financial line items into the GHG Protocol Scope 3 categories. 
                  By mapping spend to verified emission factors, we provide real-time environmental impact data.
                </p>
                <ul className="space-y-3 pt-2">
                  {[
                    "Auto-Categorization of Spend",
                    "Regional Grid Mix Alignment",
                    "Supplier Emission Benchmarking",
                    "Actionable Decarbonization Roadmap"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <ChevronRight className="w-4 h-4 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col items-center text-center gap-2">
                  <span className="text-3xl">🌿</span>
                  <span className="text-white font-bold">100%</span>
                  <span className="text-slate-500 text-[10px] uppercase tracking-wider font-bold">Traceable</span>
                </div>
                <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col items-center text-center gap-2">
                  <span className="text-3xl">⚡</span>
                  <span className="text-white font-bold">&lt;3s</span>
                  <span className="text-slate-500 text-[10px] uppercase tracking-wider font-bold">Audit Speed</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Header / Summary */}
            <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
              <div>
                <button 
                  onClick={() => setAuditResult(null)}
                  className="text-emerald-500 hover:text-emerald-400 text-sm font-semibold flex items-center gap-1 mb-2 group transition-all"
                >
                  <ChevronRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
                  New Audit
                </button>
                <h2 className="text-3xl font-bold text-white">Sustainability Audit Complete</h2>
                <p className="text-slate-400 mt-1 max-w-2xl">{auditResult.summary}</p>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-medium transition-colors"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied Report' : 'Copy MD Report'}
                </button>
                <button 
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl text-sm font-medium transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <MetricCard 
                label="Total Carbon Footprint" 
                value={`${auditResult.totalCo2e.toLocaleString()} kg CO2e`} 
                trend="Estimated Scope 3"
                color="text-emerald-500"
              />
              <MetricCard 
                label="Total Audited Spend" 
                value={`$${auditResult.totalAmount.toLocaleString()}`} 
                trend="Across 5 Categories"
                color="text-blue-500"
              />
              <MetricCard 
                label="Carbon Intensity" 
                value={`${(auditResult.totalCo2e / auditResult.totalAmount).toFixed(2)}`} 
                trend="kg CO2e per $1.00"
                color="text-amber-500"
              />
            </div>

            {/* Dashboard Sections */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Detailed Log */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Table className="text-emerald-500 w-5 h-5" />
                      Detailed Audit Log
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-950/50 text-slate-500 uppercase text-[10px] tracking-widest font-bold">
                        <tr>
                          <th className="px-6 py-4">Date</th>
                          <th className="px-6 py-4">Description</th>
                          <th className="px-6 py-4">Category</th>
                          <th className="px-6 py-4">Amount</th>
                          <th className="px-6 py-4 text-right">CO2e (kg)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {auditResult.transactions.map((tx, idx) => (
                          <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                            <td className="px-6 py-4 text-slate-400 mono">{tx.date}</td>
                            <td className="px-6 py-4 text-slate-200 font-medium">{tx.description}</td>
                            <td className="px-6 py-4">
                              <span className="flex items-center gap-2 px-2 py-1 bg-slate-800 rounded-lg text-xs font-medium text-slate-300">
                                {CATEGORY_ICONS[tx.category as any] || <Activity className="w-3 h-3" />}
                                {tx.category}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-slate-400">${tx.amount.toLocaleString()}</td>
                            <td className="px-6 py-4 text-right font-bold text-emerald-400">
                              {tx.co2e.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Leaf className="text-emerald-500 w-5 h-5" />
                    AI-Driven Recommendations
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {auditResult.recommendations.map((rec, idx) => (
                      <div key={idx} className="p-6 bg-slate-950 border border-slate-800 rounded-2xl relative group overflow-hidden">
                        <div className="absolute top-0 right-0 p-2 text-emerald-500/10 group-hover:text-emerald-500/20 transition-colors">
                          <Leaf className="w-12 h-12 rotate-12" />
                        </div>
                        <div className="relative z-10 space-y-3">
                          <span className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 font-bold text-xs">
                            {idx + 1}
                          </span>
                          <p className="text-slate-300 text-sm leading-relaxed font-medium">{rec}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar: Charts & Visual Breakdown */}
              <div className="space-y-8">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <BarChart3 className="text-blue-500 w-5 h-5" />
                    Impact Breakdown
                  </h3>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={getChartData()} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                        <XAxis 
                          dataKey="name" 
                          stroke="#64748b" 
                          fontSize={10} 
                          tickLine={false} 
                          axisLine={false}
                          tick={{ fill: '#94a3b8' }}
                        />
                        <YAxis 
                          stroke="#64748b" 
                          fontSize={10} 
                          tickLine={false} 
                          axisLine={false}
                          tick={{ fill: '#94a3b8' }}
                        />
                        <Tooltip 
                          cursor={{ fill: 'transparent' }}
                          contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                          itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                        />
                        <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                          {getChartData().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Markdown Report Preview */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <FileText className="text-purple-500 w-5 h-5" />
                    Markdown Report
                  </h3>
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 h-[400px] overflow-y-auto custom-scrollbar">
                    <pre className="text-[11px] mono text-slate-400 whitespace-pre-wrap leading-relaxed">
                      {auditResult.markdownReport}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Leaf className="text-emerald-500 w-5 h-5" />
            <span className="text-slate-200 font-bold">CarbonSense AI</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 AI for Sustainability Hackathon Entry. All proprietary factors applied.</p>
          <div className="flex gap-6 text-slate-400 text-sm">
            <a href="#" className="hover:text-emerald-400 transition-colors">Documentation</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">API</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

interface MetricCardProps {
  label: string;
  value: string;
  trend: string;
  color: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, trend, color }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl hover:border-slate-700 transition-colors group">
    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{label}</p>
    <h4 className={`text-2xl font-bold mt-2 ${color} group-hover:scale-[1.02] transition-transform`}>{value}</h4>
    <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-slate-400">
      <Activity className="w-3 h-3 text-slate-600" />
      {trend}
    </div>
  </div>
);

export default App;     