import React from 'react';
import {View, useWindowDimensions} from 'react-native';
import BackgroundImage from '../../components/BackgroundImage';
import type {ApiClient} from '../../api/client';
/** Screen preview only. The PDF physically omits center image data. */
export default function SurroundPrintPreview({api, assetId, guides}: {api: ApiClient; assetId: string; guides: boolean}) {
  const {width,height}=useWindowDimensions();
  const sheetWidth=Math.max(140,Math.min(430,width-96,(height-340)*612/792));
  return <View accessible accessibilityLabel="US Letter print preview, blank center, eight surround pieces" style={{width:sheetWidth, height:sheetWidth*792/612, alignSelf:'center', backgroundColor:'#fff', alignItems:'center',justifyContent:'center'}}>
    <View style={{width:sheetWidth*189/215.9,height:sheetWidth*264/215.9}}>
      <BackgroundImage api={api} id={assetId}/>
      <View style={{position:'absolute',left:'33.3333%',top:'33.3333%',width:'33.3333%',height:'33.3333%',backgroundColor:'#fff'}}/>
      {guides && Array.from({length:9},(_,i)=><View key={i} style={{position:'absolute',left:`${(i%3)*100/3}%`,top:`${Math.floor(i/3)*100/3}%`,width:'33.3333%',height:'33.3333%',borderWidth:.5,borderStyle:'dashed',borderColor:'#444'}}/>)}
    </View>
  </View>;
}
