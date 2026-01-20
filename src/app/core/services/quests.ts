import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Quest, QuestDifficulty } from '../models';

export type CreateQuestInput = {
  title: string;
  description: string;
  difficulty: QuestDifficulty;
  reward: number;
};

@Injectable({ providedIn: 'root' })
export class QuestsService {
  constructor(private readonly http: HttpClient) {}

  async questTitleExists(title: string): Promise<boolean> {
    const r = await firstValueFrom(this.http.get<{ exists: boolean }>(`/api/quests/exists?title=${encodeURIComponent(title)}`));
    return !!r.exists;
  }

  async createQuest(input: CreateQuestInput): Promise<Quest> {
    return await firstValueFrom(this.http.post<Quest>('/api/quests', input));
  }
}
