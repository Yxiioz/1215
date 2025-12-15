let spriteSheet;
let spriteSheet2;
let walkSheet;
let jumpSheet;
let pushSheet;
let smileSheet2;
let fallDownSheet2;
let toolSheet;

let animation = [];
let animation2 = [];
let walkAnimation = [];
let jumpAnimation = [];
let pushAnimation = [];
let smileAnimation2 = [];
let fallDownAnimation2 = [];
let toolAnimation = [];

let spriteWidth = 1955;
let spriteHeight = 212;
let numFrames = 14;
let frameWidth;

let spriteWidth2 = 699;
let spriteHeight2 = 190;
let numFrames2 = 8;
let frameWidth2;

let smileSpriteWidth2 = 585;
let smileSpriteHeight2 = 183;
let smileNumFrames2 = 5;
let smileFrameWidth2;

let fallDownSpriteWidth2 = 2712;
let fallDownSpriteHeight2 = 156;
let fallDownNumFrames2 = 11;
let fallDownFrameWidth2;

let walkSpriteWidth = 1246;
let walkSpriteHeight = 198;
let walkNumFrames = 9;
let walkFrameWidth;

let jumpSpriteWidth = 1913;
let jumpSpriteHeight = 188;
let jumpNumFrames = 14;
let jumpFrameWidth;

let pushSpriteWidth = 1039;
let pushSpriteHeight = 146;
let pushNumFrames = 4;
let pushFrameWidth;

let toolSpriteWidth = 740;
let toolSpriteHeight = 19;
let toolNumFrames = 5;
let toolFrameWidth;

let currentFrame2 = 0;
let currentFrame = 0;
let walkCurrentFrame = 0;
let jumpCurrentFrame = 0;
let pushCurrentFrame = 0;
let smileCurrentFrame2 = 0;
let fallDownCurrentFrame2 = 0;
let animationSpeed = 0.1; // 調整這個值可以改變動畫速度，數字越小越慢
let walkAnimationSpeed = 0.2;
let jumpAnimationSpeed = 0.3;
let pushAnimationSpeed = 0.15;
let smileAnimationSpeed2 = 0.1;
let fallDownAnimationSpeed2 = 0.2;
let animationSpeed2 = 0.1;
let toolAnimationSpeed = 0.3;

// 角色位置與移動速度
let characterX;
let characterY;
let character2X;
let character2Y;
let moveSpeed = 5;

// 角色狀態
let isJumping = false;
let jumpHeight = 150; // 角色跳躍的高度
let facingDirection = 1; // 角色面向的方向: 1=右, -1=左
let isPushing = false;
let isSmiling2 = false; // 角色2是否在微笑
let isFallingDown2 = false; // 角色2是否在倒下
let proximityThreshold = 200; // 觸發互動的距離
let projectileHitThreshold = 100; // 飛行道具擊中判定距離
let recoveryThreshold = 150; // 角色1靠近觸發恢復的距離
let hasFired = false; // 確保每次攻擊只發射一次

// 飛行道具陣列，可以管理多個道具
let projectiles = [];

// DOM 元素與對話管理
let nameInput;
let character2Dialogue = "來算數學吧";
let dialogueStep = 0; // 0: 初始, 1: 正在輸入, 2: 已回答
let currentAnswer = 0;
let currentQuestion = "";
let correctCount = 0; // 記錄答對題數
let fireworks = []; // 煙火陣列
let showFireworks = false; // 是否顯示煙火

function preload() {
  // 在 preload 函式中載入圖片，確保在 setup() 開始前圖片已完全載入
  // p5.js 會從 index.html 檔案的位置去尋找相對路徑
  spriteSheet = loadImage('1/stop/stop.png');
  spriteSheet2 = loadImage('2/stop/stop_2.png');
  walkSheet = loadImage('1/walk/walk.png');
  jumpSheet = loadImage('1/jump/jump.png');
  pushSheet = loadImage('1/push/push.png');
  smileSheet2 = loadImage('2/smile/smile_2.png');
  fallDownSheet2 = loadImage('2/fall_down/fall_down_2.png');
  toolSheet = loadImage('1/tool/tool.png');
}

function setup() {
  // 建立一個佔滿整個瀏覽器視窗的畫布
  createCanvas(windowWidth, windowHeight);

  // 計算單一畫格的寬度
  frameWidth = spriteWidth / numFrames;

  // 從圖片精靈中切割出每一幀並存入 animation 陣列
  for (let i = 0; i < numFrames; i++) {
    let frame = spriteSheet.get(i * frameWidth, 0, frameWidth, spriteHeight);
    animation.push(frame);
  }

  // 計算新角色動畫單一畫格的寬度並存入陣列
  frameWidth2 = spriteWidth2 / numFrames2;
  for (let i = 0; i < numFrames2; i++) {
    let frame = spriteSheet2.get(i * frameWidth2, 0, frameWidth2, spriteHeight2);
    animation2.push(frame);
  }
  
  // 計算微笑動畫單一畫格的寬度並存入陣列
  smileFrameWidth2 = smileSpriteWidth2 / smileNumFrames2;
  for (let i = 0; i < smileNumFrames2; i++) {
    let frame = smileSheet2.get(i * smileFrameWidth2, 0, smileFrameWidth2, smileSpriteHeight2);
    smileAnimation2.push(frame);
  }

  // 計算倒下動畫單一畫格的寬度並存入陣列
  fallDownFrameWidth2 = fallDownSpriteWidth2 / fallDownNumFrames2;
  for (let i = 0; i < fallDownNumFrames2; i++) {
    let frame = fallDownSheet2.get(i * fallDownFrameWidth2, 0, fallDownFrameWidth2, fallDownSpriteHeight2);
    fallDownAnimation2.push(frame);
  }

  // 計算走路動畫單一畫格的寬度並存入陣列
  walkFrameWidth = walkSpriteWidth / walkNumFrames;
  for (let i = 0; i < walkNumFrames; i++) {
    let frame = walkSheet.get(i * walkFrameWidth, 0, walkFrameWidth, walkSpriteHeight);
    walkAnimation.push(frame);
  }

  // 計算跳躍動畫單一畫格的寬度並存入陣列
  jumpFrameWidth = jumpSpriteWidth / jumpNumFrames;
  for (let i = 0; i < jumpNumFrames; i++) {
    let frame = jumpSheet.get(i * jumpFrameWidth, 0, jumpFrameWidth, jumpSpriteHeight);
    jumpAnimation.push(frame);
  }

  // 計算攻擊動畫單一畫格的寬度並存入陣列
  pushFrameWidth = pushSpriteWidth / pushNumFrames;
  for (let i = 0; i < pushNumFrames; i++) {
    let frame = pushSheet.get(i * pushFrameWidth, 0, pushFrameWidth, pushSpriteHeight);
    pushAnimation.push(frame);
  }

  // 計算飛行道具動畫單一畫格的寬度並存入陣列
  toolFrameWidth = toolSpriteWidth / toolNumFrames;
  for (let i = 0; i < toolNumFrames; i++) {
    let frame = toolSheet.get(i * toolFrameWidth, 0, toolFrameWidth, toolSpriteHeight);
    toolAnimation.push(frame);
  }

  // 設定圖片繪製模式為中心點對齊，方便將圖片置中
  imageMode(CENTER);

  // 初始化角色位置在畫布中央
  characterX = width / 2;
  characterY = height / 2;

  // 初始化新角色的位置在原本角色的左邊
  character2X = characterX - 200;
  character2Y = height / 2;

  // --- 建立輸入框 ---
  nameInput = createInput(); // 建立 HTML 輸入框
  nameInput.position(-width, -height); // 先將其藏在畫面外
  nameInput.size(150, 20);
  nameInput.changed(handleNameInput); // 綁定 Enter 事件
}

function draw() {
  // 設定畫布背景顏色
  drawBoxingRing();

  // --- 煙火效果 ---
  if (showFireworks) {
    if (random(1) < 0.05) { // 5% 機率產生新煙火
      fireworks.push(new Firework());
    }
    for (let i = fireworks.length - 1; i >= 0; i--) {
      fireworks[i].update();
      fireworks[i].show();
      if (fireworks[i].done()) {
        fireworks.splice(i, 1);
      }
    }
  }

  // 處理並繪製所有飛行道具
  // 從後往前遍歷，方便安全地從陣列中移除元素
  for (let i = projectiles.length - 1; i >= 0; i--) {
    let p = projectiles[i];
    p.x += p.speed * p.direction;
    
    if (p.direction === 1) {
      image(toolAnimation[floor(p.currentFrame)], p.x, p.y);
    } else {
      push();
      translate(p.x, p.y);
      scale(-1, 1);
      image(toolAnimation[floor(p.currentFrame)], 0, 0);
      pop();
    }
    
    // --- 飛行道具碰撞偵測 ---
    let projectileDistance = dist(p.x, p.y, character2X, character2Y);
    if (projectileDistance < projectileHitThreshold && !isFallingDown2) {
      isFallingDown2 = true; // 觸發倒下
      isSmiling2 = false; // 停止微笑
      dialogueStep = 0; // 重置對話
      nameInput.position(-width, -height); // 隱藏輸入框
      fallDownCurrentFrame2 = 0; // 從第一幀開始播放
      projectiles.splice(i, 1); // 移除擊中的飛行道具
      continue; // 繼續下一個迴圈，避免後續的越界判斷
    }

    p.currentFrame = (p.currentFrame + toolAnimationSpeed) % toolNumFrames;

    // 如果飛行道具完全離開畫布的可視範圍，就將其從陣列中移除
    // 判斷條件為：物件中心點 超出 畫布邊界 + 物件寬度的一半
    if (p.x > width + (toolFrameWidth / 2) || p.x < -(toolFrameWidth / 2)) {
      projectiles.splice(i, 1);
    }
  }

  // --- 角色2互動邏輯 ---
  // 計算兩個角色之間的距離
  let d = dist(characterX, characterY, character2X, character2Y);

  // 如果角色1進入範圍，且不在互動中，則觸發互動
  if (d < proximityThreshold && dialogueStep === 0) {
    generateMathProblem(); // 產生數學題目
    isSmiling2 = true;
    smileCurrentFrame2 = 0; // 從第一幀開始播放
    dialogueStep = 1; // 進入輸入步驟
    nameInput.value(''); // 清空輸入框
    nameInput.position(width / 2 - 75, height - 60); // 顯示輸入框在畫面下方對話框內
  }

  // --- 繪製新角色 ---
  if (isFallingDown2) {
    // 播放倒下動畫
    push();
    translate(character2X, character2Y);
    // 根據角色1的位置決定倒下時的朝向
    if (characterX < character2X) {
      scale(-1, 1);
    }
    image(fallDownAnimation2[floor(fallDownCurrentFrame2)], 0, 0);
    pop();

    // 動畫播放一次後停在最後一幀
    if (fallDownCurrentFrame2 < fallDownNumFrames2 - 1) {
      fallDownCurrentFrame2 += fallDownAnimationSpeed2;
    }

    // 如果角色1靠近，則恢復
    if (d < recoveryThreshold) {
      isFallingDown2 = false;
    }
  } else if (isSmiling2) {
    // 播放微笑動畫
    push();
    translate(character2X, character2Y);
    // 根據角色1的位置決定微笑時的朝向
    if (characterX < character2X) {
      scale(-1, 1);
    }
    image(smileAnimation2[floor(smileCurrentFrame2)], 0, 0);
    pop();

    // 持續播放微笑動畫
    smileCurrentFrame2 = (smileCurrentFrame2 + smileAnimationSpeed2);
    // 如果動畫播完，就停在最後一幀
    if (smileCurrentFrame2 >= smileNumFrames2) smileCurrentFrame2 = smileNumFrames2 - 1;

    // --- 在畫面下方顯示對話框 ---
    push();
    let dialogue = character2Dialogue;
    
    let boxHeight = 100;
    let boxY = height - boxHeight - 20;
    let boxMargin = 50;

    fill(0, 0, 0, 200); // 半透明黑色背景
    stroke(255); // 白色邊框
    strokeWeight(2);
    rect(boxMargin, boxY, width - boxMargin * 2, boxHeight, 10); // 繪製圓角矩形

    fill(255); // 白色文字
    noStroke();
    textSize(24);
    textAlign(CENTER, CENTER);
    text(dialogue, width / 2, boxY + 30); // 文字顯示在對話框上半部
    pop();

    // 如果玩家已輸入完畢且移開，則重置對話
    if (d >= proximityThreshold) {
      isSmiling2 = false;
      dialogueStep = 0;
      
      // 如果答對 5 題後離開，重置遊戲；否則顯示目前進度
      if (correctCount >= 5) {
        correctCount = 0;
        character2Dialogue = "來算數學吧";
        showFireworks = false; // 停止煙火
        fireworks = []; // 清空煙火
      } else {
        character2Dialogue = "繼續挑戰 (" + correctCount + "/5)";
      }
      nameInput.position(-width, -height); // 當角色1遠離時，隱藏輸入框
    }
  } else {
    // 播放待機動畫，並根據角色1位置轉向
    if (characterX < character2X) {
      // 角色1在左邊，角色2朝左
      push();
      translate(character2X, character2Y);
      scale(-1, 1); // 水平翻轉
      image(animation2[floor(currentFrame2)], 0, 0);
      pop();
    } else {
      // 角色1在右邊，角色2恢復正常朝向 (朝右)
      image(animation2[floor(currentFrame2)], character2X, character2Y);
    }
    // 更新待機動畫的畫格
    currentFrame2 = (currentFrame2 + animationSpeed2) % numFrames2;
  }

  // 優先處理跳躍狀態
  if (isPushing) {
    // 播放攻擊動畫
    if (facingDirection === 1) {
      image(pushAnimation[floor(pushCurrentFrame)], characterX, characterY);
    } else {
      push();
      translate(characterX, characterY);
      scale(-1, 1);
      image(pushAnimation[floor(pushCurrentFrame)], 0, 0);
      pop();
    }

    pushCurrentFrame += pushAnimationSpeed;

    // 在動畫的特定幀產生飛行道具
    if (floor(pushCurrentFrame) === 3 && !hasFired) {
      let newProjectile = {
        x: characterX + (50 * facingDirection), // 在角色前方產生
        y: characterY - 20, // 調整Y軸位置
        direction: facingDirection,
        speed: 12,
        currentFrame: 0
      };
      projectiles.push(newProjectile); // 將新道具加入陣列
      hasFired = true; // 標記本次攻擊已發射
    }

    // 動畫結束後，返回待機
    if (pushCurrentFrame >= pushNumFrames) {
      isPushing = false;
      pushCurrentFrame = 0;
    }
  } else if (isJumping) {
    // 根據目前播放的畫格計算 Y 軸位移，形成拋物線
    let jumpProgress = jumpCurrentFrame / (jumpNumFrames -1); // 0 到 1 的進度
    let currentJumpHeight = sin(jumpProgress * PI) * jumpHeight;
    let yPos = characterY - currentJumpHeight;

    // 根據角色方向繪製跳躍動畫
    if (facingDirection === 1) {
      // 面向右
      image(jumpAnimation[floor(jumpCurrentFrame)], characterX, yPos);
    } else {
      // 面向左，翻轉圖片
      push();
      translate(characterX, yPos);
      scale(-1, 1);
      image(jumpAnimation[floor(jumpCurrentFrame)], 0, 0);
      pop();
    }

    // 更新跳躍動畫畫格
    jumpCurrentFrame += jumpAnimationSpeed;

    // 如果動畫播放完畢
    if (jumpCurrentFrame >= jumpNumFrames) {
      isJumping = false; // 結束跳躍狀態
      jumpCurrentFrame = 0; // 重置畫格計數器
    }
  } else {
    // 非跳躍狀態下，檢查左右移動
    if (keyIsDown(RIGHT_ARROW)) {
      facingDirection = 1; // 更新方向為右
      // 更新角色位置
      characterX += moveSpeed;
      // 顯示走路動畫
      image(walkAnimation[floor(walkCurrentFrame)], characterX, characterY);
      // 更新走路動畫的畫格
      walkCurrentFrame = (walkCurrentFrame + walkAnimationSpeed) % walkNumFrames;
    } else if (keyIsDown(LEFT_ARROW)) {
      facingDirection = -1; // 更新方向為左
      // 更新角色位置
      characterX -= moveSpeed;
      
      // 透過 translate 和 scale(-1, 1) 來水平翻轉圖片
      push(); // 儲存目前的繪圖設定
      translate(characterX, characterY); // 將原點移動到角色位置
      scale(-1, 1); // 水平翻轉座標系
      image(walkAnimation[floor(walkCurrentFrame)], 0, 0); // 在新的原點繪製圖片
      pop(); // 恢復原本的繪圖設定

      // 更新走路動畫的畫格
      walkCurrentFrame = (walkCurrentFrame + walkAnimationSpeed) % walkNumFrames;
    } else {
      // 顯示待機動畫
      image(animation[floor(currentFrame)], characterX, characterY);
      // 更新待機動畫的畫格
      currentFrame = (currentFrame + animationSpeed) % numFrames;
    }
  }
}

// 當瀏覽器視窗大小改變時，自動調整畫布大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// 偵測單次按鍵事件來觸發跳躍
function keyPressed() {
  if (keyCode === UP_ARROW && !isJumping) {
    isJumping = true;
  } else if (keyCode === DOWN_ARROW && !isJumping && !isPushing) { // DOWN_ARROW 是往下鍵
    isPushing = true;
    hasFired = false; // 重置發射旗標
  }
}

// 處理玩家名稱輸入的函式
function handleNameInput() {
  let val = parseInt(nameInput.value());
  if (val === currentAnswer) {
    correctCount++; // 增加答對次數
    if (correctCount >= 5) {
      character2Dialogue = "太強了！全部答對！(5/5)";
      showFireworks = true; // 啟動煙火
    } else {
      character2Dialogue = "答對了！目前進度: " + correctCount + "/5";
    }
    nameInput.value(''); // 清空輸入框
    nameInput.position(-width, -height); // 再次隱藏輸入框
    dialogueStep = 2; // 更新對話狀態為已回答
  } else {
    character2Dialogue = "錯了！ " + currentQuestion;
    nameInput.value(''); // 清空輸入框讓玩家重試
  }
}

function generateMathProblem() {
  let type = floor(random(4)); // 0:+, 1:-, 2:*, 3:/
  let a, b;
  
  if (type === 0) { // 加法
    a = floor(random(1, 50));
    b = floor(random(1, 50));
    currentAnswer = a + b;
    currentQuestion = a + " + " + b + " = ?";
  } else if (type === 1) { // 減法
    a = floor(random(10, 50));
    b = floor(random(1, a)); // 確保結果為正數
    currentAnswer = a - b;
    currentQuestion = a + " - " + b + " = ?";
  } else if (type === 2) { // 乘法
    a = floor(random(2, 10));
    b = floor(random(2, 10));
    currentAnswer = a * b;
    currentQuestion = a + " x " + b + " = ?";
  } else { // 除法
    b = floor(random(2, 10));
    currentAnswer = floor(random(2, 10));
    a = b * currentAnswer; // 確保整除
    currentQuestion = a + " / " + b + " = ?";
  }
  character2Dialogue = currentQuestion;
}

function drawBoxingRing() {
  background(20); // 更深的背景，凸顯燈光效果

  // --- 觀眾席閃光燈效果 (誇張化) ---
  // 隨機產生閃爍的白點，模擬觀眾拍照
  for (let i = 0; i < 5; i++) {
    let x = random(width);
    let y = random(0, height / 2 + 80); // 觀眾席區域
    let s = random(2, 8);
    noStroke();
    fill(255, 255, 255, random(150, 255));
    ellipse(x, y, s, s);
  }

  // --- 聚光燈效果 ---
  noStroke();
  // 中間主光束
  fill(255, 255, 255, 20);
  beginShape();
  vertex(width / 2 - 100, -100);
  vertex(width / 2 + 100, -100);
  vertex(width / 2 + 400, height / 2 + 100);
  vertex(width / 2 - 400, height / 2 + 100);
  endShape(CLOSE);

  // 繪製擂台地板
  noStroke();
  fill(65, 105, 225); // 更鮮豔的寶藍色地板
  // 地板位置設在角色腳下 (height/2 + 100)
  rect(0, height / 2 + 100, width, height - (height / 2 + 100));
  
  // 地板邊緣高光
  fill(100, 149, 237);
  rect(0, height / 2 + 100, width, 15);

  // 繪製擂台繩索 (背景)
  strokeWeight(8); // 加粗繩索
  
  stroke(255, 0, 0); // 上層繩索 (鮮紅)
  line(0, height / 2 - 100, width, height / 2 - 100);
  
  stroke(220); // 中層繩索 (白)
  line(0, height / 2 - 40, width, height / 2 - 40);
  
  stroke(0, 0, 255); // 下層繩索 (鮮藍)
  line(0, height / 2 + 20, width, height / 2 + 20);

  // 繪製擂台柱子 (左右兩側)
  noStroke();
  
  // 左柱 (紅角)
  fill(150, 0, 0);
  rect(0, height / 2 - 160, 60, 400); 
  
  // 右柱 (藍角)
  fill(0, 0, 150);
  rect(width - 60, height / 2 - 160, 60, 400); 
}

// --- 煙火類別 ---
class Firework {
  constructor() {
    this.hu = random(255);
    this.firework = new Particle(random(width), height, this.hu, true);
    this.exploded = false;
    this.particles = [];
  }

  done() {
    if (this.exploded && this.particles.length === 0) {
      return true;
    }
    return false;
  }

  update() {
    if (!this.exploded) {
      this.firework.applyForce(createVector(0, 0.2));
      this.firework.update();

      if (this.firework.vel.y >= 0) {
        this.exploded = true;
        this.explode();
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      this.particles[i].applyForce(createVector(0, 0.2));
      this.particles[i].update();
      if (this.particles[i].done()) {
        this.particles.splice(i, 1);
      }
    }
  }

  explode() {
    for (let i = 0; i < 100; i++) {
      let p = new Particle(this.firework.pos.x, this.firework.pos.y, this.hu, false);
      this.particles.push(p);
    }
  }

  show() {
    if (!this.exploded) {
      this.firework.show();
    }
    for (let i = 0; i < this.particles.length; i++) {
      this.particles[i].show();
    }
  }
}

class Particle {
  constructor(x, y, hu, firework) {
    this.pos = createVector(x, y);
    this.firework = firework;
    this.lifespan = 255;
    this.hu = hu;
    this.acc = createVector(0, 0);

    if (this.firework) {
      this.vel = createVector(0, random(-18, -10)); // 上升速度
    } else {
      this.vel = p5.Vector.random2D();
      this.vel.mult(random(2, 10)); // 爆炸擴散速度
    }
  }

  applyForce(force) {
    this.acc.add(force);
  }

  update() {
    if (!this.firework) {
      this.vel.mult(0.9);
      this.lifespan -= 4;
    }
    this.vel.add(this.acc);
    this.pos.add(this.vel);
    this.acc.mult(0);
  }

  done() {
    if (this.lifespan < 0) {
      return true;
    }
    return false;
  }

  show() {
    colorMode(HSB, 255);
    if (!this.firework) {
      strokeWeight(2);
      stroke(this.hu, 255, 255, this.lifespan);
    } else {
      strokeWeight(4);
      stroke(this.hu, 255, 255);
    }
    point(this.pos.x, this.pos.y);
    colorMode(RGB, 255); // 恢復 RGB 模式
  }
}
