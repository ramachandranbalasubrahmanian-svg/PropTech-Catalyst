import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line 
} from 'recharts';
import { ArrowDownRight, ArrowUpRight, Clock, DollarSign } from 'lucide-react';

const tatData = [
  { name: 'Onboarding', before: 72, after: 12 },
  { name: 'Valuation', before: 120, after: 8 },
  { name: 'Doc Verification', before: 48, after: 4 },
  { name: 'Market Intel', before: 24, after: 1 },
];

const revenueData = [
  { month: 'M1', current: 100, projected: 110 },
  { month: 'M2', current: 105, projected: 125 },
  { month: 'M3', current: 110, projected: 145 },
  { month: 'M4', current: 115, projected: 170 },
  { month: 'M5', current: 120, projected: 210 },
  { month: 'M6', current: 125, projected: 260 },
];

export const ImpactComparison = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="impact">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold tracking-tight text-primary mb-4 uppercase">
          ROI & Efficiency Audit
        </h2>
        <p className="text-lg text-slate-500 max-w-3xl mx-auto font-medium">
          Quantitative impact of neural implementation on operational excellence and top-line scaling.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* TAT Reduction Chart */}
        <div className="bg-white p-8 rounded-xl border border-border shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-primary">TAT Reduction (Hours)</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Manual vs Neural Process</p>
            </div>
            <div className="flex items-center gap-2 text-success bg-success/10 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
              <ArrowDownRight size={14} /> 85% Delta
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tatData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px'}} />
                <Bar name="Legacy Cycle" dataKey="before" fill="#cbd5e1" radius={[2, 2, 0, 0]} barSize={20} />
                <Bar name="Neural Cycle" dataKey="after" fill="#2563eb" radius={[2, 2, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Growth Chart */}
        <div className="bg-white p-8 rounded-xl border border-border shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-primary">Capture Rate Calibration</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Growth via conversion velocity</p>
            </div>
            <div className="flex items-center gap-2 text-accent bg-accent/10 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
              <ArrowUpRight size={14} /> 2.1x Scaled
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px'}} />
                <Line name="Baseline" type="monotone" dataKey="current" stroke="#94a3b8" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                <Line name="AI Strategic" type="monotone" dataKey="projected" stroke="#2563eb" strokeWidth={3} dot={{r: 4, fill: '#2563eb', strokeWidth: 0}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-primary p-8 rounded-xl text-white border-l-4 border-success">
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-4">Annual Revenue Delta</div>
          <div className="text-4xl font-black mb-2 text-success">+$4.2M</div>
          <p className="text-slate-400 text-xs font-medium leading-relaxed">
            Projected lift based on 30% increase in lead response velocity and matching precision.
          </p>
        </div>
        <div className="bg-primary p-8 rounded-xl text-white border-l-4 border-accent">
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-4">Capital Re-allocation</div>
          <div className="text-4xl font-black mb-2 text-accent">~220h</div>
          <p className="text-slate-400 text-xs font-medium leading-relaxed">
            Monthly human capital hours reclaimed from routine data entry and manual valuation cycles.
          </p>
        </div>
        <div className="bg-white p-8 rounded-xl border border-border shadow-sm border-l-4 border-slate-300">
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-4">Neural Accuracy Rate</div>
          <div className="text-4xl font-black mb-2 text-primary">98.4%</div>
          <p className="text-slate-400 text-xs font-medium leading-relaxed">
            Reducing legal risk parameters and enhancing institutional investor confidence.
          </p>
        </div>
      </div>
    </section>
  );
};
