import React, {useEffect, useRef, useState} from 'react';
import {Text, View} from 'react-native';
import Action from './Action';
import {colors, type} from '../design/tokens';
export type RegisterClose = (close: (()=>void) | null) => void;
export default function useUnsavedChanges(dirty: boolean, onClose: ()=>void, register?: RegisterClose) {
  const [asking,setAsking] = useState(false);
  const action = useRef(onClose);
  const request = (next = onClose) => { if(dirty) {action.current=next;setAsking(true);} else next(); };
  useEffect(()=>{register?.(()=>request());return ()=>register?.(null);},[dirty,onClose,register]);
  const prompt = asking ? <View style={{gap:8,padding:12,borderWidth:1,borderColor:colors.border}}><Text accessibilityRole="alert" style={{...type.body,color:colors.text}}>Discard unsaved changes?</Text><Action label="Keep editing" onPress={()=>setAsking(false)}/><Action label="Discard changes" onPress={()=>{setAsking(false);action.current();}}/></View> : null;
  return {request,prompt};
}
