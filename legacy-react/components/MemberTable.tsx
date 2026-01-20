
import React, { useEffect, useMemo, useState } from 'react';
import { 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown, 
  Filter,
  UserPlus,
  Trash2,
  X
} from 'lucide-react';
import { MemberClass, MemberRank, GuildMember } from '../types';
import { listMembers } from '../services/members';
import { toUserMessage } from '../services/apiError';

const INITIAL_MEMBERS: GuildMember[] = [
  { id: '1', name: 'Aralen Shadowstep', class: MemberClass.ROGUE, rank: MemberRank.ELITE, level: 42, status: 'Available', joinedAt: '2023-10-12', goldEarned: 12500 },
  { id: '2', name: 'Thorgar Ironfist', class: MemberClass.WARRIOR, rank: MemberRank.MASTER, level: 55, status: 'On Quest', joinedAt: '2023-01-15', goldEarned: 45000 },
  { id: '3', name: 'Elara Sunweaver', class: MemberClass.MAGE, rank: MemberRank.VETERAN, level: 38, status: 'Resting', joinedAt: '2024-02-20', goldEarned: 8900 },
  { id: '4', name: 'Kaelen Swiftfoot', class: MemberClass.RANGER, rank: MemberRank.RECRUIT, level: 12, status: 'Available', joinedAt: '2024-05-01', goldEarned: 500 },
  { id: '5', name: 'Boric Shield-Bearer', class: MemberClass.PALADIN, rank: MemberRank.ELITE, level: 48, status: 'On Quest', joinedAt: '2023-08-22', goldEarned: 22000 },
];

const MemberTable: React.FC = () => {
  const [members, setMembers] = useState<GuildMember[]>(INITIAL_MEMBERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof GuildMember>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [showRecruitModal, setShowRecruitModal] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [filterClass, setFilterClass] = useState<string>('All');
  
  const itemsPerPage = 5;

  useEffect(() => {
    listMembers()
      .then((data) => setMembers(data))
      .catch((err) => {
        alert(toUserMessage(err));
        setMembers(INITIAL_MEMBERS);
      });
  }, []);

  // Form state for new member
  const [newMember, setNewMember] = useState({
    name: '',
    class: MemberClass.WARRIOR,
    level: 1
  });

  const handleSort = (field: keyof GuildMember) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleDelete = (id: string) => {
    if(confirm('Deseja realmente banir este membro da guilda?')) {
      setMembers(members.filter(m => m.id !== id));
    }
  };

  const handleRecruit = (e: React.FormEvent) => {
    e.preventDefault();
    const member: GuildMember = {
      id: Math.random().toString(36).substr(2, 9),
      name: newMember.name,
      class: newMember.class,
      rank: MemberRank.RECRUIT,
      level: newMember.level,
      status: 'Available',
      joinedAt: new Date().toISOString().split('T')[0],
      goldEarned: 0
    };
    setMembers([member, ...members]);
    setShowRecruitModal(false);
    setNewMember({ name: '', class: MemberClass.WARRIOR, level: 1 });
  };

  const filteredMembers = useMemo(() => {
    return members
      .filter(m => {
        const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             m.class.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesClass = filterClass === 'All' || m.class === filterClass;
        return matchesSearch && matchesClass;
      })
      .sort((a, b) => {
        const valA = a[sortField];
        const valB = b[sortField];
        if (typeof valA === 'string' && typeof valB === 'string') {
          return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
        if (typeof valA === 'number' && typeof valB === 'number') {
          return sortOrder === 'asc' ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
        }
        return 0;
      });
  }, [members, searchTerm, sortField, sortOrder, filterClass]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterClass, sortField, sortOrder, members.length]);

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage) || 1;
  const displayedMembers = filteredMembers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Available': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'On Quest': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Resting': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
      default: return 'bg-slate-500/10 text-slate-400';
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn relative">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold fantasy-font text-amber-500">Membros da Guilda</h2>
          <p className="text-slate-400">Gerencie aventureiros, classes e patentes.</p>
        </div>
        <button 
          onClick={() => setShowRecruitModal(true)}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-all shadow-lg font-semibold active:scale-95"
        >
          <UserPlus size={18} />
          Recrutar Novo
        </button>
      </header>

      <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 space-y-6 shadow-2xl">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="text"
              placeholder="Buscar por nome ou classe..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 focus:border-amber-500 outline-none transition-all text-slate-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${showAdvancedFilters ? 'bg-amber-600/20 border-amber-500 text-amber-500' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
          >
            <Filter size={18} />
            Filtros
          </button>
        </div>

        {showAdvancedFilters && (
          <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 animate-slideDown">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Filtrar por Classe</label>
              <select 
                className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-sm outline-none focus:border-amber-500"
                value={filterClass}
                onChange={(e) => setFilterClass(e.target.value)}
              >
                <option value="All">Todas as Classes</option>
                {Object.values(MemberClass).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800">
                <th onClick={() => handleSort('name')} className="pb-4 font-semibold text-slate-400 cursor-pointer hover:text-white transition-colors">
                  <div className="flex items-center gap-2">Aventureiro <ArrowUpDown size={14} /></div>
                </th>
                <th className="pb-4 font-semibold text-slate-400">Classe</th>
                <th className="pb-4 font-semibold text-slate-400">Patente</th>
                <th onClick={() => handleSort('level')} className="pb-4 font-semibold text-slate-400 cursor-pointer hover:text-white transition-colors">
                  <div className="flex items-center gap-2">Nível <ArrowUpDown size={14} /></div>
                </th>
                <th className="pb-4 font-semibold text-slate-400">Status</th>
                <th onClick={() => handleSort('goldEarned')} className="pb-4 font-semibold text-slate-400 cursor-pointer hover:text-white transition-colors text-right">
                  <div className="flex items-center justify-end gap-2">Ouro <ArrowUpDown size={14} /></div>
                </th>
                <th className="pb-4 font-semibold text-slate-400 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {displayedMembers.length > 0 ? displayedMembers.map((member) => (
                <tr key={member.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:border-amber-500/50 transition-colors">
                        <span className="text-amber-500 font-bold">{member.name[0]}</span>
                      </div>
                      <span className="font-medium text-slate-200">{member.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-slate-400">{member.class}</td>
                  <td className="py-4">
                    <span className="text-xs uppercase tracking-widest font-bold text-amber-500/80">{member.rank}</span>
                  </td>
                  <td className="py-4 font-mono text-slate-300">Lv. {member.level}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs border ${getStatusColor(member.status)}`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="py-4 text-right font-mono text-amber-400">
                    {member.goldEarned.toLocaleString()}g
                  </td>
                  <td className="py-4 text-center">
                    <button 
                      onClick={() => handleDelete(member.id)}
                      className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                      title="Banir membro"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500 italic">
                    Nenhum aventureiro encontrado com estes critérios.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-slate-800">
          <p className="text-sm text-slate-500">
            Mostrando <span className="text-slate-300">{displayedMembers.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}</span> a <span className="text-slate-300">{Math.min(currentPage * itemsPerPage, filteredMembers.length)}</span> de <span className="text-slate-300">{filteredMembers.length}</span> membros
          </p>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 bg-slate-800 border border-slate-700 rounded-lg disabled:opacity-50 hover:bg-slate-700 transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm px-3 text-slate-400">Página {currentPage} de {totalPages}</span>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 bg-slate-800 border border-slate-700 rounded-lg disabled:opacity-50 hover:bg-slate-700 transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Recruitment Modal */}
      {showRecruitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-scaleIn">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold fantasy-font text-amber-500">Recrutar Aventureiro</h3>
              <button onClick={() => setShowRecruitModal(false)} className="text-slate-500 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleRecruit} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Nome do Herói</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-amber-500 outline-none"
                  value={newMember.name}
                  onChange={e => setNewMember({...newMember, name: e.target.value})}
                  placeholder="Ex: Valerius o Bravo"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Classe</label>
                  <select 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 outline-none focus:border-amber-500"
                    value={newMember.class}
                    onChange={e => setNewMember({...newMember, class: e.target.value as MemberClass})}
                  >
                    {Object.values(MemberClass).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Nível Inicial</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="99"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 outline-none focus:border-amber-500"
                    value={newMember.level}
                    onChange={e => setNewMember({...newMember, level: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowRecruitModal(false)}
                  className="flex-1 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-semibold transition-all"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition-all shadow-lg shadow-amber-600/20"
                >
                  Confirmar Recrutamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberTable;
