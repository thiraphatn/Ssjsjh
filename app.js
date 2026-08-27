const DATA = {
objects:[
 {id:"mercury",name:"ดาวพุธ",icon:"☿️",type:"ดาวเคราะห์",fact:"ดาวพุธเป็นดาวเคราะห์ที่อยู่ใกล้ดวงอาทิตย์ที่สุด และมีคาบการโคจรรอบดวงอาทิตย์ประมาณ 88 วันโลก",skill:"เร่งความเร็ว: เคลื่อนที่เร็วขึ้นชั่วคราว"},
 {id:"venus",name:"ดาวศุกร์",icon:"♀️",type:"ดาวเคราะห์",fact:"ดาวศุกร์มีบรรยากาศหนาแน่นและพื้นผิวร้อนมาก เนื่องจากปรากฏการณ์เรือนกระจกที่รุนแรง",skill:"ม่านความร้อน: ทำให้กระสุนช้าลง"},
 {id:"earth",name:"โลก",icon:"🌍",type:"ดาวเคราะห์",fact:"โลกเป็นดาวเคราะห์ที่มีน้ำในสถานะของเหลวบนพื้นผิวจำนวนมาก และเป็นบ้านของสิ่งมีชีวิตที่เรารู้จัก",skill:"สนามแม่เหล็ก: มีเกราะเล็กน้อย"},
 {id:"mars",name:"ดาวอังคาร",icon:"🔴",type:"ดาวเคราะห์",fact:"ดาวอังคารมีพื้นผิวสีแดงจากแร่ธาตุเหล็กที่เกิดออกซิเดชัน และมีภูเขาไฟขนาดใหญ่มาก",skill:"พายุฝุ่น: เปลี่ยนความเร็วแบบสุ่ม"},
 {id:"jupiter",name:"ดาวพฤหัสบดี",icon:"🟠",type:"ดาวเคราะห์ยักษ์",fact:"ดาวพฤหัสบดีเป็นดาวเคราะห์ที่ใหญ่ที่สุดในระบบสุริยะ และมีพายุขนาดใหญ่ที่เรียกว่า Great Red Spot",skill:"แรงโน้มถ่วงสูง: เคลื่อนที่ช้าลงแต่ HP สูง"},
 {id:"saturn",name:"ดาวเสาร์",icon:"🪐",type:"ดาวเคราะห์ยักษ์",fact:"ดาวเสาร์โดดเด่นด้วยระบบวงแหวนที่ประกอบด้วยอนุภาคน้ำแข็งและเศษหินจำนวนมาก",skill:"วงแหวนป้องกัน: ต้องยิงเพิ่ม 1 นัด"},
 {id:"uranus",name:"ดาวยูเรนัส",icon:"🔵",type:"ดาวเคราะห์ยักษ์น้ำแข็ง",fact:"ดาวยูเรนัสหมุนโดยมีแกนเอียงมาก ทำให้ดูเหมือนหมุนตะแคงเมื่อเทียบกับระนาบโคจร",skill:"แกนเอียง: ส่ายซ้าย–ขวา"},
 {id:"neptune",name:"ดาวเนปจูน",icon:"🔷",type:"ดาวเคราะห์ยักษ์น้ำแข็ง",fact:"ดาวเนปจูนเป็นดาวเคราะห์ที่อยู่ไกลดวงอาทิตย์ที่สุดในบรรดาดาวเคราะห์ 8 ดวง และมีลมแรงมาก",skill:"ลมสุริยะจำลอง: เร่งตัวเป็นช่วง"},
 {id:"sun",name:"ดวงอาทิตย์",icon:"☀️",type:"ดาวฤกษ์",fact:"ดวงอาทิตย์เป็นดาวฤกษ์ที่เป็นศูนย์กลางระบบสุริยะ พลังงานส่วนใหญ่เกิดจากปฏิกิริยานิวเคลียร์ฟิวชัน",skill:"เปลวสุริยะ: สร้างคลื่นกระแทก"},
 {id:"moon",name:"ดวงจันทร์",icon:"🌕",type:"บริวารธรรมชาติ",fact:"ดวงจันทร์เป็นบริวารธรรมชาติของโลก และแรงโน้มถ่วงของดวงจันทร์มีส่วนทำให้เกิดปรากฏการณ์น้ำขึ้นน้ำลง",skill:"แรงน้ำขึ้นน้ำลง: ส่ายแนวนอน"},
 {id:"pluto",name:"พลูโต",icon:"🪨",type:"ดาวเคราะห์แคระ",fact:"พลูโตเป็นดาวเคราะห์แคระในแถบไคเปอร์ มีวงโคจรที่รีและเอียงเมื่อเทียบกับดาวเคราะห์หลัก",skill:"วงโคจรรี: ความเร็วเปลี่ยนแปลง"},
 {id:"andromeda",name:"กาแล็กซีแอนดรอเมดา",icon:"🌌",type:"กาแล็กซี",fact:"แอนดรอเมดาเป็นกาแล็กซีเกลียวขนาดใหญ่ที่เป็นหนึ่งในเพื่อนบ้านทางดาราศาสตร์ที่ใกล้กับทางช้างเผือก",skill:"แรงโน้มถ่วงกาแล็กซี: ดึงแนวการเคลื่อนที่"},
 {id:"milkyway",name:"ทางช้างเผือก",icon:"🌌",type:"กาแล็กซี",fact:"ทางช้างเผือกคือกาแล็กซีที่ระบบสุริยะของเราอาศัยอยู่ มีดาวฤกษ์จำนวนมหาศาล",skill:"แขนกาแล็กซี: สร้างเป้าหมายซ้อน"},
 {id:"blackhole",name:"หลุมดำ",icon:"⚫",type:"วัตถุหนาแน่นสูง",fact:"หลุมดำมีแรงโน้มถ่วงรุนแรงจนบริเวณภายในขอบฟ้าเหตุการณ์ไม่สามารถส่งแสงออกมาได้",skill:"แรงโน้มถ่วง: ทำให้ยานช้าชั่วคราว"},
 {id:"nebula",name:"เนบิวลา",icon:"☁️",type:"เมฆก๊าซและฝุ่น",fact:"เนบิวลาคือบริเวณก๊าซและฝุ่นในอวกาศ บางแห่งเป็นแหล่งกำเนิดดาวฤกษ์ใหม่",skill:"หมอกจักรวาล: ลดการมองเห็นชั่วคราว"},
 {id:"comet",name:"ดาวหาง",icon:"☄️",type:"วัตถุขนาดเล็ก",fact:"ดาวหางประกอบด้วยน้ำแข็ง ฝุ่น และหิน เมื่อเข้าใกล้ดวงอาทิตย์จะเกิดโคมาและหาง",skill:"พุ่งผ่าน: เคลื่อนที่เร็วมาก"}
],
levels:[
 {id:1,name:"วงโคจรเริ่มต้น",goal:6,reward:10,time:60,speed:1.0,desc:"เรียนรู้ระบบสุริยะเบื้องต้น"},
 {id:2,name:"เขตยักษ์แก๊ส",goal:9,reward:20,time:65,speed:1.15,desc:"พบดาวเคราะห์ขนาดใหญ่และวัตถุหลากหลาย"},
 {id:3,name:"พรมแดนกาแล็กซี",goal:12,reward:35,time:70,speed:1.3,desc:"ความเร็วเพิ่มขึ้นและสกิลซับซ้อนขึ้น"},
 {id:4,name:"มหาสงครามจักรวาล",goal:15,reward:45,time:80,speed:1.45,desc:"ภารกิจสูงสุด รวมวัตถุอวกาศทุกประเภท"}
],
skins:[
 {id:"classic",name:"Explorer",icon:"🚀",price:0,skill:"สมดุล: ไม่มีข้อเสีย"},
 {id:"nova",name:"Nova",icon:"🛸",price:20,skill:"Nova Shot: กระสุนมีความเร็วสูงขึ้น"},
 {id:"comet",name:"Comet",icon:"🚀",price:35,skill:"Comet Drive: ยานเคลื่อนที่เร็วขึ้น"},
 {id:"galaxy",name:"Galaxy",icon:"🌠",price:55,skill:"Galaxy Shield: ลดความเสียหายครั้งแรกของด่าน"},
 {id:"solar",name:"Solar",icon:"☀️",price:80,skill:"Solar Burst: ทุก 5 นัดมีพลังโจมตีเพิ่ม"},
 {id:"blackstar",name:"Black Star",icon:"🛰️",price:120,skill:"Gravity Core: ดึงเป้าหมายที่อยู่ใกล้เล็กน้อย"}
]};
let state=JSON.parse(localStorage.getItem("spaceDefender")||"null")||{coins:0,owned:["classic"],skin:"classic",levelRewards:[]};
let game=null;

const $=id=>document.getElementById(id);
function save(){localStorage.setItem("spaceDefender",JSON.stringify(state));updateCoins()}
function updateCoins(){ $("coins").textContent=state.coins; if($("shopCoins"))$("shopCoins").textContent=state.coins}
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));$(id).classList.add("active");updateCoins()}
function toast(t){let x=$("toast");x.textContent=t;x.classList.add("show");setTimeout(()=>x.classList.remove("show"),1800)}
document.querySelectorAll("[data-action]").forEach(b=>b.onclick=()=>{let a=b.dataset.action;if(a==="home"){stopGame();show("home")}else if(a==="levels"){renderLevels();show("levels")}else if(a==="shop"){renderShop();show("shop")}else if(a==="encyclopedia"){renderEncy();show("encyclopedia")}else show(a)});

function renderLevels(){ $("levelGrid").innerHTML=DATA.levels.map(l=>`<button class="level" onclick="startGame(${l.id})"><p class="eyebrow">MISSION ${l.id}</p><h3>${l.name}</h3><p>${l.desc}</p><div class="reward">🎯 ${l.goal} เป้าหมาย • 🪙 ${l.reward} เหรียญ • ⏱️ ${l.time}s</div></button>`).join("")}
function renderShop(){$("skinGrid").innerHTML=DATA.skins.map(s=>{let owned=state.owned.includes(s.id);return `<div class="shop-card"><div class="skin-art">${s.icon}</div><h3>${s.name}</h3><div class="muted">${s.skill}</div><div class="price">${s.price?`🪙 ${s.price}`:"ฟรี"}</div><button class="buy ${state.skin===s.id?"equipped":""}" onclick="buySkin('${s.id}')">${state.skin===s.id?"✓ ใช้งานอยู่":owned?"ใช้สกิน":"ซื้อ"}</button></div>`}).join("")}
function buySkin(id){let s=DATA.skins.find(x=>x.id===id);if(!state.owned.includes(id)){if(state.coins<s.price)return toast("เหรียญไม่พอ");state.coins-=s.price;state.owned.push(id);toast("ซื้อสกินสำเร็จ!")}state.skin=id;save();renderShop()}
function renderEncy(){$("encyGrid").innerHTML=DATA.objects.map(o=>`<article class="ency-card"><div class="ency-art">${o.icon}</div><h3>${o.name}</h3><div class="muted">${o.type}</div><p>${o.fact}</p><div class="skill">⚡ ${o.skill}</div></article>`).join("")}

function startGame(levelId){
 stopGame(); show("game"); let l=DATA.levels[levelId-1];
 game={level:l,hp:5,time:l.time,kills:0,spawn:0,bullets:[],enemies:[],paused:false,infoCount:0,last:performance.now(),shots:0};
 $("goal").textContent=l.goal;$("hp").textContent=5;$("kills").textContent=0;$("timer").textContent=l.time;
 $("entities").innerHTML="";$("player").textContent=DATA.skins.find(s=>s.id===state.skin).icon;
 game.raf=requestAnimationFrame(loop);
}
function stopGame(){if(game?.raf)cancelAnimationFrame(game.raf);game=null}
function spawnEnemy(){
 let o=DATA.objects[Math.floor(Math.random()*DATA.objects.length)];
 let e={obj:o,x:8+Math.random()*84,y:-60,hp:(o.id==="saturn"||o.id==="jupiter")?2:1,speed:game.level.speed*(0.7+Math.random()*.7),phase:Math.random()*6};
 let el=document.createElement("div");el.className="enemy";el.innerHTML=`<span class="orb">${o.icon}</span><span class="name">${o.name}</span>`; $("entities").appendChild(el);e.el=el;game.enemies.push(e);
}
function shoot(){if(!game||game.paused)return;game.shots++;let b={x:getPlayerX()+2,y:78};let el=document.createElement("div");el.className="bullet";el.style.left=b.x+"%";el.style.bottom="110px";$("entities").appendChild(el);b.el=el;game.bullets.push(b)}
function getPlayerX(){return parseFloat($("player").style.left)||50}
function move(dx){if(!game)return;let x=Math.max(7,Math.min(93,getPlayerX()+dx));$("player").style.left=x+"%"}
function loop(now){
 if(!game)return;
 let dt=Math.min(.04,(now-game.last)/1000);game.last=now;
 if(!game.paused){
   game.time-=dt;$("timer").textContent=Math.max(0,Math.ceil(game.time));
   game.spawn-=dt;if(game.spawn<=0){spawnEnemy();game.spawn=Math.max(.45,1.15-game.level.speed*.18)}
   for(let i=game.bullets.length-1;i>=0;i--){let b=game.bullets[i];b.y+=dt*(70+(state.skin==="nova"?18:0));b.el.style.bottom=(110+b.y)+"px";if(b.y>gameAreaHeight()-120){b.el.remove();game.bullets.splice(i,1)}}
   for(let i=game.enemies.length-1;i>=0;i--){let e=game.enemies[i];e.y+=e.speed*dt*10;e.x+=Math.sin(now/700+e.phase)*dt*1.5;e.el.style.left=e.x+"%";e.el.style.top=e.y+"px";
      for(let j=game.bullets.length-1;j>=0;j--){let b=game.bullets[j];if(Math.abs(e.x-b.x)<6 && Math.abs((e.y+30)-(gameAreaHeight()-b.y-120))<60){e.hp--;b.el.remove();game.bullets.splice(j,1);if(e.hp<=0){killEnemy(i);break}}}
      if(e.y>gameAreaHeight()-175){e.el.remove();game.enemies.splice(i,1);game.hp--; $("hp").textContent=game.hp;if(game.hp<=0)return endGame(false)}
   }
   if(game.kills>=game.level.goal)return endGame(true);
   if(game.time<=0)return endGame(false);
 }
 game.raf=requestAnimationFrame(loop);
}
function gameAreaHeight(){return $("gameArea").clientHeight}
function killEnemy(i){
 let e=game.enemies[i]; e.el.remove();game.enemies.splice(i,1);game.kills++;game.infoCount++;$("kills").textContent=game.kills;
 if(game.infoCount%3===0){showInfo(e.obj,false)}
}
function showInfo(o,final){
 game.paused=true;$("modalContent").innerHTML=`<div class="cosmic-big">${o.icon}</div><p class="eyebrow">${o.type}</p><h2>${o.name}</h2><p>${o.fact}</p><div class="skill">⚡ สกิลในเกม: ${o.skill}</div>`;
 $("modalContinue").textContent=final?"กลับหน้าหลัก":"▶ เล่นต่อ";$("modal").classList.remove("hidden");
 $("modalContinue").onclick=()=>{$("modal").classList.add("hidden");if(final){show("home");stopGame()}else game.paused=false};
}
function endGame(win){
 if(!game||game.ended)return;game.ended=true;
 if(win){let l=game.level;if(!state.levelRewards.includes(l.id)){state.coins+=l.reward;state.levelRewards.push(l.id);save();toast(`สำเร็จ! ได้รับ ${l.reward} เหรียญ`)}}
 $("modalContent").innerHTML=`<div class="cosmic-big">${win?"🏆":"💫"}</div><h2>${win?"ภารกิจสำเร็จ!":"ภารกิจสิ้นสุด"}</h2><p>${win?`กำจัดครบ ${game.level.goal} ตัว รับรางวัล ${game.level.reward} เหรียญ`:`พลังชีวิตหมดหรือหมดเวลา ลองใหม่อีกครั้งได้เลย`}</p><p>สถิติ: ☄️ ${game.kills} ตัว • ❤️ ${Math.max(0,game.hp)}</p>`;
 $("modalContinue").textContent="กลับหน้าหลัก";$("modalContinue").onclick=()=>{$("modal").classList.add("hidden");stopGame();show("home")};$("modal").classList.remove("hidden");
}
$("modalClose").onclick=()=>{if(game?.ended){$("modal").classList.add("hidden");stopGame();show("home")}else{$("modal").classList.add("hidden");if(game)game.paused=false}};
$("pauseBtn").onclick=()=>{if(game)game.paused=!game.paused};
$("leftBtn").onpointerdown=()=>move(-5);$("rightBtn").onpointerdown=()=>move(5);$("fireBtn").onpointerdown=shoot;
window.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")move(-4);if(e.key==="ArrowRight")move(4);if(e.code==="Space"){e.preventDefault();shoot()}});
let touchX=null;$("gameArea").addEventListener("touchstart",e=>{touchX=e.touches[0].clientX},{passive:true});
$("gameArea").addEventListener("touchmove",e=>{if(touchX==null)return;let x=e.touches[0].clientX,dx=x-touchX;if(Math.abs(dx)>8){move(dx/18);touchX=x}},{passive:true});
$("gameArea").addEventListener("touchend",()=>touchX=null);

if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
renderLevels();renderShop();renderEncy();updateCoins();
