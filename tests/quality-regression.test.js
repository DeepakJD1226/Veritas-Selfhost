import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectCandidate} from '../src/integrity.js';
import {validateInput} from '../src/validation.js';
import {buildMessages,buildReviewMessages} from '../src/rewrite.js';
test('technical abbreviations cannot silently change',()=>{
 const input=validateInput({text:'The WSN uses NSGA-III to select cluster heads.'});
 assert.ok(inspectCandidate(input,'The WSN uses NSGA-II to select cluster heads.').issues.some(x=>x.includes('abbreviations')));
 assert.equal(inspectCandidate(input,'Cluster heads in the WSN are selected using NSGA-III.').issues.length,0);
});
test('editor and reviewer explicitly preserve technical meaning',()=>{
 const input=validateInput({text:'The model reduced latency relative to the baseline.'});
 assert.match(buildMessages(input)[0].content,/precise terminology/);
 assert.match(buildReviewMessages(input,[])[0].content,/comparison baselines/);
});
