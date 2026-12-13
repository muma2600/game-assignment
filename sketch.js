//sketch.js ,the main game
let gameState = "Start";    //the screen player on, such as "start", "playing", "gameover"
let platforms = [];         //a list of all platforms
let player;
let score = 0;              //how far Jack has climbed
let highScore = 0;
const platformWidth = 60;

function setup() {
  createCanvas(400, 600);
  textAlign(CENTER, CENTER);
  
}

function draw() {
  if (gameState === "Start") {
    drawStartScreen();
  } else if (gameState === "playing") {
    playGame();
    
  } else if (gameState === "gameover") {
    drawGameOverScreen();
  }
}

//Game Logic
function resetGame() {
  platforms = [];
  score = 0;
  player = new Player(width / 2 - 15, height - 102);
  //
  platforms.push(new LeafPlatform(width / 2 - platformWidth / 2, height - 60));
  generatePlatforms();
}

function playGame() {
  player.update();
  for (let p of platforms) {
    p.update();
  }
  //check if Jack lands on a platform
  for (let p of platforms) {
    if (player.land(p)) {
      player.jump();
      p.land();
      break;
    }    
  }
  //scroll up when Jack goes above the middle
  if (player.y < height / 2) {
    let scroll = height / 2 -player.y;
    pleyer.y = height / 2;
    for (let p of platforms) {
      p.y += scroll;
    }
    score += scroll;
  }
  //remove the platforms that are below the screen or broken
  for (let i = platforms.length - 1; i >= 0; i--) {
    if (platforms[i].y > height || platforms[i].broken) {
      platforms.splice(i, 1);
    }
  }
  generatePlatforms();

  drawBackground();
  for (let p of platforms) {
    p.display();
  }
  player.display();
  drawScore();

    //if Jack fell off the bottom of the screen, game is over
    if (player.y > height) {
      highScore = max(highScore,
        floor(score / 10));
      gameState = "gameover";
    }
  }
  // find the y of the highest platform
  function highestY() {
    let top = height;
    for (let p of platforms) {
      if (p.y < top) {
        top = p.y;
      }
    }
    return top;
  }
  // keep adding platforms above the screen
  function generatePlatforms() {
    while (hightestY() > -50) {
      let newY = highestY() - random(60 ,110);
      platforms.push(createPlatform(random(width - platformWidth), newY));
    }
  }
  //screens
  function drawBackground() {
   background(30, 80, 60);
  }
  function drawScore() {
    noStroke();
    fill(255);
    textSize(25);
    text("Height:" + floor(score / 10), width / 2, 24);
  }
  function drawStartScreen() {
    drawBackground();
    fill(255);
    textSize(35);
    text("Jack and the Beanstalk", width / 2, 200);
    textSize(15);
    text("Climb up to the giant", width / 2, 280);
    text("Move: arrow keys", width / 2, 340);
    text("Click to start", width / 2, 380);
    
  }
  function drawGameOverScreen() {
    drawBackground();
    noStroke();
    fill(255);
    textSize(35);
    text("Game over", width / 2, 200);
    textSize(15);
    text("Height:" + floor(score / 10), width / 2, 270);
    text("Best:" + highScore, width / 2, 300);
    textSize(15);
    text("Click to play again", width / 2, 370);
  }
  //input
  function startGame() {
    resetGame();
    gameState = "playing";
    
  }
  function keyPressed() {
   if (keyCode === LEFT_ARROW || keyCode === RIGHT_ARROW) 
   {return false;
   }
    
    
  }
  function mousePressed() {
   if(gameState === "Start" || gameState === "gameover") {
      startGame();
    }
  }











