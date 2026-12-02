
function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);

  canvas.position(0, 0);
  canvas.style("position", "fixed");
  canvas.style("pointer-events", "none");
  canvas.style("z-index", "9999");
}

function draw() {
  clear();

  // white sparkles
  sparkle(mouseX - 10, mouseY + 12, 4);
  sparkle(mouseX + 7, mouseY + 17, 3);
  sparkle(mouseX - 4, mouseY + 23, 2);
}

function sparkle(x, y, s) {
  stroke(255);
  strokeWeight(1);

  line(x - s, y, x + s, y);
  line(x, y - s, x, y + s);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}