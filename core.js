/* AS Repair Check. Independent local diagnostic helpers. */
(function(root){
  "use strict";
  const TESTS={display:"Экран",touch:"Сенсор",audio:"Динамик",vibration:"Вибрация"};
  const RESULTS={unset:"Не проверено",pass:"Без замечаний",fail:"Есть дефект"};
  function cellIndex(x,y,w,h,cols=8,rows=12){
    if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0||x<0||y<0||x>=w||y>=h)return -1;
    return Math.min(rows-1,Math.floor(y/h*rows))*cols+Math.min(cols-1,Math.floor(x/w*cols));
  }
  function report(statuses,coverage,peak,now=new Date()){
    return ["AS Repair Check v0.1.0", "Дата: "+now.toISOString(), ...Object.keys(TESTS).map(key=>TESTS[key]+": "+(RESULTS[statuses[key]]||RESULTS.unset)), "Сетка: "+coverage+"/96; максимум одновременных касаний: "+peak, "Ручной браузерный тест; не аппаратное заключение."].join("\n")+"\n";
  }
  const api={TESTS,RESULTS,cellIndex,report};
  if(typeof module==="object"&&module.exports)module.exports=api;else root.RepairCheck=api;
})(globalThis);
