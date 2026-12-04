import test from 'node:test';import assert from 'node:assert/strict';import {defaults,validateConfig,generateArchitecture,graphSVG} from '../src/lib/builder.mjs';
test('complete graph',()=>{const g=generateArchitecture(defaults);assert.equal(g.nodes.length,9);assert.ok(g.edges.every(e=>g.nodes.some(n=>n.id===e.source)&&g.nodes.some(n=>n.id===e.target)))});
test('sensitive data stays local',()=>{const g=generateArchitecture({...defaults,security:'sensitive',placement:'cloud'});assert.equal(g.placement,'local');assert.ok(g.warnings.length)});
test('reject malformed settings',()=>{assert.throws(()=>validateConfig({...defaults,placement:'unknown'}));assert.throws(()=>validateConfig({...defaults,systems:'a'.repeat(181)}))});
test('SVG escapes text',()=>{const g=generateArchitecture({...defaults,systems:'<script>alert(1)</script>'});const svg=graphSVG(g.nodes,g.edges);assert.ok(svg.startsWith('<svg'));assert.ok(!svg.includes('<script>'));assert.ok(svg.includes('&lt;script&gt;'))});
