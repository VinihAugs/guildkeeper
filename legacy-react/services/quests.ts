import { apiRequest } from './apiClient';
import type { Quest } from '../types';

export async function questTitleExists(title: string): Promise<boolean> {
  const res = await apiRequest<{ exists: boolean }>(
    'GET',
    `/api/quests/exists?title=${encodeURIComponent(title)}`,
  );
  return res.exists;
}

export async function createQuest(
  payload: Pick<Quest, 'title' | 'description' | 'difficulty' | 'reward'>,
): Promise<Quest> {
  return apiRequest<Quest>('POST', '/api/quests', { body: payload });
}


