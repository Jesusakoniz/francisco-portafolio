const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
});

(function loop() {
  rx += (mx - rx - 14) * 0.1;
  ry += (my - ry - 14) * 0.1;
  ring.style.transform = `translate(${rx}px, ${ry}px)`;
  requestAnimationFrame(loop);
})();

document.querySelectorAll('a, .btn').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.width = ring.style.height = '44px'; });
  el.addEventListener('mouseleave', () => { ring.style.width = ring.style.height = '28px'; });
});
