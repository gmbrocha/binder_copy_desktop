import {useEffect, useRef} from 'react';
import {NativeEventEmitter, NativeModules} from 'react-native';
export default function usePageShortcuts(enabled: boolean, save: ()=>void, undo: ()=>void) {
  const actions = useRef({save,undo}); actions.current={save,undo};
  useEffect(()=>{
    const native=NativeModules.BinderCopySystem;
    const listener=new NativeEventEmitter(native).addListener('pageShortcut',(key:string)=>{if(enabled) actions.current[key==='save'?'save':'undo']();});
    native.setPageShortcutsEnabled(enabled);
    return ()=>{native.setPageShortcutsEnabled(false);listener.remove();};
  },[enabled]);
}
