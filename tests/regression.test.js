import test from 'node:test';
import assert from 'node:assert/strict';
import { OllamaClient } from '../src/ollama.js';
import { VeritasDetector } from '../src/detector.js';
import { EventEmitter } from 'node:events';
const config = {model:'llama3.2:latest', timeoutSeconds: 5};
test('non-JSON missing-model response retains actionable error', async () => {
 const client = new OllamaClient(config, async () => new Response('Not found', {status:404}));
 await assert.rejects(client.ensureLocal(), {code:'MODEL_MISSING'});
});
test('empty successful model response is reported as invalid', async () => {
 const client = new OllamaClient(config, async () => new Response(null, {status:204}));
 await assert.rejects(client.ensureLocal(), {code:'MODEL_RESPONSE'});
});
test('concurrent detector readiness checks cannot overwrite pending request', async () => {
 const worker = new EventEmitter(); worker.send = () => {}; worker.kill = () => true;
 const detector = new VeritasDetector({processFactory:()=>worker});
 detector.status = async () => ({installed:true});
 const controller = new AbortController();
 const passage = 'This is a complete sentence with enough words for the detector. '.repeat(12);
 const first = detector.score(passage, controller.signal);
 const firstCheck = assert.rejects(first, {code:'CANCELLED'});
 try { await assert.rejects(detector.score(passage), {code:'DETECTOR_BUSY'}); }
 finally { controller.abort(); await firstCheck; }
});
