import test from 'node:test';
import assert from 'node:assert/strict';
import {newPage, PageSession, resizePage} from '../src/features/build/pageSession';
import {propose} from '../src/features/build/generation';
import {SurroundAttempt} from '../src/features/build/surroundAttempt';
import {authErrorMessage} from '../src/auth/authErrors';
import {createNativeAuth} from '../src/auth/nativeAuth';
const id='fe9d30c4-5e36-44d6-9a33-f8c9dd53530c';
test('same-size resize preserves artwork and history; actual resize can be undone',()=>{
  const page=newPage(id);page.backdrop={kind:'generated',assetId:id,sourceHash:'a'.repeat(64),layoutVersion:1};page.backdropMode='art';
  const session=new PageSession(page,async p=>p,()=>{});
  session.edit(p=>resizePage(p,3));
  assert.deepEqual(session.page,page);assert.equal(session.history.length,0);
  session.edit(p=>resizePage(p,4));assert.equal(session.page.backdrop,undefined);
  session.undo();assert.deepEqual(session.page,page);
});
test('interpreted theme tags reach generation even when interpretation consumed the entire phrase',async()=>{
  const page=newPage(id);page.filters.themeTags=['moonlit','forest'];
  let body:any;
  const result=await propose({request:async<T>(_path:string,_method?:string,input?:unknown)=>{body=input;return {slots:page.slots,cards:[]} as T;}},page,{kind:'theme',query:''});
  assert.deepEqual(body.filters.themeTags,['moonlit','forest']);assert.equal(body.filters.q,'');assert.equal(result.page.themeSource,'Selected themes');
  assert.deepEqual(page.filters.themeTags,['moonlit','forest']);
});
test('surround request identities survive reopening and remain isolated by account and card',async()=>{
  const values=new Map<string,string>();
  const storage={getItem:async(k:string)=>values.get(k)??null,setItem:async(k:string,v:string)=>{values.set(k,v);},removeItem:async(k:string)=>{values.delete(k);}};
  await new SurroundAttempt(storage,'account-a','card-1').begin(id);
  assert.equal(await new SurroundAttempt(storage,'account-a','card-1').read(),id);
  assert.equal(await new SurroundAttempt(storage,'account-b','card-1').read(),null);
  assert.equal(await new SurroundAttempt(storage,'account-a','card-2').read(),null);
  await assert.rejects(new SurroundAttempt({...storage,setItem:async()=>{throw Error('storage unavailable');}},'account-a','card-1').begin('different'));
  assert.equal(await new SurroundAttempt(storage,'account-a','card-1').read(),id);
});
test('email delivery failures distinguish service, network, rate limiting and expired codes',()=>{
  assert.match(authErrorMessage({status:503},'send'),/service/);
  assert.doesNotMatch(authErrorMessage({status:503},'send'),/Check your email/);
  assert.match(authErrorMessage({status:429},'send'),/Wait/);
  assert.match(authErrorMessage(new Error('Network request failed'),'send'),/connection/);
  assert.match(authErrorMessage({code:'otp_expired'},'verify'),/expired/);
});
test('remote signout failure still clears the local session and leaves a stored draft intact',async()=>{
  const values=new Map([['bindercopy.session',JSON.stringify({access_token:'fixture',refresh_token:'fixture',token_type:'bearer',expires_at:Math.floor(Date.now()/1000)+3600,user:{id}})],['draft.fixture','preserve-me']]);
  const storage={getItem:async(k:string)=>values.get(k)??null,setItem:async(k:string,v:string)=>{values.set(k,v);},removeItem:async(k:string)=>{values.delete(k);}};
  const auth=createNativeAuth('https://fixture.supabase.co','sb_publishable_fixture',storage,async()=>new Response(JSON.stringify({msg:'temporarily unavailable'}),{status:503,headers:{'Content-Type':'application/json'}}));
  await auth.signOut();assert.equal(await auth.accessToken(),null);assert.equal(values.get('draft.fixture'),'preserve-me');auth.client.auth.stopAutoRefresh();
});
