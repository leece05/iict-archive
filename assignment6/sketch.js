// 미래의 신혼집
// scene: 0 외관, 1 거실, 2 침실, 3 부엌, 4 욕실, 5 옷방, 6 테라스
let scene = 0;
let night = false;
let windowOpen = [false, false, false, false, false, false, false];
let windowSlide = [0, 0, 0, 0, 0, 0, 0];
let lampOn = [true, true, true, true, true, true, true];
let projectorOn = false;
let poolOn = false;
let bathRunning = false;
let lampX = [728, 773, 351, 435, 745, 500, 500];
let lampY = [295, 294, 361, 190, 165, 140, 160];
let lampDepth = [0.45, 0.75, 1, 0.5, 0.45, 0.4, 0.5];
let offsetX = 0, offsetY = 0;
let roomNames = ["미래의 신혼집", "거실", "침실", "부엌", "욕실", "옷방", "2층 테라스"];

function setup() {
  createCanvas(1000, 650);
  textFont("Malgun Gothic");
}

function draw() {
  // 마우스 중심으로부터의 거리를 조금씩 따라갑니다.
  let targetX = constrain((mouseX - width / 2) / 30, -16, 16);
  let targetY = constrain((mouseY - height / 2) / 45, -7, 7);
  offsetX += (targetX - offsetX) * 0.1;
  offsetY += (targetY - offsetY) * 0.1;
  for (let i = 1; i < roomNames.length; i++) {
    let target = windowOpen[i] ? 1 : 0;
    windowSlide[i] += (target - windowSlide[i]) * 0.1;
  }
  background(240);
  if (scene === 0) drawOutside();
  if (scene === 1) drawLivingRoom();
  if (scene === 2) drawBedroom();
  if (scene === 3) drawKitchen();
  if (scene === 4) drawBathroom();
  if (scene === 5) drawDressingRoom();
  if (scene === 6) drawTerrace();
  drawLighting();
  drawIdealItem();
  drawMenu();
  cursor(isInteractive() ? HAND : ARROW);
}

// 멀리 있는 것은 작게, 가까운 것은 크게 움직입니다.
// push()와 pop() 사이에서만 이동이 적용됩니다.
function startLayer(depth) {
  push();
  translate(offsetX * depth, offsetY * depth);
}

// 클릭 범위도 그림과 같은 만큼 이동시킵니다.
function over(x, y, w, h, depth) {
  let mx = mouseX - offsetX * depth;
  let my = mouseY - offsetY * depth;
  return mx >= x && mx <= x + w && my >= y && my <= y + h;
}

// 건물의 옆면, 수영장에 사다리꼴을 사용해 입체감을 표현합니다.
function drawOutside() {
  noStroke();
  fill(night ? color(30, 43, 72) : color(232, 190, 182));
  rect(0, 0, width, height);
  startLayer(0.1);
  fill(night ? color(246, 241, 214) : color(255, 237, 182));
  ellipse(840, 90, 65, 65);
  if (night) {
    fill(245, 241, 216);
    for (let i = 0; i < 9; i++) ellipse(70 + i * 110, 35 + (i % 3) * 45, 3, 3);
  }
  pop();
  startLayer(0.15);
  fill(night ? color(54, 78, 102) : color(151, 166, 183));
  rect(0, 300, width, 120); // 바다
  pop();
  fill(157, 175, 138);
  rect(0, 420, width, 230); // 잔디
  fill(216, 207, 184);
  quad(120, 430, 840, 430, 985, 590, 55, 590); // 마당

  startLayer(0.45);
  // 1층과 2층
  fill(172, 162, 140);
  quad(740, 200, 815, 160, 815, 388, 740, 435);
  fill(235, 225, 200);
  rect(195, 205, 545, 230);
  fill(249, 241, 220);
  rect(178, 190, 580, 23);
  fill(172, 162, 140);
  quad(758, 190, 831, 150, 831, 174, 758, 213);
  fill(250, 242, 221);
  quad(178, 190, 252, 150, 831, 150, 758, 190);

  fill(232, 220, 193);
  rect(245, 92, 350, 98);
  fill(181, 170, 146);
  quad(595, 92, 650, 63, 650, 151, 595, 190);
  fill(250, 242, 221);
  quad(230, 83, 287, 54, 669, 54, 610, 83);
  rect(230, 83, 380, 12);

  // 유리창: 반복문으로 같은 모양을 배치합니다.
  fill(110, 153, 164);
  for (let i = 0; i < 4; i++) rect(270 + i * 75, 108, 66, 63);
  for (let i = 0; i < 4; i++) rect(220 + i * 90, 242, 80, 155);
  stroke(211, 224, 218);
  strokeWeight(2);
  for (let i = 0; i < 4; i++) line(230 + i * 90, 253, 279 + i * 90, 310);
  noStroke();
  fill(136, 104, 73);
  rect(615, 263, 90, 172); // 현관
  fill(228, 203, 141);
  rect(683, 340, 5, 28);
  // 현관 옆 작은 벽등
  fill(100, 88, 66);
  rect(720, 279, 16, 31, 3);
  fill(lampOn[0] ? color(255, 224, 141) : color(207, 197, 174));
  rect(723, 283, 10, 23);
  // 2층 발코니: 유리 난간과 작은 테이블
  fill(186, 213, 210, 105);
  quad(604, 154, 737, 154, 737, 190, 604, 190);
  stroke(238, 221, 186); strokeWeight(3);
  line(604, 154, 737, 154);
  for (let i = 0; i < 5; i++) line(604+i*33, 154, 604+i*33, 190);
  noStroke(); fill(135, 102, 77);
  rect(647, 146, 4, 35); ellipse(649, 146, 40, 11);
  fill(249, 225, 156); ellipse(649, 138, 7, 9);
  pop();

  startLayer(0.85);
  // 인피니티 풀 느낌의 작은 수영장
  fill(248, 241, 222);
  quad(210, 465, 590, 465, 720, 585, 140, 585);
  fill(87, 173, 188);
  quad(225, 476, 580, 476, 687, 574, 165, 574);
  stroke(183, 224, 224);
  for (let i = 0; i < 5; i++) line(225 - i * 10, 490 + i * 17, 589 + i * 18, 490 + i * 17);
  noStroke();
  pop();
  startLayer(1.0);
  drawTree(112, 430);
  drawTree(887, 436);
  pop();

}

function drawTree(x, y) {
  fill(77,91,66,35);ellipse(x,y+10,77,15);
  fill(129, 101, 70);
  rect(x - 8, y - 92, 16, 100);
  fill(93, 135, 93);
  ellipse(x, y - 116, 85, 90);
  ellipse(x - 32, y - 90, 62, 65);
  ellipse(x + 29, y - 94, 66, 66);
}

// 벽과 바닥이 뒤로 모이도록 사다리꼴을 그립니다.
function drawRoom() {
  noStroke();
  fill(240, 231, 208);
  rect(0, 0, width, height);
  fill(226, 214, 188);
  quad(0, 0, 220, 100, 220, 410, 0, 590); // 왼쪽 벽
  fill(211, 198, 169);
  quad(780, 100, 1000, 0, 1000, 590, 780, 410); // 오른쪽 벽
  fill(195, 169, 128);
  quad(220, 410, 780, 410, 1000, 590, 0, 590); // 나무 바닥
  stroke(174, 149, 111);
  strokeWeight(1);
  for (let i = 0; i <= 5; i++) line(220 + i * 112, 410, i * 200, 590);
  line(145, 471, 855, 471);
  line(75, 530, 925, 530);
  noStroke();
  fill(178, 142, 90);
  rect(220, 397, 560, 13); // 걸레받이
}

function drawWindow(x, y, w, h) {
  // 창밖 풍경은 창틀보다 천천히 움직입니다.
  startLayer(0.1);
  fill(night ? color(29, 47, 74) : color(183, 216, 226));
  rect(x - 4, y - 4, w + 8, h + 8);
  fill(night ? color(54, 82, 106) : color(126, 167, 185));
  rect(x - 4, y + h * 0.5, w + 8, h * 0.5 + 4);
  fill(night ? color(247, 240, 207) : color(247, 232, 185));
  ellipse(x + w * 0.75, y + 35, 28, 28);
  pop();
  startLayer(0.3);
  fill(239, 211, 198, 190);
  rect(x - 17, y - 9, 20, h + 23, 3);
  rect(x + w - 3, y - 9, 20, h + 23, 3);
  // 오른쪽 유리는 고정, 왼쪽 유리는 옆으로 미끄러집니다.
  fill(187, 216, 220, 85);
  rect(x + w / 2, y, w / 2, h);
  stroke(242, 236, 215);
  strokeWeight(5);
  rect(x + windowSlide[scene] * w * 0.46, y, w / 2, h);
  noFill();
  rect(x, y, w, h);
  line(x + w / 2, y, x + w / 2, y + h);
  noStroke();
  // 열린 부분을 통과하는 바람 선
  if (windowSlide[scene] > 0.5) {
    stroke(233, 244, 238, 170);
    strokeWeight(1);
    for (let i = 0; i < 3; i++) {
      let windX = x + 12 + (frameCount * 0.5 + i * 17) % (w * 0.35);
      line(windX, y + h * 0.65 + i * 10, windX + 20, y + h * 0.65 + i * 10);
    }
    noStroke();
  }
  pop();
}

function drawLivingRoom() {
  startLayer(0.15);
  drawRoom();
  pop();
  drawWindow(320, 134, 360, 173);
  drawProjectorScreen();
  // 거실 왼쪽의 계단을 클릭하면 2층으로 올라갑니다.
  startLayer(0.4);
  for (let i = 0; i < 7; i++) {
    fill(180, 151, 116); rect(20+i*16, 475-i*27, 72, 16);
    fill(232, 216, 186); rect(20+i*16, 469-i*27, 72, 6);
  }
  stroke(146, 110, 78); strokeWeight(4); line(20,440,153,270); noStroke();
  pop();
  startLayer(0.65);
  // 러그
  fill(224, 218, 196);
  quad(245, 437, 650, 437, 765, 555, 145, 555);
  // 크림색 소파
  fill(91,68,54,28); ellipse(436,444,410,20);
  fill(132,101,70); rect(257,426,12,20); rect(601,426,12,20);
  fill(201, 187, 155);
  rect(255, 319, 362, 105, 12);
  fill(243, 232, 207);
  rect(245, 367, 382, 64, 10);
  fill(232, 219, 191);
  rect(237, 348, 38, 86, 8);
  rect(597, 348, 38, 86, 8);
  stroke(200, 188, 160);
  line(434, 370, 434, 420);
  noStroke();
  fill(183, 157, 115);
  rect(286, 335, 63, 43, 8);
  rect(518, 335, 63, 43, 8);
  pop();
  startLayer(1.0);
  // 낮은 테이블: 윗면과 앞면
  fill(91,68,54,25); ellipse(458,555,320,20);
  fill(112,83,58); rect(322,522,10,30); rect(584,522,10,30);
  fill(123, 94, 64);
  quad(345, 471, 572, 471, 609, 516, 307, 516);
  fill(97, 75, 53);
  rect(307, 516, 302, 15);

  drawCandles(390, 486);

  pop();
  // 운동하는 일상을 담은 아령이 놓이는 작은 매트
  startLayer(1.0);
  fill(98,122,111);quad(663,485,786,485,831,563,635,563);
  stroke(148,166,144);strokeWeight(1);line(650,553,819,553);noStroke();
  pop();
  startLayer(0.75);
  // 스탠드와 옆방 문
  fill(132, 111, 76);
  rect(769, 299, 6, 124);
  ellipse(772,425,40,9);
  fill(247, 225, 171);
  quad(744, 274, 801, 274, 814, 317, 732, 317);
  pop();
  startLayer(0.2);
  drawDoor("침실");
  pop();
}

function drawBedroom() {
  startLayer(0.15);
  drawRoom();
  pop();
  drawWindow(270, 145, 170, 178);
  startLayer(0.45);
  // 침대 헤드보드
  fill(145, 112, 77);
  rect(485, 247, 224, 180, 8);
  pop();
  startLayer(0.8);
  // 침대 프레임과 이불
  fill(131, 102, 72);
  quad(496, 378, 699, 378, 754, 552, 440, 552);
  fill(245, 235, 215);
  quad(502, 363, 692, 363, 746, 531, 451, 531);
  fill(230, 218, 189);
  quad(508, 348, 582, 348, 585, 391, 495, 391);
  quad(598, 348, 681, 348, 692, 391, 600, 391);
  fill(159, 178, 164);
  quad(475, 470, 726, 470, 738, 507, 462, 507); // 침대 러너
  fill(234, 225, 201);
  quad(451, 531, 746, 531, 746, 548, 451, 548);
  pop();
  startLayer(1.0);
  // 침대 옆 협탁: 상판, 두 서랍, 다리와 접지 그림자
  fill(91,68,54,28); ellipse(351,466,107,17);
  fill(133,105,73); rect(305,389,92,65,3);
  fill(185,149,110); quad(311,380,389,380,397,391,305,391);
  stroke(107,80,56); strokeWeight(1); line(309,421,393,421); noStroke();
  fill(207,174,123); rect(340,403,20,3,2); rect(340,435,20,3,2);
  fill(112,85,62); rect(312,452,7,12); rect(383,452,7,12);
  fill(242,224,178); rect(334,345,33,35,5);
  fill(114,99,74); rect(348,376,5,8); ellipse(351,384,25,6);

  // 작은 서랍장을 침대 옆 빈 바닥에 놓고, 꽃병도 함께 축소합니다.
  fill(91,68,54,28); ellipse(796,466,83,13);
  fill(133,105,73); rect(762,402,68,53,3);
  fill(185,149,110); quad(769,391,823,391,830,403,762,403);
  stroke(107,80,56); strokeWeight(1); line(766,429,826,429); noStroke();
  fill(207,174,123); rect(788,415,16,3,2); rect(788,441,16,3,2);
  fill(112,85,62); rect(768,453,6,11); rect(818,453,6,11);
  fill(100,73,54,30); ellipse(797,397,49,8);

  pop();
  startLayer(0.2);
  drawDoor("거실");
  pop();
}

function drawDoor(label) {
  fill(151, 122, 85);
  quad(842, 247, 931, 209, 931, 499, 842, 455);
  fill(227, 201, 137);
  ellipse(859, 367, 7, 7);

}

function drawLighting() {
  noStroke();
  if (night) {
    fill(29, 25, 57, 82);
    rect(0, 0, width, 590);
  }
  let x = lampX[scene], y = lampY[scene];
  startLayer(lampDepth[scene]);
  if (lampOn[scene] && scene !== 6) {
    for (let i = 6; i > 0; i--) {
      fill(255, 205, 128, 11);
      ellipse(x, y, i * 36, i * 30);
    }
    fill(255, 218, 135, 22);
    triangle(x, y, x - 70, y + 150, x + 70, y + 150);
    fill(255, 229, 166);
    if (scene === 0) rect(723, 283, 10, 23);
    if (scene === 1) quad(744, 274, 801, 274, 814, 317, 732, 317);
    if (scene === 2) rect(334, 345, 33, 35, 5);
    if (scene > 2 && scene < 6) ellipse(x,y,35,16);
  }
  pop();
  if (scene === 1 && projectorOn) drawFilmPicture();
  if (scene === 0 && poolOn) drawPoolLights();
  if (scene === 6 && lampOn[6]) drawFairyLights();
}

// 화면에는 방 이름과 이동 메뉴만 표시합니다.
function drawMenu() {
  noStroke(); fill(250, 241, 227, 235); rect(0,0,260,55,0,0,12,0);
  fill(87,67,61); textAlign(LEFT,CENTER); textSize(21);
  text(roomNames[scene],22,27);
  fill(250,241,227); rect(0,590,width,60);
  let names = ["외관", "거실", "침실", "부엌", "욕실", "옷방", "테라스"];
  for(let i=0;i<names.length;i++) {
    fill(scene===i ? color(189,141,129) : color(236,222,204));
    rect(20+i*138,604,126,32,6);
    fill(scene===i ? color(255,248,234) : color(101,78,65));
    textAlign(CENTER,CENTER); textSize(15); text(names[i],83+i*138,620);
  }
}

// 클릭 범위도 레이어의 이동을 따라갑니다.
function windowHit() {
  if(scene===1)return over(320,134,360,173,0.3);
  if(scene===2)return over(270,145,170,178,0.3);
  if(scene===3)return over(490,135,225,160,0.3);
  if(scene===4)return over(350,135,300,160,0.3);
  return false;
}
function skyHit() {
  return (mouseX>835 && mouseY<265) || (mouseX<165 && mouseY>70 && mouseY<210) || (mouseX>260 && mouseY<50);
}
function specialHit() {
  if(scene===0)return over(165,476,522,98,0.85)||over(600,133,140,60,0.45)||over(615,263,90,172,0.45)||skyHit();
  if(scene===1)return over(475,62,80,55,0.6)||over(20,275,190,220,0.4)||(projectorOn&&over(305,130,390,182,0.3));
  if(scene===4)return over(260,350,490,190,0.8);
  if(scene===6)return over(45,255,100,250,0.35)||over(90,120,830,70,0.5)||skyHit();
  return false;
}
function isInteractive() {
  if(mouseY>=604 && mouseY<=636 && mouseX>20 && mouseX<979)return true;
  if(windowHit()||specialHit())return true;
  if(over(lampX[scene]-40,lampY[scene]-30,80,65,lampDepth[scene]))return true;
  return scene>0 && scene<6 && over(842,209,89,290,0.2);
}
function mousePressed() {
  if(mouseY>=604 && mouseY<=636) {
    for(let i=0;i<roomNames.length;i++)if(mouseX>=20+i*138 && mouseX<=146+i*138)scene=i;
    return;
  }
  if(scene===0) {
    if(over(615,263,90,172,0.45))scene=1;
    else if(over(600,133,140,60,0.45))scene=6;
    else if(over(165,476,522,98,0.85))poolOn=!poolOn;
    else if(over(710,270,36,50,0.45))lampOn[0]=!lampOn[0];
    else if(skyHit())night=!night;
    return;
  }
  if(scene===1) {
    if(over(20,275,190,220,0.4)){scene=6;return;}
    if(over(475,62,80,55,0.6)||(projectorOn&&over(305,130,390,182,0.3))){projectorOn=!projectorOn;return;}
  }
  if(scene===4 && over(260,350,490,190,0.8)){bathRunning=!bathRunning;return;}
  if(scene===6) {
    if(over(45,255,100,250,0.35)){scene=1;return;}
    if(skyHit()){night=!night;return;}
    if(over(90,120,830,70,0.5)){lampOn[6]=!lampOn[6];return;}
  }
  if(windowHit())windowOpen[scene]=!windowOpen[scene];
  else if(over(lampX[scene]-40,lampY[scene]-30,80,65,lampDepth[scene]))lampOn[scene]=!lampOn[scene];
  else if(scene<6 && over(842,209,89,290,0.2))scene=scene===1?2:1;
}
function keyPressed() {
  if(key==='p'||key==='P')saveCanvas('future_home_'+scene,'png');
  if(key>='0'&&key<='6')scene=Number(key);
  if(keyCode===RIGHT_ARROW||keyCode===ENTER)scene=(scene+1)%roomNames.length;
  if(keyCode===LEFT_ARROW)scene=(scene+roomNames.length-1)%roomNames.length;
  if(keyCode===LEFT_ARROW||keyCode===RIGHT_ARROW)return false;
}

// 식탁과 침실에 놓는 작은 꽃병과 촛불입니다.
function drawFlowers(x,y,size) {
  push(); translate(x,y); scale(size);
  translate(0,-16); // 꽃병의 밑면이 지정한 y 좌표에 닿습니다.
  stroke(102,133,93); strokeWeight(3);
  for(let i=0;i<3;i++)line(0,0,(i-1)*18,-40-i%2*12);
  noStroke(); fill(196,157,136); ellipse(0,-1,27,35);
  for(let i=0;i<3;i++) {
    let fx=(i-1)*18, fy=-43-i%2*12;
    fill(205,128+i*10,139);ellipse(fx-5,fy,15,17);ellipse(fx+5,fy,15,17);ellipse(fx,fy-5,16,15);
    fill(242,197,176);ellipse(fx,fy,9,9);
  }
  pop();
}
function drawCandles(x,y) {
  noStroke();
  for(let i=0;i<2;i++) {
    fill(246,226,189);rect(x+i*18,y-20-i*6,9,22+i*6,3);
    if(lampOn[scene]) {
      fill(255,205,120,30);ellipse(x+4+i*18,y-25-i*6,34,40);
      fill(255,223,142);ellipse(x+4+i*18,y-25-i*6,6,11);
    }
  }
}
function drawPendant(x,y,depth) {
  startLayer(depth);
  stroke(128,101,73);strokeWeight(2);line(x,100,x,y-10);noStroke();
  fill(170,123,87);ellipse(x,y-5,58,22);
  fill(lampOn[scene]?color(253,224,162):color(214,192,157));ellipse(x,y+1,46,12);
  pop();
}

function drawProjectorScreen() {
  if(projectorOn) {
    startLayer(0.3);fill(75,64,67);rect(300,124,400,193,3);pop();
    drawFilmPicture();
    startLayer(0.6);fill(255,231,195,20);triangle(515,94,305,135,695,135);pop();
  }
  startLayer(0.6);
  drawProjectorBody();
  pop();
}
function drawProjectorBody() {
  noStroke();
  fill(139,122,108);rect(511,52,6,23);
  fill(232,220,197);rect(480,75,70,28,6);
  fill(projectorOn?color(248,221,161):color(96,107,115));ellipse(515,95,15,10);
}

function drawFilmPicture() {
  startLayer(0.3);
  noStroke();fill(220,152,154);rect(308,132,384,176);
  fill(246,214,173);ellipse(598,174,40,40);
  fill(132,125,155);triangle(308,248,420,167,535,248);triangle(420,248,545,192,692,248);
  fill(99,136,155);rect(308,247,384,61);
  stroke(209,185,184,140);strokeWeight(1);
  for(let i=0;i<5;i++)line(340+i*23,261+i*8,645-i*10,261+i*8);
  noStroke();fill(72,70,82);
  ellipse(478,265,13,14);rect(470,271,16,23,6);
  ellipse(497,263,13,14);rect(489,269,16,25,6);
  pop();
}
function drawPoolLights() {
  startLayer(0.85);
  for(let i=0;i<3;i++) {
    let x=265+i*125,y=507+i*8;
    for(let j=4;j>0;j--) {
      fill(133,234,218,13);ellipse(x,y,j*30,j*12);
    }
    fill(219,251,219);ellipse(x,y,10,5);
    stroke(174,242,224,100);strokeWeight(1);
    for(let j=0;j<3;j++)line(x-30-j*5,y+13+j*9,x+30+j*5,y+13+j*9);
    noStroke();
  }
  pop();
}

function drawKitchen() {
  startLayer(0.15);drawRoom();pop();
  drawWindow(490,135,225,160);
  startLayer(0.45);
  // 냉장고와 수납장
  fill(188,164,135);rect(250,145,160,267,5);
  fill(225,211,183);rect(257,153,146,105,4);rect(257,265,146,139,4);
  fill(149,119,80);rect(386,183,4,45);rect(386,291,4,50);
  fill(158,120,86);rect(427,333,335,80);
  for(let i=0;i<4;i++) {fill(203,175,139);rect(435+i*80,342,70,62,3);fill(119,96,65);rect(463+i*80,350,16,3);}
  fill(243,229,202);rect(418,320,355,16,3);
  fill(78,89,88);ellipse(510,324,75,12);
  stroke(164,141,100);strokeWeight(5);line(515,322,515,289);line(515,289,532,289);noStroke();
  drawFlowers(713,319,0.65);
  pop();
  startLayer(0.85);
  // 나무 상판과 수납장 앞면을 분리해 식탁의 두께를 표현합니다.
  fill(91,68,54,24); ellipse(495,557,414,21);
  fill(143,107,77);quad(294,470,308,482,308,550,294,535);
  fill(150,113,80);quad(682,482,696,470,696,535,682,550);
  fill(176,134,98);rect(308,482,374,68);
  fill(188,148,111);rect(316,490,173,52,3);rect(499,490,175,52,3);
  fill(219,185,133);rect(381,499,35,4,2);rect(569,499,35,4,2);
  fill(177,134,96);rect(294,470,402,12);
  fill(218,183,143);quad(335,423,655,423,696,470,294,470);
  stroke(193,154,114,130);strokeWeight(1);
  line(340,432,651,432);line(327,449,669,449);noStroke();
  fill(246,233,209);ellipse(385,447,56,13);
  for(let x of [364,606]) {
    fill(91,68,54,24);ellipse(x,581,79,12);
    fill(139,110,79);rect(x-4,546,8,33);
    fill(193,149,144);ellipse(x,541,65,22);
  }
  pop();
  drawPendant(435,190,0.5);
  startLayer(0.2);drawDoor('거실');pop();
}

function drawBathroom() {
  startLayer(0.15);drawRoom();pop();
  drawWindow(350,135,300,160);
  startLayer(0.45);
  // 석재 벽과 수건 선반
  fill(218,207,185);rect(240,140,84,267,4);
  stroke(187,173,151);strokeWeight(1);
  for(let i=0;i<5;i++)line(240,185+i*45,324,185+i*45);
  noStroke();fill(148,117,84);rect(267,305,76,9);rect(267,354,76,9);
  fill(245,233,214);rect(274,280,60,23,5);rect(274,330,60,23,5);
  fill(153,129,89);rect(728,288,7,139);rect(704,283,30,8);
  pop();
  startLayer(0.8);
  fill(187,173,155);ellipse(500,522,490,52);
  fill(239,224,204);rect(263,385,474,135,62);
  fill(252,240,221);ellipse(500,389,474,105);
  fill(142,186,183);ellipse(500,392,410,68);
  fill(208,225,207,110);ellipse(497,386,363,45);
  drawSpaFoam();
  if(bathRunning) {
    stroke(213,237,229,180);strokeWeight(2);
    for(let i=0;i<6;i++) {
      let y=299+(frameCount*2+i*17)%100;
      line(704+i%2*3,y,704+i%2*3,y+12);
    }
    noFill();stroke(220,242,228,130);
    ellipse(688,394,30+(frameCount%40),8+(frameCount%15));noStroke();
  }
  fill(144,112,80);quad(465,373,520,373,539,414,446,414);
  drawCandles(469,393);
  fill(95,72,55,35);ellipse(518,403,19,5);
  drawFlowers(518,401,0.5);
  pop();
  drawPendant(745,165,0.45);
  startLayer(0.2);drawDoor('거실');pop();
}

function drawDressingRoom() {
  startLayer(0.15);drawRoom();pop();
  startLayer(0.4);
  fill(153,119,89);rect(252,130,492,282,5);
  fill(225,204,174);rect(263,140,470,262);
  fill(151,115,81);rect(424,140,12,262);rect(557,140,12,262);
  stroke(156,128,90);strokeWeight(4);line(277,193,411,193);noStroke();
  // 가운데 거울
  fill(188,152,102);rect(447,154,99,235,45);
  fill(178,198,198);rect(454,162,85,220,40);
  fill(219,225,214,130);quad(460,181,476,170,533,345,520,367);
  for(let i=0;i<4;i++) {
    fill(157,120,83);rect(569,195+i*51,162,9);
    fill(213-i*9,181-i*5,170-i*4);rect(592,173+i*51,103,20,4);
  }
  pop();
  startLayer(0.9);
  fill(191,151,146);rect(399,476,220,55,24);ellipse(509,475,220,62);
  fill(229,196,180);ellipse(509,469,207,50);
  fill(91,68,54,25);ellipse(283,498,84,16);
  fill(143,109,79);rect(279,427,8,65);ellipse(283,491,55,11);
  fill(216,184,147);ellipse(283,425,77,23);
  drawFlowers(283,425,0.8);
  pop();
  drawPendant(500,140,0.4);
  startLayer(0.2);drawDoor('거실');pop();
}

function drawTerrace() {
  noStroke();fill(night?color(37,40,69):color(232,190,182));rect(0,0,width,590);
  startLayer(0.1);
  fill(250,227,180);ellipse(840,90,62,62);
  if(night)for(let i=0;i<20;i++)ellipse(35+i*49,30+(i%4)*43,2,2);
  fill(night?color(57,76,101):color(149,167,181));rect(0,275,width,315);
  stroke(228,203,190,70);strokeWeight(1);
  for(let i=0;i<12;i++)line(0,286+i*14,1000,286+i*14);
  noStroke();pop();
  startLayer(0.35);
  fill(205,175,145);quad(145,368,852,368,1020,600,-20,600);
  fill(187,210,206,100);rect(0,287,1000,96);
  stroke(234,215,182);strokeWeight(5);line(0,287,1000,287);
  for(let i=0;i<9;i++)line(55+i*118,287,55+i*118,386);
  noStroke();
  fill(145,110,82);rect(48,254,86,241,4);fill(218,191,143);ellipse(113,385,7,7);
  pop();
  startLayer(0.5);
  fill(149,110,83);rect(72,62,16,316);rect(910,62,16,316);
  quad(55,62,929,62,964,94,26,94);
  // 소등 상태의 전구도 보이도록 기본 줄을 그립니다.
  stroke(130,105,86);strokeWeight(2);
  for(let i=0;i<10;i++) {
    let x=102+i*80,y=125+Math.min(i,10-i)*7;
    let nextY=125+Math.min(i+1,9-i)*7;
    line(x,y,x+80,nextY);
  }
  for(let i=0;i<11;i++) {
    let x=102+i*80,y=135+Math.min(i,10-i)*7;
    line(x,y-10,x,y-5); // 전구를 줄에 잇는 짧은 소켓
  }
  noStroke();fill(183,170,145);
  for(let i=0;i<11;i++)ellipse(102+i*80,135+Math.min(i,10-i)*7,9,12);
  pop();
  startLayer(0.8);
  // 둘이 앉는 의자, 작은 와인 테이블
  fill(91,68,54,27);ellipse(340,529,116,21);ellipse(681,529,116,21);ellipse(507,548,112,16);
  fill(128,91,70);
  for(let x of [309,365,649,706])rect(x,480,7,45,2);
  fill(175,126,125);rect(295,379,91,112,30);rect(636,379,91,112,30);
  fill(222,181,166);ellipse(340,474,96,40);ellipse(681,474,96,40);
  fill(122,95,72);rect(501,446,12,103);ellipse(507,542,94,17);
  fill(226,201,165);ellipse(507,437,241,77);
  drawCandles(488,435);drawFlowers(610,444,0.45);
  pop();
  startLayer(1.0);
  // 식물과 화분을 같은 레이어로 묶어 움직여도 분리되지 않습니다.
  drawPlanter(109,535);
  drawPlanter(902,535);
  pop();
}
function drawFairyLights() {
  startLayer(0.5);
  noStroke();
  for(let i=0;i<11;i++) {
    let x=102+i*80,y=135+(i<5?i:10-i)*7;
    fill(255,209,133,18);ellipse(x,y,40,44);ellipse(x,y,25,29);
    fill(255,227,163);ellipse(x,y,9,12);
  }
  pop();
}



// 욕조 수면 안에 거품을 모아 놓고, 물이 흐를 때만 조금 더 움직입니다.
function drawSpaFoam() {
  noStroke();
  let clusterX=[350,404,590,643];
  let clusterY=[384,394,391,383];
  fill(239,244,228,180);
  for(let i=0;i<4;i++)ellipse(clusterX[i],clusterY[i],68,22);
  // 같은 간격의 격자 대신 여러 작은 덩어리로 거품을 모읍니다.
  for(let i=0;i<40;i++) {
    let group=Math.floor(i/10);
    let x=clusterX[group]+(i*17)%53-26;
    let y=clusterY[group]+(i*11)%17-8;
    let size=15+(i%5)*3;
    let floatY=bathRunning?sin(frameCount*0.035+i)*1.5:sin(frameCount*0.015+i)*0.5;
    fill(242,245,228,225);ellipse(x,y+floatY,size,size*0.67);
    fill(255,253,239,180);ellipse(x-3,y-2+floatY,5,3);
  }
  // 수면 위의 얇은 김
  if(bathRunning) {
    noFill();stroke(242,236,225,45);strokeWeight(2);
    for(let i=0;i<3;i++) {
      let x=392+i*86+sin(frameCount*0.02+i)*4;
      bezier(x,358,x-12,341,x+12,328,x,309);
    }
    noStroke();
  }
}

// 화분은 바닥 그림자, 가지, 잎, 흙, 화분 몸통 순서로 그립니다.
function drawPlanter(x,groundY) {
  noStroke();fill(79,61,53,32);ellipse(x,groundY+4,139,25);
  stroke(107,126,86);strokeWeight(4);
  for(let i=0;i<5;i++) {
    let leafX=x+(i-2)*18,leafY=groundY-115-(i%3)*16;
    line(x,groundY-63,leafX,leafY);
  }
  noStroke();
  for(let i=0;i<5;i++) {
    let leafX=x+(i-2)*18,leafY=groundY-115-(i%3)*16;
    fill(100+i%2*10,132+i%2*8,94);ellipse(leafX,leafY,50,69);
    fill(142,159,111);ellipse(leafX-6,leafY-8,10,27);
    if(i%2===0) {
      fill(201,137,153);ellipse(leafX-8,leafY+2,17,19);ellipse(leafX+5,leafY+5,17,19);
      fill(235,183,174);ellipse(leafX-1,leafY+3,7,8);
    }
  }
  fill(174,123,101);quad(x-55,groundY-66,x+55,groundY-66,x+43,groundY,x-43,groundY);
  fill(196,149,119);ellipse(x,groundY-66,116,24);
  fill(101,82,60);ellipse(x,groundY-69,98,15);
  stroke(211,168,137,150);strokeWeight(2);line(x-37,groundY-48,x-31,groundY-12);noStroke();
}


// 각 방마다 이상형과 함께하는 일상을 담은 물건 하나를 강조합니다.
// x, y는 빛의 중심, depth는 물건이 놓인 레이어입니다.
let idealItems = [
  {x:810,y:526,w:245,h:116,depth:0.9},
  {x:730,y:523,w:171,h:92,depth:1.0},
  {x:797,y:383,w:102,h:77,depth:1.0},
  {x:554,y:432,w:183,h:105,depth:0.85},
  {x:787,y:311,w:92,h:93,depth:0.45},
  {x:339,y:294,w:108,h:207,depth:0.4},
  {x:518,y:419,w:170,h:99,depth:0.8}
];
function drawIdealItem() {
  let item = idealItems[scene];
  if (!item) return;
  let hover = over(item.x-item.w/2,item.y-item.h/2,item.w,item.h,item.depth);
  startLayer(item.depth);
  drawItemGlow(item.x,item.y,item.w,item.h,hover);
  if(scene===0)drawSupercar(810,526);
  if(scene===1)drawDumbbells();
  if(scene===2) {
    push();translate(797,384);scale(0.6);drawBouquet(0,0);pop();
  }
  if(scene===3)drawCooking(554,432);
  if(scene===4)drawScentSet();
  if(scene===5)drawLongCoat();
  if(scene===6)drawDrinks();
  pop();
}
function drawItemGlow(x,y,w,h,hover) {
  noStroke();
  let pulse=1+sin(frameCount*0.035)*0.045;
  if(hover)pulse+=0.12;
  for(let i=4;i>0;i--) {
    fill(255,211,122,hover?24:15);
    ellipse(x,y,w*(0.68+i*0.13)*pulse,h*(0.68+i*0.13)*pulse);
  }
  // 작은 빛 두 개만 두어 물건 자체가 잘 보이게 합니다.
  stroke(255,235,180,hover?240:170);strokeWeight(1.5);
  for(let i=0;i<2;i++) {
    let sx=x+(i===0?-0.43:0.44)*w,sy=y+(i===0?-0.35:0.19)*h;
    let size=4+sin(frameCount*0.04+i*2)*1.5;
    line(sx-size,sy,sx+size,sy);line(sx,sy-size,sx,sy+size);
  }
  noStroke();
}

// 낮은 지붕과 긴 보닛을 가진 버건디색 스포츠카
function drawSupercar(x,y) {
  push();translate(x,y);
  fill(64,52,54,45);ellipse(4,39,239,25);
  fill(46,47,52);ellipse(-67,27,35,37);ellipse(79,27,37,39);
  fill(170,58,76);
  beginShape();
  vertex(-111,8);vertex(-88,-7);vertex(-49,-10);vertex(-7,-35);vertex(40,-35);
  vertex(72,-9);vertex(111,-1);vertex(125,14);vertex(111,24);vertex(-101,24);
  endShape(CLOSE);
  fill(200,87,99);quad(72,-9,111,-1,119,9,68,5);
  fill(55,78,91);quad(-2,-29,36,-29,62,-10,-39,-10);
  stroke(218,176,170);strokeWeight(2);line(0,-26,27,-26);line(15,-28,28,-12);noStroke();
  fill(129,45,62);quad(-103,16,112,16,109,25,-101,25);
  fill(255,226,176);quad(98,-5,110,-1,115,5,100,4);
  fill(229,112,109);rect(-105,2,14,5,2);
  fill(63,66,74);rect(62,9,25,6,3);
  stroke(120,48,62);strokeWeight(1.5);line(-39,-12,-32,13);line(-32,13,42,13);line(42,13,52,-12);noStroke();
  fill(218,176,162);rect(16,-9,13,3,2);
  for(let wheel of [-67,79]) {
    fill(46,47,52);ellipse(wheel,27,33,35);
    fill(157,160,159);ellipse(wheel,27,22,23);
    fill(74,79,85);ellipse(wheel,27,13,15);
    stroke(209,207,192);strokeWeight(1.5);
    for(let i=0;i<4;i++) {
      let a=i*PI/2+0.4;
      line(wheel,27,wheel+cos(a)*10,27+sin(a)*10);
    }
    noStroke();
  }
  pop();
}

// 평범한 날에도 받는 꽃다발: 포장지와 리본을 함께 그립니다.
function drawBouquet(x,y) {
  push();translate(x,y);
  fill(84,62,53,30);ellipse(1,13,94,20);
  fill(232,207,173);quad(-35,-7,8,-18,43,15,23,23);
  fill(248,227,198);triangle(-35,-7,23,23,8,-18);
  stroke(110,137,92);strokeWeight(3);
  for(let i=0;i<4;i++)line(-25+i*10,-9-i%2*7,28,13);
  noStroke();
  let flowerX=[-34,-17,1,-25,-6];
  let flowerY=[-5,-20,-12,-28,-31];
  for(let i=0;i<flowerX.length;i++) {
    let fx=flowerX[i],fy=flowerY[i];
    fill(192+i%3*13,107+i%2*22,132+i%3*7);
    ellipse(fx-6,fy,19,21);ellipse(fx+6,fy,19,21);ellipse(fx,fy-6,20,17);
    fill(241,185,176);ellipse(fx,fy,10,10);
  }
  fill(164,91,113);ellipse(25,11,16,8);ellipse(36,16,16,8);
  triangle(30,14,23,28,31,24);triangle(31,14,44,25,35,25);
  pop();
}

// 따뜻한 요리와 팬을 식탁 위에 올립니다.
function drawCooking(x,y) {
  noStroke();
  fill(92,69,51,30);ellipse(500,440,74,14);ellipse(604,452,87,18);
  fill(67,91,89);rect(475,405,53,32,6);
  fill(105,135,128);ellipse(501,405,53,14);
  fill(207,178,123);ellipse(501,404,42,9);
  fill(77,90,85);rect(526,409,31,7,3);rect(464,409,13,7,3);
  fill(193,128,107);ellipse(604,447,81,23);
  fill(241,224,185);ellipse(604,446,68,18);
  fill(223,175,96);ellipse(604,445,49,14);
  stroke(247,215,139);strokeWeight(2);noFill();
  for(let i=0;i<4;i++)bezier(586+i*6,443,596+i*4,434,592+i*5,453,614+i*3,443);
  noStroke();fill(192,87,76);ellipse(592,443,7,7);ellipse(616,448,7,6);
  fill(104,139,86);ellipse(607,439,7,4);ellipse(613,439,7,4);
  stroke(236,225,192);strokeWeight(2);line(650,438,652,456);noStroke();
  noFill();stroke(248,239,213,95);strokeWeight(1.5);
  for(let i=0;i<2;i++) {
    let sx=490+i*20+sin(frameCount*0.025+i)*3;
    bezier(sx,393,sx-8,385,sx+8,375,sx,367);
  }
  noStroke();
}

// 욕조 옆 선반에 놓인 바디워시와 바디미스트
function drawScentSet() {
  fill(155,121,87);rect(753,338,72,8,2);
  fill(208,180,142);quad(762,330,816,330,825,338,753,338);
  fill(88,68,58,25);ellipse(774,332,29,7);ellipse(802,332,22,6);
  fill(205,165,101);rect(761,298,25,33,5);
  fill(234,201,145);rect(765,302,5,24,2);
  fill(110,99,80);rect(771,287,6,12);rect(768,285,19,5,2);
  fill(244,224,184);rect(766,312,15,9,2);
  fill(198,148,166,205);rect(793,300,18,31,4);
  fill(230,195,199,175);rect(796,304,4,23,2);
  fill(166,142,111);rect(798,291,8,10,2);rect(794,288,15,5,2);
  fill(238,216,195);rect(796,311,12,8,2);
}

// 넉넉한 길이의 코트 한 벌을 독립적으로 보여 줍니다.
function drawLongCoat() {
  noFill();stroke(161,136,96);strokeWeight(2);
  line(339,193,339,202);triangle(315,215,339,201,363,215);noStroke();
  fill(68,92,98);
  beginShape();vertex(315,219);vertex(329,213);vertex(349,213);vertex(363,219);
  vertex(377,270);vertex(364,279);vertex(356,251);vertex(368,384);vertex(310,384);
  vertex(321,251);vertex(313,279);vertex(300,270);endShape(CLOSE);
  fill(95,118,119);triangle(327,214,340,248,337,274);triangle(351,214,340,248,343,274);
  stroke(46,73,80);strokeWeight(1.5);line(339,252,339,379);line(313,377,365,377);noStroke();
  fill(187,157,112);rect(314,285,49,5,2);
  for(let i=0;i<3;i++)ellipse(344,259+i*34,3,3);
}

// 한 병의 와인과 두 잔을 같은 테이블 레이어 위에 놓습니다.
function drawDrinks() {
  noStroke();fill(88,66,51,25);ellipse(541,435,30,8);
  fill(65,104,84);rect(531,391,21,44,5);rect(537,374,9,19,2);
  fill(172,133,99);rect(537,371,9,7,2);
  fill(225,199,143);rect(534,409,15,14,2);
  fill(140,163,116);rect(535,395,3,11,2);
  for(let x of [452,570]) {
    stroke(237,223,199);strokeWeight(1.5);line(x,421,x,438);line(x-10,438,x+10,438);
    fill(230,209,200,100);ellipse(x,411,23,23);
    noStroke();fill(160,74,102,180);ellipse(x,415,18,11);
    noFill();stroke(246,226,201,180);strokeWeight(1);ellipse(x,401,21,6);noStroke();
  }
}


// 운동하는 사람에 대한 로망: 같은 바닥 레이어에 놓인 아령 한 쌍
function drawDumbbells() {
  drawDumbbell(710,507);
  drawDumbbell(752,541);
}
function drawDumbbell(x,y) {
  noStroke();fill(54,58,62,40);ellipse(x,y+17,104,15);
  // 손잡이와 금속 반사
  fill(161,170,173);rect(x-27,y-4,54,8,2);
  fill(215,218,204);rect(x-25,y-4,50,2,1);
  stroke(113,127,131);strokeWeight(1);
  for(let i=0;i<7;i++)line(x-15+i*5,y-2,x-15+i*5,y+3);
  noStroke();
  // 두툼한 검정 원판을 양쪽에 겹칩니다.
  for(let side of [-1,1]) {
    let center=x+side*32;
    fill(49,60,70);rect(center-7,y-17,14,34,4);
    fill(66,81,90);rect(center-6,y-15,5,29,2);
    fill(40,48,58);rect(x+side*43-5,y-12,10,24,3);
    fill(184,191,182);rect(x+side*21-2,y-8,4,16,2);
  }
}
