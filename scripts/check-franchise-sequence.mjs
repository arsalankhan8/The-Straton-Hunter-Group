import assert from 'node:assert/strict';
import { createServer } from 'vite';
const server = await createServer({server:{middlewareMode:true},appType:'custom'});
try {
  const {getFranchiseSequenceState:state} = await server.ssrLoadModule('/src/components/franchise/useFranchiseSequence.js');
  const distances = [-100,0,299,300,599,600,899,900,1200];
  assert.deepEqual(distances.map(d=>state(d,900).stage),[0,0,0,1,1,2,2,2,2]);
  assert.deepEqual([900,600,300,0].map(d=>state(d,900).stage),[2,2,1,0]);
  assert.equal(state(-100,900).progress,0);
  assert.equal(state(1200,900).progress,1);
  assert.deepEqual(state(100,0),{progress:0,stage:0});
  console.log('Franchise scroll sequence: all three stages, reverse progression, entry/exit clamping, and zero-travel fallback pass.');
} finally {await server.close();}
