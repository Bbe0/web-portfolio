let cols = 30;
let memory = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  rectMode(CENTER);
  for (let i = 0; i < cols; i++) {
    memory[i] = 0; 
  }
}

function draw() {
  background(0);

  let w = width / cols;
  let baseColor = color(255, 200, 0);
  let fadeColor = color(255, 0, 150);

  for (let i = 0; i < cols; i++) {
    if (mouseX > i * w && mouseX < (i + 1) * w) {
      memory[i] = 255;
    }

    memory[i] = max(0, memory[i] - 2);

    let currentColor = lerpColor(baseColor, fadeColor, 1 - memory[i] / 255);
    fill(red(currentColor), green(currentColor), blue(currentColor), memory[i]);

    rect(i * w + w / 2, height / 2, w - 4, height);
  }
}