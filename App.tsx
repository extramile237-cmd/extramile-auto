import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts,Poppins_400Regular,Poppins_600SemiBold,Poppins_700Bold } from '@expo-google-fonts/poppins';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { AppPreferencesContext,Language,ThemePreference } from './src/i18n';

export default function App(){
 const [fonts]=useFonts({Poppins_400Regular,Poppins_600SemiBold,Poppins_700Bold});
 const [language,setLanguageState]=useState<Language>('en');
 const [themePreference,setThemePreferenceState]=useState<ThemePreference>('system');
 const [ready,setReady]=useState(false);
 useEffect(()=>{AsyncStorage.multiGet(['extramile.auto.language','extramile.auto.theme']).then(v=>{
  const l=v[0][1]; const t=v[1][1]; if(l==='fr'||l==='en')setLanguageState(l); if(t==='light'||t==='dark'||t==='system')setThemePreferenceState(t); setReady(true);
 }).catch(()=>setReady(true));},[]);
 const setLanguage=(v:Language)=>{setLanguageState(v);void AsyncStorage.setItem('extramile.auto.language',v)};
 const setThemePreference=(v:ThemePreference)=>{setThemePreferenceState(v);void AsyncStorage.setItem('extramile.auto.theme',v)};
 if(!fonts||!ready)return null;
 return <SafeAreaProvider><AppPreferencesContext.Provider value={{language,setLanguage,themePreference,setThemePreference}}><AppNavigator/></AppPreferencesContext.Provider></SafeAreaProvider>;
}
