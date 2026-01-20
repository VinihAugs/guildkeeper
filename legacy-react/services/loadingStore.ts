type Listener = () => void;

class LoadingStore {
  private count = 0;
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  getSnapshot(): boolean {
    return this.count > 0;
  }

  start(): void {
    this.count += 1;
    this.emit();
  }

  stop(): void {
    this.count = Math.max(0, this.count - 1);
    this.emit();
  }

  private emit(): void {
    for (const l of this.listeners) l();
  }
}

export const loadingStore = new LoadingStore();


