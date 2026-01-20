import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

type Ember = { id: number; left: string; duration: string; delay: string; size: string };

type NavItem = { name: string; path: string; icon: string; exact?: boolean };

@Component({
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {
  protected readonly isSidebarOpen = signal(true);
  protected readonly embers = signal<Ember[]>([]);

  protected readonly navItems: readonly NavItem[] = [
    { name: 'Gabinete Estratégico', path: '/', icon: 'dashboard', exact: true },
    { name: 'Aventureiros', path: '/members', icon: 'group' },
    { name: 'Quadro de Missões', path: '/quests/new', icon: 'sports_martial_arts' },
    { name: 'Bastidores', path: '/dev-mode', icon: 'code' },
  ];

  protected readonly sidebarWidthClass = computed(() => (this.isSidebarOpen() ? 'w-64' : 'w-20'));

  constructor() {
    const newEmbers: Ember[] = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${8 + Math.random() * 10}s`,
      delay: `${Math.random() * 10}s`,
      size: `${1 + Math.random() * 3}px`,
    }));

    this.embers.set(newEmbers);
  }

  protected toggleSidebar(): void {
    this.isSidebarOpen.update(v => !v);
  }

  protected openSidebar(): void {
    this.isSidebarOpen.set(true);
  }

  protected handleLogout(): void {
    if (confirm('Mestre, deseja realmente selar os portões da guilda e sair?')) {
      alert('Livro de registros fechado. Que a luz te guie.');
    }
  }
}
