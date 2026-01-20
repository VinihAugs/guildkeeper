
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Sword, 
  LogOut, 
  Menu, 
  X, 
  Sparkles
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import MemberTable from './components/MemberTable';
import QuestForm from './components/QuestForm';
import TopLoadingBar from './components/TopLoadingBar';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  // Gerar mais brasas para vitalidade
  const [embers, setEmbers] = useState<{ id: number; left: string; duration: string; delay: string; size: string }[]>([]);

  useEffect(() => {
    const newEmbers = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${8 + Math.random() * 10}s`,
      delay: `${Math.random() * 10}s`,
      size: `${1 + Math.random() * 3}px`
    }));
    setEmbers(newEmbers);
  }, []);

  const navItems = [
    { name: 'Gabinete Estratégico', icon: LayoutDashboard, path: '/' },
    { name: 'Aventureiros', icon: Users, path: '/members' },
    { name: 'Quadro de Missões', icon: Sword, path: '/quests/new' },
  ];

  const handleLogout = () => {
    if (confirm('Mestre, deseja realmente selar os portões da guilda e sair?')) {
      alert('Livro de registros fechado. Que a luz te guie.');
    }
  };

  return (
    <div className="relative flex h-screen bg-[#020617] text-slate-200 overflow-hidden">
      <TopLoadingBar />
      
      {/* Camadas Ambientais */}
      <div className="fog-layer"></div>
      <div className="bg-texture"></div>
      <div className="bg-grid"></div>
      
      {/* Iluminação de Canto (Vela/Magia) */}
      <div className="fixed -top-40 -left-40 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed -bottom-40 -right-40 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Brasas Dinâmicas */}
      {embers.map(ember => (
        <div 
          key={ember.id} 
          className="ember" 
          style={{ 
            left: ember.left, 
            width: ember.size,
            height: ember.size,
            animationDuration: ember.duration, 
            animationDelay: ember.delay 
          }}
        ></div>
      ))}

      {/* Sidebar Temática */}
      <aside className={`relative z-30 ${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-500 ease-in-out bg-slate-950/80 backdrop-blur-2xl border-r border-amber-900/20 flex flex-col shadow-[10px_0_40px_rgba(0,0,0,0.5)]`}>
        <div className="p-8 flex items-center justify-between">
          {isSidebarOpen ? (
            <h1 className="text-2xl font-bold fantasy-font text-amber-500 tracking-wider flex items-center drop-shadow-[0_0_12px_rgba(245,158,11,0.4)]">
              GuildKeeper
            </h1>
          ) : (
            <div className="w-full flex justify-center">
               <span className="text-2xl font-bold fantasy-font text-amber-500">G</span>
            </div>
          )}
        </div>

        {!isSidebarOpen && (
           <div className="p-6 flex justify-center border-b border-slate-800/20">
             <button onClick={() => setSidebarOpen(true)} className="p-2 hover:bg-amber-500/10 rounded-lg text-amber-500 transition-all">
                <Menu size={20} />
             </button>
           </div>
        )}

        <nav className="flex-1 px-4 py-8 space-y-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center p-3 rounded-xl transition-all group relative overflow-hidden ${
                  isActive 
                    ? 'bg-amber-600/20 text-amber-400 border border-amber-500/30' 
                    : 'hover:bg-slate-800/40 text-slate-500 hover:text-slate-200'
                }`}
              >
                {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>}
                <item.icon size={20} className={`${isSidebarOpen ? 'mr-3' : 'mx-auto'} transition-transform group-hover:scale-110 ${isActive ? 'text-amber-500' : ''}`} />
                {isSidebarOpen && <span className="font-bold tracking-tight text-sm uppercase">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-6">
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="w-full hidden md:flex items-center justify-center p-2 mb-4 rounded-lg bg-slate-800/30 hover:bg-slate-800/60 border border-slate-700/50 text-slate-400 transition-all"
          >
            {isSidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
          
          <button 
            onClick={handleLogout}
            className="flex items-center w-full p-3 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all group"
          >
            <LogOut size={20} className={`${isSidebarOpen ? 'mr-3' : 'mx-auto'} group-hover:-translate-x-1 transition-transform`} />
            {isSidebarOpen && <span className="font-bold">Sair</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 overflow-y-auto bg-transparent scroll-smooth">
        <div className="max-w-7xl mx-auto p-6 md:p-10 lg:p-14 pb-32">
          {children}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/members" element={<MemberTable />} />
          <Route path="/quests/new" element={<QuestForm />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
