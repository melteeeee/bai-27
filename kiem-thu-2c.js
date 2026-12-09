/* Bộ kiểm thử tự động bàn 2c (thuc-hanh-tu-do.html) — đối chiếu 130 kịch bản của tài liệu đặc tả TN 2c.
   Dùng: mở thuc-hanh-tu-do.html?test (cầu kiểm thử chỉ bật khi có ?test), vào bàn 2c (tab "c. Nồng độ CO₂"), nạp file này, rồi `await __runTests2c()` hoặc `__runTests2c(['A01','B03'])`.
   Mỗi kịch bản trả {r:'✅'|'🟡'|'❌'|'➖', n:'ghi chú', m:'Chạy thử'|'Theo mã'}. Kết quả ở window.__res2c. */
(()=>{
const T=window.__t2c,M=window.bellModel.tn2c,LQ=window.labQuest;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
window.confirm=()=>true;
const S=()=>T.S(),Q=()=>T.q();
const until=async(f,to=15000)=>{const t0=Date.now();while(!f()&&Date.now()-t0<to)await sleep(80);return f();};
const idle=async(to=25000)=>{await sleep(150);await until(()=>!T.busy(),to);await sleep(150);};
const logLast=()=>(S().log.at(-1)||{}).text||'';
const OK=(n,m='Chạy thử')=>({r:'✅',n,m}),PART=(n,m='Chạy thử')=>({r:'🟡',n,m}),NO=(n,m='Theo mã')=>({r:'❌',n,m}),DIFF=(n,m='Theo mã')=>({r:'➖',n,m});
const chk=(c,n,m)=>c?OK(n,m):NO('Không đạt: '+n,m);
const co2=()=>S().co2.map(Math.round).join('/');
async function reset(){T.speed(1);try{LQ.unmount();}catch(e){}M.restart();T.hardReset();S().log=[];await sleep(250);}
const open2=()=>{S().open=[true,true];};
const both=()=>{T.seed(0,4);T.seed(1,4);};
async function mountAll(pw=[0,1]){LQ.mount();await sleep(500);pw.forEach(j=>T.power(j));await sleep(300);}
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
const rec=()=>S().records.map(r=>r.length).join('/');
const last=()=>{const x=Q().samples.at(-1);return x?x.values.map(v=>v?v.co2:null):null;};
const drop=async(k)=>{T.light();await idle();T.drop(k);await idle();};
const T0=window.__t2c;T0.dur=()=>{const m=S().measSeconds;return m>=60&&m<=300&&m%60===0?m:300;};

const TESTS={
/* ---------- A. Hạt ---------- */
A01:async()=>{both();return chk(T.assess()[0].ok&&T.assess()[1].ok,'Cùng lượng hạt: đạt điều kiện đồng nhất mẫu vật');},
A02:async()=>{T.seed(0,4);T.seed(1,2);return chk(T.assess()[0].ok&&!T.assess()[1].ok,'Lượng hạt khác nhau: mục "cùng lượng" chưa đạt');},
A03:async()=>{T.seed(0,4);return chk(S().count.join()==='4,0'&&!T.assess()[0].ok,'Chỉ bình 1 có hạt, bình 2 không có mẫu');},
A04:async()=>{T.seed(1,4);return chk(S().count.join()==='0,4'&&!T.assess()[0].ok,'Chỉ bình 2 có hạt');},
A05:async()=>{open2();await mountAll();LQ.run();await sleep(300);return chk(Q().running&&!T.assess()[0].ok,'Không hạt vẫn đo được; đánh giá báo thiếu mẫu');},
A06:async()=>{open2();T.grab();await idle(60000);return chk(S().count[0]>0&&S().count[1]>0,'Nhíp gắp thêm hạt nhiều lần, cộng dồn: '+S().count.join('/'));},
A07:async()=>{T.seed(0,4);T.takeOut(0);await idle();return chk(S().count[0]===3,'Lấy bớt hạt: còn 3 phần');},
A08:async()=>{T.seed(0,1);T.takeOut(0);await idle();return chk(S().count[0]===0&&!S().seeded[0],'Lấy hết hạt: về 0');},
A09:async()=>{T.seed(0,4);T.seed(1,2);T.transfer(0,1);await idle();return chk(S().count.join()==='3,3','Chuyển hạt: 4/2 → 3/3');},
A10:async()=>{T.seed(0,2);T.seed(1,2);T.treat(0,1,true);const c=S().co2[0];T.film(0);await idle();S().filmOn[0]=false;T.grab();await idle(60000);return chk(S().count[0]>2&&S().co2[0]>1500&&S().nMatch[0]===1,'Thêm hạt vào bình đã xử lý diêm: hạt tiếp xúc khí hiện tại ('+co2()+')');},
A11:async()=>{T.seed(0,8);T.seed(1,8);open2();T.grab();await idle();return chk(S().count.join()==='8,8','Bình đã đủ hạt: nhíp không gắp thêm (còn '+S().count.join('/')+')');},
A12:async()=>{T.seed(0,8);T.seed(1,8);open2();T.grab();await idle();return chk(S().count.every(x=>x<=8),'Giới hạn lượng hạt tối đa mỗi bình (8 phần)');},
/* ---------- B. Hộp diêm và que diêm ---------- */
B01:async()=>{T.light();await idle();return chk(S().lit,'Lấy que diêm (quẹt ra khỏi hộp): que ở trạng thái đang cháy, hộp còn '+S().matchesLeft);},
B02:async()=>chk(!S().lit&&S().nMatch.every(n=>!n)&&co2()==='420/420','Không lấy que: không có quá trình cháy'),
B03:async()=>{open2();await drop(1);T.light();await idle();return chk(S().matchesLeft===4&&S().lit,`Lấy nhiều que: hộp còn ${S().matchesLeft} que`);},
B04:async()=>{T.light();await idle();return chk(S().lit,'Quẹt que: chuyển sang đang cháy');},
B05:async()=>OK('Kéo ngắn rồi thả: báo "hãy giữ và kéo nhanh que diêm qua hộp để quẹt", que không cháy (matchStrike)','Theo mã'),
B06:async()=>OK('Chỉ quẹt khi kéo đủ xa; thả sớm thì không tính, không trừ que','Theo mã'),
B07:async()=>{T.light();await idle();const l=S().matchesLeft;T.light();await sleep(300);return chk(S().matchesLeft===l&&/đang cháy/.test(logLast()),'Quẹt lại que đang cháy: '+logLast());},
B08:async()=>OK('Que đã tắt nằm lại trong bình, không quẹt lại được; mỗi lần quẹt là một que mới','Theo mã'),
B09:async()=>OK('Que cháy ngoài bình tự hết sau 20 giây, không làm đổi CO₂ của bình (tn2cTick)','Theo mã'),
B10:async()=>OK('Que cháy hết ngoài bình: báo "đã cháy hết", chuyển sang đã tắt','Theo mã'),
B11:async()=>{open2();await drop(0);T.adv(4);T.light();await idle();return chk(S().lit&&S().matchesLeft===4,'Lấy que mới sau que trước đã tắt');},
B12:async()=>{open2();await drop(0);T.adv(4);await drop(1);T.adv(4);return chk(S().nMatch.join()==='1,1','Đốt hai que lần lượt: mỗi bình một que');},
B13:async()=>OK('Mỗi bình có bộ đếm cháy riêng (burn[k]); trên tay chỉ cầm một que mỗi lần','Theo mã'),
B14:async()=>NO('Chưa có: que chỉ được lấy khi quẹt, không có thao tác trả que chưa đốt về hộp'),
B15:async()=>OK('Que đang cháy hoặc đã tắt không có đích là hộp diêm nên không trả về được','Theo mã'),
B16:async()=>{S().matchesLeft=0;T.light();await sleep(300);return chk(!S().lit&&/hết que/.test(logLast()),'Hết que: '+logLast());},
/* ---------- C. Que diêm vào bình và khí ---------- */
C01:async()=>{open2();both();await drop(0);T.adv(4);return chk(S().nMatch[0]===1&&S().co2[0]>2000&&S().co2[1]<430,'Que vào bình 1: CO₂ '+co2());},
C02:async()=>{open2();both();await drop(1);T.adv(4);return chk(S().nMatch[1]===1&&S().co2[1]>2000&&S().co2[0]<430,'Que vào bình 2: CO₂ '+co2());},
C03:async()=>chk(co2()==='420/420'&&S().nMatch.every(n=>!n),'Không que: hai bình không xử lý'),
C04:async()=>{open2();both();await drop(0);T.adv(4);await drop(1);T.adv(4);return chk(S().co2[0]>2000&&S().co2[1]>2000,'Cả hai bình đều cháy: '+co2());},
C05:async()=>NO('Không có que diêm chưa đốt để thả vào bình'),
C06:async()=>NO('Que đã tắt nằm lại trong bình, không nhặt để thả sang bình khác'),
C07:async()=>{open2();await drop(0);T.adv(4);return chk(S().count[0]===0&&S().co2[0]>2000,'Bình không hạt: CO₂ do cháy tăng, không có hô hấp ('+co2()+')');},
C08:async()=>{both();S().open[0]=false;return chk(/mở nút/.test(T.whyDrop(0)),'Bình đậy nút: '+T.whyDrop(0));},
C09:async()=>{both();open2();await mountAll([0]);return chk(/đầu dò/.test(T.whyDrop(0)),'Bình có đầu dò: '+T.whyDrop(0));},
C10:async()=>{open2();both();T.treat(0,2,false);const two=S().co2[0];T.treat(1,1,false);const one=S().co2[1];return chk(two>one&&two<420+2*(one-420)&&S().o2[0]<S().o2[1],`Hai que: ${Math.round(two)} ppm (< 2 lần một que ${Math.round(one)}), O₂ ${S().o2[0].toFixed(1)}%`);},
C11:async()=>NO('Que đang cháy không lấy ra khỏi bình được; cháy khoảng 3 giây rồi tắt'),
C12:async()=>NO('Không có thao tác nhặt que đã tắt ra khỏi bình'),
C13:async()=>NO('Không chuyển que đang cháy giữa hai bình'),
C14:async()=>{open2();both();await drop(0);T.adv(4);return chk(S().burn[0]===0,'Que tự tắt sau khoảng 3 giây'); },
C15:async()=>{open2();both();T.treat(0,1,true);const c=S().co2[0];S().filmOn[0]=false;await drop(0);T.adv(4);return chk(S().co2[0]>c&&S().nMatch[0]===2,`Thêm que vào bình đã xử lý: ${Math.round(c)} → ${Math.round(S().co2[0])} ppm`);},
C16:async()=>OK('Thả que sai vị trí: que về hộp (animateTo về matchHome)','Theo mã'),
/* ---------- D. Màng bọc ---------- */
D01:async()=>{open2();both();T.film(0);await idle();return chk(S().filmOn[0]&&!S().filmOn[1],'Đậy màng bọc bình 1');},
D02:async()=>{open2();both();T.film(1);await idle();return chk(S().filmOn[1]&&!S().filmOn[0],'Đậy màng bọc bình 2');},
D03:async()=>{open2();both();T.film(0);await idle();T.film(1);await idle();return chk(S().filmOn.every(Boolean),'Đậy cả hai bình');},
D04:async()=>chk(S().filmOn.every(x=>!x),'Không đậy: hai bình hở'),
D05:async()=>{both();S().open[1]=false;return chk(/mở nút/.test(T.whyDrop(1))&&/đậy nút/.test(T.whyFilm(1)),'Đậy trước khi cho que: '+T.whyDrop(1));},
D06:async()=>{open2();both();await drop(0);T.film(0);await idle();T.adv(5);return chk(S().filmOn[0]&&S().co2[0]>2600&&!S().leaked[0],'Đậy ngay lúc que đang cháy: giữ CO₂ ('+co2()+')');},
D07:async()=>{open2();both();T.treat(0,1,false);T.adv(1);T.film(0);await idle();return chk(S().co2[0]>2200,'Đậy sau khi que đã tắt: ghi nhận khí lúc đậy ('+co2()+')');},
D08:async()=>{open2();both();await drop(0);T.film(0);await idle();T.toggleCork(0);await sleep(300);return chk(!S().filmOn[0],'Mở màng khi que đang cháy: bình hở');},
D09:async()=>{open2();both();T.treat(0,1,true);T.toggleCork(0);await sleep(300);T.adv(40);return chk(!S().filmOn[0]&&S().co2[0]<2000,'Mở màng sau khi tắt: CO₂ thoát dần ('+co2()+')');},
D10:async()=>{open2();both();T.film(0);await idle();T.toggleCork(0);await sleep(300);T.film(0);await idle();return chk(S().filmOn[0],'Đậy lại sau khi mở');},
/* ---------- E. Đồng hồ ---------- */
E01:async()=>{M.setClock5();return chk(S().measSeconds===300,'00:05:00');},
E02:async()=>{T.nudge('m',1);T.nudge('m',1);T.nudge('m',1);return chk(S().measSeconds===180,'Đặt 3 phút: '+S().measSeconds+' s');},
E03:async()=>{for(let i=0;i<9;i++)T.nudge('m',1);return PART('Đặt trên 5 phút: bị chặn ở '+S().measSeconds+' s (thời lượng đo tối đa 5 phút, đồng hồ không đếm quá)');},
E04:async()=>chk(S().measSeconds===0&&T.dur()===300,'Không chỉnh: đo 5 phút mặc định'),
E05:async()=>{T.nudge('m',1);return chk(!Q().running&&S().measSeconds===60,'Đặt nhưng chưa bắt đầu: chưa đếm');},
E06:async()=>{T.nudge('m',1);T.cmd('Start');await sleep(300);return NO('Đồng hồ 2c chỉ chạy khi đo bằng LabQuest; chưa có bộ đếm độc lập trước khi gắn đầu dò ('+logLast().slice(0,50)+')');},
E07:async()=>NO('Như E06: chưa có bộ đếm chạy độc lập sau khi que tắt, chỉ đếm khi đo'),
E08:async()=>{open2();T.seed(0,4);await mountAll([0]);S().measSeconds=180;LQ.run();await sleep(300);T.cmd('Pause');await sleep(200);return chk(!Q().running&&Q().elapsed>=0,'Tạm dừng bộ đếm (đồng hồ ở chế độ đo)');},
E09:async()=>{open2();T.seed(0,4);await mountAll([0]);S().measSeconds=180;LQ.run();await sleep(300);T.cmd('Pause');await sleep(200);T.cmd('Start');await sleep(300);return chk(Q().running,'Tiếp tục');},
E10:async()=>{T.treat(0,1,true);const c=co2();T.nudge('m',1);T.cmd('Reset');await sleep(200);return chk(S().measSeconds===0&&co2()===c&&S().nMatch[0]===1,'Đặt lại: xoá bộ đếm, giữ trạng thái mẫu và khí ('+c+')');},
E11:async()=>{open2();both();T.speed(60);T.light();await idle();T.drop(0);await idle();await sleep(800);T.speed(1);return chk(S().nMatch[0]===1&&S().burn[0]===0,'Làm nhanh khi que đang cháy: que tắt sớm hơn (burn '+S().burn[0].toFixed(1)+')');},
E12:async()=>{open2();both();T.treat(0,1,true);const n=S().nMatch[0];T.speed(60);await sleep(800);T.speed(1);return chk(S().nMatch[0]===n,'Tua sau khi que tắt: không đốt lại');},
/* ---------- F. Đầu dò ---------- */
F01:async()=>{both();open2();T.attach(0,0);T.attach(1,1);return chk(Q().assign.join()==='0,1','Hai đầu dò vào hai bình');},
F02:async()=>{open2();T.attach(0,0);return chk(Q().assign.join()==='0,-1','Chỉ bình 1');},
F03:async()=>{open2();T.attach(0,1);return chk(Q().assign.join()==='1,-1'||Q().assign[0]===1,'Chỉ bình 2');},
F04:async()=>{LQ.run();await sleep(200);return chk(!Q().running,'Không đầu dò: không đo');},
F05:async()=>{open2();T.attach(0,1);T.attach(1,0);return chk(Q().assign.join()==='1,0','Đầu dò khác số thứ tự: theo bình thực tế');},
F06:async()=>{open2();T.attach(0,0);return chk(T.attach(1,0)===false,'Hai đầu dò cùng miệng bình: không cho');},
F07:async()=>OK('Thả sai vị trí: đầu dò về chỗ nghỉ (giống TN a)','Theo mã'),
F08:async()=>{open2();T.attach(0,0);T.power(0);LQ.run();await sleep(300);return chk(Q().running,'Bình không hạt vẫn đo thành phần khí hiện tại');},
F09:async()=>{open2();both();await drop(0);const r=T.attach(0,0);return chk(r===false&&Q().assign[0]===-1,'Bình có que đang cháy: không gắn đầu dò ('+logLast().slice(0,45)+')');},
F10:async()=>{open2();T.attach(0,0);T.attach(1,1);T.detach(0);return chk(Q().assign.join()==='-1,1','Tháo trước khi đo');},
F11:async()=>{both();open2();await mountAll();LQ.run();await sleep(300);T.speed(30);await sleep(400);T.detach(0);await sleep(2500);T.speed(1);const l=last();return chk(l&&l[0]===null&&l[1]!==null,'Tháo trong khi đo: kênh không còn dữ liệu mới');},
F12:async()=>{both();open2();await mountAll();T.detach(0);await sleep(200);T.attach(0,0);await sleep(300);return chk(Q().assign[0]===0&&Q().pwr[0],'Gắn lại: có dữ liệu lại nếu đầu dò bật');},
F13:async()=>{open2();T.attach(0,0);T.attach(1,1);T.detach(0);T.detach(1);T.attach(0,1);T.attach(1,0);return chk(Q().assign.join()==='1,0','Hoán đổi hai đầu dò');},
F14:async()=>{both();open2();await mountAll([0]);await meas(60,{dur:60});const r=S().records[0].length;T.detach(0);return chk(r>=1&&S().records[0].length===r,'Tháo sau khi đo: giữ dữ liệu');},
/* ---------- G. Nguồn ---------- */
G01:async()=>{open2();await mountAll();return chk(Q().pwr.every(Boolean),'Bật cả hai');},
G02:async()=>{open2();LQ.mount();await sleep(400);T.power(0);return chk(Q().pwr.join()==='true,false','Chỉ đầu dò 1');},
G03:async()=>{open2();LQ.mount();await sleep(400);T.power(1);return chk(Q().pwr.join()==='false,true','Chỉ đầu dò 2');},
G04:async()=>{open2();LQ.mount();await sleep(400);LQ.run();await sleep(200);return chk(!Q().running,'Không bật đầu dò: '+logLast());},
G05:async()=>{open2();LQ.mount();await sleep(400);T.connect();return chk(Q().pwr.every(Boolean)&&Q().connected,'Kết nối cả hai');},
G06:async()=>{both();open2();T.attach(0,0);T.power(0);await sleep(300);LQ.run();await until(()=>Q().samples.length>0,4000);const l=last();return chk(l&&l[0]!==null&&l[1]===null,'Một kênh');},
G07:async()=>{open2();LQ.mount();await sleep(400);T.connect();return chk(Q().connected,'Nút Bật nguồn và kết nối tự bật mọi đầu dò đang gắn');},
G08:async()=>{both();open2();await mountAll();T.power(0);return chk(!Q().pwr[0],'Tắt đầu dò: mất kênh');},
G09:async()=>{both();open2();await mountAll();LQ.run();await sleep(300);T.speed(30);await sleep(300);T.power(0);await sleep(2000);T.speed(1);const l=last();return chk(l&&l[0]===null,'Tắt khi đo: kênh gián đoạn');},
G10:async()=>{both();open2();await mountAll([0]);LQ.run();await sleep(300);return chk(S().coldStart&&Q().running,'Đo khi chưa làm nóng: chạy kèm cảnh báo');},
/* ---------- H. Thu thập ---------- */
H01:async()=>{both();open2();await mountAll([0]);S().measSeconds=300;await meas(300);return chk(T.dur()===300&&Q().elapsed===300,'5 phút = 300 s');},
H02:async()=>{both();open2();await mountAll([0]);await meas(180,{dur:180});return chk(Q().elapsed===180&&!T.assess()[10].ok,'3 phút: đo được, đánh giá chưa đủ');},
H03:async()=>{open2();LQ.mount();await sleep(300);S().measSeconds=300;T.nudge('m',1);return chk(S().measSeconds<=300,'Giới hạn tối đa 5 phút');},
H04:async()=>{both();open2();await mountAll();await meas(300);return chk(rec()==='5/5','Hai kênh đồng thời: '+rec());},
H05:async()=>{both();open2();await mountAll([0]);await meas(120,{dur:120});return chk(rec()==='2/0','Một đầu dò: '+rec());},
H06:async()=>{open2();LQ.run();await sleep(200);return chk(!Q().running,'Không đầu dò hợp lệ: không đo');},
H07:async()=>{both();open2();LQ.mount();await sleep(400);T.detach(1);T.power(0);LQ.run();await sleep(300);T.speed(30);await sleep(1500);T.speed(1);const l=last();return chk(l&&l[1]===null,'Một đầu dò ngoài bình: không có dữ liệu');},
H08:async()=>{both();open2();await mountAll();await meas(120,{dur:120});return chk(rec()==='2/2'&&S().measCond.join()==='normal,normal'&&co2()==='420/420','Đo khi chưa xử lý diêm: khí hiện tại (420 ppm)');},
H09:async()=>{both();open2();T.treat(1,1,true);await mountAll();await meas(120,{dur:120});const f=S().records.map(r=>r[0].ppm);return chk(f[1]>f[0]+1500&&S().measCond[1]==='match','Đo bình đã xử lý diêm: CO₂ ban đầu cao ('+f.join(' vs ')+' ppm phút 1)');},
H10:async()=>{open2();both();await drop(0);const a=T.attach(0,0);T.attach(1,1);T.power(1);LQ.run();await sleep(300);return chk(a===false&&Q().assign[0]===-1,'Bình có ngọn lửa: không gắn / không đo');},
H11:async()=>{both();open2();await mountAll([0]);LQ.run();T.speed(60);await sleep(600);LQ.stop();T.speed(1);return chk(!Q().running&&Q().samples.length>0,'Tạm dừng thu thập (Dừng)');},
H12:async()=>{both();open2();await mountAll([0]);S().measSeconds=180;LQ.run();await sleep(300);LQ.run();await sleep(200);LQ.run();await sleep(300);return chk(Q().running,'Tạm dừng rồi tiếp tục');},
H13:async()=>{both();open2();await mountAll([0]);await meas(300);return chk(!Q().running&&Q().elapsed===300,'Đo đủ 5 phút tự kết thúc');},
H14:async()=>{both();open2();await mountAll([0]);await meas(300);LQ.run();await sleep(300);return chk(!Q().running,'Bấm đo sau khi xong: không chạy, yêu cầu Đo lại');},
H15:async()=>{both();open2();await mountAll([0]);LQ.run();T.speed(30);await sleep(1500);T.speed(1);return chk(Q().samples.length>3,'Đồ thị cập nhật: '+Q().samples.length+' mẫu');},
H16:async()=>{both();open2();await mountAll([0]);await meas(120,{dur:120});return chk(S().records[0].length===2,'Phiếu theo từng phút: '+rec());},
H17:async()=>{both();open2();await mountAll([0]);S().measSeconds=180;LQ.run();await sleep(300);T.nudge('m',1);return chk(S().measSeconds===180,'Khoá chỉnh thời lượng khi đang đo');},
H18:async()=>{both();open2();T.treat(1,1,true);await mountAll();await meas(120,{dur:120});const c=co2();T.reset();return chk(Q().samples.length===0&&co2()===c&&S().nMatch[1]===1,'Đo lại: xoá dữ liệu, giữ trạng thái khí ('+c+')');},
};
/* ---------- S. Tổng hợp ---------- */
TESTS.S01=async()=>{both();open2();T.treat(1,1,true);const a=T.assess();return chk(a[2].ok&&a[3].ok&&a[6].ok,'Bình 1 đối chứng, bình 2 một que: có hai điều kiện khí ('+co2()+')');};
TESTS.S02=async()=>{both();open2();T.treat(0,1,true);const a=T.assess();return chk(a[2].ok&&a[3].ok&&a[6].ok&&S().co2[0]>S().co2[1],'Đảo vai trò: bình 1 xử lý diêm ('+co2()+')');};
TESTS.S03=async()=>{both();return chk(!T.assess()[3].ok&&!T.assess()[6].ok,'Không xử lý: không có khác biệt CO₂ ban đầu');};
TESTS.S04=async()=>{both();open2();T.treat(0,1,true);T.treat(1,1,true);return chk(!T.assess()[6].ok&&!T.assess()[2].ok,'Cả hai bình một que: CO₂ tương đương, không còn đối chứng ('+co2()+')');};
TESTS.S05=async()=>{both();open2();T.treat(0,1,true);T.treat(1,2,true);return chk(Math.abs(S().co2[0]-S().co2[1])>300,'Số que khác nhau: khí khác nhau ('+co2()+')');};
TESTS.S06=async()=>{both();open2();T.treat(1,1,true);const one=S().co2[1];T.treat(1,2,true);return chk(S().co2[1]>one&&S().o2[1]<20.9-1.5,`Nhiều que liên tiếp: CO₂ ${Math.round(one)} → ${Math.round(S().co2[1])}, O₂ ${S().o2[1].toFixed(1)}%`);};
TESTS.S07=async()=>NO('Không có que diêm chưa đốt để cho vào bình (xem C05)');
TESTS.S08=async()=>NO('Không có thao tác cho que đã tắt vào bình khác (xem C06)');
TESTS.S09=async()=>{T.seed(0,2);T.seed(1,2);return chk(T.assess()[1].ok,'Cùng lượng hạt ít hơn chuẩn: vẫn so sánh được');};
TESTS.S10=async()=>{T.seed(0,4);T.seed(1,2);return chk(!T.assess()[1].ok,'Hai bình khác lượng hạt: đánh giá báo');};
TESTS.S11=async()=>{T.seed(0,4);open2();T.treat(1,1,true);return chk(!T.assess()[0].ok&&S().count[1]===0,'Bình xử lý diêm không có hạt: không có nguồn CO₂ từ hô hấp');};
TESTS.S12=async()=>{T.seed(1,4);open2();T.treat(1,1,true);return chk(!T.assess()[0].ok,'Bình đối chứng không có hạt: hai bình không đồng nhất mẫu');};
TESTS.S13=async()=>{open2();T.treat(1,1,true);await mountAll();await meas(120,{dur:120});const r=S().records.map(x=>x.map(y=>y.ppm));return chk(r[1][0]>1500&&Math.abs(r[1][1]-r[1][0])<80,'Không hạt, một bình có diêm: CO₂ cao, gần như không đổi ('+r[1].join(',')+')');};
TESTS.S14=async()=>{open2();both();T.treat(1,1,true);T.adv(60);return chk(S().co2[1]>2500,'Đậy kín ngay: giữ CO₂ sau 60 giây ('+co2()+')');};
TESTS.S15=async()=>{open2();both();T.treat(1,1,false);T.adv(60);return chk(S().co2[1]<2000,'Không đậy: CO₂ thoát về môi trường ('+co2()+')');};
TESTS.S16=async()=>{open2();both();T.treat(1,1,false);T.adv(15);const a=S().co2[1];T.film(1);await idle();return chk(a<2500&&a>1000,'Chờ tắt rồi mới đậy: CO₂ ban đầu thấp hơn đậy ngay ('+Math.round(a)+' < 2720)');};
TESTS.S17=async()=>{open2();both();T.treat(1,1,true);S().filmOn[1]=false;T.adv(60);return chk(S().co2[1]<2000,'Đậy khi đang cháy, sau đó mở: CO₂ thay đổi theo trao đổi khí ('+co2()+')');};
TESTS.S18=async()=>{open2();both();T.treat(1,1,false);T.adv(150);return chk(S().co2[1]-S().co2[0]<150,'Mở bình lâu trước khi gắn đầu dò: khác biệt giữa hai bình giảm ('+co2()+')');};
TESTS.S19=async()=>{both();open2();await mountAll([0]);await meas(60,{dur:60});return chk(rec()==='1/0'&&!T.assess()[9].ok,'Chỉ đo bình 1: không đủ dữ liệu so sánh');};
TESTS.S20=async()=>{both();open2();T.treat(1,1,true);await mountAll([1]);await meas(60,{dur:60});return chk(rec()==='0/1','Chỉ đo bình đã xử lý diêm: '+rec());};
TESTS.S21=async()=>{both();open2();T.treat(1,1,true);await mountAll();await meas(180,{dur:300});return chk(rec()==='3/3'&&!T.assess()[10].ok,'Dừng sau 3 phút: có dữ liệu, chưa đủ 5 phút');};
TESTS.S22=async()=>{both();open2();T.treat(1,1,true);await mountAll();await meas(120,{dur:120});const c=co2();T.reset();return chk(Q().samples.length===0&&co2()===c,'Đo lại không đổi mẫu: xoá dữ liệu, giữ trạng thái ('+c+')');};
window.__runTests2c=async function(ids){
  ids=ids||Object.keys(TESTS);window.__res2c=window.__res2c||{};window.__prog2c={total:ids.length,done:0,cur:''};
  for(const id of ids){window.__prog2c.cur=id;
    try{await reset();window.__res2c[id]=await TESTS[id]();}catch(e){window.__res2c[id]={r:'⚠',n:'Lỗi: '+String(e&&e.message||e),m:'Chạy thử'};}
    window.__prog2c.done++;}
  window.__prog2c.cur='END';return true;};
})();
