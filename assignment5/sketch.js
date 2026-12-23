let data;
let campusMap;
let selected = -1;

// 지도 위에 놓을 장소 이름의 위치
let places = [
  { name: "수업", x: 165, y: 145, w: 110 },
  { name: "동아리 / 팀", x: 105, y: 360, w: 150 },
  { name: "기숙사", x: 610, y: 125, w: 120 },
  { name: "직장", x: 995, y: 200, w: 110 },
  { name: "소개팅", x: 535, y: 545, w: 120 },
  { name: "파티 / 술집", x: 945, y: 535, w: 150 },
  { name: "기타", x: 115, y: 565, w: 100 }
];

function preload() {
  data = loadJSON("dating_places.json");
  campusMap = loadImage("campus_map.png");
}

function setup() {
  createCanvas(1200, 675);
  textFont("Malgun Gothic");
}

function draw() {
  background(248, 245, 238);
  if (selected < 0) {
    image(campusMap, 0, 0, 1200, 675);
    for (let i = 0; i < places.length; i++) {
      drawPlace(places[i], i, 1, 0, 0);
    }
  } else {
    image(campusMap, 0, 123, 760, 428);
    for (let i = 0; i < places.length; i++) {
      drawPlace(places[i], i, 760 / 1200, 0, 123);
    }
    drawPanel();
  }
}

function drawPlace(place, i, scale, offsetX, offsetY) {
  let x = offsetX + place.x * scale;
  let y = offsetY + place.y * scale;
  let w = place.w * scale;
  let h = 40;
  if (selected >= 0) h = 27;
  stroke(73, 67, 78);
  if (selected < 0) strokeWeight(2);
  else strokeWeight(1);
  if (selected === i) {
    fill(255, 225, 163);
  } else {
    fill(255, 251, 240);
  }
  rect(x, y, w, h, 7);
  noStroke();
  fill(57, 52, 65);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  if (selected < 0) textSize(19);
  else textSize(12);
  text(place.name, x + w / 2, y + h / 2);
  textStyle(NORMAL);
  textAlign(LEFT, BASELINE);
}

function drawPanel() {
  let place = data.places[selected];
  let count = place.total;

  noStroke();
  fill(255, 252, 247);
  rect(760, 0, 440, 675);
  stroke(126, 112, 118);
  line(760, 0, 760, 675);
  noStroke();

  fill(57, 52, 65);
  textStyle(BOLD);
  textSize(22);
  text(places[selected].name + "에서 처음 만난 경우", 791, 56);
  textStyle(NORMAL);
  textSize(14);
  text("n = " + count + "명", 791, 82);
  text("사귀기 전 데이트 횟수", 791, 115);

  // 0~9회와 10회 이상을 가로 막대그래프로 표시
  let labels = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];
  for (let i = 0; i < 11; i++) {
    let percent = place.counts[i] / count * 100;
    let barWidth = map(percent, 0, 25, 0, 202);
    let y = 145 + i * 40;

    fill(57, 52, 65);
    textSize(15);
    text(labels[i] + "회", 795, y + 17);
    fill(240, 232, 225);
    rect(849, y, 202, 21);
    fill(230, 127, 122);
    rect(849, y, barWidth, 21);
    fill(57, 52, 65);
    textSize(14);
    text(percent.toFixed(1) + "%", 1067, y + 17);
  }
  fill(113, 102, 106);
  textSize(12);
  text("10+는 10회 이상", 791, 610);
  text("지도 빈 곳을 누르면 닫혀요", 791, 630);
  text("출처: OCSLS, 2005–2011", 791, 653);
}

function mousePressed() {
  for (let i = 0; i < places.length; i++) {
    let p = places[i];
    let scale = 1;
    if (selected >= 0) scale = 760 / 1200;
    let x = p.x * scale;
    let y = p.y;
    if (selected >= 0) y = 123 + p.y * scale;
    let w = p.w * scale;
    let h = 40;
    if (selected >= 0) h = 27;
    if (mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h) {
      selected = i;
      return;
    }
  }
  selected = -1;
}
