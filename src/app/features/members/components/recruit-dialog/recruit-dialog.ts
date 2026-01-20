import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MemberClass, MemberRank, type MemberStatus } from '../../../../core/models';

export type RecruitDialogResult = {
  name: string;
  class: MemberClass;
  rank: MemberRank;
  level: number;
  status: MemberStatus;
};

@Component({
  selector: 'app-recruit-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './recruit-dialog.html',
  styleUrl: './recruit-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecruitDialog {
  private readonly fb = inject(FormBuilder);
  private readonly ref = inject(MatDialogRef<RecruitDialog, RecruitDialogResult>);

  protected readonly classes = Object.values(MemberClass);
  protected readonly ranks = Object.values(MemberRank);
  protected readonly statuses: MemberStatus[] = ['Available', 'On Quest', 'Resting'];

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    class: [MemberClass.WARRIOR, [Validators.required]],
    rank: [MemberRank.RECRUIT, [Validators.required]],
    level: [1, [Validators.required, Validators.min(1), Validators.max(100)]],
    status: ['Available' as MemberStatus, [Validators.required]],
  });

  protected cancel(): void {
    this.ref.close();
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.ref.close(this.form.getRawValue());
  }
}
