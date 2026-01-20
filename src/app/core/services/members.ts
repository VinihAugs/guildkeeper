import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { GuildMember, MemberClass, MemberRank, MemberStatus } from '../models';

export type CreateMemberInput = {
  name: string;
  class: MemberClass;
  rank: MemberRank;
  level: number;
  status: MemberStatus;
};

@Injectable({ providedIn: 'root' })
export class MembersService {
  constructor(private readonly http: HttpClient) {}

  async listMembers(): Promise<GuildMember[]> {
    return await firstValueFrom(this.http.get<GuildMember[]>('/api/members'));
  }

  async createMember(input: CreateMemberInput): Promise<GuildMember> {
    return await firstValueFrom(this.http.post<GuildMember>('/api/members', input));
  }

  async deleteMember(id: string): Promise<void> {
    await firstValueFrom(this.http.delete('/api/members/' + encodeURIComponent(id)));
  }
}
