import { useLoadingMedia } from './Loading';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View, Pressable, type ImageURISource } from 'react-native';
import type { ApiClient } from '../api/client';
export default function BackgroundImage({ api, id, visible = true, onLoad, onError }: { api: ApiClient; id: string; visible?: boolean; onLoad?: () => void; onError?: () => void }) {
  const rendered = useLoadingMedia(id);
  const [source, setSource] = useState<ImageURISource>();
  const [failed, setFailed] = useState(false);
  const [retry,setRetry] = useState(0);
  useEffect(() => {
    let active = true; setSource(undefined); setFailed(false);
    void api.backgroundSource(id).then(next => { if (active) setSource(next); }).catch(() => { if (active) { setFailed(true); rendered(); onError?.(); } });
    return () => { active = false; };
  }, [api, id, retry]);
  return <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>{source && !failed && <View pointerEvents="none" style={StyleSheet.absoluteFill}><Image key={retry} source={source} style={[StyleSheet.absoluteFill, { opacity: visible ? 1 : 0 }]} resizeMode="stretch" onLoad={() => { onLoad?.(); rendered(); }} onError={() => { setFailed(true); rendered(); onError?.(); }} /></View>}{failed && visible && <Pressable accessibilityRole="button" accessibilityLabel="Retry background" onPress={event=>{event.stopPropagation();setRetry(n=>n+1);}} style={{position:'absolute',bottom:4,right:8,minHeight:44,padding:10,justifyContent:'center',backgroundColor:'#000b'}}><Text style={{color:'#fff',fontSize:12}}>Background unavailable · Retry</Text></Pressable>}</View>;
}
