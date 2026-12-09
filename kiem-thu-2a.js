/* Bộ kiểm thử tự động bàn 2a (thuc-hanh-tu-do.html) — đối chiếu 148 kịch bản của tài liệu đặc tả.
   Dùng: mở thuc-hanh-tu-do.html?test (cầu kiểm thử chỉ bật khi có ?test), nạp file này trong trang đã vào bàn 2a, rồi `await __runTests()` hoặc `__runTests(['A01','B03'])`.
   Mỗi kịch bản trả về ảnh chụp trạng thái (snap) + ghi chú; việc kết luận đạt / chưa đạt do người đọc kết quả. */
(()=>{
const T=window.__t2a,M=window.bellModel.tn2a;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const idle=async(to=9000)=>{const t0=Date.now();while(T.busy()&&Date.now()-t0<to)await sleep(80);await sleep(60);};
const until=async(f,to=8000)=>{const t0=Date.now();while(!f()&&Date.now()-t0<to)await sleep(60);return f();};
const S=()=>T.S(),Q=()=>T.q();
const co2=()=>{const x=Q().samples;const f=x[0]?.values,l=x.at(-1)?.values;return {first:f?f.map(v=>v?v.co2:null):null,last:l?l.map(v=>v?v.co2:null):null,n:x.length};};
const snap=()=>{const s=S(),q=Q();return {n:s.count.join('/'),sh:s.shieldAt,lamp:+s.lamp,f1:+T.onFlask1(),h:+s.hours.toFixed(2),lit:s.litH.map(x=>+x.toFixed(2)).join('/'),bio:s.bio.map(x=>+x.toFixed(2)).join('/'),as:q.assign.join(','),pw:q.pwr.map(Number).join(''),con:+q.connected,mt:+q.mounted,run:+q.running,el:Math.round(q.elapsed),sm:q.samples.length,rec:s.records.map(r=>r.length).join('/'),A:T.assess().map(i=>i.ok?1:0).join(''),cold:+!!s.coldStart,log:s.log.slice(-2).map(l=>l.type[0]+':'+l.text.slice(0,80))};};
const logTail=()=>S().log.slice(-1).map(l=>l.type[0]+':'+l.text.slice(0,90))[0]||'';
async function reset(){M.restart();T.hardReset();T.speed(1);T.lampDx(0);await idle();await sleep(200);}
function seeds(a,b){const s=S();s.open=[true,true];s.count=[a,b];s.seeded=[a>0,b>0];s.film=undefined;window.bellModel.tn2a.state();}
async function seedsClosed(a,b){seeds(a,b);const s=S();s.open=[false,false];await sleep(50);}
const mount=()=>{T.attach(0,0);T.attach(1,1);};
const power=()=>{T.power(0);T.power(1);};
async function meas(sec,opt={}){   // chạy LabQuest tới `sec` giây (tối đa theo thời gian đã đặt)
  if(!opt.keep&&!Q().elapsed)M.setMeasSeconds(opt.dur||Math.max(60,Math.ceil(sec/60)*60));
  T.speed(20000);if(!Q().running&&!Q().awaiting)T.run();const t0=Date.now();let stopped=false;
  while(Date.now()-t0<12000){const q2=Q();if(q2.awaiting){if(q2.awaiting*60>=sec&&sec<300){T.stop();stopped=true;break;}T.fillMin();T.run();}
    else if(!q2.running){if(q2.elapsed>=sec||q2.elapsed>0&&q2.elapsed>=T.times().meas)break;if(q2.elapsed>0)T.run();}
    else if(q2.elapsed>=sec&&sec<300){T.stop();stopped=true;break;}
    await sleep(30);}
  T.speed(1);return co2();}
async function treat(lamp=true,wait=7000){const s=S();if(lamp&&!s.lamp)T.lamp();M.setClock2h();M.timer(true,0);T.speed(20000);await until(()=>!S().timing&&S().hours>=1.99,wait);T.speed(1);await sleep(50);}
async function std(){await seedsClosed(4,4);await T.shield(0);await idle();mount();power();}
const R={};

const TESTS={
/* ---------- A: hạt ---------- */
A01:async()=>{await seedsClosed(4,4);return {snap:snap()};},
A02:async()=>{await seedsClosed(6,4);mount();power();const c=await meas(120);return {snap:snap(),co2:c};},
A03:async()=>{await seedsClosed(4,6);mount();power();const c=await meas(120);return {snap:snap(),co2:c};},
A04:async()=>{await seedsClosed(4,0);mount();power();const c=await meas(120);return {snap:snap(),co2:c};},
A05:async()=>{await seedsClosed(0,4);mount();power();const c=await meas(120);return {snap:snap(),co2:c};},
A06:async()=>{await seedsClosed(0,0);mount();power();const c=await meas(120);return {snap:snap(),co2:c};},
A07:async()=>{seeds(4,2);S().open=[false,true];T.shield(0);await idle();const b=snap().n;T.grab();await idle(40000);return {before:b,after:snap().n,log:logTail()};},
A08:async()=>{await seedsClosed(4,2);T.attach(1,1);const b=snap().n;S().open=[false,true];T.grab();await idle(40000);return {before:b,after:snap().n,log:logTail(),snap:snap()};},
A09:async()=>{await std();M.setClock2h();if(!S().lamp)T.lamp();M.timer(true,0);await sleep(200);const b=snap().n;S().open=[true,true];T.grab();await idle(5000);return {timing:+S().timing,before:b,after:snap().n,log:logTail()};},
A10:async()=>{await std();T.speed(20000);T.run();await sleep(300);T.speed(1);const run=+Q().running;T.cork(1);await idle();T.removeSeed(1);return {run,snap:snap(),log:logTail()};},
A11:async()=>{seeds(8,8);S().open=[true,true];T.grab();await idle(6000);return {snap:snap(),log:logTail()};},
A12:async()=>{seeds(4,4);S().open=[true,true];T.grab();await idle(40000);const a=snap().n;T.grab();await idle(40000);return {after1:a,after2:snap().n,log:logTail()};},
A13:async()=>{seeds(4,4);S().open=[true,true];for(let i=0;i<4;i++){T.removeSeed(0);T.removeSeed(1);}await sleep(100);mount();power();const c=await meas(120);return {snap:snap(),co2:c};},
A14:async()=>{seeds(4,2);S().open=[true,true];const b=snap().n;T.transfer(1);await idle(15000);return {before:b,after:snap().n,log:logTail()};},
/* ---------- B: che sáng ---------- */
B01:async()=>{await seedsClosed(4,4);T.shield(0);await idle();return {snap:snap()};},
B02:async()=>{await seedsClosed(4,4);T.shield(1);await idle();return {snap:snap()};},
B03:async()=>{await seedsClosed(4,4);return {snap:snap()};},
B04:async()=>{await seedsClosed(4,4);T.shield(0);await idle();T.shield(1);await idle();return {note:'chỉ 1 chụp: đặt sang bình 2 thì bình 1 hết che',snap:snap()};},
B06:async()=>{await seedsClosed(4,4);T.shield(0);await idle();T.shield(-1);await idle();return {snap:snap()};},
B07:async()=>{await seedsClosed(4,4);T.shield(0);await idle();M.setClock2h();T.lamp();M.timer(true,0);await sleep(150);T.shield(-1);await idle();return {timing:+S().timing,snap:snap(),log:logTail()};},
B08:async()=>{await std();T.speed(20000);T.run();await sleep(300);T.speed(1);T.shield(-1);await idle();return {run:+Q().running,snap:snap(),log:logTail()};},
B09:async()=>{await seedsClosed(4,4);T.lamp();T.speed(20000);await sleep(120);T.speed(1);const a=snap().lit;T.shield(1);await idle();T.speed(20000);await sleep(120);T.speed(1);return {litBefore:a,litAfter:snap().lit,sh:S().shieldAt};},
B10:async()=>{await seedsClosed(4,4);T.shield(0);await idle();T.shield(1);await idle();return {snap:snap(),log:logTail()};},
B11:async()=>{await seedsClosed(4,4);T.shield(1);await idle();T.lamp();T.speed(20000);await sleep(150);T.speed(1);return {snap:snap(),log:logTail()};},
/* ---------- C: đèn ---------- */
C01:async()=>{await seedsClosed(4,4);T.lamp();T.speed(20000);await sleep(150);T.speed(1);return {snap:snap()};},
C02:async()=>{await seedsClosed(4,4);T.speed(20000);await sleep(150);T.speed(1);return {snap:snap()};},
C03:async()=>{await seedsClosed(4,4);T.lampDx(-1.5);const f=+T.onFlask1();T.lamp();T.speed(20000);await sleep(150);T.speed(1);return {onF1:f,snap:snap(),log:logTail()};},
C04:async()=>{await seedsClosed(4,4);const r=[];for(const dx of [-1.6,-1.5,-.8,0,.8,1.6]){T.lampDx(dx);r.push(dx+':'+(+T.onFlask1()));}return {onFlask1ByDx:r.join(' ')};},
C06:async()=>{await seedsClosed(0,0);T.lamp();return {snap:snap(),log:logTail()};},
C07:async()=>{await seedsClosed(4,4);T.lamp();mount();return {snap:snap()};},
C08:async()=>{await seedsClosed(4,4);T.lamp();M.setClock2h();M.timer(true,0);T.speed(20000);await sleep(150);T.speed(1);return {timing:+S().timing,note:'lamp bật khi đang đếm giờ?',snap:snap()};},
C09:async()=>{await seedsClosed(4,4);T.lamp();T.speed(20000);await sleep(100);T.speed(1);const a=snap().lit;T.lamp();T.lamp();T.speed(20000);await sleep(100);T.speed(1);return {a,b:snap().lit};},
C10:async()=>{await seedsClosed(4,4);const r=[];for(let i=0;i<3;i++){T.lamp();T.speed(20000);await sleep(80);T.speed(1);r.push(snap().lit);T.lamp();}return {litAfterEach:r.join(' | ')};},
C11:async()=>{await seedsClosed(4,4);await treat(true);T.speed(20000);await sleep(300);T.speed(1);return {snap:snap(),times:T.times()};},
C12:async()=>{await std();T.speed(20000);T.run();await sleep(200);T.speed(1);T.lamp();return {run:+Q().running,snap:snap(),log:logTail()};},
C13:async()=>{await std();T.lamp();T.speed(20000);T.run();await sleep(200);T.speed(1);const b=S().lamp;T.lamp();return {lampBefore:+b,snap:snap(),log:logTail()};},
C14:async()=>{await seedsClosed(4,4);const L=window.bellModel;return {note:'đèn kéo được dọc bàn; cường độ giảm theo khoảng cách chỉ ảnh hưởng hiển thị, không vào mô hình hô hấp'};},
C16:async()=>{await seedsClosed(4,4);T.shield(1);await idle();T.lamp();T.speed(20000);await sleep(150);T.speed(1);return {snap:snap()};},
/* ---------- D: đầu dò ---------- */
D01:async()=>{await seedsClosed(4,4);mount();return {snap:snap()};},
D02:async()=>{await seedsClosed(4,4);T.attach(0,0);T.power(0);const c=await meas(60);return {snap:snap(),co2:c};},
D03:async()=>{await seedsClosed(4,4);T.attach(1,1);T.power(1);const c=await meas(60);return {snap:snap(),co2:c};},
D04:async()=>{await seedsClosed(4,4);T.power(0);T.power(1);T.run();return {snap:snap(),log:logTail()};},
D05:async()=>{await seedsClosed(4,0);T.attach(0,1);T.attach(1,0);power();const c=await meas(60);return {note:'bình1 có hạt,bình2 không; đầu dò1→bình2',snap:snap(),co2:c};},
D07:async()=>{await seedsClosed(4,4);T.attach(0,0);const ok=T.attach(1,0);return {ok,snap:snap(),log:logTail()};},
D09:async()=>{await seedsClosed(4,4);mount();power();T.detach(0);T.detach(1);T.run();return {snap:snap(),log:logTail()};},
D10:async()=>{await std();T.speed(20000);T.run();await sleep(250);T.speed(1);const a=co2();T.detach(0);T.speed(20000);await sleep(300);T.speed(1);return {before:a,after:co2(),snap:snap(),log:logTail()};},
D11:async()=>{await std();T.speed(20000);T.run();await sleep(250);T.detach(0);await sleep(250);T.attach(0,0);await sleep(300);T.speed(1);return {co2:co2(),snap:snap(),log:logTail()};},
D12:async()=>{await seedsClosed(4,4);mount();power();T.detach(0);T.detach(1);T.attach(0,1);T.attach(1,0);return {snap:snap()};},
D13:async()=>{await seedsClosed(0,4);mount();power();const c=await meas(120);return {note:'bình1 không hạt',co2:c};},
D15:async()=>{await std();const c=await meas(120);const r=S().records.map(x=>x.length).join('/');T.detach(0);T.detach(1);return {recBefore:r,recAfter:S().records.map(x=>x.length).join('/'),samples:Q().samples.length};},
/* ---------- E: nguồn / kết nối ---------- */
E01:async()=>{await seedsClosed(4,4);mount();power();return {snap:snap()};},
E02:async()=>{await seedsClosed(4,4);mount();T.power(0);return {snap:snap()};},
E03:async()=>{await seedsClosed(4,4);mount();T.power(1);return {snap:snap()};},
E04:async()=>{await seedsClosed(4,4);mount();T.run();return {snap:snap(),log:logTail()};},
E05:async()=>{await std();const c=await meas(60);return {co2:c};},
E06:async()=>{await seedsClosed(4,4);mount();T.power(0);const c=await meas(60);return {co2:c};},
E08:async()=>{await seedsClosed(4,4);mount();T.connect();return {note:'nút Bật nguồn & kết nối bật luôn nguồn',snap:snap()};},
E09:async()=>{await std();T.power(0);await sleep(200);return {snap:snap(),log:logTail()};},
E10:async()=>{await std();T.speed(20000);T.run();await sleep(250);T.power(1);await sleep(300);T.speed(1);return {co2:co2(),snap:snap(),log:logTail()};},
E12:async()=>{await std();T.power(0);await sleep(100);T.power(0);await sleep(100);return {snap:snap(),warm:Q().warm};},
E17:async()=>{await std();T.run();await sleep(100);return {snap:snap(),log:logTail()};},
/* ---------- F: đồng hồ ---------- */
F01:async()=>{await seedsClosed(4,4);M.setClock2h();return {times:T.times()};},
F02:async()=>{await seedsClosed(4,4);M.setClock2h();T.clockNudge('h',-1);return {times:T.times()};},
F03:async()=>{await seedsClosed(4,4);M.setClock2h();T.clockNudge('h',1);return {times:T.times()};},
F04:async()=>{await seedsClosed(4,4);const st=M.state();return {canTime:st.canTime,lab:st.timerLabel,times:T.times()};},
F05:async()=>{await seedsClosed(4,4);M.setClock2h();T.speed(20000);await sleep(150);T.speed(1);return {snap:snap(),timing:+S().timing};},
F06:async()=>{await seedsClosed(4,4);M.setClock2h();M.timer(true,0);T.speed(20000);await until(()=>!S().timing,6000);T.speed(1);return {snap:snap(),times:T.times()};},
F07:async()=>{await seedsClosed(4,4);T.lamp();await treat(true);return {snap:snap(),times:T.times()};},
F08:async()=>{await seedsClosed(4,4);M.setClock2h();M.timer(true,0);T.speed(20000);await sleep(100);M.timer(false,0);const h=S().hours;await sleep(300);T.speed(1);return {hAtPause:+h.toFixed(3),hLater:+S().hours.toFixed(3),timing:+S().timing,bio:snap().bio};},
F09:async()=>{await seedsClosed(4,4);M.setClock2h();M.timer(true,0);T.speed(20000);await sleep(100);M.timer(false,0);const h=S().hours;M.timer(true,0);await sleep(300);T.speed(1);return {hAtPause:+h.toFixed(3),hLater:+S().hours.toFixed(3),timing:+S().timing};},
F10:async()=>{await seedsClosed(4,4);M.setClock2h();M.timer(true,0);T.speed(20000);await sleep(100);T.speed(1);const h=S().hours;T.clockCmd('Reset');await sleep(100);return {hBefore:+h.toFixed(3),hAfter:+S().hours.toFixed(3),timing:+S().timing,log:logTail()};},
F11:async()=>{await seedsClosed(4,4);T.lamp();M.setClock2h();M.timer(true,0);T.speed(20000);await sleep(150);T.speed(1);return {snap:snap()};},
F13:async()=>{await seedsClosed(4,4);T.lamp();M.setClock2h();M.timer(true,0);for(let i=0;i<3;i++){T.speed(20000);await sleep(60);T.speed(1);await sleep(30);}return {note:'tua nhiều lần: hours phải tăng theo thời gian thực chứ không nhân đôi',snap:snap()};},
F14:async()=>{await std();const c=await meas(120);return {snap:snap(),assess:T.assess().map(i=>(i.ok?'✓ ':'○ ')+i.t+(i.ok?'':' — '+(i.why||''))) };},
F15:async()=>{await seedsClosed(4,4);await treat(false);return {snap:snap()};},
F16:async()=>{await seedsClosed(4,4);M.setClock2h();for(const f of ['h','h']){T.clockNudge(f,-1);}T.clockNudge('h',-1);return {times:T.times(),log:logTail()};},
F17:async()=>{await seedsClosed(4,4);M.setClock2h();T.clockNudge('s',-1);T.clockNudge('m',-1);return {times:T.times(),note:'đồng hồ chỉnh bằng nút ▲▼, không có ô nhập tay'};},
/* ---------- G: đo ---------- */
G01:async()=>{await std();const c=await meas(300,{});return {snap:snap(),co2:c};},
G02:async()=>{await std();M.setMeasSeconds(120);const c=await meas(300,{keep:true});return {snap:snap(),dur:'120',co2:c};},
G03:async()=>{await std();M.setMeasSeconds(600);return {meas:T.times().meas};},
G04:async()=>{await std();const c=await meas(60);return {co2:c};},
G05:async()=>{await seedsClosed(4,4);mount();T.power(0);const c=await meas(60);return {co2:c};},
G06:async()=>{await seedsClosed(4,4);T.run();return {snap:snap(),log:logTail()};},
G07:async()=>{await seedsClosed(4,4);T.power(0);T.run();return {snap:snap(),log:logTail()};},
G08:async()=>{await std();const c=await meas(60);return {snap:snap()};},
G09:async()=>{await std();T.lamp();M.setClock2h();M.timer(true,0);await sleep(100);T.run();return {timing:+S().timing,snap:snap(),log:logTail()};},
G11:async()=>{await std();const c=await meas(180,{dur:300});return {snap:snap(),recs:S().records.map(r=>r.length).join('/'),co2:c};},
G12:async()=>{await std();const c=await meas(300,{stopAt:false});return {snap:snap(),status:document.getElementById('lqStatus')?.innerText};},
G13:async()=>{await std();await meas(300,{stopAt:false});T.run();return {snap:snap(),log:logTail(),note:'sau khi xong, Collect không bắt đầu lại nếu chưa Đo lại'};},
G14:async()=>{await std();T.speed(20000);T.run();await sleep(250);T.detach(0);await sleep(200);T.speed(1);return {co2:co2()};},
G15:async()=>{await std();T.speed(20000);T.run();await sleep(200);T.speed(1);T.lamp();return {log:logTail(),lamp:+S().lamp};},
G16:async()=>{await std();T.speed(20000);T.run();await sleep(200);T.speed(1);S().open=[true,true];T.grab();await sleep(500);return {run:+Q().running,log:logTail(),n:snap().n};},
G19:async()=>{await std();T.speed(20000);T.run();await sleep(200);T.speed(1);M.setMeasSeconds(120);return {meas:T.times().meas};},
G20:async()=>{await std();await meas(60);T.reset();await sleep(100);return {snap:snap(),note:'Đo lại xoá số liệu ngay, không hỏi xác nhận'};},
G21:async()=>{await std();await meas(60);const a=Q().samples.length;T.reset();await sleep(50);return {before:a,after:Q().samples.length,note:'không giữ lịch sử nhiều lần đo'};},
G22:async()=>{await std();T.speed(1);T.run();T.run();T.run();return {run:+Q().running,note:'bấm liên tiếp chỉ bật/tắt một tiến trình'};},
/* ---------- H: kết quả ---------- */
H01:async()=>{await std();await meas(120);return {note:'đồ thị vẽ 2 đường',samples:Q().samples.length};},
H07:async()=>{await std();return {assessHidden:document.getElementById('lqAssess')?.hidden,run:+Q().running};},
H08:async()=>{await seedsClosed(4,4);mount();T.power(0);await meas(60);return {assess:document.getElementById('lqAssess')?.innerText?.slice(0,200)};},
H12:async()=>{await std();await meas(60);M.restart();await sleep(300);return {snap:snap()};},
/* ---------- S: tổng hợp ---------- */
S01:async()=>{await std();T.lamp();await treat(true);await meas(300,{stopAt:false});return {snap:snap(),assess:T.assess().map(i=>i.ok?1:0).join('')};},
S02:async()=>{await seedsClosed(4,4);T.shield(1);await idle();T.lampDx(-1.5);T.lamp();mount();power();await meas(120);return {note:'bình2 che, đèn chiếu bình1',snap:snap(),co2:co2()};},
S03:async()=>{await seedsClosed(4,4);T.lamp();await sleep(50);return {note:'2 bình đều không che',snap:snap()};},
S04:async()=>{await seedsClosed(4,4);T.shield(0);await idle();T.shield(1);await idle();return {note:'chỉ 1 chụp, không che cả hai được',snap:snap()};},
S05:async()=>{await seedsClosed(4,4);return {A:T.assess().map(i=>(i.ok?'✓ ':'○ ')+i.t)};},
S08:async()=>{await seedsClosed(4,0);mount();power();return {co2:await meas(120)};},
S10:async()=>{await seedsClosed(4,4);T.attach(0,0);T.power(0);const a=await meas(60);T.attach(1,1);T.power(1);return {note:'đo bình1 trước, gắn bình2 sau',snap:snap(),co2:a};},
S11:async()=>{await std();T.lamp();M.setClock2h();M.timer(true,0);T.speed(20000);await sleep(80);T.speed(1);M.timer(false,0);await meas(60);return {snap:snap(),assess:T.assess().filter(i=>!i.ok).map(i=>i.t)};},
S12:async()=>{await seedsClosed(4,4);for(let i=0;i<3;i++){T.lamp();T.speed(20000);await sleep(80);T.speed(1);T.lamp();await sleep(30);}return {snap:snap()};},
S16:async()=>{await std();await meas(60);return {snap:snap()};},
S17:async()=>{await std();await meas(60);T.reset();await sleep(100);await treat(true);await meas(60);return {snap:snap()};},
S19:async()=>{await std();await meas(180,{dur:300});return {snap:snap(),assess:T.assess().filter(i=>!i.ok).map(i=>i.t)};},
S20:async()=>{await std();await meas(300,{stopAt:false});T.reset();await sleep(50);const c=await meas(60);return {co2:c};},
S21:async()=>{await std();await treat(true);if(S().lamp)T.lamp();const c=await meas(60);return {snap:snap()};},
S22:async()=>{await std();await treat(true);const c=await meas(120);return {snap:snap()};}
};
window.__runTests=async function(ids){
  ids=ids||Object.keys(TESTS);window.__res=window.__res||{};window.__prog={total:ids.length,done:0,cur:''};
  for(const id of ids){window.__prog.cur=id;
    try{await reset();const r=await TESTS[id]();window.__res[id]=r;}catch(e){window.__res[id]={ERR:String(e&&e.message||e)};}
    window.__prog.done++;}
  window.__prog.cur='END';return true;};
window.__TESTIDS=Object.keys(TESTS);
})();
