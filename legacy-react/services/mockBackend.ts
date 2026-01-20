import { MemberClass, MemberRank, type GuildMember, type Quest, QuestDifficulty } from '../types';
import { ApiError } from './apiError';

type Json = unknown;

const latencyMs = 50;

let membersDb: GuildMember[] = [
  { id: '1', name: 'Aralen Shadowstep', class: MemberClass.ROGUE, rank: MemberRank.ELITE, level: 42, status: 'Available', joinedAt: '2023-10-12', goldEarned: 12500 },
  { id: '2', name: 'Thorgar Ironfist', class: MemberClass.WARRIOR, rank: MemberRank.MASTER, level: 55, status: 'On Quest', joinedAt: '2023-01-15', goldEarned: 45000 },
  { id: '3', name: 'Elara Sunweaver', class: MemberClass.MAGE, rank: MemberRank.VETERAN, level: 38, status: 'Resting', joinedAt: '2024-02-20', goldEarned: 8900 },
  { id: '4', name: 'Kaelen Swiftfoot', class: MemberClass.RANGER, rank: MemberRank.RECRUIT, level: 12, status: 'Available', joinedAt: '2024-05-01', goldEarned: 500 },
  { id: '5', name: 'Boric Shield-Bearer', class: MemberClass.PALADIN, rank: MemberRank.ELITE, level: 48, status: 'On Quest', joinedAt: '2023-08-22', goldEarned: 22000 },
];

let questsDb: Quest[] = [
  {
    id: 'q1',
    title: 'O Dragão da Montanha de Cristal',
    description: 'Caçar e remover o dragão que bloqueia rotas comerciais.',
    difficulty: QuestDifficulty.HEROIC,
    reward: 15000,
    status: 'Open',
  },
];

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function normalize(s: string): string {
  return s.trim().toLocaleLowerCase();
}

function parseUrl(url: string): URL {
  return new URL(url, 'http://localhost');
}

export async function handleMockRequest(method: string, url: string, body?: Json): Promise<Json> {
  const u = parseUrl(url);
  if (!u.pathname.startsWith('/api/')) {
    throw new ApiError(404, 'Endpoint fora de /api', url);
  }

  await sleep(latencyMs);

  if (u.pathname === '/api/members' && method === 'GET') {
    return membersDb;
  }

  if (u.pathname === '/api/quests/exists' && method === 'GET') {
    const title = u.searchParams.get('title') ?? '';
    const exists = questsDb.some((q) => normalize(q.title) === normalize(title));
    return { exists };
  }

  if (u.pathname === '/api/quests' && method === 'POST') {
    if (!body || typeof body !== 'object') {
      throw new ApiError(400, 'Payload inválido para criar missão.', url);
    }

    const b = body as Partial<Quest>;
    const title = String(b.title ?? '').trim();
    const description = String(b.description ?? '').trim();
    const difficulty = b.difficulty as QuestDifficulty | undefined;
    const reward = Number(b.reward ?? 0);

    if (title.length < 5) throw new ApiError(400, 'Título muito curto (mín. 5 letras).', url);
    if (description.length < 10) throw new ApiError(400, 'Descrição muito curta (mín. 10 letras).', url);
    if (!difficulty) throw new ApiError(400, 'Dificuldade é obrigatória.', url);
    if (!Number.isFinite(reward) || reward <= 0) throw new ApiError(400, 'Recompensa deve ser positiva.', url);

    const exists = questsDb.some((q) => normalize(q.title) === normalize(title));
    if (exists) throw new ApiError(409, 'Já existe uma missão com esse título.', url);

    const newQuest: Quest = {
      id: `q${Math.random().toString(36).slice(2, 10)}`,
      title,
      description,
      difficulty,
      reward,
      status: 'Open',
    };

    questsDb = [newQuest, ...questsDb];
    return newQuest;
  }

  throw new ApiError(404, 'Endpoint não implementado no backend simulado.', url);
}


