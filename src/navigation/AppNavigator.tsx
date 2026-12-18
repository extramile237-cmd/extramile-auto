import { useEffect,useState } from 'react';
import { BackHandler,Image,Pressable,ScrollView,Text,View,ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePreferences,useT } from '../i18n';
import { palette,useTheme } from '../theme';

type Screen='Splash'|'Welcome'|'ChooseYourRole'|'ChauffeurIntro'|'BenefitsSafety'|'GetStarted'|'PhasePlaceholder';
const LanguagePill=()=>{const {language,setLanguage}=usePreferences();return <Pressable onPress={()=>setLanguage(language==='fr'?'en':'fr')} style={{height:30,paddingHorizontal:10,borderRadius:16,backgroundColor:'#fff',borderWidth:1,borderColor:'#DCE3EE',flexDirection:'row',alignItems:'center',gap:5,shadowColor:'#062052',shadowOpacity:.12,shadowRadius:5,elevation:3}}><Text style={{fontFamily:'Poppins_600SemiBold',fontSize:11,color:'#111827'}}>{language.toUpperCase()}</Text><Text style={{fontSize:9,color:'#334155'}}>⌄</Text></Pressable>}
const BrandMark=({compact=false}:{compact?:boolean})=>(
 <View style={{alignItems:'center'}}>
  <Text style={{fontFamily:'Poppins_700Bold',fontSize:compact?17:23,color:'#0B3B8C',letterSpacing:-1}}>Extra Mile</Text>
  <Text style={{fontFamily:'Poppins_700Bold',fontSize:compact?17:23,color:'#D91E2A',letterSpacing:-1,marginTop:compact?-7:-9}}>Auto</Text>
 </View>
);
const Splash=({go}:{go:(s:Screen)=>void})=>{
 const t=useT(); useEffect(()=>{const id=setTimeout(()=>go('Welcome'),2200);return()=>clearTimeout(id)},[go]);
 return <View style={{flex:1,backgroundColor:'#EAF4FF'}}><Image source={require('../../assets/images/splash-screen-bg.png')} style={{position:'absolute',width:'100%',height:'100%'}} resizeMode="cover"/><View style={{position:'absolute',top:'13%',width:'100%',alignItems:'center'}}><BrandMark/><Text style={{fontFamily:'Poppins_400Regular',fontSize:12,color:'#334155',marginTop:4}}>Drive. Earn. Grow.</Text></View><View style={{position:'absolute',bottom:'7%',width:'100%',alignItems:'center'}}><ActivityIndicator color={palette.white} size="large"/><Text style={{color:palette.white,fontFamily:'Poppins_600SemiBold',marginTop:12,fontSize:12}}>{t.loading}</Text></View></View>
};
const Welcome=({go}:{go:(s:Screen)=>void})=>{
 const t=useT(); const {colors}=useTheme(); const ins=useSafeAreaInsets();
 return <ScrollView style={{flex:1,backgroundColor:colors.background}} contentContainerStyle={{paddingTop:ins.top,paddingBottom:16,paddingHorizontal:18}}>
  <View style={{height:48,alignItems:'center',justifyContent:'center'}}><BrandMark compact/></View>
  <View style={{position:'absolute',right:18,top:ins.top+9}}><LanguagePill/></View>
  <Text style={{fontFamily:'Poppins_700Bold',fontSize:24,lineHeight:27,color:palette.blue,marginTop:10}}>{t.welcomeTitle}</Text>
  <Text style={{fontFamily:'Poppins_400Regular',fontSize:11,lineHeight:16,color:'#334155',marginTop:5}}>{t.welcomeSubtitle}</Text>
  <Image source={require('../../assets/images/welcome-screen-bg.png')} style={{width:'100%',height:210,borderRadius:18,marginTop:13}} resizeMode="cover"/>
  <View style={{flexDirection:'row',gap:7,marginTop:10}}>{[['🚗',t.manage],['▥',t.revenue],['✓',t.secure]].map(([icon,x])=><View key={String(x)} style={{flex:1,minHeight:72,borderRadius:12,backgroundColor:colors.surface,alignItems:'center',justifyContent:'center',padding:5,shadowColor:'#000',shadowOpacity:.06,shadowRadius:3,elevation:2}}><Text style={{fontSize:19,color:palette.blue}}>{String(icon)}</Text><Text style={{textAlign:'center',fontFamily:'Poppins_600SemiBold',fontSize:9,lineHeight:11,color:colors.text}}>{String(x)}</Text></View>)}</View>
  <View style={{flexDirection:'row',justifyContent:'center',gap:5,marginTop:10}}><View style={{width:18,height:7,borderRadius:4,backgroundColor:palette.blue}}/><View style={{width:7,height:7,borderRadius:4,backgroundColor:'#CBD5E1'}}/><View style={{width:7,height:7,borderRadius:4,backgroundColor:'#CBD5E1'}}/></View>
  <Pressable style={{height:48,borderRadius:24,backgroundColor:palette.blue,alignItems:'center',justifyContent:'center',marginTop:10,shadowColor:'#062052',shadowOpacity:.25,shadowRadius:8,elevation:5}} onPress={()=>go('ChooseYourRole')}><Text style={{color:'white',fontFamily:'Poppins_700Bold',fontSize:13}}>{t.next} →</Text></Pressable>
  <Pressable style={{alignItems:'center',marginTop:8}} onPress={()=>go('ChooseYourRole')}><Text style={{fontFamily:'Poppins_400Regular',fontSize:11,color:colors.muted}}>{t.skip}</Text></Pressable>
 </ScrollView>
};
const ChooseYourRole=({back,go}:{back:()=>void;go:(s:Screen)=>void})=>{
 const t=useT(); const {colors}=useTheme(); const ins=useSafeAreaInsets(); const [selected,setSelected]=useState<string[]>([]);
 const toggle=(v:string)=>setSelected(s=>s.includes(v)?s.filter(x=>x!==v):[...s,v]);
 return <ScrollView style={{flex:1,backgroundColor:colors.background}} contentContainerStyle={{paddingTop:ins.top,paddingHorizontal:18,paddingBottom:20}}>
  <View style={{height:48,justifyContent:'center'}}><Pressable onPress={back} style={{width:38,height:38,borderRadius:19,backgroundColor:'#fff',alignItems:'center',justifyContent:'center',shadowColor:'#000',shadowOpacity:.12,shadowRadius:4,elevation:3}}><Text style={{fontSize:20}}>‹</Text></Pressable><View style={{position:'absolute',left:70,right:70,alignItems:'center'}}><BrandMark compact/></View><View style={{position:'absolute',right:0}}><LanguagePill/></View></View>
  <Text style={{fontFamily:'Poppins_700Bold',fontSize:23,textAlign:'center',color:palette.blue,marginTop:12}}>{t.roleTitle}</Text>
  <Text style={{fontFamily:'Poppins_400Regular',fontSize:10,textAlign:'center',color:'#334155',marginTop:-2}}>{t.roleSubtitle}</Text>
  {[['owner',t.owner,t.ownerSub,require('../../assets/images/role-owner-card.png')],['chauffeur',t.chauffeur,t.chauffeurSub,require('../../assets/images/role-chauffeur-card.png')]].map(([key,title,sub,image])=>{
   const active=selected.includes(String(key)); return <Pressable key={String(key)} onPress={()=>toggle(String(key))} style={{height:155,borderRadius:16,overflow:'hidden',marginTop:12,borderWidth:active?3:2,borderColor:active?palette.blue:'#84B8FF',backgroundColor:'#fff'}}><View style={{position:'absolute',left:10,right:38,top:10,zIndex:2}}><Text style={{fontFamily:'Poppins_700Bold',fontSize:12,color:'#334155'}}>{String(title)}</Text><Text style={{fontFamily:'Poppins_400Regular',fontSize:9,lineHeight:12,color:'#334155',marginTop:1}}>{String(sub)}</Text></View><Image source={image as number} style={{width:'100%',height:92,position:'absolute',bottom:0}} resizeMode="cover"/><View style={{position:'absolute',right:10,top:58,width:26,height:26,borderRadius:13,backgroundColor:palette.blue,alignItems:'center',justifyContent:'center'}}><Text style={{color:'#fff',fontWeight:'700'}}>›</Text></View></Pressable>
  })}
  <View style={{backgroundColor:'#DBEAFE',borderRadius:10,paddingVertical:8,paddingHorizontal:10,marginTop:12,flexDirection:'row',alignItems:'center'}}><View style={{width:18,height:18,borderRadius:9,backgroundColor:'#2563EB',alignItems:'center',justifyContent:'center',marginRight:7}}><Text style={{color:'#fff',fontSize:11,fontWeight:'700'}}>i</Text></View><Text style={{flex:1,fontFamily:'Poppins_400Regular',fontSize:8,lineHeight:11,color:palette.navy}}>{t.roleInfo}</Text></View>
  <Pressable onPress={()=>go('ChauffeurIntro')} style={{height:48,borderRadius:24,backgroundColor:palette.blue,alignItems:'center',justifyContent:'center',marginTop:12}}><Text style={{color:'white',fontFamily:'Poppins_700Bold',fontSize:13}}>{t.continue} →</Text></Pressable>
 </ScrollView>
};
const Logo=()=>(
 <View style={{alignItems:'center'}}><Text style={{fontFamily:'Poppins_700Bold',fontSize:18,color:'#0B3B8C'}}>Extra Mile</Text><Text style={{fontFamily:'Poppins_700Bold',fontSize:18,color:'#D91E2A',marginTop:-8}}>— Auto —</Text></View>
);
const ChauffeurIntro=({go,back}:{go:(s:Screen)=>void;back:()=>void})=>{
 const t=useT(); const ins=useSafeAreaInsets();
 const benefits=[[ '🚗',t.regularTrips],['◷',t.flexible],['▥',t.earnings],['🎧',t.support]];
 return <View style={{flex:1}}><Image source={require('../../assets/images/chauffeur-intro-bg.png')} style={{position:'absolute',width:'100%',height:'100%'}} resizeMode="cover"/><ScrollView contentContainerStyle={{paddingTop:ins.top+12,paddingHorizontal:18,paddingBottom:22}}>
  <Logo/><Text style={{fontFamily:'Poppins_700Bold',fontSize:26,lineHeight:29,color:'#0B3B8C',textAlign:'center',marginTop:18}}>{t.chauffeurIntroTitle}</Text><Text style={{fontFamily:'Poppins_600SemiBold',fontSize:12,textAlign:'center',marginTop:6}}>{t.chauffeurIntroSubtitle}</Text>
  <View style={{marginTop:24,gap:10}}>{benefits.map(([icon,label])=><View key={String(label)} style={{alignSelf:'flex-start',flexDirection:'row',alignItems:'center',backgroundColor:'rgba(255,255,255,.92)',borderRadius:22,paddingVertical:7,paddingRight:16,paddingLeft:6}}><View style={{width:38,height:38,borderRadius:19,backgroundColor:'#0B3B8C',alignItems:'center',justifyContent:'center',marginRight:8}}><Text style={{color:'#fff',fontSize:18}}>{String(icon)}</Text></View><Text style={{fontFamily:'Poppins_600SemiBold',fontSize:12,color:'#062052'}}>{String(label)}</Text></View>)}</View>
  <Pressable onPress={()=>go('BenefitsSafety')} style={{height:50,borderRadius:25,backgroundColor:'#0B3B8C',alignItems:'center',justifyContent:'center',marginTop:52}}><Text style={{color:'#fff',fontFamily:'Poppins_700Bold'}}>{t.next} →</Text></Pressable><Pressable onPress={back} style={{alignItems:'center',marginTop:8}}><Text style={{fontFamily:'Poppins_400Regular',fontSize:11}}>{t.skipStep}</Text></Pressable>
 </ScrollView></View>
};
const BenefitsSafety=({go,back}:{go:(s:Screen)=>void;back:()=>void})=>{
 const t=useT(); const ins=useSafeAreaInsets();
 const cards=[['🛡',t.verified,t.verifiedSub],['▣',t.payments,t.paymentsSub],['🎧',t.support247,t.support247Sub],['🚗',t.professional,t.professionalSub]];
 return <View style={{flex:1}}><Image source={require('../../assets/images/benefits-safety-bg.png')} style={{position:'absolute',width:'100%',height:'100%'}} resizeMode="cover"/><ScrollView contentContainerStyle={{paddingTop:ins.top+12,paddingHorizontal:18,paddingBottom:20}}>
  <Logo/><Text style={{fontFamily:'Poppins_700Bold',fontSize:25,lineHeight:28,textAlign:'center',color:'#0B3B8C',marginTop:18}}>{t.benefitsTitle}</Text><Text style={{fontFamily:'Poppins_400Regular',fontSize:11,textAlign:'center',marginTop:5}}>{t.benefitsSubtitle}</Text>
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:10,marginTop:18}}>{cards.map(([icon,title,sub])=><View key={String(title)} style={{width:'48%',height:118,borderRadius:16,backgroundColor:'#fff',alignItems:'center',justifyContent:'center',padding:8,shadowColor:'#000',shadowOpacity:.12,shadowRadius:5,elevation:4}}><Text style={{fontSize:28,color:'#0B3B8C'}}>{String(icon)}</Text><Text style={{fontFamily:'Poppins_700Bold',fontSize:12,textAlign:'center',color:'#062052',marginTop:4}}>{String(title)}</Text><Text style={{fontFamily:'Poppins_400Regular',fontSize:9,textAlign:'center'}}>{String(sub)}</Text></View>)}</View>
  <View style={{alignItems:'center',marginTop:10}}><View style={{width:86,height:86,borderRadius:43,backgroundColor:'#0B3B8C',alignItems:'center',justifyContent:'center',borderWidth:5,borderColor:'#fff'}}><Text style={{color:'#fff',fontSize:34}}>✓</Text></View><Text style={{fontFamily:'Poppins_700Bold',color:'#fff',textAlign:'center',marginTop:-22,width:180,backgroundColor:'#0B3B8C',padding:5,borderRadius:8,fontSize:11}}>{t.safety}</Text></View>
  <Pressable onPress={()=>go('GetStarted')} style={{height:50,borderRadius:25,backgroundColor:'#0B3B8C',alignItems:'center',justifyContent:'center',marginTop:10}}><Text style={{color:'#fff',fontFamily:'Poppins_700Bold'}}>{t.next} →</Text></Pressable><Pressable onPress={back} style={{alignItems:'center',marginTop:8}}><Text style={{fontFamily:'Poppins_400Regular',fontSize:11}}>{t.back}</Text></Pressable>
 </ScrollView></View>
};
const GetStarted=({go}:{go:(s:Screen)=>void})=>{
 const t=useT(); const ins=useSafeAreaInsets(); const {language,setLanguage}=usePreferences();
 return <View style={{flex:1}}><Image source={require('../../assets/images/get-started-bg.png')} style={{position:'absolute',width:'100%',height:'100%'}} resizeMode="cover"/><ScrollView contentContainerStyle={{paddingTop:ins.top+12,paddingHorizontal:18,paddingBottom:20}}>
  <View style={{height:44,justifyContent:'center'}}><View style={{alignItems:'center'}}><Logo/></View><View style={{position:'absolute',right:0}}><LanguagePill/></View></View>
  <Text style={{fontFamily:'Poppins_700Bold',fontSize:27,lineHeight:31,textAlign:'center',color:'#0B3B8C',marginTop:18}}>{t.getStartedTitle}</Text><Text style={{fontFamily:'Poppins_400Regular',fontSize:11,textAlign:'center',marginTop:5}}>{t.getStartedSubtitle}</Text>
  <Pressable onPress={()=>go('PhasePlaceholder')} style={{height:50,borderRadius:25,backgroundColor:'#0B3B8C',alignItems:'center',justifyContent:'center',marginTop:300}}><Text style={{color:'#fff',fontFamily:'Poppins_700Bold'}}>＋  {t.createAccount}</Text></Pressable>
  <Pressable style={{height:50,borderRadius:25,borderWidth:2,borderColor:'#0B3B8C',backgroundColor:'#fff',alignItems:'center',justifyContent:'center',marginTop:10}}><Text style={{color:'#062052',fontFamily:'Poppins_700Bold'}}>↪  {t.signIn}</Text></Pressable>
  <Text style={{fontFamily:'Poppins_400Regular',fontSize:11,textAlign:'center',marginTop:14}}>{t.chooseLanguage}</Text><View style={{flexDirection:'row',justifyContent:'center',gap:10,marginTop:8}}><Pressable onPress={()=>setLanguage('en')} style={{height:36,borderRadius:18,paddingHorizontal:14,backgroundColor:language==='en'?'#0B3B8C':'#fff',justifyContent:'center'}}><Text style={{fontFamily:'Poppins_600SemiBold',color:language==='en'?'#fff':'#062052'}}>🇬🇧 {t.english}</Text></Pressable><Pressable onPress={()=>setLanguage('fr')} style={{height:36,borderRadius:18,paddingHorizontal:14,backgroundColor:language==='fr'?'#0B3B8C':'#fff',justifyContent:'center'}}><Text style={{fontFamily:'Poppins_600SemiBold',color:language==='fr'?'#fff':'#062052'}}>🇫🇷 {t.french}</Text></Pressable></View>
 </ScrollView></View>
};
export default function AppNavigator(){
 const [stack,setStack]=useState<Screen[]>(['Splash']); const current=stack[stack.length-1];
 const go=(s:Screen)=>setStack(v=>[...v,s]); const back=()=>setStack(v=>v.length>1?v.slice(0,-1):v);
 useEffect(()=>{const sub=BackHandler.addEventListener('hardwareBackPress',()=>{if(stack.length>1){back();return true}return false});return()=>sub.remove()},[stack]);
 if(current==='Splash')return <Splash go={go}/>; if(current==='Welcome')return <Welcome go={go}/>; if(current==='ChooseYourRole')return <ChooseYourRole back={back} go={go}/>; if(current==='ChauffeurIntro')return <ChauffeurIntro go={go} back={back}/>; if(current==='BenefitsSafety')return <BenefitsSafety go={go} back={back}/>; if(current==='GetStarted')return <GetStarted go={go}/>; return <ChooseYourRole back={back} go={go}/>;
}
