import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { slotAt, startServer } from './helpers/server.js';

let app;
beforeEach(async () => { app = await startServer('2026-12-17T10:00:00+05:30'); });
afterEach(async () => { await app.close(); });

test('example: the health check answers', async () => {
  const res = await app.get('/api/health');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { ok: true });
});

const hold = (hour, phone = '9826012345') => app.post('/api/holds', {
  slotId: `VN-C1-2026-12-17-${hour}`, name: 'Arjun', phone,
});

test('section 3: exactly 60 minutes of notice is allowed in IST', async () => {
  app.setNow('2026-12-17T17:00:00+05:30');
  assert.equal((await hold('18')).status, 201);
  app.setNow('2026-12-17T10:00:00+05:30');
});

test('section 3: expired holds no longer count toward the phone limit', async () => {
  assert.equal((await hold('18', '919826012345')).status, 201);
  assert.equal((await hold('19', '09826012345')).status, 201);
  assert.equal((await hold('20')).body.error.code, 'HOLD_LIMIT');
  app.setNow('2026-12-17T10:10:00+05:30');
  assert.equal((await hold('20')).status, 201);
  app.setNow('2026-12-17T10:00:00+05:30');
});

test('section 6: releasing twice frees the slot and is safe to retry', async () => {
  const h = await hold('21');
  const url = `/api/holds/${h.body.holdId}`;
  assert.equal((await app.del(url)).status, 204);
  assert.equal((await app.del(url)).status, 204);
  assert.equal((await hold('21')).status, 201);
});

test('section 5: a confirmed hold remains idempotent after its expiry', async () => {
  const h = await hold('22');
  const url = `/api/holds/${h.body.holdId}/confirm`;
  const first = await app.post(url);
  app.setNow('2026-12-17T10:10:00+05:30');
  assert.deepEqual((await app.post(url)).body, first.body);
  app.setNow('2026-12-17T10:00:00+05:30');
});

test('sections 1 and 2: Friday late slots and Christmas football pricing', async () => {
  const friday = await app.get('/api/slots?pitch=VN-C1&date=2026-12-18');
  assert.equal(slotAt(friday.body, '23:00').end, '24:00');
  const christmas = await app.get('/api/slots?pitch=RAU-F1&date=2026-12-25');
  assert.equal(slotAt(christmas.body, '19:00').pricePaise, 180000);
});

test('section 8: the database rejects a second booking for a slot', async () => {
  const h = await hold('23');
  assert.equal(h.status, 404); // Thursday closes at 23:00.
  const valid = await hold('17');
  const confirmed = await app.post(`/api/holds/${valid.body.holdId}/confirm`);
  assert.equal(confirmed.status, 200);
  app.db.prepare(`INSERT INTO holds
    SELECT 'other-hold', slot_id, pitch_id, phone, name, amount_paise, 'released', created_at, expires_at
    FROM holds WHERE id = ?`).run(valid.body.holdId);
  assert.throws(() => app.db.prepare(`
    INSERT INTO bookings (ref, hold_id, slot_id, phone, amount_paise, created_at)
    SELECT 'KB-OTHER1', 'other-hold', slot_id, phone, amount_paise, created_at FROM bookings WHERE ref = ?
  `).run(confirmed.body.bookingRef), /UNIQUE constraint failed/);
});
