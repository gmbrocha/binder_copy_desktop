import type {DraftStorage} from './draftJournal';
/** Persist before submitting. Uncertain outcomes retain the same request identity. */
export class SurroundAttempt {
  private key: string;
  constructor(private storage: DraftStorage, account: string, card: string) {
    this.key = 'surround.' + [account, card].map(value => Array.from(value).map(c=>c.codePointAt(0)!.toString(16)).join('-')).join('.');
  }
  async read(): Promise<string | null> {
    const value = await this.storage.getItem(this.key);
    if (value !== null && !/^[a-zA-Z0-9-]{1,60}$/.test(value)) throw new Error('The saved surround request could not be read.');
    return value;
  }
  async begin(id: string) { await this.storage.setItem(this.key, id); return id; }
  async clear() { await this.storage.removeItem(this.key); }
}
