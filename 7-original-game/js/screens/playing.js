/**
 * @file プレイ画面
 *
 * ここに自分のゲームを作っていく。
 * 今は、矢印キーで動く自機と、時間とともに増えるスコアがあるだけの仮の内容になっている。
 */

/** 自機の移動速度 (px/フレーム) */
const PLAYER_SPEED = 4;

/** 自機 (x, y は画像の中心の座標) */
let player = { x: 0, y: 0 };

//アイテム
let items = Array.from({ length: 5 }, () => ({ x: 0, y: 0, sizeX: 64, sizeY: 80 }));
let rareitems = Array.from({ length: 2 }, () => ({ x: 0, y: 0, sizeX: 64, sizeY: 80 }));

//回収場所
let base = { x: 0, y: 0 };

let capacity = 0;
let allscore = 0;

/**
 * 自機の初期化
 *
 * ゲームを始めるたびに呼ばれる。
 */
function resetPlayer() {
  player.x = CANVAS_W / 2;
  player.y = CANVAS_H / 2;
}

// 回収場所の初期化
function resetbase() {
  base.x = 300;
  base.y = 10;
}

// 通常アイテム
function resetItems() {
  for (let i = 0; i < items.length; i++) {
    resetItem(items[i])
  }
}

function resetItem(item) {
  item.x = random(50, width - 50);
  item.y = random(120, height - 50);
}

function drawItems() {
  for (let i = 0; i < items.length; i++) {
    image(images.crystal, items[i].x, items[i].y, items[i].sizeX, items[i].sizeY);
  }
  for (let i = 0; i < items.length; i++) {
    if (isHitPlayer(player.x, player.y, items[i].x, items[i].y, items[i].sizeX)) {
      if (capacity < 10) {
        gameData.score++;
        capacity++;
      }
      resetItem(items[i])
    }
  }
}

// レアアイテム
function resetrareItems() {
  for (let i = 0; i < rareitems.length; i++) {
    resetrareItem(rareitems[i])
  }
}

function resetrareItem(rareitem) {
  rareitem.x = random(50, width - 50);
  rareitem.y = random(120, height - 50);
}

function drawrareItems() {
  for (let i = 0; i < rareitems.length; i++) {
    image(images.rarecrystal, rareitems[i].x, rareitems[i].y, items[i].sizeX, items[i].sizeY);
  }
  for (let i = 0; i < rareitems.length; i++) {
    if (isHitPlayer(player.x, player.y, rareitems[i].x, rareitems[i].y, items[i].sizeX)) {
      if (capacity < 10) {
        gameData.score = gameData.score + 3;
        capacity++;
      }
      resetrareItem(rareitems[i])
    }
  }
}

//回収
function drawbase() {
  image(images.base, base.x, base.y, 128, 128);
  if (isHitPlayer(player.x, player.y, base.x + 64, base.y + 64, 100)) {
    allscore = allscore + gameData.score;
    gameData.score = 0;
    capacity = 0;
    fill(200, 40, 40);
    textSize(30);
    text('回収！', 440, 58);
  }
}

// 当たり判定
function isHitPlayer(px, py, ix, iy, sizeX) {
  const distanceX = px - ix;
  const distanceY = py - iy;
  // アイテムのサイズを考慮して、プレイヤーとの距離が十分に近ければ当たりとする
  return Math.sqrt(Math.pow(distanceX, 2) + Math.pow(distanceY, 2)) < sizeX;
}

// プレイ画面の更新
function updatePlaying() {
  // 矢印キーで自機を動かす
  if (isKeyDown('ArrowLeft')) {
    player.x -= PLAYER_SPEED;
  }
  if (isKeyDown('ArrowRight')) {
    player.x += PLAYER_SPEED;
  }
  if (isKeyDown('ArrowUp')) {
    player.y -= PLAYER_SPEED;
  }
  if (isKeyDown('ArrowDown')) {
    player.y += PLAYER_SPEED;
  }

  // 画面の外に出ないようにする (中心の座標なので、画像の半分の大きさだけ内側まで動ける)
  const halfWidth = images.player.width / 2;
  const halfHeight = images.player.height / 2;
  if (player.x < halfWidth) {
    player.x = halfWidth;
  } else if (player.x > CANVAS_W - halfWidth) {
    player.x = CANVAS_W - halfWidth;
  }
  if (player.y < halfHeight) {
    player.y = halfHeight;
  } else if (player.y > CANVAS_H - halfHeight) {
    player.y = CANVAS_H - halfHeight;
  }
  // カウントダウン
  let sec = 0;
  let sec2 = 0;
  let min = 0;

  fill(40, 40, 40);
  textSize(24);

  const FRAMES_PER_SECOND = 60;  // この課題では 1 秒間は 60 フレームと仮定する
  sec = Math.floor(frameCount / FRAMES_PER_SECOND);
  sec2 = sec % FRAMES_PER_SECOND;
  sec3 = 30 - sec2;
  // X キーでゲーム終了 (仮)
  // (本来は「やられた」「クリアした」などの条件にする)
  if (wasKeyPressed('x')) {
    goToResult();
  }

  if (sec3 <= -2) {
    goToResult();
  }
}

/**
 * プレイ画面の描画
 */
function drawPlaying() {
  // 背景
  image(images.playingBg, 0, 0, CANVAS_W, CANVAS_H);

  drawItems();
  drawrareItems();
  drawbase();

  // キャラクター
  // (中心の座標 (player.x, player.y) から、画像を描く左上の座標を計算する)
  const x = player.x - images.player.width / 2;
  const y = player.y - images.player.height / 2;
  image(images.player2, x, y, 128, 128);

  // テキスト UI
  fill(40, 40, 40);
  textAlign(LEFT, TOP);
  textSize(24);
  text('SCORE: ' + allscore, 16, 48);
  textSize(24);
  text('CAPACITY: ' + capacity, 16, 80);
  textSize(16);
  text('矢印キー: 移動 / X: 終了', 16, 128);
  // 容量表示
  if (capacity >= 10) {
    fill(200, 40, 40);
    textAlign(LEFT, TOP);
    textSize(30);
    text('満タン！', 16, 150);
  }

  let sec = 0;
  let sec2 = 0;
  let min = 0;

  fill(40, 40, 40);
  textSize(24);

  const FRAMES_PER_SECOND = 60;  // この課題では 1 秒間は 60 フレームと仮定する
  sec = Math.floor(frameCount / FRAMES_PER_SECOND);
  sec2 = sec % FRAMES_PER_SECOND;
  sec3 = 30 - sec2;

  text('残り時間 ' + sec3 + '秒', 16, 16);

  if (sec3 <= 0) {
    fill(200, 40, 40);
    textSize(120);
    text('終了！', 240, 150);
  }
}