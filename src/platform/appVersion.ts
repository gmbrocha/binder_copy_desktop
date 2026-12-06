import {NativeModules} from 'react-native';
export const appVersion: string = NativeModules.BinderCopySystem.appVersion ?? '1.1.0 (development)';
