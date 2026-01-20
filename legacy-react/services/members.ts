import { apiRequest } from './apiClient';
import type { GuildMember } from '../types';

export async function listMembers(): Promise<GuildMember[]> {
  return apiRequest<GuildMember[]>('GET', '/api/members');
}


