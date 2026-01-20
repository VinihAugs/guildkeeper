import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';

import { CodeText } from '../../../../shared/code-text/code-text';
import { PROJECT_DOCS, type DevDocsCategory } from '../../project-docs';

@Component({
  selector: 'app-dev-mode',
  imports: [CommonModule, RouterLink, MatTabsModule, MatButtonModule, CodeText],
  templateUrl: './dev-mode.html',
  styleUrl: './dev-mode.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DevModePage {
  protected readonly categories: readonly DevDocsCategory[] = PROJECT_DOCS;
  protected readonly selectedIndex = signal(0);
}


