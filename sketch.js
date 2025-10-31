let balls = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  textFont('Comic Sans MS');
  textSize(60);
  fill(50, 50, 200);
  noStroke();


  balls.push(new Ball(random(width), random(height), color(255, 150, 200), "https://editor.p5js.org/bbe01108/sketches/Hx4BUif1-")); // pink
  balls.push(new Ball(random(width), random(height), color(150, 220, 255), "page2.html")); // blue
  balls.push(new Ball(random(width), random(height), color(255, 255, 180), "page3.html")); // yellow
}

function draw() {
  background(255);
  fill(255, 105, 180); // hot pink
  text("PLAYGROUND", width / 2, height / 2 - 150);
  for (let b of balls) {
    b.move();
    b.display();
  }
}

function mousePressed() {
  for (let b of balls) {
    if (b.isHovered(mouseX, mouseY)) {
      window.location.href = b.link;
      break;
    }
  }
}

class Ball {
  constructor(x, y, col, link) {
    this.x = x;
    this.y = y;
    this.radius = 40;
    this.col = col;
    this.link = link;
    this.vx = random(-3, 3);
    this.vy = random(-3, 3);
  }

  move() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < this.radius || this.x > width - this.radius) this.vx *= -1;
    if (this.y < this.radius || this.y > height - this.radius) this.vy *= -1;
  }

  display() {
    fill(this.col);
    ellipse(this.x, this.y, this.radius * 2);
  }

  isHovered(mx, my) {
    return dist(mx, my, this.x, this.y) < this.radius;
  }
}