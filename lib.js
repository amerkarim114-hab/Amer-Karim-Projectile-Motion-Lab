// Amer Karim Projectile Motion: launch from height h0 (m) with speed v0 (m/s) at angle theta (deg), g in m/s^2, no air resistance.
(function (root) {
  function solve(v0, thetaDeg, h0, g) {
    if (!(v0 >= 0) || !(g > 0) || !(h0 >= 0)) throw new Error('v0>=0, g>0, h0>=0 required');
    var th = thetaDeg * Math.PI / 180;
    var vx = v0 * Math.cos(th), vy = v0 * Math.sin(th);
    var disc = vy * vy + 2 * g * h0;
    var T = (vy + Math.sqrt(disc)) / g;
    var R = vx * T;
    var tPeak = vy > 0 ? vy / g : 0;
    var H = h0 + (vy > 0 ? vy * vy / (2 * g) : 0);
    var vyEnd = vy - g * T;
    var vEnd = Math.sqrt(vx * vx + vyEnd * vyEnd);
    var landAngle = Math.atan2(-vyEnd, vx) * 180 / Math.PI;
    return { vx: vx, vy: vy, T: T, R: R, tPeak: tPeak, H: H, vEnd: vEnd, landAngle: landAngle };
  }
  function pos(v0, thetaDeg, h0, g, t) {
    var th = thetaDeg * Math.PI / 180;
    return { x: v0 * Math.cos(th) * t, y: h0 + v0 * Math.sin(th) * t - 0.5 * g * t * t };
  }
  function f(n) { return (Math.round(n * 100) / 100).toString(); }
  function steps(v0, thetaDeg, h0, g) {
    var r = solve(v0, thetaDeg, h0, g);
    return [
      'Components: vx = v0 cos(theta) = ' + f(v0) + ' x cos(' + f(thetaDeg) + ') = ' + f(r.vx) + ' m/s ; vy = v0 sin(theta) = ' + f(r.vy) + ' m/s',
      'Time of flight: solve h0 + vy t - (1/2) g t^2 = 0 gives t = (vy + sqrt(vy^2 + 2 g h0)) / g = ' + f(r.T) + ' s',
      'Range: R = vx t = ' + f(r.vx) + ' x ' + f(r.T) + ' = ' + f(r.R) + ' m',
      'Maximum height: H = h0 + vy^2 / (2 g) = ' + f(r.H) + ' m (reached at t = ' + f(r.tPeak) + ' s)',
      'Impact: vy_end = vy - g t = ' + f(r.vy - g * r.T) + ' m/s, speed = ' + f(r.vEnd) + ' m/s, angle below horizontal = ' + f(r.landAngle) + ' deg'
    ];
  }
  var api = { solve: solve, pos: pos, steps: steps };
  if (typeof module !== 'undefined') module.exports = api; else root.Proj = api;
})(this);
