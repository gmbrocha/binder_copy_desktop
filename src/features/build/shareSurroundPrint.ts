import {NativeModules} from 'react-native';
import {fromByteArray, toByteArray} from 'base64-js';
import type {ApiClient} from '../../api/client';
import {createSurroundPrintPdf} from './surroundPrint';

/** Native cropping and Save dialog, reading the same private saved asset as iPhone. */
export async function shareSurroundPrint(api: ApiClient, assetId: string, fileId: string, guides: boolean) {
  if (!assetId || !/^[a-zA-Z0-9-]{1,60}$/.test(fileId)) throw new Error('No saved surround is available.');
  const source = await api.backgroundSource(assetId);
  const controller = new AbortController();
  const timer = setTimeout(()=>controller.abort(),60_000);
  try {
    const response = await fetch(source.uri,{headers:source.headers,signal:controller.signal});
    if (!response.ok) throw new Error('The saved surround could not be downloaded. Try again.');
    const data = new Uint8Array(await response.arrayBuffer());
    if (!data.length || data.length > 24*1024*1024) throw new Error('This saved surround could not be read.');
    const pieces: string[] = await NativeModules.BinderCopySystem.cropSurround(fromByteArray(data));
    const pdf = createSurroundPrintPdf(pieces.map(toByteArray),guides);
    await NativeModules.BinderCopySystem.savePrintPdf(fromByteArray(pdf),guides ? 'BinderCopy-surround-cut-lines.pdf' : 'BinderCopy-surround.pdf');
  } finally { clearTimeout(timer); }
}
