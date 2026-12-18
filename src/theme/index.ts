import { useColorScheme } from 'react-native';
import { usePreferences } from '../i18n';
export const palette={blue:'#0B3B8C',navy:'#062052',red:'#D91E2A',white:'#FFFFFF'};
export function useTheme(){
 const system=useColorScheme()??'light'; const {themePreference}=usePreferences();
 const mode=themePreference==='system'?system:themePreference; const dark=mode==='dark';
 return {mode,colors:{background:dark?'#111827':'#F8FAFC',surface:dark?'#1F2937':'#FFFFFF',text:dark?'#F9FAFB':'#111827',muted:dark?'#CBD5E1':'#475569',border:dark?'#374151':'#DCE3EE'}};
}
