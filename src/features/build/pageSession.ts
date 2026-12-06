import { emptyFilters, type Page } from '../../shared/contracts/index';
export function newPage(id: string, size: Page['size'] = 3): Page {
  return { id, name: 'Untitled page', size, slots: Array.from({ length: size * size }, () => ({ cardId: null, locked: false })), filters: emptyFilters(), revision: 0, palette: 'forge', backdropMode: 'color' };
}
const content = (page: Page) => JSON.stringify({ ...page, revision: 0 });
const clone = (page: Page): Page => JSON.parse(JSON.stringify(page));
/** Serialized writes acknowledge revisions without replacing newer local edits. */
export class PageSession {
  page: Page;
  history: Page[] = [];
  error: Error | null = null;
  saving = false;
  private acknowledged: string;
  private pending?: Promise<void>;
  constructor(page: Page, private persist: (page: Page) => Promise<Page>, private changed: () => void, recovered = false) {
    this.page = clone(page);
    this.acknowledged = page.revision && !recovered ? content(page) : '';
  }
  get dirty() { return content(this.page) !== this.acknowledged; }
  get meaningful() { return !!(this.page.revision || this.page.name !== 'Untitled page' || this.page.slots.some(slot => slot.cardId)); }
  async settle() {
    if (this.dirty && this.meaningful) await this.save();
  }
  /** A Library row can predate an in-flight autosave. Never reopen its older snapshot. */
  async prepareOpen(shown: Page): Promise<Page> {
    await this.settle();
    const latest = shown.id === this.page.id && this.page.revision >= shown.revision ? this.page : shown;
    const {updatedAt: _listMetadata, ...editable} = latest as Page & {updatedAt?:string};
    return clone(editable);
  }
  edit(update: (page: Page) => Page) {
    const next = update(clone(this.page));
    if (next.surround && (next.size!==3 || next.slots[4]?.cardId!==next.surround.cardId || next.slots.some((s,i)=>i!==4&&s.cardId))) {
      next.surround=undefined; next.backdrop=undefined; next.backdropMode='color';
    }
    if (next.id !== this.page.id) throw new Error('Edit must preserve page identity.');
    if (content(next) === content(this.page)) return;
    this.history = [...this.history.slice(-49), clone(this.page)];
    this.page = { ...next, revision: this.page.revision };
    this.changed();
  }
  undo() {
    const previous = this.history.pop();
    if (previous) { this.page = { ...previous, revision: this.page.revision }; this.changed(); }
  }
  save(): Promise<void> {
    if (this.pending) return this.pending;
    this.error = null;
    this.saving = true;
    this.changed();
    this.pending = this.flush().finally(() => { this.pending = undefined; this.saving = false; this.changed(); });
    return this.pending;
  }
  private async flush() {
    try {
      while (this.dirty) {
        const submitted = clone(this.page);
        const saved = await this.persist(submitted);
        if (saved.id !== submitted.id) throw new Error('Save response changed page identity.');
        this.acknowledged = content(submitted);
        this.page = { ...this.page, revision: saved.revision };
        this.changed();
      }
    } catch (error) {
      this.error = error instanceof Error ? error : new Error('Save failed.');
      throw this.error;
    }
  }
}

/** Same-size selection must never discard saved artwork or create an undo entry. */
export function resizePage(page: Page, size: Page['size']): Page {
  if(size === page.size) return page;
  return {...page,size,surround:undefined,backdrop:undefined,backdropMode:'color',slots:Array.from({length:size*size},(_,i)=>page.slots[i]??{cardId:null,locked:false})};
}
