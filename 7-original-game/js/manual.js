/**
 * @file 説明書の表示
 *
 * 画面の右下に「説明書」ボタンを出し、押すと manual.txt の中身をポップアップで表示する。
 * 説明書の文章は manual.txt に書く。このファイルは書き換えなくてよい。
 */

(function () {
  const MANUAL_FILE = 'manual.txt';

  // 画面の見た目 (ボタンとポップアップ)
  const style = document.createElement('style');
  style.textContent = `
    #manual-button {
      position: fixed;
      right: 12px;
      bottom: 12px;
      padding: 6px 14px;
      font-size: 14px;
      cursor: pointer;
    }
    #manual-dialog {
      width: min(600px, 90vw);
      max-height: 80vh;
      padding: 20px 24px;
      border: none;
      border-radius: 8px;
    }
    #manual-text {
      margin: 0 0 16px;
      font-family: inherit;
      font-size: 15px;
      line-height: 1.7;
      white-space: pre-wrap;
    }
  `;
  document.head.appendChild(style);

  const button = document.createElement('button');
  button.id = 'manual-button';
  button.textContent = '説明書';

  const dialog = document.createElement('dialog');
  dialog.id = 'manual-dialog';
  const text = document.createElement('pre');
  text.id = 'manual-text';
  const closeButton = document.createElement('button');
  closeButton.textContent = '閉じる';
  dialog.append(text, closeButton);

  document.body.append(button, dialog);

  // ゲームが動いていたかどうか (閉じたときに、元の状態に戻すために覚えておく)
  let wasLooping = false;

  async function openManual() {
    try {
      const response = await fetch(MANUAL_FILE);
      text.textContent = response.ok ? await response.text() : MANUAL_FILE + ' を読み込めませんでした。';
    } catch (error) {
      text.textContent = MANUAL_FILE + ' を読み込めませんでした。';
    }
    // 説明書を読んでいる間は、ゲームを止めておく
    wasLooping = typeof isLooping === 'function' && isLooping();
    if (wasLooping) {
      noLoop();
    }
    dialog.showModal();
  }

  button.addEventListener('click', () => {
    button.blur(); // ボタンにフォーカスが残ると、スペースキーで再び開いてしまう
    openManual();
  });
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close(); // ポップアップの外側 (暗い部分) をクリックしても閉じる
    }
  });
  dialog.addEventListener('close', () => {
    button.blur();
    if (wasLooping) {
      loop();
    }
  });

  // ボタンやポップアップの操作が、ゲーム側の入力 (keyPressed, mousePressed など) に届かないようにする
  // (keyup は、キーを押しっぱなしと誤認しないよう、あえて止めない)
  for (const target of [button, dialog]) {
    for (const type of ['keydown', 'mousedown', 'mouseup', 'touchstart', 'touchend']) {
      target.addEventListener(type, (event) => event.stopPropagation());
    }
  }
})();
