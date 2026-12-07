const test=require('node:test'); const assert=require('node:assert/strict'); globalThis.CoffeeCore={}; require('../core.js');
const A=globalThis.CoffeeCore.analyze;
test('default anchor',()=>{const r=A({dose:20,beverage:300,tds:1.35,low:18,high:22}); assert.equal(r.solubles,4.05); assert.equal(Number(r.extraction.toFixed(3)),20.25); assert.equal(r.status,'落在目标区间');});
test('low and high',()=>{assert.equal(A({dose:20,beverage:300,tds:1,low:18,high:22}).status,'偏低'); assert.equal(A({dose:20,beverage:300,tds:1.8,low:18,high:22}).status,'偏高');});
test('target reverse',()=>{const r=A({dose:20,beverage:300,tds:1.2,low:18,high:22}); assert.equal(Number(r.targetTds.toFixed(4)),1.3333); assert.equal(Number(r.targetBeverage.toFixed(3)),333.333);});
test('invalid',()=>{assert.throws(()=>A({dose:0,beverage:300,tds:1.2,low:18,high:22})); assert.throws(()=>A({dose:20,beverage:300,tds:1.2,low:22,high:18}));});
