import React from 'react';
import {View} from 'react-native';
import BackgroundImage from '../../components/BackgroundImage';
import type {ApiClient} from '../../api/client';
/** Screen preview only. The PDF physically omits center image data. */
export default function SurroundPrintPreview({api, assetId, guides}: {api: ApiClient; assetId: string; guides: boolean}) {
  return <View accessible accessibilityLabel="US Letter print preview, blank center, eight surround pieces" style={{width:'100%', maxWidth:430, alignSelf:'center', aspectRatio:612/792, backgroundColor:'#fff', alignItems:'center',justifyContent:'center'}}>
    <View style={{width:'87.54%',aspectRatio:1890/2640}}>
      <BackgroundImage api={api} id={assetId}/>
      <View style={{position:'absolute',left:'33.3333%',top:'33.3333%',width:'33.3333%',height:'33.3333%',backgroundColor:'#fff'}}/>
      {guides && Array.from({length:9},(_,i)=><View key={i} style={{position:'absolute',left:`${(i%3)*100/3}%`,top:`${Math.floor(i/3)*100/3}%`,width:'33.3333%',height:'33.3333%',borderWidth:.5,borderStyle:'dashed',borderColor:'#444'}}/>)}
    </View>
  </View>;
}
