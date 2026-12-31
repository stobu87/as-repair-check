"use strict";
const {TESTS,RESULTS,cellIndex,report}=RepairCheck;
const $=id=>document.getElementById(id);
const states=Object.fromEntries(Object.keys(TESTS).map(k=>[k,"unset"]));
let hits=new Set(),active=new Set(),peak=0,color=0;
const colors=[["black","Чёрный"],["white","Белый"],["red","Красный"],["green","Зелёный"],["blue","Синий"]];
function render(){
 Object.keys(TESTS).forEach(k=>{const el=$(k+"-status");el.textContent=RESULTS[states[k]];el.dataset.state=states[k];});
 document.querySelectorAll("[data-test]").forEach(b=>b.setAttribute("aria-pressed",String(states[b.dataset.test]===b.dataset.result)));
 $("report-title").textContent=Object.values(states).filter(s=>s!=="unset").length+" / 4 отмечено";
}
document.querySelectorAll("[data-test]").forEach(b=>b.addEventListener("click",()=>{const {test,result}=b.dataset;states[test]=states[test]===result?"unset":result;render();}));
const display=$("display-dialog");
function fillColor(){ $("color-fill").dataset.color=colors[color][0];$("color-label").textContent=colors[color][1]+" · "+(color+1)+"/5";$("color-next").textContent=color===4?"Завершить ✓":"Следующий цвет →";}
$("display-start").addEventListener("click",()=>{color=0;fillColor();display.showModal();});
$("color-next").addEventListener("click",()=>{if(color===4)display.close();else{color++;fillColor();}});
$("display-close").addEventListener("click",()=>display.close());
const touch=$("touch-dialog"),grid=$("grid"),cells=Array.from({length:96},()=>{const e=document.createElement("div");e.className="cell";e.setAttribute("aria-hidden","true");grid.append(e);return e;});
function touchSummary(){const t=hits.size+" из 96 ячеек · максимум одновременных касаний: "+peak;$("touch-count").textContent=t;$("touch-summary").textContent=t;}
function resetTouch(){hits.clear();active.clear();peak=0;cells.forEach(c=>c.classList.remove("hit"));touchSummary();}
function mark(e){
 const r=grid.getBoundingClientRect();
 for(const p of [...(e.getCoalescedEvents?.()||[]),e]){const i=cellIndex(p.clientX-r.left,p.clientY-r.top,r.width,r.height);if(i>=0&&!hits.has(i)){hits.add(i);cells[i].classList.add("hit");}}
 touchSummary();
}
$("touch-start").addEventListener("click",()=>{touch.showModal();touchSummary();});
$("touch-close").addEventListener("click",()=>touch.close());
touch.addEventListener("close",()=>active.clear());
$("touch-reset").addEventListener("click",resetTouch);
grid.addEventListener("pointerdown",e=>{if(e.pointerType!=="touch")return;active.add(e.pointerId);peak=Math.max(peak,active.size);grid.setPointerCapture(e.pointerId);mark(e);});
grid.addEventListener("pointermove",e=>{if(active.has(e.pointerId))mark(e);});
for(const event of ["pointerup","pointercancel","lostpointercapture"])grid.addEventListener(event,e=>{if(active.has(e.pointerId)&&event==="pointerup")mark(e);active.delete(e.pointerId);});
$("audio-start").addEventListener("click",async()=>{
 const b=$("audio-start"),info=$("audio-info");b.disabled=true;let ctx;
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error("Этот браузер не поддерживает аудиотест.");
  ctx=new Audio();await ctx.resume();const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime;
  osc.frequency.value=440;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.035,t+.04);gain.gain.setValueAtTime(.035,t+.45);gain.gain.linearRampToValueAtTime(0,t+.55);
  osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+.6);
  info.textContent="Тон воспроизводится. Оцените его на слух.";await new Promise(resolve=>{osc.onended=resolve;setTimeout(resolve,1500);});info.textContent="Тон завершён. Отметьте результат вручную.";
 }catch(e){info.textContent="Воспроизведение недоступно. Проверьте звук и браузер.";}finally{if(ctx)await ctx.close().catch(()=>{});b.disabled=false;}
});
$("vibration-start").addEventListener("click",()=>{const info=$("vibration-info");try{info.textContent=typeof navigator.vibrate==="function"&&navigator.vibrate(120)?"Импульс запрошен. Подтвердите его вручную.":"Вибрация недоступна в этом браузере.";}catch{info.textContent="Вибрация недоступна в этом браузере.";}});
$("export").addEventListener("click",()=>{
 const blob=new Blob([report(states,hits.size,peak)],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="AS-repair-check.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$("report-status").textContent="Отчёт подготовлен для скачивания.";
});
render();touchSummary();
