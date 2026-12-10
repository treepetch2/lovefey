
/* =================================
   ตั้งค่าเวลาเป้าหมาย
================================= */

// ปีใหม่ 2027 เวลาไทย UTC+7
const NEW_YEAR = new Date(
  "2027-01-01T00:00:00+07:00"
).getTime();

// เริ่มนับ 5 วินาทีสุดท้าย
const FINAL_COUNTDOWN = 5000;


/* =================================
   ตั้งค่าองค์ประกอบ
================================= */

const countdownScreen =
  document.getElementById("countdownScreen");

const countdownTitle =
  document.getElementById("countdownTitle");

const timer =
  document.getElementById("timer");

const permissionScreen =
  document.getElementById("permissionScreen");

const permissionText =
  document.getElementById("permissionText");

const allowButton =
  document.getElementById("allowButton");

const errorText =
  document.getElementById("errorText");

const messageScreen =
  document.getElementById("messageScreen");

const messageElement =
  document.getElementById("message");

const endingButton =
  document.getElementById("endingButton");

const endingScreen =
  document.getElementById("endingScreen");

const music2 =
  document.getElementById("music2");


/* =================================
   ตั้งค่า Canvas พลุ
================================= */

const fireworksCanvas =
  document.getElementById("fireworksCanvas");

const ctx =
  fireworksCanvas.getContext("2d");

let canvasWidth = window.innerWidth;
let canvasHeight = window.innerHeight;

function resizeFireworks() {

  const dpr = Math.min(
    window.devicePixelRatio || 1,
    2
  );

  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;

  fireworksCanvas.width =
    canvasWidth * dpr;

  fireworksCanvas.height =
    canvasHeight * dpr;

  fireworksCanvas.style.width =
    canvasWidth + "px";

  fireworksCanvas.style.height =
    canvasHeight + "px";

  ctx.setTransform(
    dpr, 0,
    0, dpr,
    0, 0
  );
}

resizeFireworks();

window.addEventListener(
  "resize",
  resizeFireworks
);


/* =================================
   ข้อความทั้ง 13 ข้อความ
================================= */

const messages = [
  "อาเฟย",
  "ตั้งแต่เค้าทำผิดต่อเทอไป",
  "เราก็รู้ว่า ได้เสียสิ่งที่สำคัญไปแล้ว",
  "ขอโทษ",
  "ที่ทำให้เทอผิดหวังและเสียใจ",
  "และขอบคุณนะ",
  "ที่เฟยให้โอกาสเราอีกครั้ง",
  "เค้าจะไม่สัญญาเพื่อให้ความหวัง",
  "เค้าจะไม่พูด",
  "ว่าจะอยู่ด้วยกันตลอดไป",
  "แต่มีสิ่งหนึ่งที่เค้าทำได้ในตอนนี้",
  "สุขสันต์วันปีใหม่นะ",
  "อา เฟย (ที่รัก)"
];


/* =================================
   ค่าระบบ
================================= */

const FADE_TIME = 1500;
const SHOW_TIME = 3000;

let started = false;
let permissionShown = false;
let endingStarted = false;
let messageFinished = false;
let endingFinished = false;


/* =================================
   ฟังก์ชันหน่วงเวลา
================================= */

function sleep(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}


/* =================================
   หัวใจลอย
================================= */

function createHeart() {

  if (endingFinished) return;

  const heart =
    document.createElement("div");

  heart.className = "heart";

  heart.textContent =
    Math.random() > 0.5
      ? "❤️"
      : "💕";

  heart.style.left =
    Math.random() * 100 + "vw";

  heart.style.fontSize =
    (16 + Math.random() * 22) + "px";

  heart.style.animationDuration =
    (5 + Math.random() * 5) + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 11000);
}

setInterval(createHeart, 450);


/* =================================
   นับถอยหลังเวลาจริง
================================= */

function startCountdown() {

  countdownTitle.textContent =
    "กำลังนับถอยหลังสู่ปีใหม่ 2027 ❤️";

  function updateReal() {

    if (permissionShown || started) return;

    const now = Date.now();

    const remaining =
      NEW_YEAR - now;

    // ถึงเที่ยงคืนแล้ว
    if (remaining <= 0) {

      timer.textContent = "00:00:00";

      onCountdownFinished();

      return;
    }

    // 5 วินาทีสุดท้าย
    if (remaining <= FINAL_COUNTDOWN) {

      const seconds = Math.ceil(
        remaining / 1000
      );

      timer.textContent =
        String(seconds);

      countdownTitle.textContent =
        "อีกไม่กี่วินาที... ❤️";

    } else {

      // ก่อน 5 วินาทีสุดท้าย
      const totalSeconds =
        Math.ceil(remaining / 1000);

      const days =
        Math.floor(totalSeconds / 86400);

      const hours =
        Math.floor(
          (totalSeconds % 86400) / 3600
        );

      const minutes =
        Math.floor(
          (totalSeconds % 3600) / 60
        );

      const seconds =
        totalSeconds % 60;

      timer.textContent =
        days + " วัน " +
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

      countdownTitle.textContent =
        "กำลังนับถอยหลังสู่ปีใหม่ 2027 ❤️";
    }

    // ตรวจสอบเวลาอย่างถี่ขึ้น
    setTimeout(updateReal, 50);
  }

  updateReal();
}


/* =================================
   เมื่อถึงเที่ยงคืน
================================= */

function onCountdownFinished() {

  if (permissionShown || started) return;

  permissionShown = true;

  countdownScreen.classList.add("hidden");

  permissionScreen.classList.remove("hidden");

  permissionText.textContent =
    "เค้ามีบางอย่างอยากให้เธอฟัง ❤️";

  allowButton.textContent =
    "เริ่มข้อความและเสียง ❤️";
}


/* =================================
   กดอนุญาตเสียง
================================= */

allowButton.addEventListener(
  "click",
  async () => {

    if (started || !permissionShown) return;

    errorText.textContent = "";

    allowButton.disabled = true;

    allowButton.textContent =
      "กำลังเริ่มต้น...";

    try {

      music2.pause();

      music2.currentTime = 0;

      music2.volume = 1;

      await music2.play();

      started = true;

      permissionScreen.classList.add("hidden");

      startMessages();

    } catch (error) {

      console.error(
        "ไม่สามารถเล่นเสียงได้:",
        error
      );

      errorText.textContent =
        "เปิดเสียงไม่ได้ กรุณาตรวจสอบไฟล์ lovefey.mp3 แล้วลองอีกครั้ง";

      allowButton.textContent =
        "ลองเริ่มอีกครั้ง ❤️";

      allowButton.disabled = false;
    }
  }
);


/* =================================
   เริ่มแสดงข้อความ
================================= */

function startMessages() {

  messageScreen.classList.remove("hidden");

  showMessage(0);
}


/* =================================
   แสดงข้อความทีละข้อความ
================================= */

function showMessage(index) {

  if (index >= messages.length) {

    messageFinished = true;

    showEndingButton();

    return;
  }

  messageElement.textContent =
    messages[index];

  messageElement.classList.add("show");

  setTimeout(() => {

    messageElement.classList.remove("show");

    setTimeout(() => {

      showMessage(index + 1);

    }, FADE_TIME);

  }, FADE_TIME + SHOW_TIME);
}


/* =================================
   ปุ่มตอนจบปรากฏ
================================= */

function showEndingButton() {

  endingButton.classList.remove("hidden");

  requestAnimationFrame(() => {
    endingButton.classList.add("show");
  });
}


/* =================================
   คลิกปุ่มเพื่อเริ่มตอนจบ
================================= */

endingButton.addEventListener(
  "click",
  async () => {

    if (
      endingStarted ||
      !messageFinished
    ) return;

    endingStarted = true;

    // ซ่อนปุ่ม
    endingButton.classList.add("hidden");

    // แสดงหน้าจอดำ
    endingScreen.classList.remove("hidden");

    requestAnimationFrame(() => {
      endingScreen.classList.add("show");
    });

    // รอให้หน้าจอดำสนิท
    await sleep(2000);

    // เริ่มพลุ
    launchFirework();

    // เพลงเล่นต่อไปตามปกติ
  }
);


/* =================================
   จบเว็บไซต์และค้างหน้าจอดำ
================================= */

async function finishEnding() {

  if (endingFinished) return;

  endingFinished = true;

  // รอหลังประกายไฟหายไป 1 วินาที
  await sleep(1000);

  // ค่อย ๆ ลดเสียงเพลง 3 วินาที
  const startVolume = music2.volume;
  const fadeDuration = 3000;
  const steps = 30;

  for (let i = 1; i <= steps; i++) {

    const progress = i / steps;

    music2.volume =
      Math.max(
        0,
        startVolume * (1 - progress)
      );

    await sleep(fadeDuration / steps);
  }

  // หยุดเพลง
  music2.volume = 0;
  music2.pause();

  // ล้าง Canvas
  ctx.clearRect(
    0, 0,
    canvasWidth,
    canvasHeight
  );

  // ค้างหน้าจอดำตลอดไป
}


/* =================================
   ระบบพลุ
================================= */

function launchFirework() {

  const centerX = canvasWidth / 2;
  const targetY = canvasHeight / 2;

  let rocketY = canvasHeight + 10;
  let phase = "launch";
  let particles = [];
  let waitUntil = 0;
  let lastTimestamp = 0;

  const colors = [
    "#ff1744", "#ff4081", "#f50057",
    "#e040fb", "#d500f9", "#7c4dff",
    "#651fff", "#536dfe", "#2979ff",
    "#00b0ff", "#00e5ff", "#1de9b6",
    "#00e676", "#76ff03", "#c6ff00",
    "#ffea00", "#ffc400", "#ff9100",
    "#ff3d00", "#ffffff", "#ffd700",
    "#ffb6c1", "#dda0dd", "#87cefa"
  ];

  function createExplosion() {

    phase = "explode";

    // พลุวงใหญ่หลายชั้น
    for (let layer = 0; layer < 7; layer++) {

      const count = 100 + layer * 15;

      const speed = 2.0 + layer * 0.65;

      for (let i = 0; i < count; i++) {

        const angle =
          Math.PI * 2 * i / count;

        const velocity =
          speed * (0.8 + Math.random() * 0.4);

        particles.push({
          x: centerX,
          y: targetY,

          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity,

          life: 1,
          decay: 0.0025 + Math.random() * 0.003,

          size: 1.5 + Math.random() * 3.5,

          color: colors[
            Math.floor(Math.random() * colors.length)
          ]
        });
      }
    }

    // ประกายไฟเสริมจำนวนมาก
    for (let i = 0; i < 250; i++) {

      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 5;

      particles.push({
        x: centerX,
        y: targetY,

        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,

        life: 1,
        decay: 0.003 + Math.random() * 0.004,

        size: 1 + Math.random() * 2.5,

        color: colors[
          Math.floor(Math.random() * colors.length)
        ]
      });
    }
  }

  function drawRocket() {

    ctx.beginPath();

    ctx.moveTo(centerX, rocketY + 28);
    ctx.lineTo(centerX, rocketY);

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#ffd700";

    ctx.stroke();

    ctx.shadowBlur = 0;

    for (let i = 0; i < 6; i++) {

      ctx.beginPath();

      ctx.arc(
        centerX + (Math.random() - 0.5) * 8,
        rocketY + 25 + Math.random() * 14,
        Math.random() * 2 + 1,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        Math.random() > 0.5
          ? "#ffd700"
          : "#ffffff";

      ctx.fill();
    }
  }

  function drawParticles(delta) {

    particles.forEach(p => {

      p.x += p.vx * delta;
      p.y += p.vy * delta;

      // ลดความเร็วอย่างนุ่มนวล
      p.vx *= Math.pow(0.995, delta);
      p.vy *= Math.pow(0.995, delta);

      // แรงโน้มถ่วง
      p.vy += 0.008 * delta;

      p.life -= p.decay * delta;

      if (p.life > 0) {

        ctx.globalAlpha = p.life;

        ctx.beginPath();

        ctx.arc(
          p.x,
          p.y,
          p.size,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = p.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = p.color;

        ctx.fill();

        ctx.shadowBlur = 0;
      }
    });

    ctx.globalAlpha = 1;

    particles = particles.filter(p => p.life > 0);
  }

  function animate(timestamp) {

    if (!lastTimestamp) {
      lastTimestamp = timestamp;
    }

    const delta = Math.min(
      (timestamp - lastTimestamp) / 16.67,
      2
    );

    lastTimestamp = timestamp;

    ctx.clearRect(
      0, 0,
      canvasWidth,
      canvasHeight
    );

    if (phase === "launch") {

      // ความเร็วในการพุ่งขึ้น
      rocketY -= 1.7 * delta;

      drawRocket();

      if (rocketY <= targetY) {

        // จรวดหายไปแล้ว รอ 2 วินาที
        phase = "wait";

        waitUntil = timestamp + 2000;
      }
    }

    else if (phase === "wait") {

      if (timestamp >= waitUntil) {
        createExplosion();
      }
    }

    if (phase === "explode") {

      drawParticles(delta);

      if (particles.length > 0) {

        requestAnimationFrame(animate);

      } else {

        // ประกายไฟหายหมดแล้ว
        finishEnding();
      }

      return;
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}


/* =================================
   เริ่มระบบ
================================= */

startCountdown();
