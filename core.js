(function(root){
  function num(v){ const n=Number(v); return Number.isFinite(n)?n:NaN; }
  function analyze(input){
    const dose=num(input.dose), beverage=num(input.beverage), tds=num(input.tds);
    const low=num(input.low), high=num(input.high);
    if(!(dose>0&&beverage>0&&tds>0&&tds<30&&low>0&&high>low)) throw new Error('请检查：粉重、液重、TDS 和目标区间必须有效');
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
