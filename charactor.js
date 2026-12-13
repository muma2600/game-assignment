//charactor
class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 30;
    this.h = 40;
    this.velocityY = 0;
    this.gravity = 0.4;
    this.jumpStrength = -11;
    this.speedX = 5;
  }
  update() {
    //move left and right with arrow keys
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= this.speedX;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      this.x += this.speedX;
    }
    //if Jack leaves one side of the screen, he comes back on the other side
    if (this.x > width) this.x = -this.w;
    if (this.x + this.w < 0) this.x = width;
    //gravity
    this.velocityY += this.gravity;
    this.y += this.velocityY;          //Replaced 'velocity' with 'velocityY', because velocity doesn't exist on Player, if this was not fixed, Jack would disapeared.
    
    
  }
  land(platform) {
    let landing = this.y + this.h;
    let beforeLanding = landing - this.velocityY;
    let overlapsX = this.x + this.w > platform.x && this.x < platform.x + platform.w;
    return this.velocityY > 0 && overlapsX && beforeLanding <= platform.y && landing >= platform.y;
  }
  jump() {
    this.velocityY = this.jumpStrength;
  }
  display() {
    noStroke();
    fill(60, 100, 200);
    //blue shirt
    rect(this.x, this.y + 20, this.w, this.h - 20, 5);
    fill(235, 235, 200);
    //skin
    ellipse(this.x + this.w / 2, this.y + 12, 25, 25);
    fill(240, 130, 30);
    //hat
    arc(this.x + this.w / 2, this.y + 12, 26, 26, PI, TWO_PI);
  }
}
