// =======================================
// GLOBAL STATE
// =======================================

let currentPage = 1;
const totalPages = 5;
let isPlaying = false;
let bgMusic;

// =======================================
// SOFT PAGE TRANSITION (CUTE + SAFE)
// =======================================

function nextPage(fromPage) {
    if (fromPage >= totalPages) return;

    const current = document.getElementById(`page${fromPage}`);
    const next = document.getElementById(`page${fromPage + 1}`);
    if (!current || !next) return;

    // exit animation
    current.style.opacity = "0";
    current.style.transform = "scale(0.95)";
    current.style.filter = "blur(6px)";

    setTimeout(() => {
        current.classList.remove("active");

        next.classList.add("active");
        next.style.opacity = "0";
        next.style.transform = "scale(1.05)";
        next.style.filter = "blur(8px)";

        setTimeout(() => {
            next.style.opacity = "1";
            next.style.transform = "scale(1)";
            next.style.filter = "blur(0)";
        }, 100);

        currentPage = fromPage + 1;

        heartBurst();
        typeTextEmotionally(next);

        if (currentPage === 5) {
            triggerFinalMagic();
        }
    }, 600);
}

// =======================================
// REPLAY
// =======================================

function replay() {
    // Reset all pages completely
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");

        // 🔥 RESET INLINE STYLES (IMPORTANT FIX)
        page.style.opacity = "";
        page.style.transform = "";
        page.style.filter = "";
    });

    setTimeout(() => {
        const first = document.getElementById("page1");

        // Ensure clean state
        first.classList.add("active");
        first.style.opacity = "1";
        first.style.transform = "scale(1)";
        first.style.filter = "none";

        currentPage = 1;

        // Restart emotional typing
        typeTextEmotionally(first);
    }, 300);
}


// =======================================
// PERFECT EMOTIONAL TYPING (NO OVERFLOW)
// =======================================

function typeTextEmotionally(page) {
    const p = page.querySelector("p");
    if (!p) return;

    // store original text once
    if (!p.dataset.fullText) {
        p.dataset.fullText = p.innerText;
    }

    const text = p.dataset.fullText;
    p.innerText = "";

    // SAFETY STYLES (prevents overflow)
    p.style.whiteSpace = "pre-wrap";
    p.style.wordBreak = "break-word";
    p.style.overflowWrap = "break-word";

    let i = 0;

    function typeNext() {
        if (i >= text.length) return;

        const char = text.charAt(i);
        p.innerText += char;
        i++;

        // gentle emotional pauses
        let delay = 35;
        if (char === "." || char === "!" || char === "?") delay = 400;
        else if (char === "," ) delay = 200;

        setTimeout(typeNext, delay);
    }

    typeNext();
}

// =======================================
// HEART BURST BETWEEN PAGES
// =======================================

function heartBurst() {
    const emojis = ["💖", "💕", "🌸", "✨", "💞", "💗"];
    const totalHearts = 28; // 🔥 more hearts

    for (let i = 0; i < totalHearts; i++) {
        setTimeout(() => {
            const heart = document.createElement("div");
            heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];

            const size = Math.random() * 18 + 18;
            const startX = Math.random() * 100;
            const drift = Math.random() * 60 - 30; // left/right curve

            heart.style.position = "fixed";
            heart.style.left = startX + "vw";
            heart.style.bottom = "-40px";
            heart.style.fontSize = size + "px";
            heart.style.opacity = Math.random() * 0.5 + 0.5;
            heart.style.pointerEvents = "none";
            heart.style.zIndex = "999";

            heart.style.animation = `
                floatHeart ${Math.random() * 2 + 4}s ease-out forwards
            `;
            heart.style.setProperty("--drift", drift + "px");

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 7000);
        }, i * 120); // 💖 staggered appearance
    }
}


// animation keyframes
const heartStyle = document.createElement("style");
heartStyle.innerHTML = `
@keyframes floatHeart {
    0% {
        transform: translate(0, 0) scale(0.8);
        opacity: 0;
    }
    20% {
        opacity: 1;
    }
    100% {
        transform: translate(var(--drift), -120vh) scale(1.6);
        opacity: 0;
    }
}
`;
document.head.appendChild(heartStyle);


// =======================================
// FINAL PAGE MAGIC
// =======================================

function triggerFinalMagic() {
    const page5 = document.getElementById("page5");

    for (let i = 0; i < 35; i++) {
        const el = document.createElement("div");
        el.classList.add("confetti");
        el.innerText = ["💖", "💕", "✨", "🌸"][Math.floor(Math.random() * 4)];
        el.style.left = Math.random() * 100 + "vw";
        el.style.fontSize = Math.random() * 14 + 18 + "px";
        el.style.animationDuration = Math.random() * 2 + 3 + "s";
        page5.appendChild(el);

        setTimeout(() => el.remove(), 4500);
    }
}

// =======================================
// MUSIC TOGGLE (READY)
// =======================================

document.addEventListener("DOMContentLoaded", () => {
    bgMusic = new Audio();
    bgMusic.loop = true;
    bgMusic.volume = 0.35;
    bgMusic.src = "music.mp3";
});

function toggleMusic() {
    if (!bgMusic.src) {
        alert("🎵 Add a soft romantic song to complete the vibe 💕");
        return;
    }

    const btn = document.getElementById("music-toggle");

    if (!isPlaying) {
        bgMusic.play();
        isPlaying = true;
        btn.innerText = "🎶";
    } else {
        bgMusic.pause();
        isPlaying = false;
        btn.innerText = "🎵";
    }
}

// =======================================
// KEYBOARD SUPPORT
// =======================================

document.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") nextPage(currentPage);
});
