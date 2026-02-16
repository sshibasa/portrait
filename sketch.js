let pixelSize = 20;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
}

function draw() {
  background(220); // Light gray background
  
  // Pixel art grid definition for a girl face
  // 0: empty, 1: hair, 2: skin, 3: eye white, 4: eye pupil, 5: cheek, 6: mouth, 7: bow
  let grid = [
    [0, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 7, 7, 7, 7, 0, 0, 0, 0, 0], // Bow
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0], // Top Hair
    [1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1], // Forehead
    [1, 1, 2, 3, 3, 2, 2, 3, 3, 2, 1, 1], // Eyes Top
    [1, 1, 2, 3, 4, 2, 2, 3, 4, 2, 1, 1], // Eyes Pupil
    [1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1], // Cheeks area
    [1, 1, 5, 2, 2, 2, 2, 2, 2, 5, 1, 1], // Blush
    [1, 1, 2, 2, 2, 6, 6, 2, 2, 2, 1, 1], // Mouth
    [1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1], // Chin
    [0, 1, 1, 1, 2, 2, 2, 2, 1, 1, 1, 0], // Neck/Lower Hair
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0]  // Long Hair Ends
  ];

  let rows = grid.length;
  let cols = grid[0].length;
  
  // Calculate pixel size to fit screen nicely
  let sizeW = width / (cols + 4);
  let sizeH = height / (rows + 4);
  pixelSize = min(sizeW, sizeH);
  
  // Calculate offset to center the drawing
  let offsetX = (width - cols * pixelSize) / 2;
  let offsetY = (height - rows * pixelSize) / 2;

  translate(offsetX, offsetY);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let type = grid[y][x];
      
      if (type !== 0) {
        fill(getColor(type));
        rect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
      }
    }
  }
}

function getColor(type) {
  switch (type) {
    case 1: return color(20, 20, 20); // Black Hair
    case 2: return color(255, 224, 189); // Skin
    case 3: return color(255); // Eye White
    case 4: return color(0); // Black Pupil
    case 5: return color(255, 180, 180); // Pink Cheek
    case 6: return color(200, 50, 50); // Red Mouth
    case 7: return color(255, 50, 50); // Red Bow
    default: return color(0, 0); // Transparent
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}