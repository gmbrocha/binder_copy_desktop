import { useLoadingMedia } from './Loading';
import React, { useEffect, useState } from 'react';
import { Image, Text, View, Pressable, type ImageProps, type ImageURISource } from 'react-native';
import type { ApiClient } from '../api/client';
import { colors, type } from '../design/tokens';

export default function CardImage({ api, id, style, resizeMode = 'contain', ...props }: Omit<ImageProps, 'source'> & { api: ApiClient; id: string }) {
  const rendered = useLoadingMedia(id);
  const [source, setSource] = useState<ImageURISource>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    setSource(undefined); setFailed(false);
    void api.imageSource(id).then(next => { if (active) setSource(next); }).catch(() => { if (active) { setFailed(true); rendered(); } });
    return () => { active = false; };
  }, [api, id, retry]);
  if (!source || failed) return <View style={[style, { backgroundColor: colors.sunken, alignItems: 'center', justifyContent: 'center' }]}>{failed && <Pressable accessibilityRole="button" accessibilityLabel="Retry artwork" onPress={event => {event.stopPropagation();setRetry(n => n + 1);}} style={{minHeight:44,justifyContent:"center"}}><Text style={{ ...type.caption, color: colors.muted }}>Artwork unavailable · Retry</Text></Pressable>}</View>;
  return <Image key={retry} {...props} source={source} style={style} resizeMode={resizeMode} onLoadEnd={rendered} onError={() => { setFailed(true); rendered(); }} />;
}
