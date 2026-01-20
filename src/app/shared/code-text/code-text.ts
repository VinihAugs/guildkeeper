import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type Token = { kind: 'text' | 'code'; value: string };

function tokenize(text: string): Token[] {
  const t = String(text ?? '');
  const out: Token[] = [];
  const re = /`([^`]+)`/g;

  let last = 0;
  for (const m of t.matchAll(re)) {
    const index = m.index ?? 0;
    const before = t.slice(last, index);
    if (before) out.push({ kind: 'text', value: before });

    const code = m[1] ?? '';
    if (code) out.push({ kind: 'code', value: code });

    last = index + m[0].length;
  }

  const tail = t.slice(last);
  if (tail) out.push({ kind: 'text', value: tail });

  return out.length ? out : [{ kind: 'text', value: t }];
}

@Component({
  selector: 'app-code-text',
  templateUrl: './code-text.html',
  styleUrl: './code-text.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CodeText {
  readonly text = input<string>('');
  protected readonly tokens = computed(() => tokenize(this.text()));
}


