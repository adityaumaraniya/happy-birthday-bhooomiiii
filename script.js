/* ============================================================
   CUSTOMIZE EVERYTHING FOR BHOOOMIIII RIGHT HERE
   ============================================================ */
const CONFIG = {
  // When you met: 12 April 2026
  startDate: "2026-04-12T00:00:00",

  // Her birthday: 31 December 2005
  birthDate: "2005-12-31T00:00:00",

  // Your birthday love letter (appears with typewriter effect)
  letterText: `Happy Birthday to the most special person in my life! 💗

Every single day with you feels lighter, brighter, and happier. Thank you for being my favorite person to talk to, laugh with, and dream about the future with.

I hope this year brings you endless smiles, peace, and everything your heart wishes for. I'm so lucky to have you in my world.

Always yours 💕`,

  // Polaroid memories (Replace image paths with your own photos, e.g. "photo1.jpg")
  memories: [
    {
      image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600",
      caption: "My Favorite Smile",
      date: "12 April 2026",
      location: "Where it all started",
      note: "The moment I realized how effortlessly you make everything better."
    },
    {
      image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600",
      caption: "Best Conversations",
      date: "Late Nights",
      location: "Under the stars",
      note: "Hours feel like minutes whenever I'm talking to you, Bhooomiiii."
    },
    {
      image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600",
      caption: "Little Adventures",
      date: "Always",
      location: "Anywhere with you",
      note: "Even the simplest days turn into my favorite memories when you're there."
    }
  ],

  // Notes inside the "Reasons I Love You" Jar
  reasons: [
    "Your smile can literally fix my worst days in two seconds.",
    "The way you get excited about the little things.",
    "How safe and comfortable I feel whenever I'm with you.",
    "Your laugh—it's easily my favorite sound in the world.",
    "The kindness and warmth you show to everyone around you.",
    "How every boring day becomes fun the moment you're there.",
    "The way you understand me even when I don't say a word.",
    "Because you're unapologetically, wonderfully Bhooomiiii. 💗"
  ],

  // Extra photos for the Gallery Grid (add as many lines as you want)
  galleryPhotos: [
    { src: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600", caption: "Us 💕" },
    { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600", caption: "My favorite day" },
    { src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600", caption: "Always smiling" },
    { src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600", caption: "Best memories" }
  ]
};

/* ============================================================
   1. AMBIENT HEARTS & SPARKLE CURSOR TRAIL
   ============================================================ */
const heartsBg = document.getElementById("hearts-bg");
for (let i = 0; i < 18; i++) {
  const h = document.createElement("div");
  h.className = "bg-heart";
  h.textContent = ["💗", "💕", "✨", "💖"][i % 4];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 18 + "px";
  h.style.animationDuration = 8 + Math.random() * 10 + "s";
  h.style.animationDelay = Math.random() * 8 + "s";
  heartsBg.appendChild(h);
}

let lastSparkle = 0;
function createSparkle(x, y) {
  const now = Date.now();
  if (now - lastSparkle < 45) return;
  lastSparkle = now;

  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = ["✨", "💗", "🌸", "⭐"][Math.floor(Math.random() * 4)];
  s.style.left = x + "px";
  s.style.top = y + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
}

window.addEventListener("mousemove", (e) => createSparkle(e.clientX, e.clientY));
window.addEventListener("touchmove", (e) => {
  if (e.touches[0]) createSparkle(e.touches[0].clientX, e.touches[0].clientY);
});

/* ============================================================
   2. INTRO TRANSITION & MUSIC FADE-IN
   ============================================================ */
const enterBtn = document.getElementById("enter-btn");
const introScreen = document.getElementById("intro-screen");
const mainWorld = document.getElementById("main-world");
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");

enterBtn.addEventListener("click", () => {
  bgMusic.volume = 0;
  bgMusic.play().then(() => {
    musicToggle.classList.remove("hidden");
    gsap.to(bgMusic, { volume: 0.5, duration: 2.5 });
  }).catch(() => {});

  confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });

  gsap.to(introScreen, {
    opacity: 0,
    scale: 1.05,
    duration: 0.8,
    onComplete: () => {
      introScreen.classList.add("hidden");
      mainWorld.classList.remove("hidden");
      resizeFwCanvas();
      gsap.from(".section", {
        opacity: 0,
        y: 35,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
      });
    }
  });
});

musicToggle.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicToggle.textContent = "🎵";
  } else {
    bgMusic.pause();
    musicToggle.textContent = "🔇";
  }
});

/* ============================================================
   3. LIVE COUNTERS (TIME TOGETHER + HER AGE)
   ============================================================ */
function updateCounter() {
  const now = new Date();

  // Counter 1: Time since 12 April 2026
  const start = new Date(CONFIG.startDate).getTime();
  const diff = Math.max(0, now.getTime() - start);

  document.getElementById("days").textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("hours").textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
  document.getElementById("minutes").textContent = Math.floor((diff / (1000 * 60)) % 60);
  document.getElementById("seconds").textContent = Math.floor((diff / 1000) % 60);

  // Counter 2: Time since 31 December 2005
  const birth = new Date(CONFIG.birthDate);
  let years = now.getFullYear() - birth.getFullYear();
  let lastBirthday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
  if (now < lastBirthday) {
    years--;
    lastBirthday = new Date(now.getFullYear() - 1, birth.getMonth(), birth.getDate());
  }
  const bDiff = now - lastBirthday;

  document.getElementById("b-years").textContent = years;
  document.getElementById("b-days").textContent = Math.floor(bDiff / (1000 * 60 * 60 * 24));
  document.getElementById("b-hours").textContent = Math.floor((bDiff / (1000 * 60 * 60)) % 24);
  document.getElementById("b-minutes").textContent = Math.floor((bDiff / (1000 * 60)) % 60);
  document.getElementById("b-seconds").textContent = Math.floor((bDiff / 1000) % 60);
}
setInterval(updateCounter, 1000);
updateCounter();

/* ============================================================
   4. INTERACTIVE BIRTHDAY CAKE (CLICK + MICROPHONE BLOW)
   ============================================================ */
const candles = document.querySelectorAll(".candle");
const wishMessage = document.getElementById("wish-message");
const relightBtn = document.getElementById("relight-btn");
const micBtn = document.getElementById("mic-btn");

function checkAllBlownOut() {
  const remaining = [...candles].filter((c) => c.dataset.lit === "true");
  if (remaining.length === 0) {
    wishMessage.classList.remove("hidden");
    relightBtn.classList.remove("hidden");
    confetti({ particleCount: 140, spread: 100, origin: { y: 0.55 } });
  }
}

candles.forEach((candle) => {
  candle.addEventListener("click", () => {
    candle.dataset.lit = "false";
    checkAllBlownOut();
  });
});

relightBtn.addEventListener("click", () => {
  candles.forEach((c) => (c.dataset.lit = "true"));
  wishMessage.classList.add("hidden");
  relightBtn.classList.add("hidden");
});

micBtn.addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = audioCtx.createAnalyser();
    const mic = audioCtx.createMediaStreamSource(stream);
    mic.connect(analyser);
    analyser.fftSize = 256;
    const data = new Uint8Array(analyser.frequencyBinCount);

    micBtn.textContent = "🌬️ Blow into your mic now!";

    function listen() {
      analyser.getByteFrequencyData(data);
      const volume = data.reduce((a, b) => a + b, 0) / data.length;
      if (volume > 45) {
        const litCandles = [...candles].filter((c) => c.dataset.lit === "true");
        if (litCandles.length > 0) {
          litCandles[0].dataset.lit = "false";
          checkAllBlownOut();
        }
      }
      if ([...candles].some((c) => c.dataset.lit === "true")) {
        requestAnimationFrame(listen);
      } else {
        stream.getTracks().forEach((t) => t.stop());
        micBtn.textContent = "🎤 Use Mic to Blow";
      }
    }
    listen();
  } catch {
    micBtn.textContent = "Mic unavailable — tap candles instead!";
  }
});

/* ============================================================
   5. CLICK-TO-OPEN LOVE LETTER ENVELOPE (TYPEWRITER)
   ============================================================ */
const envelope = document.getElementById("envelope");
const typewriterEl = document.getElementById("typewriter-text");
let letterOpened = false;

envelope.addEventListener("click", () => {
  envelope.classList.toggle("open");
  if (!letterOpened) {
    letterOpened = true;
    let i = 0;
    const speed = 28;
    function type() {
      if (i < CONFIG.letterText.length) {
        typewriterEl.textContent += CONFIG.letterText.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    setTimeout(type, 500);
  }
});

/* ============================================================
   6. FLIP-OVER POLAROID MEMORY WALL
   ============================================================ */
const polaroidGrid = document.getElementById("polaroid-grid");

CONFIG.memories.forEach((mem) => {
  const card = document.createElement("div");
  card.className = "polaroid-card";
  card.innerHTML = `
    <div class="polaroid-inner">
      <div class="polaroid-front">
        <img src="${mem.image}" alt="${mem.caption}" />
        <div class="polaroid-caption">${mem.caption}</div>
      </div>
      <div class="polaroid-back">
        <div class="mem-meta">${mem.date} • ${mem.location}</div>
        <p class="mem-note">${mem.note}</p>
      </div>
    </div>
  `;
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  polaroidGrid.appendChild(card);
});

/* ============================================================
   7. REASONS I LOVE YOU JAR
   ============================================================ */
const loveJar = document.getElementById("love-jar");
const reasonText = document.getElementById("reason-text");
const reasonCounter = document.getElementById("reason-counter");
let reasonIndex = 0;
const unlocked = new Set();

reasonCounter.textContent = `0 / ${CONFIG.reasons.length} unlocked`;

loveJar.addEventListener("click", () => {
  const note = CONFIG.reasons[reasonIndex];
  unlocked.add(reasonIndex);
  reasonIndex = (reasonIndex + 1) % CONFIG.reasons.length;

  gsap.fromTo(
    "#reason-card",
    { scale: 0.92, opacity: 0.5 },
    { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
  );

  reasonText.textContent = `"${note}"`;
  reasonCounter.textContent = `${unlocked.size} / ${CONFIG.reasons.length} unlocked`;
});

/* ============================================================
   8. MORE PHOTOS GALLERY & FULLSCREEN LIGHTBOX
   ============================================================ */
const galleryGrid = document.getElementById("gallery-grid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

CONFIG.galleryPhotos.forEach((photo) => {
  const item = document.createElement("div");
  item.className = "gallery-item";
  item.innerHTML = `<img src="${photo.src}" alt="${photo.caption}" loading="lazy" />`;
  item.addEventListener("click", () => {
    lightboxImg.src = photo.src;
    lightboxCaption.textContent = photo.caption;
    lightbox.classList.remove("hidden");
  });
  galleryGrid.appendChild(item);
});

lightboxClose.addEventListener("click", () => lightbox.classList.add("hidden"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.add("hidden");
});

/* ============================================================
   9. INTERACTIVE FIREWORKS FINALE
   ============================================================ */
const fwCanvas = document.getElementById("fireworks-canvas");
const fwCtx = fwCanvas.getContext("2d");
const launchBtn = document.getElementById("launch-fw-btn");
let particles = [];
let autoFireworks = null;

function resizeFwCanvas() {
  const rect = fwCanvas.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    fwCanvas.width = rect.width;
    fwCanvas.height = rect.height;
  }
}
window.addEventListener("resize", resizeFwCanvas);

function spawnFirework(x, y) {
  if (fwCanvas.width === 0 || fwCanvas.height === 0) resizeFwCanvas();
  const colors = ["#ff5c8a", "#ffd166", "#ff99b8", "#c77dff", "#72efdd", "#ffffff"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 45; i++) {
    const angle = (Math.PI * 2 * i) / 45;
    const speed = 1.5 + Math.random() * 4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color,
      size: 2 + Math.random() * 2.5
    });
  }
}

function animateFireworks() {
  if (fwCanvas.width > 0 && fwCanvas.height > 0) {
    fwCtx.fillStyle = "rgba(8, 4, 14, 0.18)";
    fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

    particles = particles.filter((p) => p.alpha > 0.02);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.alpha *= 0.96;

      fwCtx.globalAlpha = p.alpha;
      fwCtx.fillStyle = p.color;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fwCtx.fill();
    });
    fwCtx.globalAlpha = 1;
  }
  requestAnimationFrame(animateFireworks);
}
animateFireworks();

fwCanvas.addEventListener("click", (e) => {
  resizeFwCanvas();
  const rect = fwCanvas.getBoundingClientRect();
  spawnFirework(e.clientX - rect.left, e.clientY - rect.top);
});

launchBtn.addEventListener("click", () => {
  resizeFwCanvas();
  if (autoFireworks) {
    clearInterval(autoFireworks);
    autoFireworks = null;
    launchBtn.textContent = "🎆 Start Fireworks Show";
  } else {
    launchBtn.textContent = "✨ Fireworks Running (Tap Sky Too!)";
    spawnFirework(fwCanvas.width * 0.5, fwCanvas.height * 0.4);
    autoFireworks = setInterval(() => {
      const rx = fwCanvas.width * (0.15 + Math.random() * 0.7);
      const ry = fwCanvas.height * (0.15 + Math.random() * 0.5);
      spawnFirework(rx, ry);
    }, 650);
  }
});
