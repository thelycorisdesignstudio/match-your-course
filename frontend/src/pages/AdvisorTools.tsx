import React from 'react';
import { motion } from 'motion/react';
import { Users, BarChart3, Search, Filter, ArrowUpRight, BrainCircuit, Target, Zap } from 'lucide-react';

const MOCK_STUDENTS = [
  { id: '1', name: 'Alex Rivera', archetype: 'The Architect', progress: 85, fit: 98, lastActive: '2h ago' },
  { id: '2', name: 'Sarah Chen', archetype: 'The Sage', progress: 42, fit: 94, lastActive: '5h ago' },
  { id: '3', name: 'Marcus Thorne', archetype: 'The Explorer', progress: 12, fit: 88, lastActive: '1d ago' },
  { id: '4', name: 'Elena Vance', archetype: 'The Catalyst', progress: 95, fit: 99, lastActive: '30m ago' },
];

export default function AdvisorTools() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
        <div>
          <h1 className="text-5xl font-black text-dis-dark uppercase tracking-tighter mb-2">Advisor Dashboard</h1>
          <p className="text-dis-dark/40 font-bold uppercase text-xs tracking-[0.2em]">Lycoris Labs Academic Intelligence</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white border border-gray-100 px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm flex items-center gap-2">
            <Filter size={14} /> Filter Students
          </button>
          <button className="bg-dis-dark text-white px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg flex items-center gap-2 hover:bg-dis-red transition-colors">
            <Users size={14} /> Add Cohort
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 space-y-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { label: 'Active Learners', value: '1,284', icon: Users, color: 'text-dis-red' },
              { label: 'Avg. Fit Score', value: '92%', icon: Target, color: 'text-dis-coral' },
              { label: 'Precision Matches', value: '8.4k', icon: BrainCircuit, color: 'text-dis-green' },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                <stat.icon className={`${stat.color} mb-4`} size={24} />
                <div className="text-3xl font-black text-dis-dark mb-1">{stat.value}</div>
                <div className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Student List */}
          <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center">
              <h3 className="text-xl font-black text-dis-dark uppercase tracking-tight">Active Students</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-dis-dark/20" size={16} />
                <input 
                  type="text" 
                  placeholder="Search students..." 
                  className="pl-10 pr-4 py-2 bg-gray-50 rounded-full text-xs outline-none focus:ring-2 ring-dis-red/20 transition-all"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50/50">
                    <th className="px-8 py-4 text-left text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest">Student</th>
                    <th className="px-8 py-4 text-left text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest">Archetype</th>
                    <th className="px-8 py-4 text-left text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest">Progress</th>
                    <th className="px-8 py-4 text-left text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest">Fit Score</th>
                    <th className="px-8 py-4 text-right text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {MOCK_STUDENTS.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50/30 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-dis-cream flex items-center justify-center text-dis-red font-bold text-xs shadow-sm">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-dis-dark">{student.name}</div>
                            <div className="text-[10px] text-dis-dark/40 uppercase tracking-widest">Active {student.lastActive}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1 bg-dis-cream text-dis-red rounded-full text-[10px] font-bold uppercase tracking-widest">
                          {student.archetype}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="w-full max-w-[100px] h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-dis-green" style={{ width: `${student.progress}%` }} />
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="text-sm font-black text-dis-dark">{student.fit}%</div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="text-dis-red hover:text-dis-dark transition-colors">
                          <ArrowUpRight size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Precision Insights Card */}
          <div className="bg-dis-dark rounded-[40px] p-10 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-dis-red/20 blur-[100px] rounded-full -mr-32 -mt-32" />
            <BrainCircuit className="text-dis-green mb-6 relative z-10" size={40} />
            <h3 className="text-2xl font-black uppercase tracking-tight mb-4 relative z-10">Precision Insights</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-8 relative z-10">
              Our engine has detected a 14% increase in "The Explorer" archetype across your current cohort. 
              Consider adding more interdisciplinary electives to the curriculum.
            </p>
            <div className="space-y-4 relative z-10">
              {[
                { label: 'Cognitive Depth', val: 78 },
                { label: 'Social Affinity', val: 62 },
                { label: 'Challenge Appetite', val: 84 },
              ].map((insight, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span>{insight.label}</span>
                    <span>{insight.val}%</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-dis-green" style={{ width: `${insight.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-dis-dark uppercase tracking-tight mb-6">Quick Actions</h3>
            <div className="grid grid-cols-1 gap-4">
              {[
                { label: 'Generate Cohort Report', icon: BarChart3 },
                { label: 'Update Precision Weights', icon: Zap },
                { label: 'Export Student Profiles', icon: ArrowUpRight },
              ].map((action, i) => (
                <button key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-dis-cream transition-all group">
                  <div className="flex items-center gap-3">
                    <action.icon size={18} className="text-dis-dark/40 group-hover:text-dis-red transition-colors" />
                    <span className="text-xs font-bold text-dis-dark uppercase tracking-tight">{action.label}</span>
                  </div>
                  <ArrowUpRight size={16} className="text-dis-dark/20" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
