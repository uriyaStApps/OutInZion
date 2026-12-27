/* one free minute per computer, then Google sign-in. The minute adds up over visits and tabs while the page is visible. */
(()=>{
const ON=false; // switched on once Supabase accepts this address and the Google app is published
const FREE=60,URL_='https://pualpwrkztjzhgpaqudm.supabase.co',KEY='sb_publishable_TFMMqLxLWHatd3lXYrUlTQ_aO7MvaQ9',SK='sb-pualpwrkztjzhgpaqudm-auth-token';
const D=document,H=D.documentElement,BASE=new URL('.',D.currentScript.src).href,Q=new URLSearchParams(location.search).get('gate');
if(!ON&&!Q)return;
const T={
he:{h:'ממשיכים לטייל?',p:'הדקה החופשית נגמרה. נכנסים עם חשבון Google, וכל המפה פתוחה. בלי תשלום.',b:'כניסה עם Google',n:'נשמרים השם, תמונת הפרופיל וכתובת המייל מחשבון Google, לצורך הכניסה בלבד.',e:'הכניסה לא הושלמה. אפשר לנסות שוב.',w:'הכניסה של Google לא עובדת מתוך האפליקציה הזאת. צריך לפתוח את האתר ב-Chrome או ב-Safari.',o:'יציאה מהחשבון'},
en:{h:'Keep exploring?',p:'Your free minute is up. Sign in with Google and the whole map is open. No charge.',b:'Sign in with Google',n:'We keep the name, profile picture and email address from your Google account, for sign-in only.',e:'Sign-in was not completed. You can try again.',w:'Google sign-in does not work inside this app. Open the site in Chrome or Safari.',o:'Sign out'},
ru:{h:'Продолжим путь?',p:'Бесплатная минута закончилась. Войдите через Google, и вся карта будет открыта. Без оплаты.',b:'Войти через Google',n:'Мы храним имя, фото профиля и адрес почты из аккаунта Google только для входа.',e:'Вход не завершён. Попробуйте ещё раз.',w:'Вход через Google не работает внутри этого приложения. Откройте сайт в Chrome или Safari.',o:'Выйти'},
ar:{h:'نكمل الرحلة؟',p:'انتهت الدقيقة المجانية. سجّلوا الدخول بحساب Google لتبقى الخريطة كلها مفتوحة، من دون دفع.',b:'تسجيل الدخول بحساب Google',n:'نحفظ الاسم وصورة الملف الشخصي والبريد الإلكتروني من حساب Google لغرض الدخول فقط.',e:'لم يكتمل تسجيل الدخول. يمكن المحاولة مرة أخرى.',w:'تسجيل الدخول بحساب Google لا يعمل داخل هذا التطبيق. افتحوا الموقع في Chrome أو Safari.',o:'تسجيل الخروج'}
}[H.lang]||{};
/* the used seconds: kept twice, so clearing only one of them does not give a new minute */
const get=()=>{let a=0;try{a=+localStorage.getItem('oizFree')||0}catch(e){}const c=/(?:^|; )oizFree=(\d+)/.exec(D.cookie);return Math.max(a,c?+c[1]:0)};
const put=n=>{try{localStorage.setItem('oizFree',n)}catch(e){}D.cookie=`oizFree=${n}; path=${new URL(BASE).pathname}; max-age=34560000; SameSite=Lax`};
const stored=()=>{try{return!!localStorage.getItem(SK)}catch(e){return false}};
let lib,sb,dlg,timer=0,user=null;
const client=()=>lib||=new Promise((ok,no)=>{const s=D.createElement('script');s.src=BASE+'vendor/supabase.min.js';s.onload=()=>ok(sb=window.supabase.createClient(URL_,KEY));s.onerror=()=>{lib=null;s.remove();no(new Error('sign-in library'))};D.head.append(s)});
function tick(){clearInterval(timer);timer=setInterval(()=>{if(user||D.hidden)return;const n=get()+1;put(n);if(n>=FREE)show()},1000)}
const css=new Promise(r=>{const l=D.createElement('link');l.rel='stylesheet';l.href=BASE+'gate.css?v=1';l.onload=l.onerror=r;D.head.append(l)});
async function show(err){
 clearInterval(timer);if(dlg){if(err)say(T.e);return}
 dlg=D.createElement('dialog');dlg.id='gate';dlg.setAttribute('aria-labelledby','gate-h');
 const tall=matchMedia('(max-aspect-ratio:1/1)').matches,app=/FBAN|FBAV|Instagram|Line\//.test(navigator.userAgent);
 dlg.innerHTML=`<img alt="" src="${BASE}img/${tall?'open-m':'open-3840'}.webp"><div class="g-in"><p class="g-mark" lang="en" dir="ltr">Out In Zion</p><h2 id="gate-h" tabindex="-1" autofocus>${T.h}</h2><p>${T.p}</p><button type="button" class="g-btn"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.150-3.090-.380-4.550H24v9.020h12.940c-.580 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.480-1.450-.760-2.990-.760-4.590s.270-3.140.760-4.590l-7.980-6.190C.920 16.460 0 20.120 0 24c0 3.880.920 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg><span>${T.b}</span></button><p class="g-msg" role="status"></p><p class="g-note">${T.n}</p>${H.lang==="en"||D.getElementById("en")||D.querySelector('.top [lang=en]')?`<button type="button" class="g-lang" lang="${H.lang==="en"?"he":"en"}">${H.lang==="en"?"עברית":"English"}</button>`:""}</div>`;
 const lg=dlg.querySelector(".g-lang");if(lg)lg.onclick=()=>{const to=lg.lang,a=D.querySelector(`.top [lang=${to}]:not(.mark *)`);if(a){location.href=a.href;return}try{localStorage.setItem("oizLang",to)}catch(e){}const u=new URL(location);u.searchParams.delete("lang");location.href=u};
 dlg.addEventListener('cancel',e=>e.preventDefault());dlg.addEventListener('close',()=>{if(!user&&dlg)dlg.showModal()});
 dlg.querySelector('.g-btn').onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{await client();const u=new URL(location);u.hash='';u.searchParams.delete('gate');const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:u.href,queryParams:{prompt:'select_account'}}});if(error)throw error}catch(x){console.error(x);b.disabled=false;say(T.e)}};
 await css;D.body.append(dlg);D.querySelectorAll('video').forEach(v=>v.pause());dlg.showModal();if(app)say(T.w);else if(err)say(T.e)}
const say=t=>{const m=dlg&&dlg.querySelector('.g-msg');if(m)m.textContent=t};
/* coming back with the browser's Back button: the sign-in button must work again */
addEventListener('pageshow',e=>{if(e.persisted&&dlg)dlg.querySelector('.g-btn').disabled=false});
function enter(u){user=u;clearInterval(timer);if(dlg){const d=dlg;dlg=null;d.close();d.remove()}
 const bar=D.querySelector('.bar')||D.querySelector('.foot nav');if(!bar||D.getElementById('g-out'))return;const b=D.createElement('button');b.type='button';b.id='g-out';b.textContent=T.o;b.title=u.email||'';b.onclick=async()=>{await sb.auth.signOut({scope:'local'});location.reload()};bar.append(b)}
async function start(){
 const h=new URLSearchParams(location.hash.slice(1)),q=new URLSearchParams(location.search),back=h.has('access_token')||q.has('code'),bad=h.has('error')||q.has('error');
 if(back||stored()){try{await client();const{data:{session}}=await sb.auth.getSession();if(session)user=session.user}catch(e){console.error(e)}}
 if(back||bad){const u=new URL(location);u.hash='';['code','error','error_code','error_description','sb'].forEach(k=>u.searchParams.delete(k));history.replaceState(null,'',u)}
 if(user&&Q!=='now')return enter(user);
 if(Q==='now'||bad||back||get()>=FREE)show(bad||back);else tick()}
D.readyState==='loading'?addEventListener('DOMContentLoaded',start):start();
})();
