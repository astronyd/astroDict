'use strict';
const Japanese = (() => {
 const hira = s => s.normalize('NFKC').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
 const kata = s => s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));
 const chouon = k => k
  .replace(/([アカサタナハマヤラワガザダバパャ])ア/g,'$1ー')
  .replace(/([イキシチニヒミリギジヂビピ])イ/g,'$1ー')
  .replace(/([ウクスツヌフムユルグズヅブプュ])ウ/g,'$1ー')
  .replace(/([エケセテネヘメレゲゼデベペ])エ/g,'$1ー')
  .replace(/([オコソトノホモヨロヲゴゾドボポョ])[オウ]/g,'$1ー');
 const syllables = {};
 for(const [row,kana] of Object.entries({'':'あいうえお',k:'かきくけこ',s:'さしすせそ',t:'たちつてと',n:'なにぬねの',h:'はひふへほ',m:'まみむめも',r:'らりるれろ',g:'がぎぐげご',z:'ざじずぜぞ',d:'だぢづでど',b:'ばびぶべぼ',p:'ぱぴぷぺぽ'})){
  [...kana].forEach((c,i)=>syllables[row+'aiueo'[i]]=c);
  if(row)for(const [i,v] of [...'auo'].entries())syllables[row+'y'+v]=kana[1]+'ゃゅょ'[i];
 }
 Object.assign(syllables,{
  shi:'し',chi:'ち',tsu:'つ',fu:'ふ',ji:'じ',ya:'や',yu:'ゆ',yo:'よ',wa:'わ',wo:'を',ye:'いぇ',
  fa:'ふぁ',fi:'ふぃ',fe:'ふぇ',fo:'ふぉ',fya:'ふゃ',fyu:'ふゅ',fyo:'ふょ',
  va:'ゔぁ',vi:'ゔぃ',vu:'ゔ',ve:'ゔぇ',vo:'ゔぉ',
  wi:'うぃ',we:'うぇ',wha:'うぁ',whi:'うぃ',whe:'うぇ',who:'うぉ',
  she:'しぇ',che:'ちぇ',je:'じぇ',jye:'じぇ',
  thi:'てぃ',dhi:'でぃ',twu:'とぅ',dwu:'どぅ',
  tsa:'つぁ',tsi:'つぃ',tse:'つぇ',tso:'つぉ',
  dya:'ぢゃ',dyu:'ぢゅ',dyo:'ぢょ',dzu:'づ',dzi:'ぢ',kwa:'くぁ',gwa:'ぐぁ'
 });
 for(const [k,c] of Object.entries({sh:'し',ch:'ち',j:'じ',jy:'じ'}))
  [...'auo'].forEach((v,i)=>syllables[k+v]=c+'ゃゅょ'[i]);
 const partial = {
  sh:['し'],sy:['し'],ch:['ち'],ty:['ち'],j:['じ'],jy:['じ'],zy:['じ'],ts:['つ'],f:['ふ'],
  ky:['き'],gy:['ぎ'],ny:['に'],hy:['ひ'],by:['び'],py:['ぴ'],my:['み'],ry:['り'],
  k:['か','き','く','け','こ'],s:['さ','し','す','せ','そ'],t:['た','ち','つ','て','と'],
  h:['は','ひ','ふ','へ','ほ'],m:['ま','み','む','め','も'],r:['ら','り','る','れ','ろ'],
  g:['が','ぎ','ぐ','げ','ご'],z:['ざ','じ','ず','ぜ','ぞ'],d:['だ','ぢ','づ','で','ど'],
  b:['ば','び','ぶ','べ','ぼ'],p:['ぱ','ぴ','ぷ','ぺ','ぽ'],y:['や','ゆ','よ'],w:['わ','を']
 };
 function romaji(raw, allowPartial){
  let s=raw.replace(/ō/g,'ou').replace(/ā/g,'aa').replace(/ī/g,'ii').replace(/ū/g,'uu').replace(/ē/g,'ee').replace(/’/g,"'"),out='';
  while(s){
   if(out&&s[0]==='-'){out+='ー';s=s.slice(1);continue}
   if(/^([bcdfghjkmprstz])\1|^tch/.test(s)){
    if(allowPartial&&s.length===2&&s[0]===s[1]){
     const tails=partial[s[0]];
     return tails?tails.map(c=>out+'っ'+c):[];
    }
    out+='っ';s=s.slice(1);continue;
   }
   if(/^n(?:'|$|(?=[^aeiouy]))/.test(s)){
    if(!(s==='n'&&out.endsWith('ん')))out+='ん';
    s=s.slice(s[1]==="'"?2:1);continue;
   }
   if(/^m(?=[bpm])/.test(s)){out+='ん';s=s.slice(1);continue}
   const key=[3,2,1].map(n=>s.slice(0,n)).find(k=>syllables[k]);
   if(!key){
    if(allowPartial&&partial[s]&&(out||s.length>1||allowPartial===2)){
     const list=partial[s].map(c=>out+c);
     if(s==='m'&&out)list.push(out+'ん');
     return list;
    }
    return [];
   }
   out+=syllables[key];s=s.slice(key.length);
  }
  return out?[out]:[];
 }
 function keys(raw,filter){
  const q=raw.trim().normalize('NFKC').toLowerCase();
  if(!q||/^n[1-5]$/.test(q))return null;
  const script=/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}々ーゝゞヽヾ]/u.test(q);
  if(!script&&!['ja','all'].includes(filter))return null;
  const hs=script?[hira(q)]:romaji(q,filter==='ja'?2:1);
  if(!hs.length)return null;
  const ks=[];
  for(const h of hs){
   const k=kata(h), c=chouon(k);
   ks.push(k);
   if(c!==k)ks.push(c);
  }
  return [hs.join('\n'),[...new Set(ks)].join('\n'),!script&&filter==='all'?q:''];
 }
 return {keys,hira};
})();
