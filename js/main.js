// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Draw circuit-trace dividers
  document.querySelectorAll('.trace').forEach(function (svg, i) {
    renderTrace(svg, i);
  });
});

function renderTrace(svg, seed) {
  var w = 1000, h = 28;
  svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
  svg.setAttribute('preserveAspectRatio', 'none');
  var segments = 3 + (seed % 3);
  var points = [];
  var x = 0;
  var y = h / 2;
  var d = 'M0 ' + y;
  var step = w / segments;
  for (var i = 1; i <= segments; i++) {
    var nx = Math.round(i * step);
    var ny = (i % 2 === 0) ? y - 8 : y + 8;
    if (i === segments) ny = y;
    d += ' L' + nx + ' ' + y + ' L' + nx + ' ' + ny;
    points.push([nx, ny]);
    y = ny;
  }
  var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  svg.appendChild(path);
  // via dots at a couple of points
  [0, Math.floor(points.length / 2)].forEach(function (idx) {
    if (!points[idx]) return;
    var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', points[idx][0]);
    c.setAttribute('cy', points[idx][1]);
    c.setAttribute('r', 3.5);
    svg.appendChild(c);
  });
}
