function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(0, 0, 255); // Blue

  // Face
  fill(255, 255, 0); // Yellow
  ellipse(width / 2, height / 2, width / 2, height / 1.5);

  // Eyes
  fill(255); // White color for the eyes
  ellipse(width / 2 - width / 8, height / 2 - height / 10, width / 10, height / 10);
  ellipse(width / 2 + width / 8, height / 2 - height / 10, width / 10, height / 10);

  // Pupils
  fill(0, 0, 200); // Darker Blue for pupils
  ellipse(width / 2 - width / 8, height / 2 - height / 10, width / 20, height / 20);
  ellipse(width / 2 + width / 8, height / 2 - height / 10, width / 20, height / 20);

  // Mouth
  fill(255, 0, 0); // Red color for the mouth
  rect(width / 2 - width / 16, height / 2 + height / 8, width / 8, height / 20, 5);
  
  //Nose
  fill(200, 200, 0); // Darker Yellow
  triangle(width / 2, height / 2, width / 2 - 20, height / 2 + 40, width / 2 + 20, height / 2 + 40);


}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
