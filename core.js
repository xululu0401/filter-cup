(function(root){
  function num(v){ const n=Number(v); return Number.isFinite(n)?n:NaN; }
  function analyze(input){
    const dose=num(input.dose), beverage=num(input.beverage), tds=num(input.tds);
    const low=num(input.low), high=num(input.high);
    if(!(Number.isFinite(dose)&&Number.isFinite(beverage)&&Number.isFinite(tds)&&Number.isFinite(low)&&Number.isFinite(high)&&dose>=0.001&&dose<=1000&&beverage>=0.001&&beverage<=10000&&tds>=0.001&&tds<30&&low>=0.001&&low<100&&high>low&&high<=100)) throw new Error('请检查：粉重 0.001–1000 g、液重 0.001–10000 g、TDS ≥0.001% 且 <30%、目标 0.001–100% 且上限大于下限');
    const solubles=beverage*tds/100;
    const extraction=solubles/dose*100;
    let status=extraction<low?'偏低':extraction>high?'偏高':'落在目标区间';
    const target=(low+high)/2;
    const targetTds=dose*target/beverage;
    const targetBeverage=dose*target/tds;
    const delta=extraction-target;
    return {dose,beverage,tds,low,high,solubles,extraction,target,targetTds,targetBeverage,delta,status};
  }
  root.CoffeeCore={analyze};
})(typeof globalThis!=='undefined'?globalThis:this);
