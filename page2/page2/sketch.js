let bubbles = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
  background(255);
  colorMode(HSB, 360, 100, 100, 100); 
}

function draw() {
  background(0, 0, 100, 5); 
  for (let b of bubbles) {
    b.move();
    b.display();
  }
}

function mousePressed() {
  let newBubble = new Bubble(mouseX, mouseY);
  bubbles.push(newBubble);
}

class Bubble {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.d = random(30, 80);
    this.hue = random(0, 360); 
    this.alpha = random(50, 100); 
    this.xSpeed = random(-0.5, 0.5);
    this.ySpeed = random(-1, -0.2);
  }

  move() {
    this.x += this.xSpeed;
    this.y += this.ySpeed;
    this.alpha -= 0.2; 
  }

  display() {
    fill(this.hue, 80, 100, this.alpha);
    ellipse(this.x, this.y, this.d);
  }
}