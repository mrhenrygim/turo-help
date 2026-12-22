const app=document.querySelector('#app'), login='https://player.turomusic.live/player/login', chat='https://pf.kakao.com/_NFGvn/chat', manual='https://player.turomusic.live/manual', key='turo-guide-2';
const paths={
wave:'M2 10v4m5-9v14M12 2v20m5-16v12m5-8v4',
music:'M9 18V6l12-3v12M9 10l12-3M9 18a3.5 2.75 0 1 1-7 0 3.5 2.75 0 0 1 7 0ZM21 15a3.5 2.75 0 1 1-7 0 3.5 2.75 0 0 1 7 0Z',
qr:'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM14 14h3v3h-3v4m7-7v2m-3 5h3v-2',
sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
chat:'M12 3C6 3 2 6.5 2 11c0 3 2 5.4 5 6.8L6 22l5-3h1c6 0 10-3.5 10-8S18 3 12 3Z',
sticker:'M21 13V7a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h6zM13 21v-4a4 4 0 0 1 4-4h4M8 8v1m5-1v1m-6 4q2 2 4 0',
next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',pc:'M4 16V5h16v11M2 19h20M4 16h16',tv:'M2 4h20v13H2zM12 17v3m-5 0h10',box:'M3 7h18v10H3zM7 12h.1m4 0h6',beam:'M2 6h20v12H2zM6 18v2m12-2v2M5 10h4m-4 4h3m11-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
tablet:'M5 2h14v20H5zM10 18h4',copy:'M9 9h12v12H9zM5 15H3V3h12v2',
print:'M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM18 11h.1',check:'M4 12l5 5L20 6',play:'M6 4l13 8-13 8z',keys:'M13 14a6 6 0 1 1 1-5l8 0v5h-3v-2h-3v2zM7 12h.1',list:'M4 6h16M4 12h11M4 18h8m5-3 5 3-5 3z',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2.2q-2 1-2 3M12 18h.1',mail:'M2 5h20v14H2zM2 6l10 8L22 6'};
const icon=(id,c='')=>`<svg class="${c}" aria-hidden="true" viewBox="0 0 24 24" fill="${id==='chat'?'currentColor':'none'}" stroke="currentColor" stroke-width="${id==='wave'?2.7:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
const glyph=(i,c='')=>`<span class="glyph ${c}">${icon(i)}</span>`;
const url=u=>u.startsWith('https:')?`href="${u}" target="_blank" rel="noopener noreferrer"`:`href="#${u}"`;
const btn=(u,l,c='btn')=>`<a ${url(u)} class="${c}">${l}</a>`;
const card=(u,i,title,desc='',c='',kind='row')=>`<a ${url(u)} class="${kind}">${glyph(i,c)}<div><strong>${title}</strong>${desc?'<p>'+desc+'</p>':''}</div>${icon('next','tail')}</a>`;
const list=(...items)=>'<div class="list">'+items.map(x=>card(...x)).join('')+'</div>';
const steps=(...items)=>'<div class="box"><ol>'+items.map(x=>'<li><div>'+x+'</div></li>').join('')+'</ol></div>';
const tip=t=>'<p class="tip">'+t+'</p>';
const extra=(q,a)=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>';
const help=btn(chat,icon('chat')+' 카카오톡으로 문의하기','small');
const player=btn(login,icon('play')+' 이 기기에서 플레이어 열기','answer');
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const tvPhoto=n=>'https://player.turomusic.live/step-'+n+'.jpg';
function photo(key,label,area,focus,caption='틀어주세요 실제 화면'){
 const tvPic=typeof key==='number';
 const source=tvPic?tvPhoto(key):(window.guidePhotos||{})[key];
 if(!source)return '<p class="tip">'+label+'</p>';
 const [w,h,x,y,cw,ch]=area;
 const region=(r,ww,hh,xx,yy)=>'left:'+((r[0]-xx)*100/ww)+'%;top:'+((r[1]-yy)*100/hh)+'%;width:'+(r[2]*100/ww)+'%;height:'+(r[3]*100/hh)+'%';
 const crop=(xx,yy,ww,hh)=>'<span class="crop" style="padding-top:'+(hh*100/ww)+'%"><img referrerpolicy="no-referrer" src="'+source+'" alt="'+label+'" style="'+region([0,0,w,h],ww,hh,xx,yy)+'">'+(focus?'<i style="'+region(focus,ww,hh,xx,yy)+'"></i>':'')+'</span>';
 const showFull=cw<w||ch<h;
 const full=key==='welcome'?[0,180,1280,430]:key===6?[0,0,1280,350]:key===3?[0,0,1280,620]:[0,0,w,h];
 return '<figure class="photo'+(key==='auto'?' tiny':'')+'"><figcaption>'+(tvPic?'셋톱박스 사진 · 기기마다 달라요':caption)+'</figcaption>'+crop(x,y,cw,ch)+'<strong>'+label+'</strong>'+(showFull?'<details><summary>화면에서 위치 보기</summary>'+crop(...full)+'</details>':'')+'</figure>';
}
const toolbar=qr=>qr?photo('bar','파란색 ‘손님 QR’을 누르세요',[632,64,84,0,374,64],[254,10,190,44]):photo('bar','‘셔플’ 옆 기본 재생목록을 누르세요',[632,64,0,0,291,64],[112,10,141,44]);
const downloadPhoto=(mode)=>mode==='screen'?photo('display','대기화면용 이미지 · 해상도를 고르고 무료 다운로드',[446,176,0,0,446,176],[7,73,438,54]):mode==='sticker'?photo('menu','나에게 공유 아래의 흰색 신청 버튼',[433,251,0,0,433,251],[6,116,426,85]):photo('menu','메뉴판용 QR 이미지 · 첫 번째 무료 다운로드',[433,251,0,0,433,122],[5,10,427,56]);
const autoPhoto=()=>photo('auto','자동 재생이 켜진 모습이에요',[183,60,20,0,137,60],null);
const welcomePhoto=()=>photo('welcome','먼저 ‘네, 매장을 운영하고 있는 점주입니다.’에 체크하세요',[1280,720,459,286,347,113],[521,355,31,29]);
const tvButton=signup=>signup?photo('welcome','노란 버튼 바로 위의 밑줄 친 글씨를 선택하세요',[1280,720,577,392,238,96],[639,404,166,29]):photo('login','노란 버튼 바로 위의 밑줄 친 글씨를 선택하세요',[1280,720,619,462,238,96],[680,472,166,29]);
const example=toolbar;
const address=(short=false)=>`<div class="address"><span>player.turomusic.live${short?'':'<wbr>/player/login'}</span><button data-copy="${short?'https://player.turomusic.live':login}">${icon('copy')} 복사</button></div>`;
const devices={pc:['PC · 노트북','pc','크롬이나 엣지 등 브라우저를 열어주세요.','스피커를 연결하고 컴퓨터의 소리 출력 장치에서 매장 스피커를 선택하세요.'],tv:['스마트 TV','tv','리모컨의 홈 버튼을 누르고 앱 목록에서 인터넷 또는 웹 브라우저를 여세요.','TV 설정의 소리 출력에서 TV 스피커나 연결된 오디오 기기를 고르세요.'],box:['IPTV · 셋톱박스','box','셋톱박스 리모컨의 홈을 눌러 앱 목록에서 웹 브라우저를 찾으세요.','구글 플레이 스토어가 있는 셋톱박스라면 ‘브라우저’를 검색해 TV용 브라우저를 설치할 수 있어요.'],tablet:['태블릿 · 휴대폰','tablet','기기를 충전기에 연결하고 매장 스피커와 블루투스나 케이블로 연결하세요.','이 기기에서 크롬이나 사파리를 열어주세요. 카카오톡 안에서 로그인이 막히면 아래 주소를 복사해 브라우저에 붙여 넣으세요.']};
const brands={
torder:['티오더','티오더 사장님 앱','앱에서 <b>로고 및 배너 화면 변경</b> 기능을 찾아보세요. 대기 배너를 선택할 수 있는 경우에만 진행하세요.','기존 로고는 그대로 두고 배너에 이미지를 추가해 저장하세요. 본사 관리 매장이나 대기 배너가 없는 버전은 담당자에게 요청하세요.','https://www.torder.com/faq/77','티오더 사장님 앱 지원 기능'],
payhere:['페이히어','페이히어 비즈니스','<b>매장 운영 → 대기화면 이미지 → 테이블 오더</b>를 누르세요. 지점 필터가 있으면 우리 매장인지 확인하세요.','<b>+ 이미지 추가</b>에서 파일을 고르고 <b>저장</b>하세요. 바로 반영되니 오른쪽 주문하기 버튼이 QR을 가리지 않는지 확인하세요.','https://help-center.payhere.in/38803641-d648-80cd-999d-ddf134afbb92','페이히어 화면 사진 보면서 따라 하기'],
hiorder:['KT 하이오더','하이오더 점주용 관리 화면','<b>기기 설정</b>이나 <b>화면 설정</b>에서 대기화면 또는 스크린세이버 항목을 찾아보세요.','이미지 등록이 보이면 해당 지점에 파일을 올려 저장하세요. 본사가 관리하거나 항목이 없다면 설치 담당자에게 요청하세요.'],
kiwoom:['키움페이 · 키움포스','키움페이 점주용 관리 화면','<b>환경 설정</b>에서 광고 관리 또는 대기화면 항목을 찾아보세요.','이미지 추가가 가능하면 파일을 등록해 저장하세요. 전송 버튼이 있으면 대상 매장과 기기를 확인하고 전송하세요.','https://pos.kiwoompay.co.kr/page/cs_inquiry.php','키움포스 고객센터 확인'],
other:['다른 업체 또는 잘 모르겠어요','테이블오더 점주용 앱이나 관리자 사이트','<b>화면 설정 · 대기화면 · 광고 관리</b> 중 보이는 메뉴를 열고 이미지 추가를 찾으세요.','저장 후 적용이나 동기화 버튼이 있으면 매장을 확인하고 누르세요. 메뉴가 없으면 설치 업체에 요청하세요.']};
let saved='';try{saved=localStorage.getItem(key)||''}catch{}
function remember(id){saved=id;try{if(id)localStorage.setItem(key,id);else localStorage.removeItem(key)}catch{}}
const pages={};
function page(id,group,n,total,title,intro,body,back='home'){pages[id]={group,n,total,title,intro,body,back}}
const music=(id,n,title,intro,body,back)=>page(id,'매장 음악 시작하기',n,4,title,intro,body,back);
const qrpage=(id,n,title,intro,body,back)=>page(id,'손님 신청곡 QR 설치',n,3,title,intro,body,back);
music('music',1,'어떤 기기로 음악을 트시나요?','매장 스피커에 연결할 기기를 골라주세요.',list(['pc','pc','PC · 노트북'],['tv','tv','스마트 TV','TV 자체 브라우저를 쓰는 경우'],['box','box','IPTV · 셋톱박스'],['beam','beam','빔프로젝터'],['tablet','tablet','태블릿 · 휴대폰'])+btn('listen','이미 로그인했어요','answer'));
music('beam',1,'빔프로젝터에 무엇을 연결했나요?','영상을 보내는 기기에서 플레이어를 여세요.',list(['pc','pc','노트북이나 PC','HDMI로 연결하고 화면 복제를 선택하세요.'],['box','box','셋톱박스','셋톱박스 리모컨으로 앱을 여세요.'],['tv','beam','빔프로젝터만 사용해요','자체 브라우저가 있는 모델'],['tablet','tablet','태블릿이나 휴대폰','화면 미러링을 지원하는 경우'])+tip('화면만 나오고 소리가 안 들리면 연결한 기기의 소리 출력을 매장 스피커로 바꿔주세요.'),'music');
for(const [id,[name,i,s1,s2]] of Object.entries(devices)){
 const tv=id==='tv'||id==='box';
 music(id,2,name+'에서 브라우저를 여세요',tv?'리모컨과 가입한 휴대폰을 준비해주세요.':'지금 도우미를 보는 휴대폰은 옆에 두고 매장 기기에서 진행해도 돼요.',
 steps(s1,s2,'브라우저 맨 위 <b>주소창</b>에 아래 주소를 입력하세요.')+address(tv)+
 (tv?tip('첫 화면에서 ‘무료로 시작하기’를 누르세요. 회원가입 화면이 나와도 새로 가입할 필요는 없어요.'):'')+player+
 btn(tv?'tvlogin':'login',tv?'TV 로그인 방법 보기':'로그인 방법 보기')+
 (tv?btn('pc','브라우저가 없어요 · PC로 연결하기','answer')+btn(manual+'#projector-manual','셋톱박스 브라우저 설치 사진 보기','small'):extra('휴대폰에서 주소를 복사하면 PC에 뜨나요?','복사한 주소는 이 기기에 저장돼요. 매장 PC에서 직접 입력하거나 본인에게 링크를 보내 PC에서 열어주세요.')),'music')
}
music('login',3,'가입할 때 어떤 방법을 쓰셨나요?','매장에서도 휴대폰으로 가입한 계정을 그대로 사용하세요.',list(['kakao','chat','카카오로 가입했어요','','yellow'],['email','mail','이메일로 가입했어요'],['tvlogin','qr','화면에 로그인 QR을 띄우고 싶어요','TV 셋탑 버튼이 보이는 경우','mint'])+btn('listen','이미 플레이어가 열렸어요','answer')+player,'music');
music('kakao',3,'카카오로 로그인하세요','휴대폰에서 가입할 때 사용한 카카오 계정을 확인하세요.',photo('login','노란색 카카오로 로그인',[1280,720,404,459,458,110],[421,502,424,50])+steps('사장님 로그인 화면에서 <b>카카오로 로그인</b>을 누르세요.','카카오 화면에서 가입한 계정으로 로그인하고, 인증 요청이 오면 매장 기기에서 시작한 요청인지 확인하세요.','플레이어에 표시된 매장 이름을 확인하세요. 다른 매장이면 계정을 다시 확인해주세요.')+btn('listen','우리 매장이 보여요')+btn('tvlogin','키보드 없이 QR로 로그인하기','answer')+player,'login');
music('email',3,'가입한 이메일을 입력하세요','이메일로 가입한 경우에만 이 방법을 사용하세요.',photo('login','이메일 입력 후 이메일로 계속하기',[1280,720,405,263,455,170],[420,369,427,52])+steps('사장님 로그인에서 이메일을 입력하고 <b>이메일로 계속하기</b>를 누르세요.','가입할 때 정한 비밀번호를 입력한 뒤 <b>로그인</b>을 누르세요.','플레이어에 우리 매장 이름이 표시되는지 확인하세요.')+extra('비밀번호가 기억나지 않아요','비밀번호 화면에서 ‘비밀번호를 잃어버렸어요’를 누르고 가입한 이메일의 받은편지함과 스팸함을 확인하세요.')+btn('listen','우리 매장이 보여요')+btn('kakao','등록되지 않은 이메일이라고 나와요 · 카카오 확인','answer')+player,'login');
music('tvlogin',3,'휴대폰 카메라로 로그인하세요','매장 기기와 가입한 휴대폰을 함께 사용해요.',tvButton(false)+btn('ownercheck','회원가입 화면이 보여요','answer')+steps('매장 로그인 또는 가입 화면에서 <b>TV 셋탑으로 이용 중이신가요?</b>를 누르세요.','내 매장 화면에 뜬 QR을 휴대폰 카메라로 스캔하세요. 휴대폰에서 로그인을 요청하면 가입한 계정으로 로그인하세요.','계정을 확인하고 <b>이 계정으로 TV 로그인 승인하기</b>가 나오면 누르세요. 매장 기기에서 플레이어가 열리는지 확인하세요.')+tip('이 QR은 로그인용이에요. 사진을 공유하거나 손님 테이블에 붙이지 마세요.')+extra('QR이 만료됐거나 화면이 바뀌지 않아요','‘새 QR 코드 받기’를 누르고 다시 스캔하세요. 브라우저가 지원되지 않으면 노트북에서 로그인한 후 HDMI로 TV에 연결하세요.')+btn('listen','매장 플레이어가 열렸어요')+btn('login','다른 방법으로 로그인하기','answer'),'music');
music('listen',4,'매장에 음악이 들리나요?','처음에는 볼륨을 낮게 맞추고 스피커 가까이에서 확인하세요.',autoPhoto()+steps('매장 이름 입력 화면이 나오면 이름을 저장하세요. 신청곡 체험 안내는 <b>건너뛰기</b>로 넘길 수 있어요.','플레이어에서 <b>자동 재생</b>을 켜세요. 영상이 멈춰 있으면 화면의 재생 버튼을 눌러보세요.','영상과 기기 음소거를 해제하고 볼륨을 천천히 올려주세요.')+btn('heard','네, 음악이 들려요')+btn('playlist','재생할 음악이 없어요','answer')+btn('sound','영상은 나오는데 소리가 안 나요','answer'),'login');
music('playlist',4,'기본 재생목록을 설정하세요','손님 신청곡이 없을 때 재생할 음악이에요.',example(false)+photo('playlist','검색어를 적고 오른쪽 검색을 누르세요',[560,216,0,0,560,216],[448,127,92,46])+steps('플레이어에서 <b>기본 재생목록</b> 또는 <b>기본 재생목록 등록하기</b>를 누르세요.','검색어를 입력하고 <b>검색</b>을 누르거나, 유튜브 재생목록 주소를 붙여 넣고 URL을 등록하세요.','원하는 결과를 선택하고 기본 재생목록으로 설정할지 묻는 창에서 확인하세요. 재생 중이라면 다음 곡부터 바뀔 수 있어요.')+btn('listen','소리 확인하기')+btn(manual,'공식 매뉴얼에서 화면 보기','small'),'listen');
music('heard',4,'이제 손님 신청곡을 받아볼까요?','음악이 들리면 첫 단계가 끝났어요. 신청곡을 받을 때는 매장 플레이어를 켜두세요.',btn('qr','손님 신청곡 QR 준비하기')+btn('test','이미 비치했어요 · 직접 테스트하기','answer')+btn('home','나중에 이어서 할게요','small'),'listen');
qrpage('qr',1,'QR을 어디에 놓으실 건가요?','손님이 앉은 자리에서 휴대폰으로 찍기 편한 곳을 골라보세요.',list(['order','tablet','테이블오더에 올리기','대기화면이나 메뉴판에 등록','mint'],['sticker','sticker','QR 스티커 신청하기','무료 신청 대상 확인 및 배송 신청','amber'],['print','print','직접 인쇄하기','테이블이나 메뉴판에 비치'],['display','tv','TV · 매장 화면에 띄우기','대기화면용 이미지 사용'],['test','qr','이미 비치했어요','손님처럼 신청해 보기','mint'])+btn('music','먼저 매장 음악 틀기','answer'));
const getQR=()=>steps('매장 플레이어에서 <b>손님 QR</b>을 누르세요. 화면에 따라 <b>우리매장 QR 이미지</b> 또는 <b>손님자리 QR 코드</b>로 표시될 수 있어요.','<b>우리매장 손님용 QR</b> 창에서 아래 용도에 맞는 이미지를 고르세요.');
const commonQR=example(true)+getQR();
qrpage('order',2,'어떤 테이블오더를 쓰세요?','태블릿 화면의 로고나 설치 안내 문자에서 업체 이름을 찾아보세요.',list(...Object.keys(brands).map(k=>[k,k==='other'?'help':'tablet',brands[k][0],'','mint']))+btn('other-ask','설치 업체에 바로 요청하기','answer')+btn('test','이미 올렸어요 · 스캔 테스트','small'),'qr');
const tableHelp=extra('이미지가 안 올라가거나 안 바뀌어요','파일 형식과 용량을 확인하세요. 등록 한도가 찼다면 기존 광고를 지우기 전에 담당자에게 문의하세요. 다른 지점에 적용했는지, 개별 설정이 있는지 확인하고 테이블 한 곳에서 대기화면이 한 바퀴 돌 때까지 기다려보세요.')+extra('QR이 잘리거나 찍히지 않아요','원본 비율과 흰 테두리를 유지하고 주문 버튼과 겹치지 않게 위치를 옮겨주세요. 손님 자리에서 다시 찍어보고 해결 전에는 인쇄한 QR을 비치하세요.');
for(const [id,[name,where,screen,save,link,label]] of Object.entries(brands)){
 const brand=id==='other'?'테이블오더':name;
 const unknown=id==='other'?tip('업체를 모르면 태블릿 뒷면의 A/S 스티커나 포스 설치 계약서를 확인하세요. 주문 중인 앱을 종료할 필요는 없어요.'):'';
 const ref=link?btn(link,label,'small'):'';
 qrpage(id,2,'어디에 QR을 띄울까요?',brand+'에서 손님에게 보일 위치를 골라주세요.',unknown+list([id+'-screen','tablet','대기화면에 크게','주문을 시작하기 전에 보이는 화면','mint'],[id+'-menu','list','메뉴판 안에 작게','메뉴를 고를 때 보이는 안내 배너'],[id+'-ask','chat','설치 업체에 요청하기','관리자 권한이 없거나 메뉴를 찾기 어려워요','yellow'])+btn('order','다른 업체 선택하기','small'),'order');
 for(const menu of [false,true]){
 const place=menu?'메뉴판 안내 배너':'대기화면',file=menu?'메뉴판용 QR 이미지':'대기화면용 이미지';
 const spec=id==='payhere'&&!menu?tip('페이히어 권장 규격은 1280 × 800px, JPG·JPEG·PNG, 4MB 이하예요. 기본 3장까지 등록할 수 있어요.'):'';
 const caution=menu?'안내 배너를 지원하는 경우에만 진행하세요.':id==='payhere'?'저장하면 매장 화면에 바로 반영돼요.':'관리자 버전과 계약에 따라 메뉴 이름과 권한이 달라요.';
 const instructions=menu?steps('<b>'+where+'</b>에서 공지나 안내 배너를 추가할 수 있는지 확인하세요.','이미지 추가가 보이면 파일을 올리고 ‘신청곡은 QR을 찍어주세요’라고 적어 저장하세요.','상품 등록이나 가격 입력만 보이면 멈추고 담당자에게 요청하세요. 주문이 접수되는 상품을 만들 필요는 없어요.'):steps('<b>'+where+'</b>에서 우리 매장을 여세요.',screen,save);
 const ask=id+(menu?'-ask-menu':'-ask');
 const sub=id+(menu?'-menu':'-screen');
 qrpage(sub,2,brand+' '+place,caution,'<h2>먼저 손님용 QR을 받으세요</h2>'+example(true)+downloadPhoto(menu?'menu':'screen')+steps('매장 플레이어에서 <b>손님 QR → '+file+'</b>를 선택하세요.','<b>무료 다운로드</b>를 눌러 저장하세요. 다른 기기에서 등록한다면 <b>나에게 공유</b>로 원본 파일을 옮기세요.')+spec+player+'<h2>이제 테이블오더에 올리세요</h2>'+instructions+(!menu?ref:'')+btn('test','테이블 한 곳에서 QR 찍어보기')+btn(ask,'메뉴가 없어요 · 업체에 요청하기','answer')+tableHelp+btn('print','우선 종이로 인쇄하기','small'),id);
 const msg='안녕하세요. 저희 매장 '+brand+' '+place+'에 첨부한 손님 신청곡 QR을 넣고 싶습니다. 주문 버튼에 가리지 않고 스캔되도록 등록해 주실 수 있을까요? 기존 상품과 가격은 그대로 유지해 주세요. 직접 등록해야 한다면 메뉴 경로와 이미지 규격을 부탁드립니다. 비용이 생기면 적용 전에 알려주세요.';
 qrpage(ask,2,'설치 업체에 이렇게 요청하세요',place+'에 맞춘 문구예요. 복사한 다음 설치 담당자나 본사 채팅에 붙여 넣으세요.',unknown+'<div class="box">'+msg+'</div><button class="btn" data-copy="'+msg+'">'+icon('copy')+' 요청 문구 복사</button>'+steps('매장 플레이어의 <b>손님 QR → '+file+' → 무료 다운로드</b>로 이미지를 받으세요.','담당자에게 매장명을 알려주고 <b>손님용 QR 이미지</b>를 첨부하세요. 로그인 QR과 비밀번호는 보내지 마세요.')+player+(id==='kiwoom'?ref:'')+btn('test','등록됐어요 · 손님처럼 확인하기','answer')+btn('print','기다리는 동안 인쇄하기','small'),sub)
 }
}
qrpage('sticker',2,'우리 매장 QR 스티커 신청하기','신청은 매장 계정으로 로그인한 플레이어에서 진행해요.',example(true)+downloadPhoto('sticker')+steps('플레이어에서 <b>손님 QR</b> 또는 <b>우리매장 QR 이미지</b>를 누르세요.','메뉴판용 QR 이미지 아래에 <b>QR 스티커 무료 신청하기</b>가 보이면 누르세요. 무료 이벤트는 매장 전용 방수 스티커 10매예요.','신청인 이름과 연락처, 배송지 주소를 확인한 뒤 <b>무료 신청하기</b>를 누르고 완료 안내를 확인하세요.')+tip('무료 버튼이 없거나 이미 신청했다면 카카오톡으로 문의하세요. ‘QR 스티커 주문하기(50매)’는 유료 주문이에요.')+player+btn('print','배송 전 직접 인쇄하기','answer')+btn('test','스티커를 받았어요 · 테스트하기','answer'),'qr');
qrpage('print',2,'메뉴판용 QR을 인쇄하세요','먼저 한 장만 인쇄해 휴대폰으로 찍어보세요.',example(true)+downloadPhoto('menu')+steps('매장 플레이어의 <b>손님 QR</b>에서 <b>메뉴판용 QR 이미지</b>를 찾으세요.','<b>무료 다운로드</b>로 받은 이미지를 열고 인쇄하세요. QR 가장자리 흰 여백이 잘리지 않게 원본 비율을 유지하세요.','테이블 위나 메뉴판에 놓고 앉은 자리에서 그림자나 반사가 생기지 않는지 확인하세요.')+btn('test','인쇄한 QR 테스트하기')+player,'qr');
qrpage('display',2,'대기화면에 QR을 띄워보세요','이미지나 사이니지 화면을 따로 표시할 수 있는 매장에 알맞아요.',example(true)+downloadPhoto('screen')+steps('플레이어에서 <b>손님 QR</b>을 누르고 <b>대기화면용 이미지</b>를 찾으세요.','화면에 맞는 해상도를 골라 <b>무료 다운로드</b>를 누르세요.','TV 사진 보기나 사이니지 관리 화면에서 저장한 이미지를 표시하세요. 멀리서도 스캔할 수 있는지 확인하세요.')+tip('TV 한 대에서 음악을 재생하면 사진 앱을 여는 순간 재생이 멈출 수 있어요. 이 경우 음악을 계속 틀고 테이블용 QR을 인쇄하세요.')+btn('test','화면에서 QR 테스트하기')+btn('print','테이블용으로 인쇄하기','answer')+player,'qr');
qrpage('test',3,'손님처럼 한 곡 신청해보세요','실제 대기열에 곡이 들어가니 영업 준비 중에 해보세요.',steps('매장 플레이어를 켠 채 휴대폰 카메라로 <b>손님용 QR</b>을 찍으세요. 매장 이름이 맞는지 확인하세요.','곡명이나 가수를 두 글자 이상 입력하고 검색하세요. 원하는 곡의 일반 신청을 선택하세요. 유료 우선예약은 필요 없어요.','<b>신청 완료!</b>가 뜨면 매장 플레이어의 대기열을 확인하세요. 차례가 왔을 때 스피커에서 노래가 들리면 끝이에요.')+btn('done','신청곡이 재생됐어요')+btn('queue','신청곡이 나오지 않아요','answer'),'qr');
qrpage('done',3,'우리 매장도 신청곡 준비 완료!','다음 영업일에는 매장 기기에서 플레이어를 열고 소리가 나오는지 확인하면 돼요.',glyph('check','mint')+btn('home','도우미 처음으로')+player,'test');
page('sound','문제 해결',1,2,'어디에서 막히셨나요?','지금 매장 화면에 해당하는 항목을 선택하세요.',list(['silent','sound','영상은 나오는데 소리가 안 나요','','peach'],['stopped','play','영상이 멈췄어요'],['playlist','music','재생할 곡이 없어요'],['queue','qr','신청곡이 나오지 않아요','', 'mint'],['login','keys','로그인이 안 돼요']));
const fix=(id,title,items,next,label)=>page(id,'문제 해결',2,2,title,'하나씩 확인하고 해결된 항목을 체크해보세요.', '<div class="checklist">'+items.map(t=>'<label class="check"><input type="checkbox"><span>'+t+'</span></label>').join('')+'</div>'+btn(next,label)+btn('sound','다른 문제 확인하기','answer'),'sound');
fix('silent','소리가 나오는 기기를 확인하세요',['영상의 스피커 아이콘과 브라우저 탭의 음소거를 모두 해제하세요.','스피커와 앰프 전원이 켜졌는지 보고, 연결된 케이블에 맞는 입력을 선택하세요.','PC는 작업 표시줄의 소리 설정에서, TV는 설정의 소리 출력에서 매장 스피커를 고르세요. HDMI를 연결하면 출력이 TV나 빔프로젝터로 바뀔 수 있어요.','블루투스라면 손님 휴대폰 등 다른 기기에 연결되어 있지 않은지 확인하세요.','기기와 스피커 볼륨을 낮은 상태에서 조금씩 높여보세요.'],'heard','이제 소리가 들려요');
fix('stopped','재생 상태를 확인하세요',['매장 기기에서 영상의 재생 버튼을 눌러보세요. 장시간 중단 안내가 보이면 ‘재생 다시 시작’을 누르세요.','자동 재생이 켜져 있는지, 인터넷이 연결되어 있는지 확인하세요.','같은 영상에서만 오류가 나면 재생 가능한 다른 곡으로 확인하세요.','계속 멈추면 브라우저를 새로고침하세요. TV에서만 실패하면 PC에 연결해보세요.'],'listen','다시 소리 확인하기');
fix('queue','신청 접수와 재생을 확인하세요',['손님용 QR을 스캔했을 때 우리 매장 이름이 표시되는지 확인하세요. TV 로그인 화면이 열리면 QR을 바꿔주세요.','접수 일시중단 표시가 있다면 매장에서 신청을 받을 준비가 된 후 ‘접수 재개하기’를 누르세요.','신청 완료 후 매장 대기열에서 곡을 찾으세요. 먼저 들어온 곡이 있으면 차례를 기다리세요.','자동 재생을 확인하세요. ‘재생목록 재시작’은 대기 중인 신청곡을 취소할 수 있어요.'],'test','신청곡 다시 확인하기');
// 리모컨 안내. 눌러야 할 버튼과 화면에 보일 항목을 나란히 표시한다.
function remote(key,caption,head,choices,focus=0){
 const hilite=t=>key===t?'#ffdc67':'#46435e';
 const ink=t=>key===t?'#262033':'white';
 const direction=(deg)=>`<path d="M33 57l5-6 5 6Z" fill="${ink('dir')}" transform="rotate(${deg} 38 78)"/>`;
 return `<figure class="remote"><div class="pad"><svg aria-hidden="true" viewBox="0 0 76 156">
 <rect x="1" y="1" width="74" height="154" rx="22" fill="#27243f" stroke="#6a6781" stroke-width="2"/>
 <circle cx="17" cy="18" r="5" fill="#ff8f91"/>
 <rect x="29" y="8" width="39" height="22" rx="9" fill="${hilite('input')}"/><text font-size="9" x="48" y="22" fill="${ink('input')}" text-anchor="middle" font-weight="bold">입력</text>
 <circle cx="38" cy="78" r="31" fill="${hilite('dir')}"/>
 ${[0,90,180,270].map(direction).join('')}
 <circle cx="38" cy="78" r="16" fill="${key==='ok'?'#ffdc67':'#25223e'}"/><text x="38" y="82" fill="${ink('ok')}" font-size="12" font-weight="bold" text-anchor="middle">OK</text>
 <circle cx="20" cy="130" r="13" fill="${hilite('back')}"/><path d="M19 125l-5 4 5 4m-4-4h6q6 0 4 6" fill="none" stroke="${ink('back')}" stroke-width="2"/>
 <circle cx="55" cy="130" r="14" fill="${hilite('home')}"/><path d="M47 130l8-7 8 7m-14-1v7h4v-4h4v4h4v-7" fill="none" stroke="${ink('home')}" stroke-width="2"/></svg>
 <strong>${caption}</strong></div><div class="panel"><div class="tvframe"><span>${head}</span>${choices.map((l,i)=>'<div class="'+(i===focus?'selected':'')+'">'+l+'</div>').join('')}</div><small>화면 예시 · 기기마다 달라요</small></div></figure>`
}
const tv=(id,n,title,sub,body,back='tv')=>page(id,'리모컨으로 음악 틀기',n,6,title,sub,body,back);
const starter=(id,which,desc)=>tv(id,1,which+'의 홈을 눌러주세요',desc,
remote('home','집 모양 홈','홈 화면',['앱  /  Apps','최근 사용','설정'])+
btn('tvapps','홈 화면이 열렸어요')+btn('tvaddress','이미 인터넷 화면이에요','answer')+btn('tvremote','어떤 리모컨인지 모르겠어요','answer')+extra('버튼을 눌러도 반응이 없어요','TV와 셋톱박스 전원을 각각 확인하세요. 리모컨을 기기 쪽으로 향하고 홈 버튼을 짧게 한 번 누르세요. 홈 대신 메뉴 또는 집 모양이 그려져 있을 수 있어요.'),'music');
starter('tv','TV 리모컨','TV 자체 앱을 쓰려면 TV 제조사 리모컨을 사용하세요. 통신사 화면이 뜨면 셋톱박스 안내를 선택해도 돼요.');
starter('box','셋톱박스 리모컨','통신사나 셋톱박스 이름이 적힌 리모컨을 준비하세요. TV 화면에 평소 보던 방송이 나오는지 확인하세요.');
starter('beamos','빔프로젝터 리모컨','빔프로젝터 자체 앱을 이용할 때만 이 경로를 따르세요. HDMI에 다른 기기를 꽂았다면 연결된 기기에서 브라우저를 열어요.');
tv('tvremote',1,'화면에 지금 무엇이 보이나요?','기기 뒷면에 HDMI 선이 꽂혀 있다면 반대쪽에 연결된 기기를 확인하세요.',
list(['tvlanding','play','이미 틀어주세요가 보여요'],['tvaddress','tv','이미 인터넷 창을 열었어요'],['beam','beam','빔프로젝터로 보고 있어요'],['box','box','통신사 로고나 방송 채널','셋톱박스 리모컨을 사용해요.'],['tv','tv','삼성 · LG 등 TV 자체 메뉴','TV 리모컨을 사용해요.'],['beamos','beam','빔프로젝터 자체 앱 목록'],['pc','pc','컴퓨터 바탕화면','컴퓨터에서 브라우저를 여세요.'],['hdmi','help','신호 없음 · 입력 신호 확인']),'music');
music('beam',1,'빔프로젝터에 무엇을 연결했나요?','빔프로젝터에 화면을 보내는 기기에서 음악을 틀어요.',list(['hdmi','pc','노트북이나 PC','HDMI 선으로 연결하기'],['box','box','셋톱박스 · TV 스틱','셋톱박스나 스틱의 리모컨 사용'],['beamos','beam','빔프로젝터 자체 앱','홈 화면에 앱이나 스토어가 있는 경우'],['tablet','tablet','태블릿이나 휴대폰','화면 미러링을 지원하는 경우'],['tvremote','help','어떤 기기인지 모르겠어요']),'music');
tv('tvapps',2,'어떤 메뉴가 보이나요?','방향키로 밝은 테두리를 옮기고 가운데 확인(OK)을 누르세요. 앱 줄의 오른쪽 끝도 확인하세요.',
remote('dir','방향키','앱 목록',['동영상','인터넷','설정'],1)+
list(['tvopen','tv','인터넷 · 웹 브라우저','지구본 모양이나 Internet이 보여요.'],['tvstore','box','Play 스토어','구글 플레이 삼각형 아이콘이 있어요.'],['tvgoogle','list','Google TV · 앱 검색','상단에 앱 또는 검색 메뉴가 있어요.'],['tvbrand','tv','삼성 · LG TV의 앱 목록'],['tvnone','help','어느 것도 안 보여요']),'tvremote');
tv('tvbrand',2,'TV 기본 인터넷 앱을 찾아보세요','별도 셋톱박스 화면에 있다면 TV 제조사 리모컨으로 홈을 여세요.',remote('dir','방향키','TV 홈',['앱 목록','인터넷  /  Web Browser'],1)+steps('<b>삼성 TV</b>는 홈의 앱 목록 또는 Apps에서 인터넷(Internet)을 찾아보세요.','<b>LG TV</b>는 홈의 앱 목록에서 웹브라우저 또는 인터넷을 찾아보세요.','지구본 모양의 앱을 선택하고 가운데 <b>확인</b>을 누르세요.')+btn('tvaddress','인터넷 화면이 열렸어요')+btn('tvnone','인터넷 앱이 없어요','answer'),'tvapps');
tv('tvopen',2,'인터넷 앱을 실행하세요','지구본이나 인터넷 앱에 테두리가 오면 리모컨 가운데 버튼을 누르세요. LG 매직리모컨은 가운데 휠을 누르면 돼요.',remote('ok','확인','앱 목록',['웹 브라우저','동영상','사진'])+btn('tvaddress','브라우저가 열렸어요')+btn('tvnone','앱을 열 수 없어요','answer'),'tvapps');
for(const id of ['tvgoogle']){
 const google=id==='tvgoogle';
 tv(id,2,google?'앱 검색을 열어주세요':'Play 스토어를 열어주세요',google?'Google TV 홈에서 앱을 선택하고 앱 검색을 열어주세요. 검색 또는 돋보기 아이콘도 사용할 수 있어요.':'방향키로 Play 스토어를 선택하고 확인을 누르세요. 스토어 안에서 돋보기 모양을 찾으세요.',
 remote('ok','확인',google?'Google TV · 앱':'Play 스토어',['검색','추천 앱'])+steps('검색창을 열고 <b>브라우저</b>를 입력하세요. 음성 검색을 지원하면 마이크 버튼을 누르고 “브라우저”라고 말해도 돼요.','검색 결과에서 TV용 웹 브라우저를 선택하세요. 앱 이름과 제공자, 비용을 확인하세요.')+btn('tvinstall','브라우저를 찾았어요')+btn('tvnone','검색 결과나 설치 버튼이 없어요','answer')+btn(manual+'#projector-manual','공식 매뉴얼에서 설치 사진 보기','small'),'tvapps')
}
tv('tvinstall',2,'브라우저 앱을 선택하세요','선택한 앱에 ‘열기’가 이미 보이면 설치를 건너뛰세요.',photo(3,'사진에서는 왼쪽의 파란 지구본이 기본 웹 브라우저예요',[1280,720,0,0,1280,620])+steps('사진과 같은 앱이 보이면 먼저 선택하세요. 앱 제공자와 비용을 확인하고 무료 앱의 <b>설치</b>에 테두리를 맞추고 가운데 확인을 누르세요.','다운로드가 끝나면 <b>열기</b>를 선택하세요. 홈의 앱 목록에서도 찾을 수 있어요.')+btn('tvaddress','브라우저가 열렸어요')+btn('tvnone','설치가 안 돼요','answer'),'tvapps');
tv('tvnone',2,'인터넷 앱이 없는 기기도 있어요','통신사나 모델에 따라 웹 브라우저 설치가 제한될 수 있어요.',list(['tvbrand','tv','TV 자체 앱으로 전환','통신사 리모컨 대신 TV 리모컨의 홈을 눌러보세요.'],['hdmi','pc','노트북을 HDMI로 연결','TV나 빔프로젝터에 인터넷 앱이 없어도 돼요.'],['tablet','tablet','태블릿을 스피커에 직접 연결','화면 없이 음악만 틀 때'])+tip('기기 모델명과 홈 화면 사진을 카카오톡으로 보내주시면 상담에 도움이 돼요. 계정 정보와 로그인 QR은 가려주세요.'),'tvapps');
tv('hdmi',1,'노트북 화면을 TV나 빔에 띄우세요','노트북과 화면을 HDMI 케이블로 연결하고 꽂은 단자 옆 번호를 보세요.',remote('input','입력 / 소스','외부 입력 예시',['TV','HDMI 1','HDMI 2'],1)+steps('TV나 빔 리모컨의 <b>외부입력 / 입력 / SOURCE</b>를 누르세요.','케이블을 꽂은 번호와 같은 HDMI를 고르고 확인을 누르세요.','노트북에 화면 복제나 미러링을 설정하고 소리 출력은 매장 스피커로 지정하세요.')+btn('pc','노트북 화면이 보여요')+extra('신호가 없다고 나와요','노트북을 절전에서 깨우고 케이블 양쪽을 확인하세요. 화면에 표시한 HDMI 번호와 실제 단자 번호가 같은지 확인하세요.'),'beam');
tv('tvaddress',3,'화면 맨 위 주소창을 선택하세요','리모컨 위쪽 방향키를 여러 번 눌러 주소창으로 이동하세요. 테두리가 생기면 확인을 누르세요.',photo(4,'화면 위쪽의 긴 주소칸을 누르세요',[1280,720,153,83,907,330])+btn('tvtype','화면에 키보드가 떴어요')+btn('pointer','주소창으로 이동이 안 돼요','answer')+extra('주소창이 보이지 않아요','전체화면이라면 뒤로 버튼을 짧게 한 번 눌러 도구 모음을 찾아보세요. 메뉴에서 주소 입력 또는 새 탭을 선택해도 돼요.'),'tvapps');
tv('tvtype',3,'영문 주소를 입력하세요','기존 주소를 지우고 아래처럼 점 두 개를 포함해 띄어쓰기 없이 입력하세요.',address(true)+photo(5,'주소 입력 후 이동 또는 완료를 누르세요',[1280,720,262,66,890,201])+steps('키보드가 한글이면 <b>한/영</b> 또는 <b>ABC</b>로 바꾸세요.','방향키로 글자를 고르고 가운데 확인으로 한 글자씩 입력하세요. 점은 <b>기호</b> 또는 <b>123</b> 안에 있을 수 있어요.','<b>이동 / 완료 / Enter</b>를 고르고 확인을 누르세요.')+btn('tvlanding','틀어주세요 화면이 열렸어요')+btn('phone','휴대폰으로 입력하고 싶어요','answer')+extra('검색 결과만 나와요','브라우저 상단 주소창을 다시 선택하고 https://player.turomusic.live 를 입력하세요. 휴대폰의 복사 버튼만으로 TV에 자동 입력되지는 않아요.'),'tvaddress');
tv('phone',3,'휴대폰을 리모컨으로 써보세요','지원하는 Android TV 또는 Google TV와 안드로이드 휴대폰이 있을 때 사용할 수 있어요.',steps('매장 TV와 휴대폰을 같은 와이파이에 연결하세요.','휴대폰의 <b>Google TV</b> 앱에서 TV 연결 또는 리모컨을 누르고 매장 기기를 고르세요.','TV에 뜬 코드를 휴대폰에 입력해 페어링하세요. 브라우저 주소창을 선택한 뒤 휴대폰 키보드가 뜨면 아래 주소를 입력하세요.')+address(true)+tip('휴대폰 키보드가 뜨지 않는 브라우저도 있어요. 그때는 TV 화면 키보드로 입력하세요.')+btn('tvlanding','틀어주세요 화면이 열렸어요')+btn('tvtype','TV 키보드로 입력하기','answer')+btn('https://support.google.com/androidtv/answer/6122465?hl=ko','Google 리모컨 연결 안내','small'),'tvtype');
tv('tvlanding',4,'지금 보이는 화면을 골라주세요','방향키로 버튼을 고르고 리모컨 가운데 확인을 누르세요.',list(['tvwelcome','play','무료로 시작하기가 보여요'],['ownercheck','keys','회원가입 · 점주 확인 네모가 보여요'],['tvqr','qr','사장님 로그인 · 이메일 칸이 보여요'],['tvapprove','tablet','이미 로그인용 QR이 떠 있어요'],['tvplay','music','매장 플레이어가 열렸어요'],['tvtype','help','검색 결과나 오류가 나와요']),'tvtype');
tv('tvwelcome',4,'보라색 버튼을 누르세요','방향키로 아래쪽 버튼에 맞추고 가운데 확인을 누르세요.',photo('landing','무료로 시작하기',[1280,720,349,251,582,343],[409,485,461,79])+btn('ownercheck','회원가입 화면이 나왔어요')+btn('tvqr','사장님 로그인 화면이 나왔어요','answer')+btn('pointer','버튼이 선택되지 않아요','answer'),'tvlanding');
tv('ownercheck',4,'작은 네모부터 체크하세요','TV에 매장 사장님 전용 회원가입 페이지가 보일 때만 진행하세요.',welcomePhoto()+steps('화살표를 네모에 맞추고 <b>확인</b>을 한 번 누르세요. 이미 체크돼 있으면 그대로 두세요.')+btn('tvsignup','체크했어요')+btn('tvqr','체크칸 없이 이메일 입력란이 보여요','answer')+btn('pointer','네모를 누를 수 없어요','answer'),'tvwelcome');
for(const id of ['tvqr','tvsignup']){
 const signup=id==='tvsignup';
 tv(id,4,'‘TV 셋탑으로 이용 중이신가요?’를 누르세요',signup?'체크한 줄 아래, 노란 카카오 버튼 바로 위를 보세요.':'사장님 로그인 화면에서 노란 카카오 버튼의 오른쪽 위를 보세요.',tvButton(signup)+steps('밑줄 친 글씨에 커서를 놓고 리모컨 가운데 <b>확인(OK)</b>을 누르세요.')+btn('tvapprove','TV에 QR이 나왔어요')+btn('pointer','글씨를 누를 수 없어요','answer')+btn('ownercheck','점주 확인을 체크하라고 나와요','answer')+btn('login','다른 로그인 방법 보기','small'),signup?'ownercheck':'tvlanding');
}
tv('tvsearch',2,'위쪽 돋보기를 누르세요','Google Play 화면에서 위쪽 방향키로 검색을 고르고 확인을 누르세요.',photo(2,'‘검색’을 누르고 브라우저를 입력하세요',[1280,720,100,0,1080,296])+btn('tvinstall','검색 결과가 나왔어요')+btn('tvnone','검색 메뉴가 안 보여요','answer'),'tvstore');
tv('tvstore',2,'Google Play 스토어를 여세요','리모컨으로 앱 목록에서 알록달록한 삼각형을 고르고 가운데 확인을 누르세요.',photo(1,'① 앱 메뉴를 열고 ② Google Play 스토어 선택',[1280,720,105,0,1035,720])+btn('tvsearch','Google Play가 열렸어요')+btn('tvinstall','이미 브라우저를 검색했어요','answer')+btn('tvnone','스토어가 안 보여요','answer'),'tvapps');
tv('bookmark',6,'별표를 눌러 주소를 저장하세요','음악이 나오는 상태에서 브라우저 위쪽 메뉴를 여세요.',photo(6,'별표 또는 즐겨찾기 추가를 선택하세요',[1280,720,100,20,830,320])+tip('다음에는 브라우저의 즐겨찾기에서 틀어주세요를 고르세요. 기기에 따라 다시 로그인이 필요할 수 있어요.')+btn('heard','음악이 들려요 · 다음으로'),'tvplay');

tv('pointer',4,'리모컨으로 클릭이 안 되나요?','지원하는 조작 방식이 브라우저마다 달라요.',remote('back','뒤로 한 번','브라우저 메뉴 예시',['포인터 / 마우스 모드','즐겨찾기'])+steps('키보드가 화면을 가리면 <b>뒤로</b>를 짧게 한 번 눌러 닫으세요.','브라우저 메뉴에 <b>포인터 / 커서 / 마우스 모드</b>가 있으면 켜세요. 방향키로 커서를 버튼 위에 놓고 확인을 누르세요.','해당 메뉴가 없고 방향키로 선택도 안 되면 마우스를 지원하는 기기에 USB 마우스를 연결하거나 노트북을 사용하세요.')+btn('tvlanding','틀어주세요 화면으로 돌아가기')+btn('tvaddress','주소창 다시 찾기','answer')+btn('hdmi','노트북 연결하기','answer'),'tvlanding');
tv('tvapprove',5,'휴대폰으로 QR을 찍으세요','TV에 ‘TV / 셋톱박스 QR 간편 로그인’이 보이면 휴대폰 카메라를 여세요.',steps('내 매장 TV에 방금 띄운 QR을 찍고 링크를 여세요. <b>TV / 셋톱박스 QR 로그인</b> 화면인지 확인하세요.','필요하면 가입할 때 쓴 카카오, 구글 또는 이메일 계정으로 로그인하세요. 매장 계정이 맞는지 확인하세요.','<b>이 계정으로 TV 로그인 승인하기</b>가 나오면 누르세요. 완료 안내가 뜨면 TV가 전환될 때까지 기다리세요.')+tip('로그인 QR은 손님 신청용과 달라요. 내 기기에서 연 QR만 승인하고 사진을 공유하지 마세요.')+btn('tvplay','TV에 매장 플레이어가 보여요')+extra('QR이 사라졌거나 시간이 지났어요','TV에서 ‘새 QR 코드 받기’를 고르고 확인을 눌러 새 QR을 스캔하세요. 기존에 열어둔 휴대폰 로그인 창은 닫아주세요.')+btn('tvqr','TV 로그인 버튼 다시 찾기','answer'),'tvqr');
tv('tvplay',6,'매장 스피커에서 음악이 들리나요?','리모컨으로 플레이어 안의 버튼을 선택하세요.',autoPhoto()+steps('매장 이름을 확인하고 <b>자동 재생</b>이 꺼져 있다면 켜세요.','영상이 멈춰 있다면 화면의 재생 버튼에 커서를 놓고 확인을 누르세요. 기기와 스피커의 음소거를 확인하세요.','소리가 나면 브라우저 메뉴의 <b>즐겨찾기</b>에 플레이어를 저장해두세요. 다음에는 긴 주소를 다시 입력하지 않아도 돼요.')+btn('heard','네, 매장에 음악이 들려요')+btn('bookmark','다음에 쉽게 열기 · 즐겨찾기','answer')+btn('sound','영상이나 소리에 문제가 있어요','answer')+btn('playlist','기본 재생목록 설정하기','answer')+btn('pointer','리모컨으로 선택이 안 돼요','answer'),'tvapprove');

document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return;
 const targets=Array.from(document.querySelectorAll('a,button,summary,input')).filter(el=>el.getClientRects().length);
 const index=targets.indexOf(document.activeElement),delta=['ArrowDown','ArrowRight'].includes(e.key)?1:-1;
 const dest=index<0?(app.querySelector('a.row,a.choice,a.btn,summary')||targets[0]):targets[index+delta];
 if(dest){e.preventDefault();dest.focus({preventScroll:true});dest.scrollIntoView({block:'center'})}
});
function home(){
const last=own(pages,saved)?pages[saved]:null;
return `<section class="hero"><div><div class="tag">${icon('wave')}매장 시작 도우미</div><h1>사장님, 어디까지<br>하셨나요?</h1></div><img src="vinyl.svg" alt=""></section>
${last?btn(saved,icon('play')+' 이어서 보기 <span>'+last.group+' · '+last.n+'/'+last.total+'</span>'+icon('next','tail'),'resume'):''}
<div class="grid">${card('music','music','매장에서 음악 틀기','기기 연결부터 첫 곡 재생까지','','choice')}${card('qr','qr','손님 신청곡 QR 설치','테이블오더 등록부터 인쇄까지','mint','choice')}</div>
<a class="tvstart" href="#tvremote">${icon("tv")}TV · 셋톱박스 · 빔 리모컨 가이드${icon("next","tail")}</a><h2>이런 도움이 필요하세요?</h2><div class="tools">${[['sound','sound','소리가 안 나요','peach'],['sticker','sticker','무료 스티커 신청','amber'],[chat,'chat','카카오톡 문의','yellow']].map(([u,i,l,c])=>`<a ${url(u)}>${glyph(i,c)}${l}${icon('next','tail')}</a>`).join('')}</div>`}
function render(){
 const id=location.hash.slice(1),p=own(pages,id)?pages[id]:null;
 if(p){remember(id==='done'?'':id);
 app.innerHTML=`<article class="guide"><div class="line"><button class="previous" data-back="${p.back}">${icon('prev')}이전</button><a href="#home">처음으로</a></div>
 <div class="heading">${p.group}<span>${p.n} / ${p.total}</span></div>
 <div class="progress">${Array.from({length:p.total},(_,j)=>'<i class="'+(j<p.n?'on':'')+'"></i>').join('')}</div>
 <h1>${p.title}</h1><p class="intro">${p.intro}</p>${p.body}${help}</article>`;
 }else app.innerHTML=home();
 document.title=(p?p.title:'매장 시작 도우미')+' | 틀어주세요';window.scrollTo(0,0);app.focus({preventScroll:true})
}
let timer;
async function copy(data){
 const el=document.getElementById('toast');
 try{await navigator.clipboard.writeText(data);el.textContent=data.startsWith('https:')?'링크를 복사했어요.':'요청 문구를 복사했어요.'}
 catch{window.prompt('아래 내용을 길게 눌러 복사하세요.',data);return}
 clearTimeout(timer);timer=setTimeout(()=>el.textContent='',2400)
}
document.getElementById('share').onclick=()=>copy(location.origin+location.pathname+(own(pages,location.hash.slice(1))?location.hash:''));
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-back]');if(b){if(history.state&&history.state.local)history.back();else{history.replaceState(null,'','#'+b.dataset.back);render()}return}
 const c=e.target.closest('[data-copy]');if(c){copy(c.dataset.copy);return}
 const a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();
 if(location.hash!==a.hash)history.pushState({local:true},'',a.hash);render()
});
window.addEventListener('popstate',render);history.scrollRestoration='manual';render();
