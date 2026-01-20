
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Coins, 
  Zap,
  Star,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

const data = [
  { month: 'Jan', gold: 4000, quests: 24 },
  { month: 'Fev', gold: 3000, quests: 18 },
  { month: 'Mar', gold: 5000, quests: 30 },
  { month: 'Abr', gold: 2780, quests: 15 },
  { month: 'Mai', gold: 1890, quests: 10 },
  { month: 'Jun', gold: 6390, quests: 42 },
];

const StatCard: React.FC<{ title: string; value: string; icon: any; color: string; to?: string }> = ({ title, value, icon: Icon, color, to }) => (
  <div className="glass-card p-6 rounded-2xl border border-amber-500/10 hover:border-amber-500/30 transition-all duration-300 group cursor-default">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-xl ${color} shadow-lg shadow-black/40`}>
        <Icon size={24} className="text-white" />
      </div>
      {to && (
        <Link to={to} className="text-slate-500 hover:text-amber-500 transition-colors bg-slate-800/40 p-1.5 rounded-lg">
          <ChevronRight size={18} />
        </Link>
      )}
    </div>
    <h3 className="text-slate-400 text-[10px] uppercase tracking-[0.2em] mb-1 font-bold">{title}</h3>
    <p className="text-3xl font-bold text-white group-hover:text-amber-500 transition-colors drop-shadow-md">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-10 animate-fadeIn">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold fantasy-font text-amber-500 drop-shadow-lg">Gabinete de Comando</h2>
          <p className="text-slate-400 mt-2 font-medium tracking-tight">Análise tática e logística das operações da Guilda.</p>
        </div>
        <div className="flex gap-4">
           <Link to="/quests/new" className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-sm font-black uppercase tracking-widest transition-all shadow-[0_10px_30px_rgba(217,119,6,0.3)] active:scale-95">
             Nova Expedição
           </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Tesouro Imperial" value="128.450" icon={Coins} color="bg-amber-600" />
        <StatCard title="Ordem de Batalha" value="48 Heróis" icon={Users} color="bg-indigo-600" to="/members" />
        <StatCard title="Expedições" value="1.204" icon={ShieldCheck} color="bg-emerald-600" />
        <StatCard title="Taxa de Vitória" value="94.2%" icon={TrendingUp} color="bg-rose-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-8 rounded-3xl border border-amber-500/5 shadow-2xl">
          <h3 className="text-lg font-bold mb-8 flex items-center gap-3 fantasy-font text-amber-500/80">
            <Zap className="text-amber-500" size={20} />
            Saque e Recompensas
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(245,158,11,0.05)'}}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
                />
                <Bar dataKey="gold" fill="#d97706" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-amber-500/5 shadow-2xl">
          <h3 className="text-lg font-bold mb-8 flex items-center gap-3 fantasy-font text-purple-400">
            <Star className="text-purple-500" size={20} />
            Fluxo de Contratos
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="quests" stroke="#8b5cf6" strokeWidth={4} dot={{ r: 6, fill: '#8b5cf6', stroke: '#020617', strokeWidth: 3 }} activeDot={{ r: 8, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-3xl border border-amber-500/5 overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/5">
          <h3 className="text-xl font-bold fantasy-font text-slate-200">Diário de Expedições</h3>
          <Link to="/members" className="text-amber-500 hover:text-amber-400 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 transition-all">
            Consultar Registros <ChevronRight size={14} />
          </Link>
        </div>
        <div className="divide-y divide-white/5">
          {[
            { id: 1, title: 'Limpeza do Covil do Dragão', result: 'Sucesso Crítico', reward: '+15.000g', time: 'Há 2 ciclos', type: 'Combat' },
            { id: 2, title: 'Escolta da Caravana Real', result: 'Sucesso', reward: '+2.500g', time: 'Há 5 ciclos', type: 'Escort' },
            { id: 3, title: 'Exploração das Ruínas de Eldoria', result: 'Em Progresso', reward: '---', time: 'Ativo', type: 'Exploration' },
          ].map((report) => (
            <div key={report.id} className="p-6 hover:bg-amber-500/[0.03] transition-all flex justify-between items-center group">
              <div className="flex items-center gap-6">
                <div className={`w-3 h-3 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)] ${report.result === 'Em Progresso' ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
                <div>
                  <p className="font-bold text-slate-200 group-hover:text-amber-500 transition-colors text-lg">{report.title}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-3 mt-1">
                    <span className="bg-slate-800/80 px-2 py-1 rounded text-[10px] uppercase font-black text-slate-400 border border-white/5">{report.type}</span>
                    <span className="opacity-60">{report.time}</span>
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-black uppercase tracking-widest ${report.result.includes('Sucesso') ? 'text-emerald-500' : 'text-amber-500'}`}>{report.result}</p>
                <p className="text-xs text-slate-400 font-mono mt-1 opacity-80">{report.reward}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
