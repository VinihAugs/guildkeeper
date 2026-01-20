import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/pages/dashboard/dashboard';
import { Members } from './features/members/pages/members/members';
import { QuestNew } from './features/quests/pages/quest-new/quest-new';
import { DevModePage } from './features/dev-mode/pages/dev-mode/dev-mode';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Dashboard },
  { path: 'members', component: Members },
  { path: 'quests/new', component: QuestNew },
  { path: 'dev-mode', component: DevModePage },
  { path: '**', redirectTo: '' },
];
