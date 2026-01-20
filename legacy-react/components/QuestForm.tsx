
import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Send, 
  Sparkles, 
  Info,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { QuestDifficulty } from '../types';
import { GoogleGenAI } from "@google/genai";
import { ApiError, toUserMessage } from '../services/apiError';
import { createQuest, questTitleExists } from '../services/quests';

const QuestForm: React.FC = () => {
  const initialFormState = {
    title: '',
    difficulty: QuestDifficulty.MEDIUM,
    reward: 1000,
    description: '',
    location: ''
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isCheckingTitle, setIsCheckingTitle] = useState(false);

  const validateTitleUniqueness = async () => {
    const title = formData.title.trim();
    if (title.length < 5) return true;

    setIsCheckingTitle(true);
    try {
      const exists = await questTitleExists(title);
      if (exists) {
        setErrors((prev) => ({ ...prev, title: 'Já existe uma missão com esse título' }));
        return false;
      }
      setErrors((prev) => {
        const next = { ...prev };
        if (next.title === 'Já existe uma missão com esse título') delete next.title;
        return next;
      });
      return true;
    } catch (err) {
      alert(toUserMessage(err));
      return true;
    } finally {
      setIsCheckingTitle(false);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = 'Título é obrigatório';
    if (formData.title.length < 5) newErrors.title = 'Título muito curto (mín. 5 letras)';
    if (!formData.description.trim()) newErrors.description = 'Descrição é obrigatória';
    if (formData.reward <= 0) newErrors.reward = 'Recompensa deve ser positiva';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (!(await validateTitleUniqueness())) return;

    setIsSubmitting(true);
    try {
      await createQuest({
        title: formData.title.trim(),
        difficulty: formData.difficulty,
        reward: formData.reward,
        description: `${formData.description.trim()}${formData.location ? `\n\nLocalização: ${formData.location.trim()}` : ''}`,
      });

      setSuccess(true);
      setFormData(initialFormState);
      setAiAnalysis(null);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setErrors((prev) => ({ ...prev, title: 'Já existe uma missão com esse título' }));
      } else {
        alert(toUserMessage(err));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateAiStrategy = async () => {
    if (!formData.title || !formData.description) {
      alert("Preencha pelo menos o título e a descrição para o Oráculo analisar.");
      return;
    }
    
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Analise esta missão de RPG e sugira a melhor composição de equipe (classes e níveis) para garantir 95% de sucesso.
      Título: ${formData.title}
      Dificuldade: ${formData.difficulty}
      Descrição: ${formData.description}
      Localização: ${formData.location || 'Desconhecida'}
      Responda em português de forma concisa e temática de ERP de Guilda. Use bullets.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      setAiAnalysis(response.text || "Os oráculos estão silenciosos no momento.");
    } catch (err) {
      console.error(err);
      setAiAnalysis("Erro ao consultar o Oráculo. Verifique sua conexão arcana.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-bold fantasy-font text-amber-500 text-center md:text-left">Publicar Nova Missão</h2>
        <p className="text-slate-400 text-center md:text-left">Registre contratos externos no pergaminho oficial de expedições.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-6 shadow-xl relative overflow-hidden">
          {success && (
            <div className="absolute inset-0 bg-slate-900/95 z-10 flex flex-col items-center justify-center animate-fadeIn p-6 text-center">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 mb-4 scale-up">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Missão Registrada!</h3>
              <p className="text-slate-400 mb-6">A missão foi afixada no quadro de avisos da taverna central.</p>
              <button 
                type="button" 
                onClick={() => setSuccess(false)}
                className="px-6 py-2 bg-slate-800 text-slate-200 rounded-lg hover:bg-slate-700 transition-all"
              >
                Criar outra missão
              </button>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Título da Missão</label>
            <input
              type="text"
              className={`w-full bg-slate-950 border ${errors.title ? 'border-red-500' : 'border-slate-800'} rounded-lg px-4 py-2 focus:border-amber-500 outline-none transition-all text-slate-200`}
              placeholder="Ex: O Dragão da Montanha de Cristal"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              onBlur={validateTitleUniqueness}
            />
            {errors.title && <p className="text-red-500 text-xs flex items-center gap-1 mt-1"><ShieldAlert size={12} /> {errors.title}</p>}
            {!errors.title && isCheckingTitle && (
              <p className="text-amber-500/80 text-xs flex items-center gap-2 mt-1">
                <Loader2 className="animate-spin" size={12} /> Validando disponibilidade...
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Dificuldade Estimada</label>
              <select
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 focus:border-amber-500 outline-none transition-all appearance-none text-slate-200 cursor-pointer"
                value={formData.difficulty}
                onChange={(e) => setFormData({...formData, difficulty: e.target.value as QuestDifficulty})}
              >
                {Object.values(QuestDifficulty).map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Recompensa (Ouro)</label>
              <input
                type="number"
                className={`w-full bg-slate-950 border ${errors.reward ? 'border-red-500' : 'border-slate-800'} rounded-lg px-4 py-2 focus:border-amber-500 outline-none transition-all text-slate-200`}
                value={formData.reward}
                onChange={(e) => setFormData({...formData, reward: Number(e.target.value)})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Região de Operação</label>
            <input
              type="text"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 focus:border-amber-500 outline-none transition-all text-slate-200"
              placeholder="Ex: Terras Ermas, Setor 7"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Briefing da Missão</label>
            <textarea
              className={`w-full bg-slate-950 border ${errors.description ? 'border-red-500' : 'border-slate-800'} rounded-lg px-4 py-2 h-32 focus:border-amber-500 outline-none transition-all resize-none text-slate-200`}
              placeholder="Descreva os objetivos, perigos conhecidos e exigências..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
            {errors.description && <p className="text-red-500 text-xs flex items-center gap-1 mt-1"><ShieldAlert size={12} /> {errors.description}</p>}
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={isSubmitting || isCheckingTitle}
              className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg active:scale-[0.98] disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : <Send size={20} />}
              Publicar Contrato
            </button>
            <button
              type="button"
              onClick={generateAiStrategy}
              disabled={isAiLoading || !formData.title}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 p-3 rounded-lg transition-all group disabled:opacity-30 disabled:cursor-not-allowed"
              title="Solicitar Planejamento por IA"
            >
              <Sparkles className={`text-amber-500 group-hover:scale-110 transition-transform ${isAiLoading ? 'animate-pulse' : ''}`} />
            </button>
          </div>
        </form>

        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-lg min-h-[300px] flex flex-col">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-200">
              <Sparkles className="text-amber-500" size={18} />
              Gabinete de Estratégia
            </h3>
            <div className="flex-1 flex flex-col justify-center text-slate-400 text-sm leading-relaxed italic">
              {isAiLoading ? (
                <div className="flex flex-col items-center gap-3 py-8">
                  <Loader2 className="animate-spin text-amber-500" size={40} />
                  <p className="not-italic text-amber-500/80 font-medium">Lendo os pergaminhos do destino...</p>
                </div>
              ) : aiAnalysis ? (
                <div className="whitespace-pre-wrap not-italic text-slate-300 bg-slate-950/50 p-4 rounded-lg border border-slate-800/50">
                  {aiAnalysis}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4 text-center py-8">
                  <div className="p-4 bg-slate-800/50 rounded-full text-slate-600">
                    <Info size={32} />
                  </div>
                  <p>O Oráculo está aguardando as informações do contrato para traçar as probabilidades de sucesso.</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/10 p-4 rounded-xl flex items-start gap-3">
            <div className="bg-amber-500/20 p-2 rounded-lg text-amber-500">
               <ShieldAlert size={16} />
            </div>
            <div>
              <h4 className="text-amber-500 font-bold text-xs uppercase tracking-tighter mb-1">Aviso da Guilda</h4>
              <p className="text-[11px] text-slate-500 leading-tight">
                Certifique-se de que a recompensa em ouro cubra as despesas mínimas de poções e rações de viagem.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestForm;
