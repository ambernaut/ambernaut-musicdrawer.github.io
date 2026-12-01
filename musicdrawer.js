//note: use ctrl/Cmd + t to auto format your code (indentations)

var img;
//var img2;
//var img3;
var initials ='ar'; // your initials
var choice = '1'; // starting choice, so it is not empty
var screenbg = 250; // off white background
var lastscreenshot=61; // last screenshot never taken

let button; //https://p5js.org/reference/p5/createButton/

function preload() {
  // preload() runs once, it may make you wait
  //  img = loadImage('cat.png');  // cat.jpg needs to be next to this .js file
  // you can link to an image on your github account
  img = loadImage('https://arao-sjsu.github.io/images/cat.jpg');
  //  img2 = loadImage('https://arao-sjsu.github.io/images/round.png');
  //  img3 = loadImage('https://veryprofessional3d.github.io/images/rainbow.gif');
}

function setup() {
  createCanvas(600, 600);  // canvas size
  background(screenbg);   // use our background screen color

  button = createButton('clear canvas');
  button.position(500, 645);
  //call clear_print() when the button is pressed
  button.mousePressed(clear_print);

  button = createButton('save img');
  button.position(500, 620);
  //call saveme() when the button is pressed
  button.mousePressed(saveme);
  
  button = createButton('help text');
  button.position(500, 670);
  //call helptext() when the button is pressed
  button.mousePressed(helpText);
  
  //want to style your buttons?? https://editor.p5js.org/msboyles/sketches/Vdfl8pLCB_
  //use css - https://editor.p5js.org/kjhollen/sketches/58WL8zYu1
  
  helpText();
  
  
}

function draw() {

  if (keyIsPressed) {
    choice = key; // set choice to the key that was pressed
  }
  if (mouseIsPressed) {
    newkeyChoice(choice);  // if the mouse is pressed call newkeyChoice
  }
}

function newkeyChoice(toolChoice) { //toolchoice is the key that was pressed
  // the key mapping if statements that you can change to do anything you want.
  // just make sure each key option has the a stroke or fill and then what type of
  // graphic functionx

  if (toolChoice == '1' ) {  // first tool

    stroke(0, 204, 204);
    strokeWeight(2);
    multiLine(4, 6);
  } else if (toolChoice == '2') { // second tool

    strokeWeight(5);
    stroke(0, 102, 204);
    musicNote(mouseX, mouseY, 14);
  } else if (toolChoice == '3') { // third tool

    stroke(255, 153, 255);
    headphones(mouseX, mouseY, 40);
  } else if (toolChoice == '4') {

    strokeWeight(2);
    stroke(0, 0, 255);
    noFill();
    circle(mouseX, mouseY, pmouseX, pmouseY);
  } else if (key == '5') { // this tool calls a function
    stroke(76, 0, 153);
    testbox(178, 102, 255);
    testbox(178, 102, 255);

    // make testbox do something!
    //   line(mouseX, mouseY, pmouseX, pmouseY);
  } else if (toolChoice == '6') {

    stroke(204, 0, 102);
    line(mouseX, mouseY, pmouseX, pmouseY);
  } else if (toolChoice == '7') {

    stroke(255, 128, 0);
    strokeWeight(1);
    fill(255, 128, 0);
    line(mouseX, mouseY, 20, 20);
    rotate(0);
  } else if (toolChoice == '8') {

    stroke(0);
    strokeWeight(1);
    fill(153, 255, 204, 80);
    circle(mouseX, mouseY, 20, 20);
  } else if (toolChoice == '9') {

    stroke(0, 38, 255);
    strokeWeight(1);
    fill(102, 204, 0, random(255));
    star(mouseX, mouseY, 10, 25, 5);
  } else if (toolChoice == '0') {
    let musicWords = ['music'];
    if (dist(mouseX, mouseY, pmouseX, pmouseY) > 25) {
      push();
      textAlign(CENTER, CENTER);
      textSize(random(14, 28));
      fill(random(255), random(255), random(255)); // random RGB color
      noStroke();
      let word = random(musicWords);
      text(word, mouseX, mouseY);
      pop();
    }
  } else if (toolChoice == 'g' || toolChoice == 'G') { // g places the image we pre-loaded

    image(img, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
  } //else if (toolChoice == 'x' || key == 'X') {

  //clearflag = 1;

  //} 
  else if (key == 'p' || key == 'P') {

    saveme();  // call saveme which saves an image of the screen
  }

  function testbox(r, g, b) {
    // this function is called in brush #5
    x = mouseX;
    y = mouseY;
    fill(r, g, b);
    rect(x-50, y-50, 100, 100);
  }
}

function clear_print() {
  // clears the screen by resetting the background
  background(screenbg); // set the screen back to the background color
}

function saveme() {
  //this will save the name as the intials, date, time and a millis counting number.
  // it will always be larger in value then the last one.
  filename=initials+day() + hour() + minute() +second();
  if (second()!=lastscreenshot) { // don't take a screenshot if you just took one
    saveCanvas(filename, 'jpg');
    key="";
  }
  lastscreenshot=second(); // set this to the current second so no more than one per second
}

function keyPressed() { //https://p5js.org/reference/p5/keyPressed/
  if (key === 'x' || key === 'X') {
    clear_print();
  } else if (key === 'p' || key === 'P') {
    saveme();
  }
}

function helpText(){
  fill("black");
  strokeWeight(0.2);
  textSize(15);
  text('press numerical keys from 1 - 0 for different strokes', 60, 30);
  text('use buttons to save or clear canvas, or press x or p', 60, 45);
  text('try g for secret bonus', 60, 60);
  
}

function multiLine(count, spacing) {
  let dx = mouseX - pmouseX;
  let dy = mouseY - pmouseY;
  let len = dist(mouseX, mouseY, pmouseX, pmouseY);
  if (len === 0) return;

  let nx = -dy / len;
  let ny = dx / len;

  for (let i = 0; i < count; i++) {
    let offset = (i - (count - 1) / 2) * spacing;
    let ox = nx * offset;
    let oy = ny * offset;
    line(mouseX + ox, mouseY + oy, pmouseX + ox, pmouseY + oy);
  }
}

function musicNote(x, y, size) {
  push();
  translate(x, y);
  fill(0, 102, 204);
  stroke(0, 102, 204);

  // Tilted oval notehead
  push();
  rotate(-0.35);
  ellipse(0, 0, size, size * 0.72);
  pop();

  // Vertical stem on the right side
  strokeWeight(size * 0.14);
  let stemX = size * 0.42;
  let stemTopY = -size * 2.2;
  line(stemX, 0, stemX, stemTopY);

  // Curved eighth-note flag
  noFill();
  bezier(
    stemX, stemTopY,
    stemX + size * 0.8, stemTopY + size * 0.5,
    stemX + size * 0.7, stemTopY + size * 1.1,
    stemX + size * 0.25, stemTopY + size * 1.4
  );
  pop();
}

function headphones(x, y, size) {
  push();
  translate(x, y);

  // Headband
  noFill();
  stroke(255, 153, 255);
  strokeWeight(size * 0.12);
  arc(0, 0, size, size, PI, TWO_PI);

  // Earcups
  fill(255, 153, 255);
  noStroke();
  ellipse(-size * 0.48, size * 0.08, size * 0.28, size * 0.42);
  ellipse(size * 0.48, size * 0.08, size * 0.28, size * 0.42);

  pop();
}

function star(x, y, radius1, radius2, npoints) {
  let angle = TWO_PI / npoints;
  let halfAngle = angle / 2.0;
  beginShape();
  for (let i = 0; i < npoints; i++) {
    let a = i * angle;
    vertex(x + cos(a) * radius2, y + sin(a) * radius2);
    vertex(x + cos(a + halfAngle) * radius1, y + sin(a + halfAngle) * radius1);
  }
  endShape(CLOSE);
}
