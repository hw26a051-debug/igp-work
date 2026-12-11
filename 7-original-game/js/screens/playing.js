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
let items = [{}, {}, {}, {}, {}];
let rareitems = [{}, {}];

/**
 * 自機の初期化
 *
 * ゲームを始めるたびに呼ばれる。
 */
function resetPlayer() {
  player.x = CANVAS_W / 2;
  player.y = CANVAS_H / 2;
}
// 通常アイテム
function resetItems() {
  for (let i = 0; i < items.length; i++) {
    items[i].x = random(50, width - 50);
    items[i].y = random(50, height - 50);
  }
}

function drawItems() {
  for (let i = 0; i < items.length; i++) {
    image(images.crystal, items[i].x, items[i].y, 64, 64);
  }
}

// レアアイテム

function resetrareItems() {
  for (let j = 0; j < rareitems.length; j++) {
    rareitems[j].x = random(50, width - 50);
    rareitems[j].y = random(50, height - 50);
  }
}

function drawrareItems() {
  for (let j = 0; j < rareitems.length; j++) {
    image(images.rarecrystal, rareitems[j].x, rareitems[j].y, 64, 64);
  }
}

// 当たり判定
/*function isHitPlayer(items) {
  const distanceX = player.x - items.x;
  const distanceY = player.y - items.y;
  // アイテムのサイズを考慮して、プレイヤーとの距離が十分に近ければ当たりとする
  return Math.sqrt(Math.pow(distanceX, 2) + Math.pow(distanceY, 2)) < 22 + (items.size / 2);
}

/**
 * プレイ画面の更新
 */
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

  // スコアを増やす (仮)
  gameData.score++;

  // X キーでゲーム終了 (仮)
  // (本来は「やられた」「クリアした」などの条件にする)
  if (wasKeyPressed('x')) {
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

  // キャラクター
  // (中心の座標 (player.x, player.y) から、画像を描く左上の座標を計算する)
  const x = player.x - images.player.width / 2;
  const y = player.y - images.player.height / 2;
  image(images.player2, x, y, 128, 128);

  // テキスト UI
  fill(40, 40, 40);
  textAlign(LEFT, TOP);
  textSize(24);
  text('SCORE: ' + gameData.score, 16, 16);
  textSize(16);
  text('矢印キー: 移動 / X: 終了', 16, 48);
}

// アイテムのスポーン管理