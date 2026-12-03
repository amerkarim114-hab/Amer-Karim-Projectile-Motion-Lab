const P = require('./lib.js'); const assert = require('assert');
const near = (a, b, e) => assert(Math.abs(a - b) < (e || 1e-6), a + ' vs ' + b);
// textbook: 20 m/s at 30 deg from ground, g=9.8
let r = P.solve(20, 30, 0, 9.8);
near(r.T, 2 * 20 * 0.5 / 9.8); near(r.R, 20 * 20 * Math.sin(Math.PI / 3) / 9.8); near(r.H, 100 / (2 * 9.8) * 1, 1e-6);
// 45 deg maximizes range from ground
let best = 0, bestA = 0; for (let a = 1; a < 90; a++) { const R = P.solve(30, a, 0, 9.8).R; if (R > best) { best = R; bestA = a; } } assert.strictEqual(bestA, 45);
// horizontal launch from 45 m: t = sqrt(2h/g)
r = P.solve(10, 0, 45, 10); near(r.T, 3); near(r.R, 30); near(r.vEnd, Math.sqrt(100 + 900));
// vertical throw
r = P.solve(20, 90, 0, 10); near(r.T, 4, 1e-9); near(r.H, 20); near(r.R, 0, 1e-9);
// consistency: position at T has y=0, speed conservation (energy)
for (let i = 0; i < 500; i++) {
  const v0 = Math.random() * 50, a = Math.random() * 180 - 90, h = Math.random() * 100, g = 1 + Math.random() * 20;
  const s = P.solve(v0, a, h, g), p = P.pos(v0, a, h, g, s.T);
  near(p.y, 0, 1e-6); near(p.x, s.R, 1e-6);
  near(0.5 * s.vEnd ** 2, 0.5 * v0 * v0 + g * h, 1e-6);
}
assert.throws(() => P.solve(1, 1, -1, 9.8));
assert(P.steps(20, 30, 0, 9.8).length === 5);
console.log('ALL TESTS PASSED');
