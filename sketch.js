// Retro Bowling Alley Carpet ugly style carpet 
let colors = [
  
  //bright pink
  [255, 100, 200],  
  
 //orange
  [0, 255, 200], 
  
 //yellow
  [255, 255, 0],    
 
  //blue
  [0, 170, 255],    
  
  // orange
  [255, 140, 0]     

];

function setup() {
  createCanvas(windowWidth, windowHeight);
  noLoop(); 
}

function draw() {
  
  // dark gray background
  background(30); 

 //use the for loop 
  for (let y = 50; y < height; y += 100) {
    for (let x = 50; x < width; x += 100) {
      drawMotif(x, y);
    }
  }
}

function drawMotif(cx, cy) {
  // pick random colors from the array
  let c1 = colors[int(random(colors.length))];
  let c2 = colors[int(random(colors.length))];

  // 1) outer circle
  noFill();
  stroke(c1[0], c1[1], c1[2]);
  strokeWeight(1);
  ellipse(cx, cy, 140);

  // 2) inner filled circle
  noStroke();
  fill(c2[0], c2[1], c2[2]);
  ellipse(cx, cy, 5);

  // 3) small dots 
  fill(55);
  for (let i = 0; i < 1; i++) {
    ellipse(cx + i * 12 - 18, cy + 35, 8);
  }
}


//used nested for loops https://p5js.org/reference/p5/for/

