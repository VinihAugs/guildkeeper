export enum MemberClass {
  WARRIOR = 'Warrior',
  MAGE = 'Mage',
  ROGUE = 'Rogue',
  PALADIN = 'Paladin',
  RANGER = 'Ranger',
  CLERIC = 'Cleric',
}

export enum MemberRank {
  RECRUIT = 'Recruit',
  VETERAN = 'Veteran',
  ELITE = 'Elite',
  MASTER = 'Master',
  LEADER = 'Leader',
}

export type MemberStatus = 'Available' | 'On Quest' | 'Resting';

export interface GuildMember {
  id: string;
  name: string;
  class: MemberClass;
  rank: MemberRank;
  level: number;
  status: MemberStatus;
  joinedAt: string;
  goldEarned: number;
}

export enum QuestDifficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard',
  HEROIC = 'Heroic',
  LEGENDARY = 'Legendary',
}

export type QuestStatus = 'Open' | 'In Progress' | 'Completed' | 'Failed';

export interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: QuestDifficulty;
  reward: number;
  status: QuestStatus;
  assignedTeamIds?: string[];
}
