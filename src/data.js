// 반찬·단계·꾸미기 데이터. 밸런스는 여기서만 고치면 돼요.
// w/h: 차지하는 칸, hw/hh: 그림 절반 크기, sp: 도망 속도, p: 비명 높이
import { bind, L as say } from './i18n.js';
export const FOODS = {
  egg:{name:'달걀',w:1,hw:23,hh:29,sp:115,p:1.7,mood:'scared',bio:'작은 소리에도 금이 가요.',run:['깨진다! 깨져!','살려줘!','꺄아아!'],grab:['살살 잡아요!','금 가요!'],in:['휴…','흔들지 마요']},
  egg2:{name:'구운 달걀',w:1,hw:23,hh:29,sp:130,p:1.9,mood:'scream',bio:'찜질방 출신이라 목청이 커요.',run:['같이 가!','나 반숙 아니야!','으아아!'],grab:['프라이는 싫어!'],in:['여기 어두워…']},
  tofu:{name:'두부',w:1,hw:30,hh:26,sp:42,p:1.2,mood:'scared',bio:'마음도 몸도 말랑해요.',run:['저 무너져요…','천천히 가요…'],grab:['물컹…!','아앗 으깨져!'],in:['시원하다…']},
  saus:{name:'문어 소시지',w:1,hw:21,hh:30,sp:95,p:.9,mood:'smug',bio:'도시락계의 선배님이에요.',run:['잡아 보시지','난 자유야'],grab:['훗, 잡혔군','머리 만지지 마'],in:['나쁘지 않네']},
  yogurt:{name:'아기 요구르트',w:1,hw:17,hh:24,sp:88,p:2.3,mood:'baby',bio:'유산균이 아직 어려요.',run:['응애!','엄마 어디써?'],grab:['응애애!'],in:['쪽쪽…']},
  kimchi:{name:'묵은지',w:2,hw:58,hh:33,sp:58,p:.6,mood:'angry',bio:'3년을 참았어요. 이제는 못 참아요.',rule:'가만두면 폭발해서 옆 반찬까지 데리고 나가요. 부글거리면 톡 눌러 달래세요.',run:['나 묵은지야!','3년을 참았다!','비켜!'],grab:['이거 놔라!','어른한테!'],in:['좁다, 좁아!']},
  jeon:{name:'추석 전',w:2,hw:60,hh:24,sp:34,p:.5,mood:'sleepy',bio:'언제 부쳤는지 아무도 몰라요.',run:['나 추석 전이야…','벌써 설이야?'],grab:['기름 묻어…','음냐…'],in:['쿨쿨…']},
  pa:{name:'대파',w:2,hw:62,hh:17,sp:105,p:1.3,mood:'scream',bio:'장바구니에서 늘 튀어나와 있었어요.',run:['다다다다다!','파 지나간다!'],grab:['꺾인다 꺾여!'],in:['허리 좀 펴자']},
  bean:{name:'콩자반',w:2,hw:58,hh:28,sp:70,p:2,mood:'beans',bio:'서른두 개의 눈이 보고 있어요.',run:['우리는 콩자반','우르르르!'],grab:['다 같이 잡혔다!'],in:['옹기종기']},
  milk:{name:'3년 지난 우유',w:1,hw:25,hh:37,sp:62,p:1,mood:'cry',trash:1,bio:'아직 마실 수 있다고 믿어요.',rule:'냉장고에 넣으면 냄새 때문에 난리가 나요. 쓰레기통에 넣고, 매달리면 톡톡 눌러 떼어 내세요.',run:['나 아직 마실 수 있어!','버리지 마…'],grab:['한 모금만 마셔 봐!'],in:['…']},
  ice:{name:'막대 아이스크림',w:1,hw:20,hh:34,sp:78,p:1.5,mood:'scared',cold:1,melt:16,bio:'사우나를 세상에서 제일 무서워해요.',rule:'맨 위 냉동칸에만 들어가요. 바닥에 오래 두면 녹아 버려요.',run:['더워… 더워!','나 녹아!'],grab:['손 뜨거워!'],in:['살았다…']},
  mandu:{name:'냉동 만두',w:1,hw:29,hh:22,sp:60,p:1.1,mood:'sleepy',cold:1,melt:24,bio:'새해 첫날부터 얼어 있었어요.',run:['속 터져…','찜기는 안 돼'],grab:['옆구리 터져!'],in:['꽁꽁…']},
  cola:{name:'콜라',w:1,hw:18,hh:38,sp:74,p:1.4,mood:'smug',bio:'겉은 차분한데 속은 부글거려요.',rule:'빠르게 끌면 흔들려서 터져요. 살살 옮겨 주세요.',run:['흔들지 마라','나 탄산 세다'],grab:['살살… 살살!'],in:['치익…']},
  chicken:{name:'치킨 박스',w:3,hw:88,hh:32,sp:50,p:.8,mood:'smug',bio:'어제는 모두가 나를 사랑했어요.',run:['반반이요','무 많이!'],grab:['양념 묻는다?'],in:['에어프라이어 불러']},
  bread:{name:'곰팡이 식빵',w:1,hw:27,hh:27,sp:66,p:1.2,mood:'smug',trash:1,bio:'원래 쑥식빵이었다고 우겨요.',rule:'쑥식빵이 아니에요. 쓰레기통으로 보내 주세요.',run:['나 쑥식빵이야','원래 초록색이야'],grab:['유기농이라니까?'],in:['…']},
  japchae:{name:'잡채',w:2,hw:60,hh:27,sp:64,p:1.6,mood:'scream',bio:'온몸에 참기름을 발랐어요.',rule:'미끄러워서 오래 못 잡아요. 잡으면 바로 넣으세요.',run:['미끌미끌~','못 잡을걸?'],grab:['미끄덩!'],in:['후루룩…']},
  gulbi:{name:'굴비 대감',w:2,hw:60,hh:22,sp:72,p:.7,mood:'angry',bio:'영광에서 오셨어요. 족보가 있어요.',run:['에헴! 길을 비켜라','내가 누군 줄 아느냐'],grab:['무엄하다!'],in:['아랫목은 어디냐']},
  melon:{name:'수박',w:2,h:2,hw:64,hh:62,sp:26,p:.5,mood:'sleepy',bio:'냉장고가 제일 싫어하는 손님이에요.',rule:'가로 두 칸, 세로 두 칸을 차지해요. 무거워서 천천히 따라와요.',run:['나 좀 굴려 줘','쿵… 쿵…'],grab:['허리 조심해'],in:['꽉 찼다!']},
  cake:{name:'생일 케이크',w:2,hw:50,hh:36,sp:46,p:1.5,mood:'scared',bio:'주인공이 누구였는지 잊었어요.',run:['생일 축하… 살려 줘!','초가 꺼진다!'],grab:['크림 묻어요!'],in:['소원 빌었어요']},
  tuna:{name:'참치캔',w:1,hw:28,hh:20,sp:150,p:1.1,mood:'smug',bio:'태평양을 건너온 실력자예요.',run:['태평양에서 왔다','데굴데굴!'],grab:['뚜껑은 안 돼'],in:['통통하지?']},
  tteok:{name:'어제 떡볶이',w:2,hw:58,hh:26,sp:62,p:1.3,mood:'angry',bio:'국물이 굳으면서 성격도 굳었어요.',run:['맵다 매워!','순대도 왔어?'],grab:['옷에 튄다!'],in:['다시 데워 줘']},
  gochu:{name:'고추장',w:1,hw:27,hh:27,sp:70,p:.8,mood:'angry',bio:'화가 난 게 아니라 원래 빨개요.',run:['화 안 났어!','누가 찍어 먹었어!'],grab:['앗 뜨거, 아니 매워!'],in:['숙성 중…']},
  kimbap:{name:'소풍 김밥',w:2,hw:58,hh:22,sp:88,p:1.5,mood:'scream',bio:'소풍이 취소된 뒤로 불안해해요.',run:['옆구리 터져!','소풍 어디로 가?'],grab:['꽉 쥐지 마!'],in:['한 줄 완료']},
  crab:{name:'간장게장',w:2,hw:58,hh:28,sp:120,p:.9,mood:'smug',bio:'밥도둑으로 수배 중이에요.',run:['옆으로 간다','밥 내놔라'],grab:['꼬집는다!'],in:['밥은 아직이야?']},
  cheong:{name:'청국장',w:1,hw:29,hh:25,sp:54,p:.6,mood:'sleepy',bio:'냄새만큼은 누구에게도 안 져요.',run:['구수하지?','왜 다들 피해?'],grab:['코 막지 마'],in:['보글…']},
  pizza:{name:'냉동 피자',w:2,hw:56,hh:26,sp:66,p:1,mood:'smug',cold:1,melt:22,bio:'이탈리아는 가 본 적 없어요.',run:['치즈 늘어난다','오븐은 싫어'],grab:['토핑 떨어져!'],in:['꽁꽁 챠오']}
};

// 반찬 궁합. 냉장고에서 나란히 붙으면 일어나요. [반찬, 반찬, 이름, 앞 반찬 대사, 뒤 반찬 대사]
export const LOVE = [
  ['kimchi','tofu','두부김치 커플','너 없인 난 그냥 신 김치야','따뜻하게 안아 줘요…'],
  ['chicken','cola','치킨과 콜라 부부','역시 너뿐이야','톡 쏘지만 사랑해'],
  ['egg','chicken','눈물의 상봉','혹시… 엄마?','어머, 우리 아기!'],
  ['egg','egg2','달걀 형제','형, 사우나 갔었어?','너도 곧 익을 거야'],
  ['tteok','kimbap','분식집 단짝','국물에 찍어 먹어 줘','이미 빠졌어, 너한테'],
  ['jeon','japchae','명절 단짝','우리 또 만났네','내년에도 보자'],
  ['crab','gulbi','밥도둑단','밥은 훔쳤나?','세 공기 털었느니라'],
  ['saus','bean','도시락 동창','학교 다닐 때 생각나네','너 그때도 미끄러웠어'],
  ['pa','chicken','파닭 결성','내가 덮어 줄게','드디어 완전체야'],
  ['tuna','kimchi','찌개 예비부부','우리 끓어 볼래?','난 이미 끓고 있어'],
  ['yogurt','cake','달콤한 육아','케이크 이모!','아이고, 내 강아지'],
  ['mandu','pizza','냉동실 입사 동기','넌 몇 월에 들어왔어?','기억도 안 나'],
  ['cheong','tofu','구수한 사이','넌 내 냄새 괜찮아?','저 코가 없어요'],
  ['ice','melon','여름 한정 커플','올여름은 너야','나 씨 많은데 괜찮아?']
];
export const FIGHT = [
  ['kimchi','gochu','매운맛 원조 싸움','매운맛은 내가 원조야!','너 나 없으면 백김치야!'],
  ['gulbi','saus','세대 차이','요즘 것들은 쯧쯧','어르신, 오타 나셨어요'],
  ['tuna','gulbi','바다 서열 정리','캔도 없는 게!','족보도 없는 놈이!'],
  ['melon','cake','디저트 왕 결정전','과일이 진짜지!','초도 못 꽂으면서!'],
  ['jeon','pizza','원조 부침개 논쟁','넌 그냥 서양 전이야','치즈도 없으면서!'],
  ['cola','yogurt','음료수 기싸움','애는 집에 가라','응애! 트림쟁이!'],
  ['cheong','bread','냄새 대결','난 발효야!','나도 발효라니까?'],
  ['tteok','gochu','양념 도둑 사건','내 국물 돌려줘!','그거 원래 내 거거든!']
];
export const EVENTS = {
  dark:{title:'정전이 됐어요',text:'불이 꺼지면 손가락 주변만 보여요. 말풍선을 보고 찾아보세요.'},
  cat:{title:'고양이가 노려요',text:'느낌표가 뜬 반찬을 물고 가요. 고양이 얼굴을 눌러 쫓아내세요.'},
  bro:{title:'동생이 배고파요',text:'냉장고에 넣은 반찬을 몰래 꺼내 가요. 동생 얼굴을 눌러 말리세요.'},
  quake:{title:'윗집이 쿵쿵거려요',text:'흔들리기 시작하면 냉장고를 한 번 눌러 잡으세요. 안 잡으면 반찬이 튀어나와요.'},
  wind:{title:'바람이 불어요',text:'바닥에 있는 반찬이 바람 방향으로 밀려가요. 날아가는 쪽에서 기다리세요.'},
  fast:{title:'기름을 쏟았어요',text:'바닥이 미끄러워서 반찬들이 훨씬 빨라요.'},
  box:{title:'택배가 와요',text:'정리하는 중에 반찬 상자가 더 와요. 자리를 남겨 두세요.'},
  gran:{title:'할머니가 오셨어요',text:'정리하는 중에도 반찬을 더 주세요. 자리를 남겨 두세요.'}
};

// f: 처음 나오는 반찬, add: 할머니가 주는 반찬, t: 제한 시간
export const STAGES = [
  {place:'home',mood:'noon',fridge:'mini',n:'첫 번째 탈출',f:['egg','tofu','saus','egg2'],t:35},
  {place:'home',mood:'morning',fridge:'std',n:'묵은지의 분노',f:['kimchi','egg','tofu','saus','yogurt'],t:35,show:'kimchi'},
  {place:'home',mood:'sunset',fridge:'std',n:'3년 지난 우유',f:['kimchi','egg','egg2','jeon','tofu','milk'],t:42,show:'milk'},
  {place:'home',mood:'snow',fridge:'std',n:'냉동칸의 법칙',f:['ice','mandu','kimchi','pa','egg','saus'],t:42,fz:1,show:'ice'},
  {place:'home',mood:'rain',fridge:'std',n:'빈칸이 없어요',f:['kimchi','jeon','pa','bean','egg','egg2','tofu','saus','milk'],t:55},
  {place:'jachi',mood:'night',fridge:'std',n:'흔들린 콜라',f:['cola','egg','saus','jeon','tofu','kimchi'],t:45,show:'cola'},
  {place:'jachi',mood:'sunset',fridge:'std',n:'어제의 치킨',f:['chicken','egg','pa','bean','cola','tofu','kimchi'],t:52},
  {place:'jachi',mood:'night',fridge:'std',n:'자취방 정전',f:['kimchi','egg','egg2','saus','cola','jeon','bread'],t:60,dark:1,show:'bread',show2:'dark'},
  {place:'jachi',mood:'fog',fridge:'std',n:'옆집 고양이',f:['saus','chicken','egg','tofu','yogurt','pa','cola','milk'],t:58,cat:1,show2:'cat'},
  {place:'jachi',mood:'star',fridge:'std',n:'야식의 최후',f:['ice','mandu','chicken','cola','kimchi','pa','bread','milk'],t:65,fz:1,cat:1},
  {place:'gran',mood:'maple',fridge:'std',n:'미끄러운 잡채',f:['japchae','gulbi','jeon','egg','egg2','kimchi'],t:55,show:'japchae'},
  {place:'gran',mood:'morning',fridge:'std',n:'할머니의 사랑',f:['kimchi','egg','tofu','pa','gulbi'],add:['jeon','japchae'],t:65,show2:'gran'},
  {place:'gran',mood:'hot',fridge:'std',n:'수박이 왔어요',f:['melon','kimchi','jeon','egg','egg2','gulbi'],t:60,show:'melon'},
  {place:'gran',mood:'night',fridge:'std',n:'명절날 정전',f:['melon','egg','cola','tofu','saus','bread'],add:['japchae','gulbi'],t:80,dark:1},
  {place:'gran',mood:'storm',fridge:'std',n:'냉장고 대폭발',f:['ice','mandu','melon','kimchi','japchae','milk','bread'],add:['ice','mandu'],t:85,fz:1,cat:1}
];
export const SKINS = [
  {id:'blue',n:'파란 냉장고',cost:0,door:'#4F8DF7',body:'#2F6FE0',bump:'#77A9FF'},
  {id:'pink',n:'딸기우유',cost:120,door:'#FF9DB8',body:'#F2749A',bump:'#FFBACD'},
  {id:'mint',n:'민트초코',cost:200,door:'#7FDCC0',body:'#3FB895',bump:'#A5EBD5'},
  {id:'jagae',n:'할머니 자개장',cost:350,door:'#2B2530',body:'#17131B',bump:'#4A4052'},
  {id:'cow',n:'젖소',cost:260,door:'#FFFFFF',body:'#D8DEE6',bump:'#E8EDF2'},
  {id:'space',n:'은하수',cost:450,door:'#3B2A78',body:'#241A52',bump:'#5D49A8'},
  {id:'gold',n:'황금 냉장고',cost:600,door:'#FFCB3D',body:'#E5A312',bump:'#FFE08A'}
];
export const ITEMS = {
  ice:{n:'얼음 스프레이',d:'5초 동안 모두 얼려요',cost:30},
  time:{n:'엄마 찬스',d:'시간을 10초 늘려요',cost:40}
};

// 영구 강화. max까지 올릴 수 있고 가격은 cost × 단계예요.
export const UPS = {
  late:{n:'엄마 길 막히기',d:'엄마가 2초 늦게 와요',max:6,cost:60},
  push:{n:'문 닫는 힘',d:'한 번 누를 때 문이 더 닫혀요',max:5,cost:45},
  lid:{n:'김치 누름돌',d:'묵은지가 1.5초 더 참아요',max:4,cost:50},
  grip:{n:'고무장갑',d:'잡채를 오래 잡고 콜라가 덜 흔들려요',max:4,cost:50},
  pay:{n:'용돈 협상',d:'단계를 깨면 용돈을 10% 더 받아요',max:5,cost:80}
};
// 꾸미기 소품. kind마다 하나씩 골라 쓸 수 있어요.
export const DECO = {
  hat:{n:'반찬 옷장',list:[['ribbon','리본',60],['sprout','새싹',60],['party','고깔모자',90],['santa','털모자',140],['gat','갓',200],['crown','왕관',320]]},
  magnet:{n:'냉장고 자석',list:[['star','별',40],['fish','붕어빵',70],['heart','하트',70]]},
  rug:{n:'바닥 러그',list:[['red','빨간 러그',100],['rain','무지개 러그',180],['cat','고양이 러그',240]]},
  bin:{n:'쓰레기통',list:[['pig','돼지',90],['frog','개구리',130],['gold','황금',300]]}
};

/* ===== 테마 조합 ===== 장소 × 날씨 × 사건 × 냉장고로 단계가 자동으로 만들어져요. */
export const PLACES = [
  {id:'home',n:'우리 집 부엌',wall:'#FFD23F',line:'#F4BE1E',a:'#F7F1E8',b:'#F58F6C',w:'tile',f:'check',song:0},
  {id:'jachi',n:'자취방',wall:'#5B6BD6',line:'#4E5DC4',a:'#DDE3F5',b:'#8C9AE0',w:'tile',f:'check',song:1},
  {id:'gran',n:'할머니 댁',wall:'#E58B5B',line:'#D67B4B',a:'#F7D98B',b:'#EFC868',w:'wood',f:'brick',song:2},
  {id:'camp',n:'캠핑장',wall:'#8FD3F4',line:'#7CC5E8',a:'#8CCB6B',b:'#7DBD5C',w:'none',f:'dots',song:3},
  {id:'store',n:'편의점',wall:'#F4F7FA',line:'#D9E1E8',a:'#E8ECF0',b:'#D3DAE1',w:'stripe',f:'check',song:4},
  {id:'sauna',n:'찜질방',wall:'#D9894F',line:'#C5763D',a:'#F2D2A0',b:'#E8C186',w:'stone',f:'plank',song:2},
  {id:'office',n:'회사 탕비실',wall:'#B9C6D3',line:'#A6B5C4',a:'#6F7F92',b:'#65758A',w:'tile',f:'check',song:4},
  {id:'roof',n:'옥탑방',wall:'#FF9E80',line:'#F58C6D',a:'#5DB37E',b:'#54A673',w:'none',f:'plank',song:1},
  {id:'school',n:'급식실',wall:'#A5DFC4',line:'#8FCFB1',a:'#F3EBD8',b:'#E3D6B8',w:'tile',f:'plank',song:3},
  {id:'space',n:'우주정거장',wall:'#1F1B45',line:'#2D2860',a:'#8E96B8',b:'#7F88AC',w:'none',f:'metal',song:5},
  {id:'sub',n:'잠수함',wall:'#1E6F8C',line:'#185E78',a:'#C9A24B',b:'#B98F3A',w:'metal',f:'metal',song:5},
  {id:'polar',n:'남극 기지',wall:'#BFE6FA',line:'#A6D8F2',a:'#FFFFFF',b:'#DCEFFA',w:'none',f:'dots',song:3}
];
export const MOODS = {
  morning:{n:'이른 아침',tint:'255,240,180',k:.18,p:''}, noon:{n:'나른한 오후',tint:'0,0,0',k:0,p:''}, sunset:{n:'노을 진',tint:'255,90,40',k:.24,p:''}, night:{n:'한밤중',tint:'15,15,70',k:.42,p:'star'},
  rain:{n:'비 오는',tint:'40,70,120',k:.26,p:'rain'}, snow:{n:'눈 내리는',tint:'200,225,255',k:.2,p:'snow'}, cherry:{n:'벚꽃 날리는',tint:'255,170,200',k:.16,p:'cherry'}, maple:{n:'단풍 든',tint:'220,110,30',k:.16,p:'maple'},
  fog:{n:'안개 낀',tint:'235,240,245',k:.4,p:'fog'}, hot:{n:'푹푹 찌는',tint:'255,70,0',k:.16,p:'hot'}, storm:{n:'태풍 부는',tint:'30,40,70',k:.38,p:'storm'}, star:{n:'별똥별 쏟아지는',tint:'40,10,90',k:.4,p:'shoot'}
};
export const FRIDGES = {
  mini:{n:'원룸 냉장고',c:3,r:2}, std:{n:'우리 집 냉장고',c:4,r:3}, tall:{n:'홀쭉이 냉장고',c:3,r:4}, chest:{n:'김치냉장고',c:5,r:2}, wide:{n:'양문형 냉장고',c:5,r:3}, huge:{n:'업소용 냉장고',c:5,r:4}
};
// min: 16단계에서 몇 단계 더 가야 나오는지, like: 자주 나오는 반찬, ev: 방해 요소
export const SITS = [
  {n:'평범한 저녁',min:0,like:[],m:'지금 집 앞이야'},
  {n:'생일 파티 다음 날',min:0,like:['cake','chicken','cola'],m:'케이크 상자 왜 여기 있니?'},
  {n:'야식 들킬 위기',min:0,like:['chicken','cola','tteok','pizza'],m:'너 야식 먹은 거 아니지?'},
  {n:'김장한 날',min:1,like:['kimchi','gochu','cheong','pa'],kim:1,m:'김치통 몇 개 더 가져간다'},
  {n:'명절 다음 날',min:2,like:['jeon','japchae','gulbi','crab'],ev:'gran',m:'전은 다 넣어 뒀지?'},
  {n:'냉동실 청소',min:1,like:[],fz:1,m:'냉동실 정리했니?'},
  {n:'두꺼비집이 내려간 날',min:2,like:[],ev:'dark',m:'집에 불이 왜 꺼졌어?'},
  {n:'고양이 집사의 하루',min:3,like:['tuna','gulbi','saus'],ev:'cat',m:'고양이 밥 줬니?'},
  {n:'동생이 배고픈 날',min:4,like:['yogurt','saus','kimbap'],ev:'bro',m:'동생 밥 먹였어?'},
  {n:'택배 폭탄',min:5,like:['tuna','mandu'],ev:'box',m:'택배 온 거 냉장고에 넣어'},
  {n:'유통기한 대소동',min:3,like:[],trash:1,m:'오래된 건 버려라'},
  {n:'층간 소음',min:7,like:['egg','egg2','tofu'],ev:'quake',m:'윗집 또 뛰니?'},
  {n:'창문을 열어 둔 날',min:9,like:['kimbap','bread'],ev:'wind',m:'창문 닫고 나왔지?'},
  {n:'식용유를 쏟은 날',min:11,like:['jeon','tofu'],ev:'fast',m:'바닥이 왜 번들거려?'},
  {n:'소풍 가는 날',min:0,like:['kimbap','egg','cola','yogurt'],m:'도시락 다 쌌니?'},
  {n:'다이어트 첫날',min:0,like:['tofu','egg','yogurt','melon'],m:'치킨은 없는 거지?'}
];
const NEWFOOD = ['cake','tuna','tteok','gochu','kimbap','crab','cheong'];   // 16단계부터 5단계마다 하나씩
export function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const placeOpen = L => Math.min(PLACES.length, 5 + (L / 4 | 0));
const hash = n => Math.floor(rng(n * 7919 + 13)() * 1e6);
// L: 난이도(0부터), seed가 같으면 늘 같은 단계가 나와요.
export function make(L, seed, no) {
  const R = rng(seed), pick = a => a[R() * a.length | 0], boss = no % 10 === 9, po = placeOpen(L);
  let pi = hash(seed) % po; if (pi === hash(seed - 1) % po) pi = (pi + 1) % po; if (L && po > placeOpen(L - 1)) pi = po - 1;
  const mood = pick(Object.keys(MOODS)), pool = SITS.filter(s => s.min <= L), fresh = SITS.filter(s => s.min === L && s.ev), sit = fresh.length ? fresh[0] : pick(pool);
  const fr = boss && L > 3 ? 'huge' : pick(['mini', 'std', 'std', 'tall', 'chest', 'wide', ...(L > 12 ? ['wide', 'wide', 'tall', 'huge'] : [])]), { c: C, r: RW } = FRIDGES[fr];
  const fz = (sit.fz || (RW > 2 && R() < .22)) && RW > 1 ? 1 : 0, ev = {}; if (sit.ev) ev[sit.ev] = 1;
  const evs = SITS.filter(s => s.ev && s.min < L).map(s => s.ev); for (const q of [Math.min(.6, .08 + L * .012), L > 40 ? .3 : 0]) if (evs.length && R() < q) ev[pick(evs)] = 1; if (ev.gran) delete ev.box;
  const open = new Set(NEWFOOD.slice(0, 1 + (L / 5 | 0))), like = new Set(sit.like), all = Object.keys(FOODS).filter(k => !FOODS[k].trash && (!NEWFOOD.includes(k) || open.has(k)));
  // 냉장고를 먼저 채워 본 다음 그 반찬들을 꺼내 놓는 방식이라 항상 풀 수 있어요.
  const g = Array.from({ length: RW }, () => Array(C).fill(0)), used = {}, f = [], goal = Math.round(C * RW * Math.min(1, .72 + L * .008 + (boss ? .15 : 0))); let n = 0;
  for (let r = 0; r < RW; r++) for (let x = 0; x < C; x++) { if (g[r][x] || n >= goal) continue; const cold = fz && r === 0; let run = 0; while (x + run < C && !g[r][x + run]) run++;
    const cand = all.filter(k => { const q = FOODS[k]; return !!q.cold === !!cold && q.w <= run && (used[k] || 0) < (cold ? 2 : 1 + (k === 'kimchi' && sit.kim ? 1 : 0)) && (k !== 'melon' || (r + 1 < RW && L > 1)); });
    if (!cand.length) { if (cold) break; continue; } const mate = k => LOVE.some(b => (b[0] === k && used[b[1]]) || (b[1] === k && used[b[0]])), w = k => (like.has(k) ? 6 : 1) + (mate(k) ? 5 : 0); let t = R() * cand.reduce((a, k) => a + w(k), 0), k = cand[0]; for (const q of cand) if ((t -= w(q)) <= 0) { k = q; break; }
    const q = FOODS[k]; for (let a = 0; a < (q.h || 1); a++) for (let j = 0; j < q.w; j++) g[r + a][x + j] = 1; used[k] = (used[k] || 0) + 1; n += q.w * (q.h || 1); f.push(k); }
  for (let i = f.length - 1; i > 0; i--) { const j = R() * (i + 1) | 0; [f[i], f[j]] = [f[j], f[i]]; }
  const add = []; if (ev.gran || ev.box) add.push(...f.splice(-Math.min(3, Math.max(1, f.length / 4 | 0)))); while (f.length > 9) add.push(f.pop()); if (add.length && !ev.gran) ev.box = 1;
  const tr = []; if (sit.trash || R() < .4) tr.push('milk'); if (sit.trash || R() < .28) tr.push('bread'); f.push(...tr);
  const per = Math.max(3.9, 5.6 - L * .012), t = Math.round(13 + (f.length + add.length) * per + tr.length * 2 + add.length * 2 + (ev.dark ? 6 : 0) + (ev.fast ? 3 : 0));
  return { place: PLACES[pi].id, mood, fridge: fr, n: sit.n + (boss ? say(' 대청소', ': Deep Clean') : ''), m: sit.m, f, add, fz, t, boss, ...ev };
}
let cache = {};
export const resetStages = () => { cache = {}; };
export function stage(n) { if (cache[n]) return cache[n]; const s = n < STAGES.length ? { m: say('지금 집 앞이야', 'I\'m right outside'), ...STAGES[n] } : make(n - STAGES.length, n + 1000, n);
  return cache[n] = { ...s, no: n, title: `${MOODS[s.mood].n} ${PLACES.find(p => p.id === s.place).n}` }; }
export const endless = n => { const s = make(Math.max(0, n * 3 - 3), Math.random() * 1e9 | 0, 0); if (n < 3) Object.assign(s, make(0, Math.random() * 1e9 | 0, 0)); return s; };
// 이 단계에서 처음 만나는 규칙
export const rules = s => [...new Set([...s.f, ...(s.add || [])])].filter(k => FOODS[k].rule).concat(Object.keys(EVENTS).filter(k => s[k] || (k === 'gran' && s.add?.length && !s.box)));
export const isNewPlace = n => n >= STAGES.length && n > STAGES.length - 1 && (n === STAGES.length || placeOpen(n - STAGES.length) > placeOpen(n - STAGES.length - 1));
[FOODS, LOVE, FIGHT, EVENTS, STAGES, SKINS, ITEMS, UPS, DECO, PLACES, MOODS, FRIDGES, SITS].forEach(bind);
