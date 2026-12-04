import test from 'node:test';import assert from 'node:assert/strict';import {assess,questions,dimensions} from '../src/data/assessment.mjs';
const all=v=>Object.fromEntries(questions.map(q=>[q.id,v]));
test('32 questions and 8 dimensions',()=>{assert.equal(questions.length,32);assert.equal(dimensions.length,8)});
test('all unknown',()=>{const r=assess(all(null));assert.equal(r.score,null);assert.equal(r.confidence,0);assert.equal(r.answered,32)});
test('boundary levels',()=>{for(const [v,level] of [[0,'Начальный'],[1,'Начальный'],[2,'Экспериментальный'],[3,'Функциональный'],[4,'Интегрированный'],[5,'Системный']]){const r=assess(all(v));assert.equal(r.score,v*20);assert.equal(r.level,level);assert.equal(r.confidence,100)}});
test('unknown reduces confidence not maturity',()=>{const r=assess({...all(null),[questions[0].id]:5});assert.equal(r.score,100);assert.equal(r.confidence,100/32);assert.equal(r.results[1].score,null)});
test('equal weight',()=>{const r=assess({'0-0':5,'1-0':0,'1-1':0,'1-2':0,'1-3':0});assert.equal(r.score,50);assert.equal(r.confidence,5/32*100)});
test('reject invalid',()=>{assert.throws(()=>assess({'0-0':6}),RangeError);assert.throws(()=>assess({'0-0':2.5}),RangeError)});
