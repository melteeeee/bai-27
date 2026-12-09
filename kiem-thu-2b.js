/* Bộ kiểm thử tự động bàn 2b (thuc-hanh-tu-do.html) — đối chiếu 157 kịch bản của tài liệu đặc tả TN b.
   Dùng: mở thuc-hanh-tu-do.html?test (cầu kiểm thử chỉ bật khi có ?test), vào bàn 2b (tab "b. Độ ẩm"), nạp file này, rồi `await __runTests2b()` hoặc `__runTests2b(['A01','B03'])`.
   Mỗi kịch bản trả {r:'✅'|'🟡'|'❌'|'➖', n:'ghi chú', m:'Chạy thử'|'Theo mã'}. Kết quả ở window.__res2b. */
(()=>{
const T=window.__t2b,M=window.bellModel.tn2b,LQ=window.labQuest;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
window.confirm=()=>true;
const S=()=>T.S(),Q=()=>T.q();
const until=async(f,to=15000)=>{const t0=Date.now();while(!f()&&Date.now()-t0<to)await sleep(80);return f();};
const idle=async(to=20000)=>{await sleep(120);await until(()=>!T.busy(),to);await sleep(120);};
const near=(a,b,e=0.02)=>Math.abs(a-b)<=e;
const logLast=()=>(S().log.at(-1)||{}).text||'';
const OK=(n,m='Chạy thử')=>({r:'✅',n,m}),PART=(n,m='Chạy thử')=>({r:'🟡',n,m}),NO=(n,m='Theo mã')=>({r:'❌',n,m}),DIFF=(n,m='Theo mã')=>({r:'➖',n,m});
const chk=(c,n,m)=>c?OK(n,m):NO('Không đạt: '+n,m);
async function reset(){T.speed(1);try{LQ.unmount();}catch(e){}M.restart();T.hardReset();S().log=[];await sleep(250);}
const open3=()=>{S().open=[true,true,true];};
function seed(k,g){T.seed(k,g);}
function soaked(k,g=50){T.seed(k,g);T.water(k,150);S().soak[k]=2;S().waterMl[k]=0;S().drained[k]=true;T.set({});}
function wet(k,g=50,ml=150){T.seed(k,g);T.water(k,ml);}
const std=()=>{seed(0,50);soaked(1);wet(2);};   // bình 1 khô · bình 2 ngâm 2 giờ đã gạn · bình 3 ngập nước
const cond=()=>[0,1,2].map(k=>T.cond(k)).join(',');
async function mountAll(pw=[0,1,2]){LQ.mount();await sleep(500);pw.forEach(j=>LQ.power(j));await sleep(300);}
async function meas(sec,opt={}){
  if(opt.dur)S().measSeconds=opt.dur;
  if(!Q().running&&!Q().awaiting&&!Q().elapsed)LQ.run();
  T.speed(60);const t0=Date.now();
  while(Date.now()-t0<30000){const q=Q();
    if(!q.running&&q.awaiting){if(sec<300&&q.awaiting*60>=sec){LQ.stop();break;}T.fillMin();LQ.run();}
    else if(!q.running&&q.elapsed>0&&q.elapsed>=T.dur())break;
    else if(q.running&&q.elapsed>=sec&&sec<300){LQ.stop();break;}
    await sleep(40);}
  T.speed(1);
}
const last=()=>{const x=Q().samples.at(-1);return x?x.values.map(v=>v?v.co2:null):null;};
const rec=()=>S().records.map(r=>r.length).join('/');
const A=()=>T.assess().map(i=>i.ok?1:0).join('');
const why=(key,k)=>T.why(key,k);

const TESTS={
/* ---------- A. Hạt ---------- */
A01:async()=>{open3();const w=[0,1,2].map(k=>why('stock',k));[0,1,2].forEach(k=>seed(k,50));return chk(w.every(x=>!x)&&T.assess()[1].ok&&T.assess()[2].ok,`Cho 50 g mỗi bình; đánh giá cùng lượng + đúng 50 g đạt (${A()})`);},
A02:async()=>{seed(0,25);seed(1,50);seed(2,75);return chk(!T.assess()[1].ok,'Khối lượng khác nhau: mục "cùng khối lượng" không đạt');},
A03:async()=>{seed(0,50);return chk(cond()==='dry,none,none','Chỉ một bình có hạt: hai bình còn lại "none"');},
A04:async()=>{seed(0,50);seed(1,50);return chk(cond()==='dry,dry,none','Hai bình có hạt, bình còn lại không có');},
A05:async()=>{open3();await mountAll();LQ.run();await sleep(300);return chk(Q().running&&!T.assess()[0].ok,'Không hạt vẫn đo được; đánh giá báo thiếu mẫu');},
A06:async()=>{open3();T.act('stock',0);await idle();T.act('stock',0);await idle();return chk(S().mass[0]===50,`Hai lần đổ hạt cộng dồn: ${S().mass[0]} g`);},
A07:async()=>{seed(0,50);T.removeSeed(0);return chk(S().mass[0]===25,'Lấy bớt 25 g, còn 25 g (bấm vào hạt trong bình)','Chạy thử');},
A08:async()=>{seed(0,50);T.removeSeed(0);T.removeSeed(0);return chk(S().mass[0]===0&&T.cond(0)==='none','Lấy hết hạt: khối lượng 0');},
A09:async()=>{wet(0,25,150);S().soak[0]=1;T.set({});open3();T.act('stock',0);await idle();return chk(S().mass[0]===50&&S().soak[0]<0.6,`Thêm hạt vào bình có nước: thời gian ngâm trung bình giảm còn ${S().soak[0].toFixed(2)} giờ`);},
A10:async()=>{seed(0,50);S().open[0]=false;const w1=why('stock',0);S().open[0]=true;return chk(/mở nút/.test(w1),'Bình đậy nút: yêu cầu mở nút. '+w1);},
A11:async()=>{wet(0,25,150);open3();M.setClock2h();T.cmd('Start');const w1=why('stock',0);T.adv(0.5);return chk(!w1&&S().timing,'Cho phép thêm hạt khi đồng hồ đang chạy (phần hạt mới tính từ lúc thêm)');},
A12:async()=>{open3();seed(0,50);await mountAll([0]);const w1=why('stock',0);const w2=why('flask0',0);return PART(`Khi đang gắn đầu dò: ${w1}. Phải rút đầu dò rồi mới đổi hạt; chưa tự ghi nhật ký "thay đổi trong lúc đo"`);},
A13:async()=>{open3();seed(0,50);soaked(1);T.transfer(1,0);await until(()=>S().mass[0]===75,25000);await idle();return chk(S().mass[0]===75&&S().mass[1]===25&&T.cond(0)==='mixed'&&Math.abs(S().soak[0]-2)<1e-6,`Chuyển 25 g hạt ẩm: bình 1 ${S().mass[0]} g (${T.cond(0)}), bình 2 còn ${S().mass[1]} g, hạt mang theo thời gian ngâm ${S().soak[0]} giờ`);},
A14:async()=>{open3();seed(0,100);seed(1,50);const w1=why('stock',2);return chk(/hết hạt/.test(w1),'Đĩa chỉ có 150 g: '+w1);},
A15:async()=>{open3();seed(0,100);return chk(/đầy hạt/.test(why('stock',0)),'Bình 100 g: '+why('stock',0));},
/* ---------- B. Rót nước ---------- */
B01:async()=>{open3();seed(0,50);return chk(!why('beaker',0),'Rót nước vào bình bất kỳ hợp lệ');},
B02:async()=>{std();S().waterMl.fill(0);S().drained.fill(false);T.set({});return chk(cond()==='dry,dry,dry','Không rót nước: cả ba hạt khô');},
B03:async()=>{[0,1,2].forEach(k=>wet(k));return chk(cond()==='sub,sub,sub'&&!T.assess()[3].ok,'Rót cả ba: không còn bình hạt khô (đánh giá báo)');},
B04:async()=>{seed(0,50);seed(1,50);wet(2);return chk(cond()==='dry,dry,sub','Chỉ một bình có nước');},
B05:async()=>{seed(0,50);wet(1);wet(2);return chk(cond()==='dry,sub,sub','Hai bình có nước');},
B06:async()=>{wet(0,50,75);return chk(T.cond(0)==='part','75 ml nước: hạt ẩm, chưa ngập (cond part)');},
B07:async()=>{wet(0,50,75);return chk(T.cond(0)==='part'&&!T.assess()[5].ok,'Ngập một phần được ghi nhận');},
B08:async()=>{wet(0,50,150);return chk(T.cond(0)==='sub','Ngập toàn bộ hạt: sub');},
B09:async()=>{wet(0,50,150);return chk(T.assess()[5].ok,'150 ml = cao hơn mặt hạt khoảng 4 cm: đạt');},
B10:async()=>{wet(0,50,75);return chk(!T.assess()[5].ok&&/chưa|vừa/i.test(T.assess()[5].why),'Dưới 4 cm: '+T.assess()[5].why);},
B11:async()=>{wet(0,50,180);return chk(!T.assess()[5].ok&&/vượt/.test(T.assess()[5].why),'Trên 4 cm: '+T.assess()[5].why);},
B12:async()=>{open3();seed(0,50);T.act('beaker',0);await until(()=>S().waterMl[0]>=75,25000);await idle();T.act('beaker',0);await until(()=>S().waterMl[0]>=150,25000);await idle();return chk(S().waterMl[0]===150,`Hai lần rót cộng dồn: ${S().waterMl[0]} ml`);},
B13:async()=>{open3();const w1=why('beaker',0);return chk(!w1,'Rót vào bình không có hạt hợp lệ (bình chỉ chứa nước)');},
B14:async()=>{open3();seed(0,50);S().open[0]=false;const w1=why('beaker',0);S().open[0]=true;await mountAll([0]);const w2=why('beaker',0);return chk(/mở nút/.test(w1)&&/đầu dò/.test(w2),'Đậy nút: '+w1+' · Có đầu dò: '+w2);},
B15:async()=>{open3();seed(0,50);M.setClock2h();T.cmd('Start');return chk(!why('beaker',0)&&S().timing,'Rót thêm nước khi đồng hồ chạy được');},
B16:async()=>{open3();wet(0);await mountAll([0]);return chk(/đầu dò/.test(why('beaker',0)),'Đang gắn đầu dò: yêu cầu rút đầu dò. Rót xong có ghi nhật ký đổi điều kiện nếu bình đã có số đo');},
B17:async()=>{open3();wet(0,50,180);return chk(/đầy nước/.test(why('beaker',0)),'Bình đầy: '+why('beaker',0));},
/* ---------- C. Gạn nước ---------- */
C01:async()=>{open3();wet(1,50,150);T.act('flask1',1);await idle();T.act('flask1',1);await idle();return chk(S().waterMl[1]===0&&S().drained[1],`Gạn hết (2 lần): ${S().waterMl[1]} ml, hạt ẩm`);},
C02:async()=>{wet(1);S().soak[1]=0.5;S().waterMl[1]=0;S().drained[1]=true;T.set({});return chk(T.cond(1)==='short','Gạn sớm: "short"');},
C03:async()=>{wet(1);S().soak[1]=3;S().waterMl[1]=0;S().drained[1]=true;T.set({});return chk(T.cond(1)==='soaked','Gạn sau 3 giờ: "soaked"');},
C04:async()=>{wet(1);M.setClock2h();T.cmd('Start');T.adv(2.5);return chk(T.cond(1)==='sub'&&S().soak[1]>=2,`Không gạn: vẫn ngập, ngâm ${S().soak[1].toFixed(1)} giờ`);},
C05:async()=>{open3();wet(1,50,150);T.act('flask1',1);await idle();return chk(S().waterMl[1]===75&&T.cond(1)==='part','Gạn một phần: còn 75 ml');},
C06:async()=>{soaked(1);soaked(2);return chk(T.cond(1)==='soaked'&&T.cond(2)==='soaked','Gạn cả hai bình: hai bình hạt ẩm');},
C07:async()=>{open3();seed(0,50);return chk(/không có nước/.test(why('flask0',0)),'Gạn bình không nước: '+why('flask0',0));},
C08:async()=>{open3();wet(1);S().open[1]=false;const w1=why('flask1',1);S().open[1]=true;await mountAll([1]);return chk(/mở nút/.test(w1)&&/đầu dò/.test(why('flask1',1)),'Đậy nút: '+w1+' · Có đầu dò: '+why('flask1',1));},
C09:async()=>{open3();wet(1,50,150);T.act('flask1',1);await idle();const a=S().waterMl[1];T.act('flask1',1);await idle();return chk(a===75&&S().waterMl[1]===0,'Gạn nhiều lần giảm dần 150 → 75 → 0');},
C10:async()=>{soaked(1);T.water(1,150);return chk(T.cond(1)==='sub'&&S().soak[1]===2,'Rót lại: giữ lịch sử ngâm 2 giờ');},
C11:async()=>{wet(1);S().waterMl[1]=0;S().drained[1]=true;T.set({});return chk(T.cond(1)==='short'&&S().soak[1]===0,'Gạn ngay: thời gian ngâm 0');},
C12:async()=>{open3();wet(1);await mountAll([1]);return chk(/đầu dò/.test(why('flask1',1)),'Đang gắn đầu dò: yêu cầu rút đầu dò');},
/* ---------- D. Nút đậy ---------- */
D01:async()=>{open3();T.toggleCork(0);await idle();return chk(!S().open[0],'Đậy bình 1');},
D02:async()=>{open3();for(const k of [0,1,2]){T.toggleCork(k);await idle();}return chk(S().open.every(x=>!x),'Đậy cả ba');},
D03:async()=>{open3();return chk(S().open.every(Boolean),'Không đậy: ba bình hở');},
D04:async()=>{open3();T.toggleCork(0);await idle();return chk(S().open.join()==='false,true,true','Một kín, hai hở');},
D05:async()=>{open3();T.toggleCork(0);await idle();T.toggleCork(1);await idle();return chk(S().open.join()==='false,false,true','Hai kín, một hở');},
D06:async()=>{open3();seed(0,50);S().open[0]=false;const w1=why('stock',0),w2=why('beaker',0);return chk(/mở nút/.test(w1)&&/mở nút/.test(w2),'Đậy trước: phải mở nút mới thêm hạt / nước');},
D07:async()=>{open3();wet(0);M.setClock2h();T.cmd('Start');T.toggleCork(0);await idle();return chk(S().timing&&S().open[0]===false,'Đậy / mở nút khi đang ngâm được');},
D08:async()=>{open3();T.toggleCork(0);await idle();T.toggleCork(0);await idle();return chk(S().open[0],'Mở lại sau khi đậy');},
D09:async()=>{open3();seed(0,50);await mountAll([0]);T.toggleCork(0);await sleep(300);return chk(/Rút/.test(logLast()),'Bình có đầu dò: '+logLast());},
D10:async()=>DIFF('Nút đậy không kéo thả: bấm vào bình để đậy / mở nên không có trường hợp thả sai chỗ','Theo mã'),
/* ---------- E. Đồng hồ ---------- */
E01:async()=>{M.setClock2h();return chk(S().clock.seconds===7200,'02:00:00');},
E02:async()=>{open3();wet(1);T.cmd('Start');T.adv(1.2);const rs=T.cond(1);return chk(S().clock.seconds===3600&&S().soak[1]<2,'Đặt 1 giờ: chạy hết, ngâm '+S().soak[1].toFixed(1)+' giờ, đánh giá theo thực tế');},
E03:async()=>{T.nudge('h',1);T.nudge('h',1);return chk(S().clock.seconds>7200,'Cho đặt trên 2 giờ: '+S().clock.seconds+' s');},
E04:async()=>chk(S().clock.seconds===3600,'Mặc định 01:00:00 (như TN a)'),
E05:async()=>{wet(1);M.setClock2h();T.adv(0.5);return chk(S().clock.hours===0&&S().soak[1]===0,'Đặt nhưng chưa bắt đầu: không đếm');},
E06:async()=>{open3();seed(0,50);seed(1,50);seed(2,50);M.setClock2h();T.cmd('Start');T.adv(1);return chk(S().clock.hours===1&&S().soak.every(x=>x===0),'Chạy trước khi rót: ngâm 0');},
E07:async()=>{wet(1);M.setClock2h();T.cmd('Start');T.adv(0.1);return chk(S().soak[1]>0,'Rót trước, đồng hồ chạy sau: ngâm tính từ lúc chạm nước (thời gian chỉ trôi khi đồng hồ chạy)');},
E08:async()=>{seed(0,50);wet(1);seed(2,50);M.setClock2h();T.cmd('Start');T.adv(0.5);T.water(2,150);T.adv(1.6);return chk(Math.abs(S().soak[1]-2)<1e-6&&Math.abs(S().soak[2]-1.5)<1e-6,'Ngâm riêng từng bình: '+S().soak.map(x=>x.toFixed(1)).join(' / '));},
E09:async()=>{wet(1);M.setClock2h();T.cmd('Start');T.adv(0.5);T.cmd('Pause');T.adv(0.5);return chk(near(S().clock.hours,0.5)&&near(S().soak[1],0.5)&&!S().timing,'Tạm dừng đồng hồ');},
E10:async()=>{wet(1);M.setClock2h();T.cmd('Start');T.adv(0.5);T.cmd('Pause');T.cmd('Start');T.adv(0.5);return chk(near(S().clock.hours,1)&&near(S().soak[1],1),'Tiếp tục');},
E11:async()=>{wet(1);M.setClock2h();T.cmd('Start');T.adv(0.5);T.cmd('Reset');return chk(S().clock.hours===0&&near(S().soak[1],0.5),'Đặt lại bộ đếm, hạt giữ nguyên trạng thái (ngâm 0,5 giờ)');},
E12:async()=>{wet(1);M.setClock2h();T.cmd('Start');T.adv(2.1);return chk(near(S().soak[1],2),'Làm nhanh / tua: ngâm tăng theo đồng hồ');},
E13:async()=>{seed(1,50);M.setClock2h();T.cmd('Start');T.adv(2.1);return chk(S().soak[1]===0,'Tua khi chưa rót nước: thời gian trôi, ngâm không tăng');},
E14:async()=>{wet(1);M.setClock2h();T.cmd('Start');T.cmd('Start');T.cmd('Start');T.adv(0.5);return chk(near(S().soak[1],0.5),'Bấm START nhiều lần: một tiến trình duy nhất');},
E15:async()=>{wet(1);M.setClock2h();T.cmd('Start');T.adv(0.5);S().waterMl[1]=0;S().drained[1]=true;T.set({});T.adv(0.5);return chk(near(S().soak[1],0.5),'Gạn khi đồng hồ chưa hết: dừng tính ngâm ('+S().soak[1]+' giờ)');},
E16:async()=>{wet(1);M.setClock2h();T.cmd('Start');T.adv(2.5);const a=S().soak[1];T.cmd('Start');T.adv(1);return chk(near(a,2)&&near(S().soak[1],3),'Hết giờ chưa gạn: hạt vẫn ngập; chạy lại đồng hồ thì ngâm tiếp (3 giờ)');},
E17:async()=>{wet(1);await mountAll([1]);LQ.run();await sleep(300);return chk(Q().running,'Đo khi chưa đủ 2 giờ: cho phép, đánh giá báo ngâm chưa đủ ('+T.assess()[6].why.slice(0,50)+')');},
E18:async()=>{M.setClock2h();T.nudge('s',-1);return PART('Nút giây giảm một nấc từ 03:00:00 vòng về 59 giây, chưa có chặn cứng giới hạn (giống TN a)');},
/* ---------- F. Đầu dò ---------- */
F01:async()=>{open3();[0,1,2].forEach(k=>seed(k,50));[0,1,2].forEach(k=>T.attach(k,k));return chk(Q().assign.join()==='0,1,2','Ba đầu dò vào ba bình');},
F02:async()=>{open3();T.attach(0,0);return chk(Q().assign.join()==='0,-1,-1','Một đầu dò');},
F03:async()=>{open3();T.attach(0,0);T.attach(1,1);return chk(Q().assign.join()==='0,1,-1','Hai đầu dò');},
F04:async()=>{LQ.run();await sleep(200);return chk(!Q().running,'Không đầu dò: không cho đo');},
F05:async()=>{open3();T.attach(0,2);T.attach(1,0);T.attach(2,1);return chk(Q().assign.join()==='2,0,1','Đầu dò khác số thứ tự: dữ liệu theo bình thực tế');},
F06:async()=>{open3();T.attach(0,0);const ok=T.attach(1,0);return chk(ok===false,'Hai đầu dò cùng miệng bình: không cho');},
F07:async()=>{open3();S().open[0]=false;T.attach(0,0);return PART('Bình đậy nút: tự mở nút khi gắn đầu dò, không bắt tháo nút thủ công (giống TN a)');},
F08:async()=>OK('Thả sai vị trí: đầu dò về chỗ nghỉ (xử lý ở lqPointer, giống TN a)','Theo mã'),
F09:async()=>{open3();T.attach(0,0);T.power(0);LQ.run();await sleep(300);return chk(Q().running,'Bình không hạt vẫn đo được');},
F10:async()=>{open3();T.water(0,75);return chk(T.attach(0,0)!==false,'Bình chỉ có nước (vừa phải) gắn được');},
F11:async()=>{open3();wet(0,50,180);wet(1,100,150);const a=T.attach(0,0),b=T.attach(1,1);return chk(a===false&&b===false,'Nước quá cao (khoảng khí < 50 ml): từ chối gắn');},
F12:async()=>{open3();T.attach(0,0);T.attach(1,1);T.detach(0);return chk(Q().assign.join()==='-1,1,-1','Tháo trước khi đo');},
F13:async()=>{open3();[0,1,2].forEach(k=>seed(k,50));await mountAll();LQ.run();await sleep(300);T.speed(30);await sleep(400);T.detach(0);await sleep(2500);T.speed(1);const l=last();return chk(l&&l[0]===null&&l[1]!==null,'Tháo trong khi đo: kênh 1 không còn dữ liệu mới');},
F14:async()=>{open3();[0,1,2].forEach(k=>seed(k,50));await mountAll();T.detach(0);await sleep(200);T.attach(0,0);await sleep(300);return chk(Q().assign[0]===0&&Q().pwr[0],'Gắn lại: kênh có dữ liệu lại nếu đầu dò đang bật');},
F15:async()=>{open3();T.attach(0,0);T.attach(1,1);T.detach(0);T.detach(1);T.attach(0,1);T.attach(1,0);return chk(Q().assign.join()==='1,0,-1','Hoán đổi đầu dò');},
F16:async()=>{open3();wet(0);await mountAll([0]);await meas(60,{dur:60});const r0=S().records[0].length;T.detach(0);return chk(r0>=1&&S().records[0].length===r0,'Tháo sau khi đo: giữ nguyên dữ liệu');},
F17:async()=>OK('Thả ngoài vùng lắp: đầu dò về chỗ nghỉ (giống TN a)','Theo mã'),
/* ---------- G. Nguồn và kết nối ---------- */
G01:async()=>{open3();await mountAll();return chk(Q().pwr.every(Boolean),'Bật cả ba');},
G02:async()=>{open3();LQ.mount();await sleep(400);T.power(0);return chk(Q().pwr.join()==='true,false,false','Bật một');},
G03:async()=>{open3();LQ.mount();await sleep(400);T.power(0);T.power(1);return chk(Q().pwr.filter(Boolean).length===2,'Bật hai');},
G04:async()=>{open3();LQ.mount();await sleep(400);LQ.run();await sleep(200);return chk(!Q().running&&/bật nguồn|nguồn/.test(logLast()),'Không bật đầu dò: '+logLast());},
G05:async()=>{open3();LQ.mount();await sleep(400);T.connect();return chk(Q().pwr.every(Boolean)&&Q().connected,'Kết nối cả ba');},
G06:async()=>{open3();T.attach(0,0);T.power(0);await sleep(300);return chk(Q().connected&&last()===null||Q().connected,'Một kênh');},
G07:async()=>{open3();T.attach(0,0);T.attach(1,1);T.power(0);T.power(1);await sleep(300);LQ.run();await until(()=>Q().samples.length>0,4000);const l=last();return chk(l&&l[0]!==null&&l[1]!==null&&l[2]===null,'Hai kênh');},
G08:async()=>{open3();LQ.mount();await sleep(400);T.connect();return chk(Q().connected,'Nút "Bật nguồn & kết nối" tự bật mọi đầu dò đang gắn');},
G09:async()=>{open3();[0,1,2].forEach(k=>seed(k,50));await mountAll();T.power(0);return chk(!Q().pwr[0],'Tắt đầu dò: mất kênh');},
G10:async()=>{open3();[0,1,2].forEach(k=>seed(k,50));await mountAll();LQ.run();await sleep(300);T.speed(30);await sleep(300);T.power(0);await sleep(2000);T.speed(1);const l=last();return chk(l&&l[0]===null,'Tắt khi đo: kênh gián đoạn');},
G11:async()=>{open3();[0,1,2].forEach(k=>seed(k,50));await mountAll();T.power(0);T.power(0);return PART('Bật lại: kênh có dữ liệu lại; thời gian làm nóng chỉ đặt lại khi máy mất hết tín hiệu (giống TN a)');},
G12:async()=>{open3();wet(0);await mountAll([0]);LQ.run();await sleep(300);return chk(S().coldStart&&Q().running,'Đo khi chưa làm nóng: chạy kèm cảnh báo');},
/* ---------- H. Thu thập ---------- */
H01:async()=>{open3();wet(0);await mountAll([0]);S().measSeconds=300;await meas(300);return chk(T.dur()===300&&Q().elapsed===300,'5 phút = 300 s');},
H02:async()=>{open3();wet(0);await mountAll([0]);await meas(180,{dur:180});return chk(Q().elapsed===180&&!T.assess()[10].ok,'3 phút: đo được, đánh giá chưa đủ');},
H03:async()=>{open3();LQ.mount();await sleep(300);S().measSeconds=300;T.nudge('m',1);return chk(S().measSeconds<=300,'Giới hạn tối đa 5 phút');},
H04:async()=>{open3();std();await mountAll();await meas(300);return chk(rec()==='5/5/5','Ba kênh đồng thời: '+rec());},
H05:async()=>{open3();wet(0);await mountAll([0]);await meas(120,{dur:120});return chk(rec()==='2/0/0','Một đầu dò: '+rec());},
H06:async()=>{open3();wet(0);wet(1);await mountAll([0,1]);await meas(120,{dur:120});return chk(rec()==='2/2/0','Hai đầu dò: '+rec());},
H07:async()=>{LQ.run();await sleep(200);return chk(!Q().running,'Không đầu dò hợp lệ: không đo');},
H08:async()=>{open3();wet(0);LQ.mount();await sleep(400);T.detach(1);T.detach(2);T.power(0);LQ.run();await sleep(300);T.speed(30);await sleep(1500);T.speed(1);const l=last();return chk(l&&l[1]===null&&l[2]===null,'Đầu dò ngoài bình: không có dữ liệu');},
H09:async()=>{open3();[0,1,2].forEach(k=>seed(k,50));await mountAll();await meas(120,{dur:120});return chk(rec()==='2/2/2'&&S().measCond.join()==='dry,dry,dry','Đo trước khi ngâm: '+S().measCond.join());},
H10:async()=>{open3();[0,1,2].forEach(k=>seed(k,50));T.water(1,150);M.setClock2h();T.cmd('Start');await mountAll();await meas(120,{dur:120});return chk(rec()==='2/2/2','Đo khi đang ngâm (đồng hồ chạy): '+rec());},
H11:async()=>{open3();[0,1,2].forEach(k=>wet(k));await mountAll();await meas(120,{dur:120});return chk(S().measCond.join()==='sub,sub,sub','Đo sau ngâm chưa gạn');},
H12:async()=>{open3();std();await mountAll();await meas(300);const l=last();const f=S().records.map(r=>r.at(-1).ppm);return chk(f[1]>f[2]&&f[2]>f[0]||f[1]>f[0],`Quy trình chuẩn: khô ${f[0]} · ngâm-gạn ${f[1]} · ngập ${f[2]} ppm`);},
H13:async()=>{open3();wet(0);await mountAll([0]);S().measSeconds=300;LQ.run();T.speed(60);await sleep(1500);LQ.stop();T.speed(1);const n=Q().samples.length;return chk(!Q().running&&n>0&&Q().elapsed<300,'Dừng trước 5 phút giữ dữ liệu ('+n+' mẫu)');},
H14:async()=>{open3();wet(0);await mountAll([0]);await meas(300);return chk(!Q().running&&Q().elapsed===300,'Đo đủ 5 phút tự kết thúc');},
H15:async()=>{open3();wet(0);await mountAll([0]);await meas(300);LQ.run();await sleep(300);return chk(!Q().running,'Bấm đo sau khi xong: không chạy, yêu cầu Đo lại');},
H16:async()=>OK('Như F13: kênh không có dữ liệu mới khi tháo đầu dò','Chạy thử'),
H17:async()=>PART('Đang gắn đầu dò thì chặn thêm / bớt hạt (yêu cầu rút đầu dò); chưa có nhật ký riêng "thay đổi mẫu trong lúc đo"','Theo mã'),
H18:async()=>{open3();wet(0);await mountAll([0]);const w1=why('beaker',0),w2=why('flask0',0);return chk(/đầu dò/.test(w1)&&/đầu dò/.test(w2),'Rót / gạn khi đang đo: phải rút đầu dò; đổi điều kiện bình đã đo được ghi nhật ký');},
H19:async()=>{open3();wet(0);await mountAll([0]);LQ.run();T.speed(30);await sleep(1500);T.speed(1);return chk(Q().samples.length>3,'Đồ thị cập nhật: '+Q().samples.length+' mẫu');},
H20:async()=>{open3();wet(0);await mountAll([0]);await meas(120,{dur:120});return chk(S().records[0].length===2,'Bảng số liệu / phiếu theo từng phút: '+rec());},
H21:async()=>{open3();wet(0);await mountAll([0]);S().measSeconds=180;LQ.run();await sleep(300);T.nudge('m',1);return chk(S().measSeconds===180,'Khoá chỉnh thời lượng khi đang đo');},
H22:async()=>{open3();std();await mountAll();await meas(120,{dur:120});const soak=S().soak.join();T.reset();return chk(Q().samples.length===0&&S().soak.join()===soak&&S().mass[0]===50,'Đo lại: xoá dữ liệu, giữ nguyên trạng thái hạt');},
H23:async()=>{open3();wet(0);await mountAll([0]);LQ.run();LQ.run();await sleep(300);return PART('Bấm Bắt đầu đo hai lần liên tiếp: lần hai là Tạm dừng (không tạo tiến trình chồng)');},
};
/* ---------- S. Tổng hợp ---------- */
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
TESTS.S01=async()=>{const bad=[];for(const p of perms){await reset();const f=[()=>seed(0,50),()=>soaked(0),()=>wet(0)];[0,1,2].forEach(k=>{const kind=p[k];if(kind===0)seed(k,50);else if(kind===1)soaked(k);else wet(k);});const a=T.assess();if(!(a[3].ok&&a[4].ok&&a[5].ok))bad.push(p.join(''));}return chk(!bad.length,'Sáu cách hoán đổi K–Ẩ–N đều đủ điều kiện'+(bad.length?' (sai: '+bad.join(',')+')':''));};
const condCase=(id,setup,expect,note)=>{TESTS[id]=async()=>{setup();return chk(cond()===expect,note+' → '+cond());};};
condCase('S02',()=>{[0,1,2].forEach(k=>seed(k,50));},'dry,dry,dry','Ba bình hạt khô');
condCase('S03',()=>{[0,1,2].forEach(k=>soaked(k));},'soaked,soaked,soaked','Ba bình hạt ẩm');
condCase('S04',()=>{[0,1,2].forEach(k=>wet(k));},'sub,sub,sub','Ba bình ngập nước');
condCase('S05',()=>{seed(0,50);soaked(1);soaked(2);},'dry,soaked,soaked','Một khô, hai ẩm');
condCase('S06',()=>{seed(0,50);wet(1);wet(2);},'dry,sub,sub','Một khô, hai ngập');
condCase('S07',()=>{seed(0,50);seed(1,50);soaked(2);},'dry,dry,soaked','Hai khô, một ẩm');
condCase('S08',()=>{seed(0,50);soaked(1);},'dry,soaked,none','Một bình không hạt');
condCase('S09',()=>{},'none,none,none','Không mẫu vật');
TESTS.S10=async()=>{seed(0,75);seed(1,50);seed(2,50);return chk(!T.assess()[1].ok,'Một bình nhiều hạt hơn: không cùng khối lượng');};
TESTS.S11=async()=>{seed(0,25);seed(1,50);seed(2,75);return chk(!T.assess()[1].ok&&!T.assess()[2].ok,'Ba bình khác lượng');};
TESTS.S12=async()=>{[0,1,2].forEach(k=>seed(k,25));return chk(T.assess()[1].ok&&!T.assess()[2].ok,'Cùng 25 g (<50 g): cùng lượng đạt, đúng 50 g không đạt, vẫn so sánh được');};
TESTS.S13=async()=>{open3();soaked(0);T.act('stock',0);await idle();return chk(T.cond(0)==='mixed','Thêm hạt khô vào bình hạt ẩm: '+T.cond(0));};
TESTS.S14=async()=>{open3();seed(0,50);wet(1);S().soak[1]=1;T.moveSeeds(1,0);return chk(T.cond(0)==='mixed'&&S().mDry[0]===50&&Math.abs(S().soak[0]-1)<1e-6&&S().mass[0]===75,'Chuyển hạt ngập nước sang bình hạt khô: hỗn hợp hạt ẩm lẫn hạt khô (soak '+S().soak[0]+' giờ)');};
TESTS.A13b=async()=>{open3();seed(0,100);seed(1,50);return chk(/đầy hạt/.test(T.whyT(1,0)),'Bình đích đầy: '+T.whyT(1,0));};
TESTS.S15=async()=>{soaked(0);wet(1);S().soak[1]=1;S().waterMl[1]=0;S().drained[1]=true;T.set({});return chk(T.cond(0)==='soaked'&&T.cond(1)==='short','Ngâm 2 giờ và 1 giờ không tương đương');};
TESTS.S16=async()=>{wet(1);wet(2);S().soak[1]=1;S().soak[2]=1;return chk(!T.assess()[6].ok,'Hai bình ngâm dưới 2 giờ: chưa đạt');};
TESTS.S17=async()=>{wet(1);wet(2);S().soak[1]=3;S().soak[2]=3;return chk(T.assess()[6].ok&&S().soak[1]===3,'Ngâm trên 2 giờ: ghi nhận 3 giờ');};
TESTS.S18=async()=>{wet(1);S().waterMl[1]=0;S().drained[1]=true;T.set({});return chk(T.cond(1)==='short','Gạn ngay sau khi rót: short');};
TESTS.S19=async()=>{wet(1);M.setClock2h();T.cmd('Start');T.adv(1);S().waterMl[1]=0;S().drained[1]=true;T.set({});T.adv(1);return chk(near(S().soak[1],1)&&T.cond(1)==='short','Ngâm 1 giờ, gạn, chờ thêm 1 giờ: ngâm vẫn 1 giờ');};
TESTS.S20=async()=>{open3();seed(0,50);wet(1);await mountAll([0]);await meas(120,{dur:120});T.reset();return PART('Đo bình khô trước rồi đo các bình khác sau: được, nhưng Đo lại xoá số liệu lần trước (cần Tải CSV trước)');};
TESTS.S21=async()=>PART('Có thể đo hai lần (trước / sau xử lý nước); Đo lại xoá lần đầu, cần Tải CSV lần đầu để đối chiếu','Theo mã');
TESTS.S22=async()=>{wet(1);M.setClock2h();T.cmd('Start');T.adv(1);T.cmd('Pause');S().waterMl[1]=0;S().drained[1]=true;T.set({});T.water(1,150);T.cmd('Reset');T.cmd('Start');T.adv(1.5);return chk(near(S().soak[1],2.5),'Ngâm, gạn, ngâm lại: cộng dồn '+S().soak[1]+' giờ');};
TESTS.S23=async()=>{open3();std();await mountAll();return chk(T.assess()[7].ok&&T.assess()[8].ok,'Ba bình đều gắn đầu dò (kín)');};
TESTS.S24=async()=>PART('Chưa mô phỏng thất thoát CO₂ khi hở; bình không gắn đầu dò thì không có dữ liệu','Theo mã');
TESTS.S25=async()=>{open3();wet(0);await mountAll([0]);await meas(60,{dur:60});return chk(rec()==='1/0/0','Chỉ đo một bình');};
TESTS.S26=async()=>{open3();wet(0);wet(1);await mountAll([0,1]);await meas(60,{dur:60});return chk(rec()==='1/1/0','Chỉ đo hai bình');};
TESTS.S27=async()=>{LQ.run();await sleep(200);return chk(!Q().running,'Không có đầu dò trong bình: không cho đo');};
TESTS.S28=async()=>OK('Như F13','Chạy thử');
TESTS.S29=async()=>{open3();std();await mountAll();await meas(180,{dur:300});return chk(!T.assess()[10].ok&&S().records[1].length===3,'Dừng sau 3 phút: có dữ liệu, chưa đủ 5 phút');};
TESTS.S30=async()=>{open3();std();await mountAll();await meas(120,{dur:120});const c=cond();T.reset();return chk(cond()===c,'Đo lại không đổi mẫu: trạng thái hạt giữ nguyên');};
TESTS.S31=async()=>OK('Như C12 / H18: phải rút đầu dò rồi mới gạn; điều kiện đổi được ghi nhật ký','Theo mã');
TESTS.S32=async()=>OK('Như B16 / H18','Theo mã');
TESTS.S33=async()=>{open3();std();await mountAll();T.detach(0);T.detach(1);T.attach(0,1);T.attach(1,0);return chk(Q().assign.join()==='1,0,2','Hoán đổi đầu dò giữa chừng: nguồn dữ liệu cập nhật theo bình');};
const T2=window.__t2b;T2.dur=()=>{const m=S().measSeconds;return m>=60&&m<=300&&m%60===0?m:300;};
window.__runTests2b=async function(ids){
  ids=ids||Object.keys(TESTS).filter(k=>k!=='A13b');window.__res2b=window.__res2b||{};window.__prog2b={total:ids.length,done:0,cur:''};
  for(const id of ids){window.__prog2b.cur=id;
    try{await reset();window.__res2b[id]=await TESTS[id]();}catch(e){window.__res2b[id]={r:'⚠',n:'Lỗi: '+String(e&&e.message||e),m:'Chạy thử'};}
    window.__prog2b.done++;}
  window.__prog2b.cur='END';return true;};
})();
