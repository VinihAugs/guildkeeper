
export enum MemberClass {
  WARRIOR = 'Warrior',
  MAGE = 'Mage',
  ROGUE = 'Rogue',
  PALADIN = 'Paladin',
  RANGER = 'Ranger',
  CLERIC = 'Cleric'
}

export enum MemberRank {
  RECRUIT = 'Recruit',
  VETERAN = 'Veteran',
  ELITE = 'Elite',
  MASTER = 'Master',
  LEADER = 'Leader'
}

export interface GuildMember {
  id: string;
  name: string;
  class: MemberClass;
  rank: MemberRank;
  level: number;
  status: 'Available' | 'On Quest' | 'Resting';
  joinedAt: string;
  goldEarned: number;
}

export enum QuestDifficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard',
  HEROIC = 'Heroic',
  LEGENDARY = 'Legendary'
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: QuestDifficulty;
  reward: number;
  status: 'Open' | 'In Progress' | 'Completed' | 'Failed';
  assignedTeamIds?: string[];
}

export interface GuildStats {
  totalGold: number;
  membersCount: number;
  activeQuests: number;
  successRate: number;
}
