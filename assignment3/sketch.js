let isCharging = false;
let chargedAmount = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(255, 225, 133);
  noStroke();
  fill(255, 190, 140);
  rect(0, 300, 400, 100);

  // 핸드폰
  fill(95, 91, 190);
  rect(125, 42, 150, 235, 24);
  fill(210, 244, 255);
  rect(137, 58, 126, 201, 16);
  fill(80, 75, 125);
  rect(180, 50, 40, 4, 3);

  // 배터리
  noFill();
  stroke(40);
  strokeWeight(3);
  rect(160, 112, 80, 42, 6);
  noStroke();
  fill(40);
  rect(240, 124, 7, 18, 2);
  if (isCharging) {
    fill(70, 210, 100);
    rect(164, 116, 14+chargedAmount, 34, 3);
    // 번개
    fill(255, 245, 70);
    quad(202, 117, 184, 137, 198, 137, 190, 149);
  } else {
    fill(245, 70, 75);
    rect(164, 116, 14, 34, 3);
  }

  fill(40);
  textAlign(CENTER);
  textSize(16);
  if (isCharging) {
    text('충전 중!', 200, 185);
  } else {
    text('배터리 부족!', 200, 185);
  }
  fill(255, 130, 170);
  circle(200, 225, 22);

  // 충전선
  stroke(75, 75, 85);
  strokeWeight(8);
  if (isCharging) {
    line(200, 330, 200, 282);
    line(200, 282, 200, 276);
  } else {
    line(200, 330, 200, 315);
  }
  noStroke();
  fill(80, 180, 235);
  if(isCharging){
    rect(190, 270, 20, 18, 4);
    fill(255);
    rect(196, 267, 3, 7);
    rect(202, 267, 3, 7);
  }else{
    rect(190, 309, 20, 18, 4);
    fill(255);
    rect(196, 306, 3, 7);
    rect(202, 306, 3, 7);
  }

  let hovering = overButton();
  fill(245, 80, 110);
  stroke(130, 50, 80);
  strokeWeight(3);
  if (hovering) {
    rect(125, 335, 150, 50, 12);
  } else {
    ellipse(200, 360, 150, 50);
  }
  noStroke();
  fill(255);
  textSize(15);
  if(hovering){
    text('클릭', 200, 366);
  }else{
    text('마우스 올리기', 200, 366);
  }

}

function overButton() {
  // 버튼 위에 있는지
  return mouseX > 125 && mouseX < 275 && mouseY > 335 && mouseY < 385;
}

function mousePressed() {
  if (overButton()) {
    if(isCharging){
      chargedAmount = min(58, chargedAmount + 5)
    }else{isCharging = !isCharging;}
    
  }
}

function keyPressed() {
  isCharging = false;
  chargedAmount = 0;
}
