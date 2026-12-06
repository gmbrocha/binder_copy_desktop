import {resolveSurroundRequest} from './surroundRequest';
import React, {useEffect, useRef, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import PageSheet from '../../components/PageSheet';
import {LoadingTask} from '../../components/Loading';
import {ApiError, type ApiClient} from '../../api/client';
import type {Card} from '../../shared/contracts';
import {authStorage} from '../../auth/storage';
import type {PageSession} from './pageSession';
import {backgroundSource} from './background';
import {keepSurround, surroundPage, recoverSurround, type SurroundJob} from './surround';
import {SurroundAttempt} from './surroundAttempt';
import {shareSurroundPrint} from './shareSurroundPrint';
import SurroundPrintPreview from './SurroundPrintPreview';
import {colors as c, type as typography} from '../../design/tokens';

export default function CardSurround({api, session, cards, cardId, accountId, createId, blocked, onClose}: {
  api: ApiClient; session: PageSession; cards: Record<string, Card>; cardId: string; accountId: string;
  createId: () => string; blocked: boolean; onBusy: (busy: boolean) => void; onClose: () => void;
}) {
  const [busy, setBusy] = useState(false), [error, setError] = useState('');
  const saved = session.page.surround?.cardId === cardId ? session.page.backdrop : undefined;
  const [job, setJob] = useState<SurroundJob | null>(() => saved ? {id:saved.assetId,cardId,status:'complete',backdrop:saved} : null);
  const captured = useRef(backgroundSource(session.page));
  const pending = useRef(false), attempt = useRef<string | null>(null), mounted = useRef(true);
  const started = useRef(false);
  const [journal] = useState(() => new SurroundAttempt(authStorage, accountId, cardId));
  const [printing, setPrinting] = useState(false), [printPreview, setPrintPreview] = useState(false), [guides, setGuides] = useState(true);
  const [checked, setChecked] = useState(false);
  const [unconfirmed, setUnconfirmed] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const preview = job?.status === 'complete' ? surroundPage(session.page, job) : null;
  const printable = !!saved && !!preview && saved.assetId === preview.backdrop?.assetId;
  const check = async (submit = false, fresh = false) => {
    if (pending.current || blocked || printing) return;
    pending.current = true; setBusy(true); setError(''); setElapsed(0);
    const began = Date.now();
    try {
      let next = await resolveSurroundRequest(api,journal,cardId,createId,{
        submit,fresh,saved:!!saved,
        onAttempt:id=>{attempt.current=id;if(mounted.current)setUnconfirmed(!!id);},
        beforeSubmit:id=>{if(mounted.current)setJob({id,cardId,status:'running'});}
      });
      if(mounted.current)setUnconfirmed(false);
      if (next && mounted.current) setJob(next);
      while (next?.status === 'running' && mounted.current) {
        if (Date.now() - began > 20 * 60 * 1000) throw new Error('Still processing on the server. Close this view and check again later.');
        await new Promise<void>(resolve=>setTimeout(resolve,2000));
        if (!mounted.current) break;
        next = await api.request<SurroundJob>('/surrounds/' + encodeURIComponent(attempt.current!));
        if (mounted.current) { setJob(next); setElapsed(Math.floor((Date.now()-began)/1000)); }
      }
      if (next?.status === 'complete') surroundPage(session.page,next);
      if (next?.status === 'failed' || next?.status === 'blocked') throw new Error(next.error || 'This surround could not finish.');
    } catch(e) { if (mounted.current) setError((e as Error).message); }
    finally { pending.current=false; if(mounted.current) {setBusy(false);setChecked(true);} }
  };
  useEffect(()=>{ mounted.current=true; return ()=>{mounted.current=false;}; },[]);
  useEffect(()=>{if(!blocked && !started.current){started.current=true;void check();}},[blocked]);
  const button = (label:string, action:()=>void, primary=false, disabled=busy||blocked||printing) => <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{disabled}} disabled={disabled} onPress={action} style={[s.button,primary&&s.primary,disabled&&{opacity:.4}]}><Text style={[s.label,primary&&{color:c.onAccent}]}>{label}</Text></Pressable>;
  return <View style={s.modal}>
    <View style={s.row}><Text style={[s.heading,{flex:1}]}>{printPreview?'Print preview':'Card art surround'}</Text>{button('Close',onClose,false,printing)}</View>
    <ScrollView contentContainerStyle={{gap:16,paddingVertical:16}}>
      <Text style={s.label}>{cards[cardId]?.name ?? 'Card art'}</Text>
      {!printPreview && <Text style={s.body}>{preview ? printable ? 'Saved artwork. Print a Letter PDF with a blank center.' : 'Preview your surround. Nothing changes until you keep this page.' : 'A 3 × 3 surround with your card in the center. Generation uses your included allowance and may take several minutes. You can close this view and reopen it to check progress.'}</Text>}
      {busy && <View><LoadingTask/><Text accessibilityLiveRegion="polite" style={s.body}>{job?.status==='running' ? `Creating surround · ${Math.floor(elapsed/60)}m ${elapsed%60}s checked` : 'Checking saved request…'}</Text></View>}
      {job?.status==='running' && <Text style={s.body}>Your request is saved. Closing this view does not cancel server processing.</Text>}
      {printPreview && printable ? <>
        <SurroundPrintPreview api={api} assetId={saved!.assetId} guides={guides}/>
        <Text style={s.body}>US Letter (8.5 × 11 in) · blank center · each piece 63 × 88 mm. Print at Actual Size (100%); measure before cutting. Other paper sizes are not supported yet.</Text>
        <Pressable accessibilityRole="checkbox" accessibilityState={{checked:guides}} style={s.button} onPress={()=>setGuides(!guides)}><Text style={s.label}>{guides?'✓ ':''}Cut lines</Text></Pressable>
      </> : preview && <>
        <PageSheet api={api} page={preview} cards={cards} titleFont="Audiowide" maximumWidth={430}/>
        {!printable && <Text style={s.body}>Keep this page before exporting this preview.</Text>}
      </>}
      {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
    </ScrollView>
    {printPreview && printable && <View style={{gap:8}}>
      {button(printing?'Preparing PDF…':'Export Letter PDF',()=>{setPrinting(true);setError('');void shareSurroundPrint(api,saved!.assetId,createId(),guides).catch(e=>setError(e.message)).finally(()=>setPrinting(false));},true)}
      {button('Back to surround',()=>setPrintPreview(false))}
    </View>}
    {!printPreview && printable && <View style={{marginBottom:8}}>{button('Print saved surround',()=>setPrintPreview(true))}</View>}
    {unconfirmed && button('Retry saved request',()=>void check(true))}
    {!printPreview && (preview && !unconfirmed ? <View style={s.row}>
      <View style={{flex:1}}>{button('New surround',()=>{setPrintPreview(false);void check(true,true);})}</View>
      <View style={{flex:1}}>{button('Keep this page',()=>{try {session.edit(p=>keepSurround(p,captured.current,job!));void journal.clear().catch(()=>{});onClose();}catch(e){setError((e as Error).message);}},true)}</View>
    </View> : button(job?.status==='blocked'?'Resume surround':job?.status==='failed'?'Try new surround':attempt.current?'Check surround':'Generate surround',()=>void check(!attempt.current || ['blocked','failed'].includes(job?.status??'')),true,busy||blocked||!checked))}
  </View>;
}
const s=StyleSheet.create({row:{flexDirection:'row',flexWrap:'wrap',gap:8,alignItems:'center'},modal:{flex:1,padding:16,backgroundColor:c.background},button:{minHeight:44,padding:10,borderWidth:1,borderColor:c.border,borderRadius:6,alignItems:'center',justifyContent:'center'},primary:{backgroundColor:c.accent,borderColor:c.accent},heading:{...typography.heading,color:c.text},label:{...typography.label,color:c.text},body:{...typography.body,color:c.secondary},error:{...typography.body,color:c.danger}});
