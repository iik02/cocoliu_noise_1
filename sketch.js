let nPosX, nPosY, nSpeed, d;


function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background(255,10);



  //seeing the noise pattern
  nPosX = 500;
  nPosY = 5000;

  nSpeed = 0.012;

  d = random (50);

}

function draw() {

let xNoise = noise(nPosX += nSpeed);
let yNoise = noise(nPosY += nSpeed);

let xMove = map(xNoise, 0, 1, 0, width);
let yMove = map(yNoise, 0, 1, 0, height);

strokeWeight(0);
fill(0, 10);
circle (xMove, yMove, d);



}
