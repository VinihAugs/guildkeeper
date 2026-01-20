import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Observable, catchError, distinctUntilChanged, firstValueFrom, from, map, of, switchMap, timer } from 'rxjs';

import { toUserMessage } from '../../../../core/api-error';
import { QuestDifficulty } from '../../../../core/models';
import { QuestsService } from '../../../../core/services/quests';

function titleUniqueValidator(quests: QuestsService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const raw = String(control.value ?? '');
    const title = raw.trim();

    if (title.length < 5) return of(null);

    return timer(250).pipe(
      switchMap(() => from(quests.questTitleExists(title))),
      map((exists) => (exists ? { titleTaken: true } : null)),
      catchError(() => of(null)),
    );
  };
}

@Component({
  selector: 'app-quest-new',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
  ],
  templateUrl: './quest-new.html',
  styleUrl: './quest-new.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestNew {
  private readonly fb = inject(FormBuilder);
  private readonly quests = inject(QuestsService);
  private readonly snack = inject(MatSnackBar);

  protected readonly isSaving = signal(false);

  protected readonly difficulties = Object.values(QuestDifficulty);

  protected readonly form = this.fb.nonNullable.group({
    title: this.fb.nonNullable.control('', {
      validators: [Validators.required, Validators.minLength(5)],
      asyncValidators: [titleUniqueValidator(this.quests)],
      updateOn: 'change',
    }),
    description: ['', [Validators.required, Validators.minLength(10)]],
    difficulty: [QuestDifficulty.EASY, [Validators.required]],
    reward: [100, [Validators.required, Validators.min(1)]],
  });

  protected get titleCtrl() {
    return this.form.controls.title;
  }

  protected get isCheckingTitle(): boolean {
    return this.titleCtrl.pending;
  }

  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSaving.set(true);
    try {
      const v = this.form.getRawValue();
      await this.quests.createQuest({
        title: v.title.trim(),
        description: v.description.trim(),
        difficulty: v.difficulty,
        reward: Number(v.reward),
      });

      this.snack.open('Missão criada e fixada no quadro.', 'Fechar', { duration: 2800 });
      this.form.reset({
        title: '',
        description: '',
        difficulty: QuestDifficulty.EASY,
        reward: 100,
      });
    } catch (e) {
      this.snack.open(toUserMessage(e), 'Fechar', { duration: 4500 });
    } finally {
      this.isSaving.set(false);
    }
  }
}
