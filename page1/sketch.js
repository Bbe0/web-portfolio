let flowers = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  noStroke();
  background(255);

  // 添加键盘监听
  window.addEventListener("keydown", (event) => {
    const key = event.key;
    if (key >= '0' && key <= '9') {
      let newFlower = new Flower(random(width), random(height));
      flowers.push(newFlower);
    }
  });
}

function draw() {
  background(255, 30); 
  for (let f of flowers) {
    f.move();
    f.display();
  }
}

class Flower {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.numPetals = int(random(3, 10));
    this.centerDiameter = random(30, 80);
    this.petalLength = random(30, 100);
    this.petalWidth = random(20, 60);
    this.petalCol = color(random(255), random(255), random(255));
    this.centerCol = color(random(255), random(255), random(255));

    this.xV = random(-1, 1);
    this.yV = random(-1, 1);
    this.rotation = 0;
    this.rV = random(-1, 1);
  }

  display() {
    push();
    translate(this.x, this.y);
    rotate(this.rotation);

    fill(this.petalCol);
    for (let i = 0; i < this.numPetals; i++) {
      ellipse(50, 0, this.petalLength, this.petalWidth);
      rotate(360 / this.numPetals);
    }

    fill(this.centerCol);
    ellipse(0, 0, this.centerDiameter);
    pop();
  }

  move() {
    this.x += this.xV;
    this.y += this.yV;
    this.rotation += this.rV;

    if (this.x < -this.petalLength) this.x = width + this.petalLength;
    if (this.x > width + this.petalLength) this.x = -this.petalLength;
    if (this.y < -this.petalLength) this.y = height + this.petalLength;
    if (this.y > height + this.petalLength) this.y = -this.petalLength;
  }
}