let tie, redshot, blueshot, redsnap, bluesnap;
let redMove = null;
let blueMove = null;
let redScore = 0;
let blueScore = 0;
let maxScore = 99;

function preload(){
  tie = loadImage('imgs/tie.png');
  redshot = loadImage('imgs/redshot.png');
  blueshot = loadImage('imgs/blueshot.png');
  redsnap = loadImage('imgs/redsnap.png');
  bluesnap = loadImage('imgs/bluesnap.png');

}

function setup() {
  createCanvas(windowWidth, windowHeight);
}


function draw() {
  background(0);
  rectMode(CENTER);
  noStroke(0);
  fill('yellow');
  textFont('Brush Script MT');
  textSize(65);
  textAlign(CENTER);
  text('Wrestle!', width/2,60);
  textFont('Impact');
  textSize(40);
  textAlign(LEFT);
  fill('red');
  text('Player 1', 60, 60);
  textAlign(RIGHT);
  fill('blue');
  text('Player 2',width-60, 60);
  textSize(15);
  fill('yellow');
  textFont('Arial');
  textAlign(CENTER);
  text('Player 1 use the "W", "S", and "D" keys to fight. Player 2 use the  Left Arrow, Up Arrow, and Down Arrow keys to fight.',width/2, height-40);
  text('Wrestling Game similar to "Rock, Paper, Scissors." Block Beats Shoot, Shoot Beats Snap, and Snap Beats Block. Start game by pressing "S" and Down Arrow Key.',width/2, height-20);
  fill('white');
  textSize(100);
  textFont('NBA Bulls');
  text(redScore, 125, 150);
  text(blueScore, width-125,150 );
  fill('purple');
  stroke('white');
  circle(width/2, height/2, 700,700);
  strokeWeight(10);
  circle(width/2, height/2, 300,300);
  rectMode(CENTER);
  rect(width/2, height/2,150,50);
  //image(myWrestleImage, 0,0);
  if (blueMove == "Shoot" && redMove == "Block") {
    image(redsnap, width/2-300, height/2-300, 600,600);
  }
  else if (blueMove == "Shoot" && redMove == "Snap") {
    image(blueshot, width/2-300, height/2-300, 600,600);
  }
  else if (blueMove == "Shoot" && redMove == "Shoot") {
    image(tie, width/2-300, height/2-300, 600,600);
  }
  else if (blueMove == "Block" && redMove == "Snap") {
    image(redsnap, width/2-300, height/2-300, 600,600);
  }
  else if (blueMove == "Block" && redMove == "Shoot") {
    image(bluesnap, width/2-300, height/2-300, 600,600);
  }
  else if (blueMove == "Block" && redMove == "Block") {
    image(tie, width/2-300, height/2-300, 600,600);
  }
  else if (blueMove == "Snap" && redMove == "Shoot") {
    image(redshot, width/2-300, height/2-300, 600,600);
  }
  else if (blueMove == "Snap" && redMove == "Snap") {
    image(tie, width/2-300, height/2-300, 600,600);
  }
  else if (blueMove == "Snap" && redMove == "Block") {
    image(bluesnap, width/2-300, height/2-300, 600,600);
  }

}

function keyPressed(){
  if ( keyCode === UP_ARROW) {
    blueMove = "Block";
  }
  else if (keyCode === DOWN_ARROW){
    console.log("shot");
    blueMove = "Shoot";
  }
  else if (keyCode === LEFT_ARROW) {
    blueMove = "Snap";
  }
  else if (key === "s"){
    redMove = "Shoot";
  }
  else if (key === "w") {
    redMove = "Block";
  }
  else if (key === "d") {
    redMove = "Snap";
  }

  if (redMove != null && blueMove !=null && redScore < 99 && blueScore < 99) {
   if (redMove == blueMove) {

   }
   else if (redMove == "Shoot" && blueMove == "Snap"){
      redScore += 1;
   }
   else if (redMove == "Shoot" && blueMove == "Block"){
      blueScore += 1;
   }
   else if (redMove == "Block" && blueMove == "Shoot"){
      redScore += 1;
   }
   else if (redMove == "Block" && blueMove == "Snap"){
      blueScore += 1;
   }
   else if (redMove == "Snap" && blueMove == "Shoot"){
      blueScore += 1;
   }
   else if (redMove == "Snap" && blueMove == "Block"){
    redScore += 1;
   }
  //  redMove = null;
  //  blueMove = null;
  }

}
