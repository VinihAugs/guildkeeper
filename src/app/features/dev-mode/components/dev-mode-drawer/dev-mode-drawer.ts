import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatTabsModule } from '@angular/material/tabs';

import { CodeText } from '../../../../shared/code-text/code-text';
import { PROJECT_DOCS, type DevDocsCategory } from '../../project-docs';

@Component({
  selector: 'app-dev-mode-drawer',
  imports: [CommonModule, MatDialogModule, MatTabsModule, MatButtonModule, CodeText],
  templateUrl: './dev-mode-drawer.html',
  styleUrl: './dev-mode-drawer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class DevModeDrawer {
  private readonly ref = inject(MatDialogRef<DevModeDrawer>);

  protected readonly categories: readonly DevDocsCategory[] = PROJECT_DOCS;
  protected readonly selectedIndex = signal(0);

  protected readonly activeCategory = computed(() => this.categories[this.selectedIndex()] ?? this.categories[0]);

  protected close(): void {
    this.ref.close();
  }
}


