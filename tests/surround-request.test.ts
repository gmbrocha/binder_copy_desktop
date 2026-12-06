import test from 'node:test';
import assert from 'node:assert/strict';
import {ApiError} from '../src/api/client';
import {SurroundAttempt} from '../src/features/build/surroundAttempt';
import {resolveSurroundRequest} from '../src/features/build/surroundRequest';
function setup() {
  const values=new Map<string,string>(),calls:{path:string;method?:string;body?:any}[]=[];
  const journal=new SurroundAttempt({getItem:async k=>values.get(k)??null,setItem:async(k,v)=>{values.set(k,v);},removeItem:async k=>{values.delete(k);}},'account','card');
  let job:any=null,loseResponse=false;
  const api={request:async<T>(path:string,method?:string,body?:unknown):Promise<T>=>{
    calls.push({path,method,body});
    if(method==='POST') {assert.equal(await journal.read(),(body as any).requestId);job={id:(body as any).requestId,cardId:'card',status:'running'};if(loseResponse)throw new Error('Network disconnected');return job;}
    if(path==='/surrounds')return {job} as T;
    if(!job)throw new ApiError(404,'Not found');
    return job;
  }};
  return {journal,api,calls,setJob:(j:any)=>{job=j;},lose:()=>{loseResponse=true;}};
}
test('opening is read-only, explicit generation persists before POST and uncertain responses recover with GET',async()=>{
  const x=setup();const run=(options:any)=>resolveSurroundRequest(x.api,x.journal,'card',()=> 'request-1',options);
  assert.equal(await run({}),undefined);assert.equal(x.calls.filter(c=>c.method==='POST').length,0);
  x.lose();await assert.rejects(run({submit:true}),/disconnected/);
  assert.equal(await x.journal.read(),'request-1');
  const recovered=await run({});assert.equal(recovered?.status,'running');
  assert.equal(x.calls.filter(c=>c.method==='POST').length,1);
  await assert.rejects(run({submit:true,fresh:true}),/pending/);
  assert.equal(x.calls.filter(c=>c.method==='POST').length,1);
});
test('a request persisted before a crash is resubmitted only explicitly and with the same ID',async()=>{
  const x=setup();await x.journal.begin('request-before-crash');
  await assert.rejects(resolveSurroundRequest(x.api,x.journal,'card',()=> 'wrong-new-id',{}),/not been confirmed/);
  assert.equal(x.calls.filter(c=>c.method==='POST').length,0);
  const job=await resolveSurroundRequest(x.api,x.journal,'card',()=> 'wrong-new-id',{submit:true});
  assert.equal(job?.id,'request-before-crash');assert.equal(x.calls.at(-1)?.body.requestId,'request-before-crash');
});
test('blocked jobs require explicit resume with their identity; opening a saved asset never substitutes the latest',async()=>{
  const x=setup();x.setJob({id:'blocked-id',cardId:'card',status:'blocked'});
  assert.equal(await resolveSurroundRequest(x.api,x.journal,'card',()=> 'new-id',{saved:true}),undefined);assert.equal(x.calls.length,0);
  await resolveSurroundRequest(x.api,x.journal,'card',()=> 'new-id',{});assert.equal(x.calls.filter(c=>c.method==='POST').length,0);
  await resolveSurroundRequest(x.api,x.journal,'card',()=> 'new-id',{submit:true});assert.equal(x.calls.at(-1)?.body.requestId,'blocked-id');
});
