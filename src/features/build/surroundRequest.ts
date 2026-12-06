import {ApiError, type ApiClient} from '../../api/client';
import {recoverSurround, type SurroundJob} from './surround';
import type {SurroundAttempt} from './surroundAttempt';
/** Opening/checking is read-only. Only an explicit submit can start or resume work. */
export async function resolveSurroundRequest(api: Pick<ApiClient,'request'>, journal: SurroundAttempt, cardId: string, createId: ()=>string, options: {
  submit?: boolean; fresh?: boolean; saved?: boolean;
  onAttempt?: (id:string|null)=>void; beforeSubmit?: (id:string)=>void;
}): Promise<SurroundJob | undefined> {
  let id=await journal.read();
  options.onAttempt?.(id);
  let next: SurroundJob | undefined;
  if(id || (!options.saved && !options.fresh)) {
    try {next=await recoverSurround(path=>api.request(path),cardId,id);}
    catch(e) {
      if(!(e instanceof ApiError && e.status===404 && id))throw e;
      if(!options.submit || options.fresh)throw new Error('The saved request has not been confirmed. Retry the same request to avoid a duplicate.');
    }
  }
  if(next) {id=await journal.begin(next.id);options.onAttempt?.(id);}
  if(!options.submit)return next;
  if(options.fresh && next && !['complete','failed'].includes(next.status)) throw new Error('A surround is still pending. Check or resume that request first.');
  if(options.fresh || !next || ['blocked','failed'].includes(next.status)) {
    if(options.fresh || next?.status==='failed')id=null;
    id ??= await journal.begin(createId());
    options.onAttempt?.(id);options.beforeSubmit?.(id);
    return api.request<SurroundJob>('/surrounds','POST',{requestId:id,cardId});
  }
  return next;
}
