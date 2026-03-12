let targetX = 0;
let targetY = 0;
let x = 0
let y = 0

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  //frameRate(4)
}

function draw() {
  
  
  background(220);
  
  
  //ellipse(0,height/2, 50);
  
  
  //ellipse(targetX,targetY, 50);
  
  x = lerp(x, targetX, 0.05)
  y = lerp(y, targetY, 0.05)
  
  line(x, y, mouseX, mouseY);
  
  let d = dist(x, y, mouseX, mouseY);
  
  //if distance between cursor and center of circle is greater than it's radius
  if(d > 50){
    
    fill(255)
    ellipse(width/2, height/2, 200)
  }
  else{
    
    fill(255, 0,0);
    ellipse(random(width), random(height), 200)
  }
  
  
  ellipse(x,y, 100);
  targetX = mouseX;
  targetY= mouseY;

}

// function mousePressed(){
//   targetX = mouseX;
//   targetY= mouseY;
// }