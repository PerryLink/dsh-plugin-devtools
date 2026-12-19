import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyMonorepoWorkspaceAlignment } from './v2-monorepo-manifest.mjs';

test('verifyMonorepoWorkspaceAlignment flags misaligned packages', () => {
  assert.equal(
    verifyMonorepoWorkspaceAlignment([{ name: 'a', version: '1.0.0', dshBaseline: '0.3.0-rc.3' }]).aligned,
    true,
  );
  assert.deepEqual(
    verifyMonorepoWorkspaceAlignment([{ name: 'b', version: '1.0.0', dshBaseline: '0.2.3' }]).misaligned,
    ['b'],
  );
});
