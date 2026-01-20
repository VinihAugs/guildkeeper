import { ChangeDetectionStrategy, Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { firstValueFrom } from 'rxjs';

import { MembersService } from '../../../../core/services/members';
import { GuildMember, MemberClass, MemberRank, type MemberStatus } from '../../../../core/models';
import { toUserMessage } from '../../../../core/api-error';
import { RecruitDialog, type RecruitDialogResult } from '../../components/recruit-dialog/recruit-dialog';

@Component({
  selector: 'app-members',
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
  ],
  templateUrl: './members.html',
  styleUrl: './members.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Members implements OnInit {
  private readonly membersSvc = inject(MembersService);
  private readonly dialog = inject(MatDialog);
  private readonly snack = inject(MatSnackBar);

  protected readonly isLoading = signal(true);

  protected readonly classes = ['Todas as Classes', ...Object.values(MemberClass)] as const;
  protected readonly ranks = ['Todas as Patentes', ...Object.values(MemberRank)] as const;
  protected readonly statuses = ['Todos os Status', 'Available', 'On Quest', 'Resting'] as const;

  protected readonly filterText = signal('');
  protected readonly classFilter = signal<(typeof this.classes)[number]>('Todas as Classes');
  protected readonly rankFilter = signal<(typeof this.ranks)[number]>('Todas as Patentes');
  protected readonly statusFilter = signal<(typeof this.statuses)[number]>('Todos os Status');

  protected readonly displayedColumns = ['name', 'class', 'rank', 'level', 'status', 'joinedAt', 'goldEarned', 'actions'] as const;
  protected readonly dataSource = new MatTableDataSource<GuildMember>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  async ngOnInit(): Promise<void> {
    this.dataSource.filterPredicate = (row, filter) => {
      const f = JSON.parse(filter) as {
        text: string;
        class: string;
        rank: string;
        status: string;
      };

      const text = f.text.trim().toLowerCase();
      const matchesText = !text || row.name.toLowerCase().includes(text);

      const matchesClass = f.class === 'Todas as Classes' || row.class === f.class;
      const matchesRank = f.rank === 'Todas as Patentes' || row.rank === f.rank;
      const matchesStatus = f.status === 'Todos os Status' || row.status === f.status;

      return matchesText && matchesClass && matchesRank && matchesStatus;
    };

    await this.reload();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  private applyFilter(): void {
    const payload = {
      text: this.filterText(),
      class: this.classFilter(),
      rank: this.rankFilter(),
      status: this.statusFilter(),
    };
    this.dataSource.filter = JSON.stringify(payload);

    if (this.dataSource.paginator) this.dataSource.paginator.firstPage();
  }

  protected setTextFilter(v: string): void {
    this.filterText.set(v);
    this.applyFilter();
  }

  protected setClassFilter(v: (typeof this.classes)[number]): void {
    this.classFilter.set(v);
    this.applyFilter();
  }

  protected setRankFilter(v: (typeof this.ranks)[number]): void {
    this.rankFilter.set(v);
    this.applyFilter();
  }

  protected setStatusFilter(v: (typeof this.statuses)[number]): void {
    this.statusFilter.set(v);
    this.applyFilter();
  }

  protected async reload(): Promise<void> {
    this.isLoading.set(true);
    try {
      const rows = await this.membersSvc.listMembers();
      this.dataSource.data = rows;
      this.applyFilter();
    } catch (e) {
      this.snack.open(toUserMessage(e), 'Fechar', { duration: 4000 });
    } finally {
      this.isLoading.set(false);
    }
  }

  protected async openRecruit(): Promise<void> {
    const ref = this.dialog.open<RecruitDialog, undefined, RecruitDialogResult>(RecruitDialog, {
      width: '720px',
      maxWidth: '95vw',
      panelClass: 'glass-card',
    });

    const result = await firstValueFrom(ref.afterClosed());
    if (!result) return;

    try {
      await this.membersSvc.createMember(result);
      this.snack.open('Aventureiro recrutado.', 'Fechar', { duration: 2500 });
      await this.reload();
    } catch (e) {
      this.snack.open(toUserMessage(e), 'Fechar', { duration: 4000 });
    }
  }

  protected async ban(row: GuildMember): Promise<void> {
    if (!confirm(`Banir membro "${row.name}"?`)) return;

    try {
      await this.membersSvc.deleteMember(row.id);
      this.snack.open('Membro banido.', 'Fechar', { duration: 2500 });
      await this.reload();
    } catch (e) {
      this.snack.open(toUserMessage(e), 'Fechar', { duration: 4000 });
    }
  }

  protected formatGold(n: number): string {
    return new Intl.NumberFormat('pt-BR').format(n);
  }

  protected statusLabel(s: MemberStatus): string {
    if (s === 'Available') return 'Disponível';
    if (s === 'On Quest') return 'Em missão';
    return 'Descansando';
  }
}
