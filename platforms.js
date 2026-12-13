//platform.js
//all platforms share a common class
class Platform {
  constructor(x,y) {
    this.x = x;
    this.y = y;
    this.w = 60;
    this.h = 15;
    this.col = [ 70, 150, 80];
    this.broken = false; //only bean platform set this as true
      }
  update() {}   //special features of different platforms
  land() {}     //runs when Jack lands on the platform

  display() {
    fill(this.col);
    noStroke();
    rect(this.x, this.y, this.w, this.h, 6);  //basic look of platform
  }
}

// Leaf platforms, static
class LeafPlatform extends Platform {
  constructor(x, y) {
    super(x, y);
    this.col = [88, 170, 80];
  }
  display() {
    push();     //save the drawing
    let cx = this.x + this.w / 2;
    let cy = this.y + this.h / 2;
    noStroke();
    fill( 50, 120, 60);    //dark bottom
    ellipse(cx, cy + 2, this.w, this.h);
    fill(this.col);        //leaf body
    ellipse(cx, cy, this.w, this.h);
    fill(130, 200, 100);   //light top
    ellipse(cx, cy - 2, this.w * 0.8, this.h * 0.4);
    stroke (40, 100, 50);
    strokeWeight(1.5);
    line(this.x + 6, cy, this.x + this.w - 6, cy); //main line in the middle
    strokeWeight(1);
    for (let i = 0; i < 4; i++) {
      let vx = this.x + 16 + i * 12;
      line(vx, cy, vx + 4, cy - 4);
      line(vx, cy, vx + 4, cy + 4);
      
    }  //small line on the side
    strokeWeight(2.5);
    line(this.x + 3, cy, this.x - 7, cy +5); //small stem on sides
    pop();      //go back to the saved style
    }
}
// Cloud, moving platform
class CloudPlatform extends Platform {
  constructor(x, y) {
    super(x, y);
    this.col = [240, 250, 255];
    this.speed = random(1, 3);    //each cloud has its own speed
  }
  update() {
    this.x += this.speed;
    // bounce back when a side of a cloud reaches the edge of the canvas
    if (this.x < 0 || this.x + this.w > width) {
      this.speed *= -1 ;
          }
  }
  display() {
    push();
    noStroke();
    let puffs = [[0.2, 1.2], [0.4, 2], [0.65, 1.7], [0.8, 1.2]];     //each puff is [place form left to right(0-1), size compared to the height]
    let cy = this.y + this.h * 0.6;
    fill(200, 220, 240);    //blue shadow
    for (let p of puffs) {
      ellipse(this.x + this.w * p[0], cy + 3, this.h * p[1]);
    }
    fill(this.col);        //white cloud on top
    for (let p of puffs) {
      ellipse(this.x + this.w * p[0], cy, this.h * p[1]);
    }
    rect(this.x + 4, cy - 1, this.w - 8, this.h * 0.5, 5); // flat bottom fills the gap
    pop();
  }
}

// Bean, breaking platform
class BeanPlatform extends Platform {
  constructor(x, y) {
    super(x, y);
    this.col = [150, 95, 50];
    }
  land() {
    this.broken = true;         //mark it as broken
  }
  display() {
    push();
    let cx = this.x + this.w / 2;
    let cy = this.y + this.h / 2;
    noStroke();                
    fill(100, 60, 40);         //dark bottom
    ellipse(cx, cy + 2, this.w, this.h);
    fill(this.col);            //bean body
    ellipse(cx, cy, this.w, this.h);
    fill(200, 150, 100);       //light spot
    ellipse(this.x + this.w * 0.35, this.y + this.h * 0.3, this.w * 0.35, this.h * 0.25);
    pop();
  }
}
//Random platform type
function createPlatform(x, y) {
  let r = random();
  if (r < 0.55) return new LeafPlatform(x, y);
  if (r < 0.8) return new CloudPlatform(x, y);
  return new BeanPlatform(x, y);
}
