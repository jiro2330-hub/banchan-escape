// 캐릭터 그림. 이미지 파일 없이 전부 캔버스로 그려요.
import { t as tr, L } from './i18n.js';
import { spr, pic } from './sprite.js';
export const OL='#33242B',FONT='"Toss Product Sans",Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';
export const env={T:0,Z:1,close:false,party:false,frozen:false,dead:false,hat:'',magnet:'',rug:'',bin:'',band:false,bag:false};
export let c=null;
export const setCtx=x=>{c=env.c=x};
export const cl=(v,a,b)=>v<a?a:v>b?b:v;
// 색을 밝게(k>0) 또는 어둡게(k<0). 어두운 쪽은 살짝 붉게 섞어서 따뜻해 보여요.
const TN={};
export function tone(h,k){if(h[0]!=='#')return h;const id=h+k;if(TN[id])return TN[id];let s=h.slice(1);if(s.length===3)s=[...s].map(q=>q+q).join('');const t=k<0?[46,22,44]:[255,255,255],a=Math.abs(k);return TN[id]='#'+[0,2,4].map((i,j)=>Math.round(parseInt(s.slice(i,i+2),16)*(1-a)+t[j]*a).toString(16).padStart(2,'0')).join('')}
let box=null; // 방금 만든 네모나 동그라미의 [위, 높이]
export function rr(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();box=[y,h]}
// 칠하기. l이 있으면 위에서 빛을 받은 것처럼 칠하고, 같은 색의 어두운 테두리를 얇게 둘러요.
export const fs=(f,l=3)=>{const b=box;box=null;if(l&&b&&f[0]==='#'){const g=c.createLinearGradient(0,b[0],0,b[0]+b[1]);g.addColorStop(0,tone(f,.2));g.addColorStop(.45,f);g.addColorStop(1,tone(f,-.1));c.fillStyle=g}else c.fillStyle=f;c.fill();if(l){c.lineWidth=l*.5;c.strokeStyle=f[0]==='#'?tone(f,-.24):'rgba(60,30,50,.25)';c.stroke()}};
export const el=(x,y,a,b,f,l=0)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);box=[y-b,b*2];fs(f,l)};
export const ln=(w,...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.lineWidth=w;c.strokeStyle=OL;c.stroke()};
// 반들반들한 플라스틱 판: 냉장고 몸통과 문에 써요.
export function panel(x,y,w,h,r,col){rr(x,y,w,h,r);box=null;let g=c.createLinearGradient(x,y,x+w*.35,y+h);g.addColorStop(0,tone(col,.3));g.addColorStop(.3,col);g.addColorStop(1,tone(col,-.13));c.fillStyle=g;c.fill();if(w<16||h<16)return;c.save();c.clip();c.lineWidth=5;c.strokeStyle=tone(col,-.22);c.globalAlpha=.55;rr(x-2,y-3,w+3,h+4,r);c.stroke();c.strokeStyle='#fff';c.globalAlpha=.5;c.lineWidth=3;rr(x+2.5,y+3,w+6,h+6,Math.max(1,r-2));c.stroke();c.restore()}
// 팔다리처럼 둥근 관
export function pipe(w,col,...p){const go=(z,q,dy=0)=>{c.beginPath();c.moveTo(p[0],p[1]+dy);if(p.length===6)c.quadraticCurveTo(p[2],p[3]+dy,p[4],p[5]+dy);else for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]+dy);c.lineWidth=z;c.strokeStyle=q;c.stroke()};c.lineCap=c.lineJoin='round';go(w,tone(col,-.25));go(w*.74,col,-w*.07);go(w*.24,tone(col,.45),-w*.2)}
// 얼굴. 이 반찬들은 몸이 어두워서 눈에 흰자가 있어요.
const INK='#2A171D',LITE={cheong:1,dong:1,cola:1,grape:1,kimbap:0};
let lite=0;
function orb(x,y,r,dx=0,dy=0){if(lite){el(x,y,r*1.12,r*1.2,'#fff');el(x+dx*.5,y+dy+r*.06,r*.8,r*.92,INK)}else el(x,y,r*.88,r,INK);el(x+dx,y+r*.48,r*.5,r*.34,'rgba(150,84,70,.55)');el(x+dx-r*.26,y-r*.34,r*.36,r*.38,'#fff');el(x+dx+r*.32,y+r*.3,r*.15,r*.15,'#fff')}
const arc=(x,y,r,a,b,w=2.5,col=INK)=>{c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=w;c.strokeStyle=col;c.stroke()},bar=(w,...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.lineWidth=w;c.strokeStyle=lite===2?'#fff':INK;c.stroke()};
const blush=(x,y,k='rgba(255,92,110,.42)')=>{for(const q of[-1,1])el(q*x,y,4.6,2.9,k)};
function grin(y,w,h){c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+w*.35,w,y);c.bezierCurveTo(w*.95,y+h*1.25,-w*.95,y+h*1.25,-w,y);c.closePath();c.fillStyle='#8A1F36';c.fill();c.save();c.clip();el(0,y+h,w*.62,h*.45,'#FF7D8C');c.restore()}
export function face(x,y,s,m,k){c.save();c.translate(x,y);c.scale(s,s);c.lineCap=c.lineJoin='round';lite=LITE[k]||0;const T=env.T,bl=(T*1.3+x*.01)%3<.12,P=Math.PI;
 if(m==='dead'){if(lite)lite=2;for(const q of[-9,9]){bar(2.6,q-4,-8,q+4,0);bar(2.6,q+4,-8,q-4,0)}bar(2.4,-5,9,5,9);el(4,12,3.4,4.5,'#FF7D8C')}
 else if(m==='baby'){for(const q of[-9.5,9.5])orb(q,-3,7);blush(17,6);el(0,10,6.6,4.8,'#FF7FA0',2.4);el(0,9.6,2.6+Math.sin(T*9)*.4,2.6,'#FFD23F',1.6)}
 else if(m==='glad'){for(const q of[-1,1])arc(q*9,-1,5,P*1.08,P*1.92,2.8,lite?'#fff':INK);blush(16,5);grin(4,6.6,9)}
 else if(m==='ick'){const w=lite?2:0;lite=w;for(const q of[-1,1]){bar(2.6,q*13,-9,q*6,-5);bar(2.6,q*13,-1,q*6,-5)}blush(15,6,'rgba(110,185,60,.7)');c.beginPath();for(let i=0;i<=8;i++)c[i?'lineTo':'moveTo'](-9+i*2.25,9+Math.sin(i*1.6+T*9)*2.2);c.lineWidth=2.6;c.strokeStyle=w?'#fff':INK;c.stroke();el(3,13,2.6,3.6,'#A6D95A')}
 else if(m==='cramp'){blush(14,5,'rgba(255,70,80,.6)');for(const q of[-1,1]){el(q*8,-4,5,6.8,'#fff');el(q*6.5,-4,2.2,2.8,INK);el(q*6.1,-5,.8,.8,'#fff')}el(0,8.5,3,2.4+Math.sin(T*16)*.8,'#8A1F36')}
 else if(m==='smug'){for(const q of[-1,1]){rr(q*9-7,-8,14,10,4);fs('#26202E',0);c.beginPath();c.moveTo(q*9-3,-6);c.lineTo(q*9+1,-6);c.lineTo(q*9-3,0);c.lineTo(q*9-5,0);c.closePath();c.fillStyle='rgba(255,255,255,.5)';c.fill()}c.beginPath();c.moveTo(-3,-5);c.lineTo(3,-5);c.lineWidth=2.6;c.strokeStyle='#26202E';c.stroke();blush(15,6);c.beginPath();c.moveTo(-4,8);c.quadraticCurveTo(4,11,8,4.5);c.lineWidth=2.5;c.strokeStyle=lite?'#fff':INK;c.stroke()}
 else{const big=m==='scared'||m==='scream'||m==='cry'||m==='held',ink=lite?'#fff':INK;
  if(m==='sleepy'||bl)for(const q of[-1,1])arc(q*9,-5,4.4,.25,2.9,2.5,ink);else{const j=big?Math.sin(T*25)*.7:0;for(const q of[-1,1])orb(q*9.2+j,-4,big?6.5:5.9,0,0)}
  c.strokeStyle=ink;if(m==='angry'){for(const q of[-1,1]){c.beginPath();c.moveTo(q*16,-14.5);c.lineTo(q*4,-9);c.lineWidth=3.4;c.stroke()}}else if(big)for(const q of[-1,1]){c.beginPath();c.moveTo(q*15,-12);c.quadraticCurveTo(q*10,-15,q*6,-15);c.lineWidth=2.2;c.stroke()}
  blush(16,5,m==='angry'?'rgba(255,40,50,.45)':undefined);
  if(m==='scream'||m==='held'){const h=7+Math.sin(T*22)*1.4;el(0,11,5.8,h,'#8A1F36');el(0,11+h*.5,3.6,h*.36,'#FF7D8C')}
  else if(m==='scared'){c.beginPath();for(let i=0;i<=6;i++)c[i?'lineTo':'moveTo'](-7.5+i*2.5,8+(i%2?-1.7:1.7));c.lineWidth=2.3;c.strokeStyle=ink;c.stroke()}
  else if(m==='cry'){arc(0,13,5.6,P*1.1,P*1.9,2.5,ink);for(const q of[-1,1]){const o=(T*2+q*.3+9)%1;c.globalAlpha=1-o*.5;el(q*12,2+o*20,2.8,4.2,'#55B8FF');el(q*12-1,o*20,.9,1.2,'#fff');c.globalAlpha=1}}
  else if(m==='sleepy'){el(1,8,2.8,2.2,'#8A1F36');const o=Math.sin(T*3);el(8,5,4+o*2,4.4+o*2,'rgba(170,225,255,.8)');el(6.6,3.4,1.2,1.2,'#fff')}
  else if(m==='angry'){arc(0,12,6.4,P*1.14,P*1.86,2.8,ink)}
  else grin(5,5.4,7)}
 lite=0;c.restore()}
// 반찬마다 팔다리 색
const LIMB={egg:'#F3CBA2',egg2:'#C98250',tofu:'#EBDDBB',saus:'#E8503A',yogurt:'#F2DDBB',kimchi:'#DE4530',jeon:'#E2A436',pa:'#DDE5B8',bean:'#8FC2F0',milk:'#7DB3F2',ice:'#63D399',mandu:'#DBE4EC',cola:'#6A3323',chicken:'#F0564A',bread:'#C98A46',japchae:'#C9D6EA',gulbi:'#E3B33C',melon:'#3FA64B',cake:'#FF9DB8',tuna:'#4C98E8',tteok:'#3FB895',gochu:'#D6382B',kimbap:'#37493F',crab:'#A65A32',cheong:'#5B4741',pizza:'#E3D6C6',kkak:'#F06A40',dong:'#8A5A3C',apple:'#DD3640',banana:'#EDC02F',grape:'#8658D6',carrot:'#F7862B',brocc:'#9CCB6E',potato:'#C0904F',sikhye:'#DDB878',cutlet:'#D0832F',odeng:'#DDB475',tongtae:'#8FB8D6'};
const limb=f=>LIMB[f.k]||'#E0B48C';
export function legs(f,xs,y,on){const sp=f.sp*.16,q=limb(f);for(let i=0;i<xs.length;i++){const a=on?Math.sin(env.T*sp+i*2.4):0,x=xs[i]+a*6;pipe(5.6,q,xs[i],y-2,xs[i]+a*3,y+6,x,y+10);el(x+2*f.face,y+11.5,5.2,3.3,tone(q,-.08),2)}}
export function arms(f,hw){const up=f.st==='held'||f.st==='fly'||env.party,s=Math.sin(env.T*18),k=limb(f);for(const q of[-1,1]){const x=q*(hw+12),y=up?-16+s*5*q:1+s*3*q;pipe(5.4,k,q*(hw-2),3,q*(hw+9),up?-3+s*4*q:10+s*3*q,x,y);el(x,y-.5,3.9,3.9,tone(k,.06),1.8)}}
export const LIT={kimchi:[0,2,1.15],egg:[0,3,.85],egg2:[0,3,.85],tofu:[0,2,.95],pa:[-30,0,.78],saus:[0,-4,.95],jeon:[0,-9,.9],milk:[0,0,.9],ice:[0,-4,.9],mandu:[0,3,.8],cola:[0,4,.72],chicken:[0,8,.95],bread:[0,1,.9],japchae:[0,13,.7],gulbi:[-25,0,.72],melon:[0,7,1.35],yogurt:[0,-3,.72],cake:[0,8,.85],tuna:[0,4,.72],tteok:[0,12,.8],gochu:[0,-1,.85],kimbap:[-38,0,.66],crab:[0,0,.95],cheong:[0,7,.8],pizza:[0,11,.8],kkak:[-6,5,.72],dong:[0,4,.85],apple:[0,5,.88],banana:[0,12,.72],grape:[0,0,.72],carrot:[10,1,.74],brocc:[0,8,.8],potato:[0,2,.85],sikhye:[0,-6,.74],cutlet:[-8,-4,.85],odeng:[4,2,.74],tongtae:[-26,1,.74]}; // 얼굴 자리 [x, y, 크기]
export function draw(f){const{hw,hh}=f;c.save();c.lineCap=c.lineJoin='round';const run=f.st==='run',hop=run?Math.abs(Math.sin(env.T*f.sp*.08))*5:0;
 if(run){for(const[a,k]of[[1,.13],[.72,.14]])el(f.x,f.y+(hh+12)*env.Z,hw*.95*env.Z*a,6.5*a,'rgba(60,24,20,'+k+')')}else if(f.st==='in')el(f.x,f.y+(hh+1)*env.Z,hw*.9*env.Z,4.5,'rgba(40,70,120,.2)');
 c.translate(f.x,f.y-hop);c.scale(env.Z*(f.big||1),env.Z*(f.big||1));c.rotate(f.a+(run?Math.sin(env.T*f.sp*.08)*.06:0)+(env.party?Math.sin(env.T*9+hw)*.2:0));
 const q=f.sq*.22;c.translate(0,hh);c.scale(1+q,1-q);if(f.splat>0){const s=Math.min(1,f.splat*4);c.scale(1+s*.55,1-s*.66)}c.translate(0,-hh);
 let m=f.mood;if(env.close)m=m==='beans'?m:'scream';else if(env.party)m=m==='beans'?m:'happy';else if(f.st==='held'||f.st==='fly')m=['beans','smug','cry','baby'].includes(m)?m:'scream';else if(f.st==='in'&&f.k!=='kimchi'&&m==='scream')m='scared';if(f.st==='in'&&f.fl&&!env.close&&!env.party&&m!=='beans')m=f.fl==='love'?'glad':f.fl==='ok'?(m==='smug'||m==='baby'?m:'happy'):f.fl==='mad'?'angry':f.fl;if(f.st==='angel')m='happy';if(env.dead&&m!=='beans')m='dead';if(f.mo&&m!=='beans')m=f.mo;
 if(f.st!=='in'&&f.st!=='angel'&&f.st!=='cling'){if(f.k==='pa')legs(f,[-50,-34,-18,-2,14,30],hh-4,true);else if(f.k!=='saus')legs(f,f.w>1?[-30,-12,12,30]:[-10,10],hh-3,run||f.st==='held');if(f.k!=='pa')arms(f,hw-2)}
 if(f.st==='held'&&!f.hv&&f.k!=='cola'&&f.k!=='tofu')for(const s of[-1,1]){c.save();c.translate(s*(hw-5),-hh*.35);c.scale(s,1);c.rotate(-.25+Math.sin(env.T*26)*.45);c.beginPath();c.moveTo(0,6);c.quadraticCurveTo(6,-20,30,-17);c.quadraticCurveTo(29,-8,23,-5);c.quadraticCurveTo(22,3,14,5);c.quadraticCurveTo(9,11,0,6);c.closePath();fs('#fff',3);c.restore()} // 날개: 던질 수 있다는 표시
 if(f.st==='held'&&f.hv==='heavy')for(let i=0;i<3;i++){const o=(env.T*1.6+i/3)%1;c.globalAlpha=1-o;el((i-1)*hw*.7,-hh-8-o*20,3.5,5.5,'#7CC8FF',2);c.globalAlpha=1}
 const k=f.k,T=env.T,L1=LIT[k];
 if(k==='kimchi'){const rage=f.st==='in'?cl((f.mad-3)/5,0,1):0;c.translate(Math.sin(T*50)*rage*3,0);if(rage>.05){const i=pic('kimchi'),W=2*(58+14),H=2*(33+18),cut=-17.5;c.save();c.beginPath();c.rect(-W/2,cut,W,H);c.clip();spr(c,k);c.restore();rr(-52,cut-rage*9,104,rage*9+6,3);fs('#9E2216',0);c.save();c.translate(0,-rage*9*Math.abs(Math.sin(T*16)));c.rotate(Math.sin(T*23)*rage*.09);c.beginPath();c.rect(-W/2,-H/2,W,H/2+cut);c.clip();spr(c,k);c.restore();for(let j=0;j<3;j++){const o=(T*1.5+j/3)%1;c.globalAlpha=(1-o)*rage;el(-36+j*36,-38-o*20,5+o*6,5+o*5,'#fff');c.globalAlpha=1}}else spr(c,k);face(...L1,f.mo||(f.st==='in'&&f.fl&&rage<.2&&!env.close?m:'angry'))}
 else if(k==='tofu'){const w=Math.sin(T*12)*.045;c.save();c.translate(0,26);c.transform(1,0,-w,1,0,0);c.translate(0,-26);spr(c,k);face(...L1,m);c.restore()}
 else if(k==='bean'){spr(c,k);for(let i=0;i<16;i++){const x=-46+(i%8)*13.2,y=(i<8?3:17),d=Math.sin(T*1.7+i*1.3)*.9,z=(T*.7+i*.37)%3<.12;for(const q of[-2.7,2.7]){if(z){el(x+q,y,2.2,.6,'#fff');continue}el(x+q,y,2.5,2.9,'#fff');el(x+q+d,y+.2,1.3,1.5,INK)}}}
 else if(k==='milk'){if(f.st==='angel'){for(const s of[-1,1]){c.beginPath();c.moveTo(s*22,0);c.quadraticCurveTo(s*56,-34+Math.sin(T*14)*8,s*50,4);c.quadraticCurveTo(s*38,16,s*22,12);fs('#fff')}}spr(c,k);c.fillStyle='#fff';c.font='900 10.5px '+FONT;c.textAlign='center';c.fillText(tr('3년 지남'),0,33.5);face(...L1,m);if(f.st==='angel'){c.beginPath();c.ellipse(0,-54,17,5,0,0,7);c.lineWidth=5;c.strokeStyle='#FFD23F';c.stroke();c.lineWidth=1.8;c.strokeStyle='#FFF6C4';c.stroke()}else for(let i=0;i<3;i++){const o=(T*.7+i/3)%1;c.globalAlpha=(1-o)*.55;el(-20+i*20+Math.sin(T*4+i)*4,-44-o*24,4+o*5,4+o*5,'#A5CC45');c.globalAlpha=1}}
 else if(k==='ice'){const s=cl(f.melt||0,0,1);c.save();c.translate(0,26);c.scale(1+s*.16,1-s*.3);c.translate(0,-26);spr(c,k);face(...L1,m);c.restore();if(run)for(const q of[-12,10]){const o=(T*1.2+q*.1+9)%1;c.globalAlpha=1-o*.6;el(q,24+o*14,3,4.5,'#8BEAB5');el(q-1,22.500+o*14,.9,1.3,'#fff');c.globalAlpha=1}}
 else if(k==='cola'){const s=cl(f.shk||0,0,1);c.translate(Math.sin(T*60)*s*3,0);c.scale(1+s*.12,1);spr(c,k);face(...L1,s>.6?'scream':m,k);if(s>.3)for(let i=0;i<4;i++){const o=(T*3+i/4)%1;c.globalAlpha=1-o*.5;el(-9+i*6,-26-o*18,3.4*s,3.4*s,'#fff',1);c.globalAlpha=1}}
 else{if(k==='tuna'&&run)c.rotate(Math.sin(T*9)*.25);spr(c,k);if(k==='gochu'){c.fillStyle='#FFE14D';c.font='900 10px '+FONT;c.textAlign='center';c.fillText(tr('매운맛'),0,21)}if(L1)face(...L1,m,k);if(k==='cheong')for(let i=0;i<2;i++){const o=(T*.6+i/2)%1;c.globalAlpha=(1-o)*.5;el(-9+i*18,-22-o*22,5+o*5,4+o*4,'#D9BE6A');c.globalAlpha=1}}
 if(env.band&&f.st==='in')hat('band',f);else if(env.hat)hat(env.hat,f);
 if(env.bag&&f.st==='run'){rr(-hw-5,-hh-9,hw*2+10,hh*2+13,5);fs('#C99A63');c.beginPath();for(let i=0;i<=8;i++)c[i?'lineTo':'moveTo'](-hw-5+(hw*2+10)*i/8,-hh-9+(i%2?-5:0));c.lineWidth=2;c.strokeStyle='#9C7342';c.stroke();for(const q of[-1,1])el(q*9,-5,4.5,5.5,OL);c.fillStyle='#fff';c.font='900 20px '+FONT;c.textAlign='center';c.fillText('?',0,hh-2)}
 if(env.frozen&&f.st==='run'){c.globalAlpha=.55;rr(-hw-7,-hh-7,hw*2+14,hh*2+18,10);fs('#BFE8FF',2.5);c.globalAlpha=.9;ln(3,-hw,-hh+8,-hw+12,-hh-3);c.globalAlpha=1}
 c.restore()}

export function cat(x,y,dir,t,tx,ty){c.save();const r=cl((t-.4)/2.6,0,1),px=x+(tx-x)*r,py=y+(ty-y)*r;pipe(23,'#4A4458',x,y+10,(x+px)/2,(y+py)/2+14*(1-r),px,py);spr(c,'paw',px,py);c.translate(x,y+Math.sin(env.T*5)*1.5);c.rotate(Math.sin(env.T*3)*.05+dir*.04);spr(c,'cat',0,0);if((env.T*.8)%2.6<.12)for(const q of[-1,1])el(q*15,-4,11.5,12.5,'#4A4458');c.restore()}
export function doorArt(w, h, sk) { // 문 무늬. 꾸미기 화면 미리보기에서도 써요.
  if (sk.id === 'pink') { for (const [a, b, s] of [[.2, .78, 1], [.72, .62, .8], [.45, .9, .7]]) { const x = w * a, y = h * b; c.beginPath(); c.moveTo(x, y + 20 * s); c.bezierCurveTo(x - 30 * s, y - 2, x - 14 * s, y - 22 * s, x, y - 10 * s); c.bezierCurveTo(x + 14 * s, y - 22 * s, x + 30 * s, y - 2, x, y + 20 * s); fs('#F04452', 2.5); } }
  else if (sk.id === 'mint') { for (let i = 0; i < 16; i++) { c.save(); c.translate(w * (.1 + (i * .37) % .8), h * (.1 + (i * .23) % .84)); c.rotate(i); rr(-9, -5, 18, 10, 3); fs('#5A3526', 2); c.restore(); } }
  else if (sk.id === 'jagae') { c.strokeStyle = '#8FE3E8'; c.lineWidth = 3; rr(w * .07, h * .05, w * .8, h * .9, 10); c.stroke(); for (let i = 0; i < 5; i++) { const x = w * (.2 + (i % 2) * .42), y = h * (.5 + i * .09); for (let j = 0; j < 6; j++) { const a = j * 1.047; el(x + Math.cos(a) * 12, y + Math.sin(a) * 12, 7, 7, ['#BFF3EE', '#E9C8F5', '#9FE0F0'][(i + j) % 3]); } el(x, y, 5, 5, '#FFE9A8'); } }
  else if (sk.id === 'cow') { for (const [a, b, s, t] of [[.15, .2, 44, 30], [.75, .14, 50, 26], [.55, .55, 60, 38], [.12, .72, 40, 34], [.82, .86, 46, 30]]) el(w * a, h * b, s, t, '#2B2530'); }
  else if (sk.id === 'space') { for (let i = 0; i < 26; i++) el(w * ((i * .317) % .92 + .04), h * ((i * .213) % .94 + .03), 1.5 + i % 3, 1.5 + i % 3, i % 4 ? '#fff' : '#FFE14D'); el(w * .3, h * .7, 26, 26, '#FF9D6B', 3); c.beginPath(); c.ellipse(w * .3, h * .7, 42, 10, -.35, 0, 7); c.lineWidth = 6; c.strokeStyle = '#FFE08A'; c.stroke(); }
  else if (sk.id === 'gold') { c.globalAlpha = .6; c.fillStyle = '#FFF3C4'; c.beginPath(); c.moveTo(w * .12, h); c.lineTo(w * .5, 0); c.lineTo(w * .66, 0); c.lineTo(w * .28, h); c.fill(); c.globalAlpha = 1; } }

// 반찬 옷
const HX={carrot:[10,-12,.8],banana:[0,0,.8],cutlet:[-8,-22,1],odeng:[4,-16,.8],tongtae:[-26,-18,.8],brocc:[0,-30,1],grape:[0,-28,.9],pa:[-34,-12,.8],gulbi:[-26,-30,.7],kimbap:[-38,-20,.75],melon:[0,-58,1.7],chicken:[0,-12,1],bean:[0,-27,1.1],kimchi:[0,-33,1.2],jeon:[0,-22,1.1],milk:[0,-40,.9],japchae:[0,-24,1],crab:[0,-20,1],cake:[0,-34,.9],pizza:[0,-20,1]};
export function hat(h,f){const[x,y,s]=HX[f.k]||[0,-f.hh+3,.9];c.save();c.translate(x,y);c.scale(s,s);spr(c,'hat_'+h);if(h==='band'){c.fillStyle='#fff';c.font='900 8.5px '+FONT;c.textAlign='center';c.fillText(tr('단결'),0,10)}c.restore()}
export function magnet(k,x,y){if(!k)k='face';c.save();c.translate(x,y);if(!spr(c,'mag_'+k))spr(c,'mag_face');const q={star:[0,2,.42,'happy'],fish:[-10,0,.4,'happy'],heart:0}[k];if(q!==0)face(...(q||[0,1,.5,'smug']));c.restore()}
export function rug(k,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);if(k==='red'){el(0,0,150,62,'#D93A45',3.5);el(0,0,122,48,'#F7D98B',0);el(0,0,112,43,'#D93A45',0);el(0,0,60,22,'#F7D98B',0)}
 else if(k==='rain'){['#F04452','#F08A3C','#FFD23F','#3FB895','#3182F6','#8C6BE0'].forEach((q,i)=>el(0,0,150-i*23,62-i*9.5,q,i?0:3.5))}
 else if(k==='cat'){for(const q of[-1,1]){c.beginPath();c.moveTo(q*120,-20);c.lineTo(q*118,-76);c.lineTo(q*46,-50);c.closePath();fs('#F6C177',3.5)}el(0,0,140,62,'#F6C177',3.5);for(const q of[-1,1]){el(q*48,-10,10,13,OL);for(const w of[0,1])ln(3,q*66,12+w*10,q*112,8+w*14)}el(0,10,9,6,'#FF8FA3',2.5);c.beginPath();c.arc(-9,18,9,.1,3);c.moveTo(18,18);c.arc(9,18,9,.1,3);c.lineWidth=3;c.stroke()}c.restore()}
export function bin(x,y,back,k){if(!['pig','frog','gold'].includes(k))k='std';c.save();c.translate(x,y);if(back){el(0,38,32,7,'rgba(50,20,20,.2)');spr(c,'binb_'+k)}else{spr(c,'bin_'+k);c.fillStyle='#fff';c.strokeStyle='rgba(50,30,50,.35)';c.lineWidth=3;c.lineJoin='round';c.font='900 13px '+FONT;c.textAlign='center';const t=L('쓰레기통','TRASH');c.strokeText(t,0,25);c.fillText(t,0,25)}c.restore()}

export function heart(x,y,s,col='#FF4D7E',l=2.2){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,9);c.bezierCurveTo(-16,-2,-8,-13,0,-5);c.bezierCurveTo(8,-13,16,-2,0,9);fs(col,l);c.restore()}
export function brawl(x,y,t){ // 만화식 싸움 먼지
 for(let i=0;i<7;i++){const a=i*.9+t*5;el(x+Math.cos(a)*24,y+Math.sin(a*1.3)*15,15+Math.sin(t*16+i)*3,13,'#F3EEE6',2.4)}el(x,y,24,17,'#F3EEE6');
 for(let i=0;i<4;i++){const a=i*1.57+t*7,r=34+Math.sin(t*12+i)*6;c.save();c.translate(x+Math.cos(a)*r,y+Math.sin(a)*r*.7);c.rotate(a);c.beginPath();for(let k=0;k<10;k++){const q=k*.628,z=k%2?4:9;c.lineTo(Math.cos(q)*z,Math.sin(q)*z)}c.closePath();fs(i%2?'#FFD23F':'#FF5A36',2);c.restore()}}
export function goldEgg(x,y,t,sq){c.save();c.translate(x,y-Math.abs(Math.sin(t*13))*12);c.rotate(Math.sin(t*13)*.16);c.scale(1+sq*.25,1-sq*.25);c.globalAlpha=.35;for(let i=0;i<8;i++){c.rotate(.785);c.beginPath();c.moveTo(0,0);c.lineTo(-9,-54);c.lineTo(9,-54);c.closePath();c.fillStyle='#FFF3A8';c.fill()}c.globalAlpha=1;
 for(const q of[-1,1]){const a=Math.sin(t*26+q)*7;pipe(5.6,'#E8A21A',q*9,26,q*9+a*.5,33,q*9+a,38);el(q*9+a+2,39.5,5,3.2,'#D9930F')}spr(c,'goldegg');face(0,5,.95,'smug');c.restore()}
