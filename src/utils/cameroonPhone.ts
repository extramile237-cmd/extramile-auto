export const CAMEROON_PREFIX='+237';
export const isValidCameroonPhone=(localDigits:string)=> /^\d{9}$/.test(localDigits);
export const formatCameroonPhone=(localDigits:string)=>`${CAMEROON_PREFIX} ${localDigits.replace(/\D/g,'').slice(0,9)}`;
