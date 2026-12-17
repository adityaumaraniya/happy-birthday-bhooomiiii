/* ============================================================
   CUSTOMIZE EVERYTHING FOR BHOOOMIIII RIGHT HERE
   ============================================================ */
const CONFIG = {
  // Format: YYYY-MM-DDTHH:MM:SS (When you met or started dating)
  startDate: "2024-01-01T00:00:00",

  // Your birthday love letter (appears with typewriter effect)
  letterText: `Happy Birthday to the most special person in my life! 💗

Every single day with you feels lighter, brighter, and happier. Thank you for being my favorite person to talk to, laugh with, and dream about the future with.

I hope this year brings you endless smiles, peace, and everything your heart wishes for. I'm so lucky to have you in my world.

Always yours 💕`,

  // Your Polaroid memories (Replace image paths with your own photos, e.g. "images/photo1.jpg")
  memories: [
    {
      image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600",
      caption: "My Favorite Smile",
      date: "Day One",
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
  // Play and smoothly fade in music if music.mp3 exists
  bgMusic.volume = 0;
  bgMusic.play().then(() => {
    musicToggle.classList.remove("hidden");
    gsap.to(bgMusic, { volume: 0.5, duration: 2.5 });
  }).catch(() => {
    // No music.mp3 added yet — ignore silently
  });

  confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });

  gsap.to(introScreen, {
    opacity: 0,
    scale: 1.05,
    duration: 0.8,
    onComplete: () => {
      introScreen.classList.add("hidden");
      mainWorld.classList.remove("hidden");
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
   3. LIVE "TIME TOGETHER" COUNTER
   ============================================================ */
function updateCounter() {
  const start = new Date(CONFIG.startDate).getTime();
  const diff = Math.max(0, Date.now() - start);

  document.getElementById("days").textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("hours").textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
  document.getElementById("minutes").textContent = Math.floor((diff / (1000 * 60)) % 60);
  document.getElementById("seconds").textContent = Math.floor((diff / 1000) % 60);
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
