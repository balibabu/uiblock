const sites = [
    ['youtube.com', handleYouTube],
    ['chatgpt.com', handleChatGPT],
    ['github.com', handleGithub],
    ['fifa.com', handleFifaVideoQuality]
];


function handleYouTube() {
    alert('stay focused');
}

function handleChatGPT() {
    const rm = () => {
        // 1️⃣ Remove the modal if it exists
        const modal = document.getElementById("modal-no-auth-rate-limit");
        if (modal) alert('auth limiter is here.');
        if (modal) modal.remove();


        // 2️⃣ Re-enable scrolling on body & html
        document.body.style.overflow = "auto";
        document.documentElement.style.overflow = "auto";

        // 3️⃣ Remove any "wheel" and "touchmove" event listeners that block scrolling
        window.addEventListener("wheel", e => e.stopImmediatePropagation(), { capture: true });
        window.addEventListener("touchmove", e => e.stopImmediatePropagation(), { capture: true });

        // 4️⃣ Optional: remove pointer-events blocking
        document.body.style.pointerEvents = "auto";
    }
    new MutationObserver(rm).observe(document.body, { childList: true, subtree: true });
    console.log('MutationObserver loaded');
}

function handleGithub() {
    console.log('you are on github');
}

function handleFifaVideoQuality() {
    setInterval(() => {
        console.log("enforcing");
        const i = [...document.querySelectorAll("#vjs_video_1 .theo-submenu .vjs-menu-content .vjs-menu-item")].find(e => e.getAttribute("aria-label")?.includes("Set video quality to 1080p"));
        i ? i.classList.contains("vjs-selected") || (i.click(), console.log("⚡ forcing to 1080p", i.innerText.replace(/\n/g, " "))) : console.warn("⚠️ 1080p not found");
    }, 3000);
}

function videoPlayer() {
    console.log('video player script loaded')
    window.addEventListener('keydown', (e) => {
        const video = document.querySelector('video');
        if (!video) return;

        if (e.key === 'ArrowRight') {
            e.stopImmediatePropagation(); // Stops Chrome's native minute-long jump
            e.preventDefault();
            video.currentTime = Math.min(video.duration, video.currentTime + 15);
        }
        if (e.key === 'ArrowLeft') {
            e.stopImmediatePropagation();
            e.preventDefault();
            video.currentTime = Math.max(0, video.currentTime - 5);
        }

        // Speed control: +/- changes playback rate by 0.25
        if (e.key === '+' || e.key === '=') {
            e.stopImmediatePropagation();
            e.preventDefault();
            video.playbackRate = Math.min(16, Math.round((video.playbackRate + 0.25) * 100) / 100);
            console.log('▶️ speed:', video.playbackRate);
        }
        if (e.key === '-' || e.key === '_') {
            e.stopImmediatePropagation();
            e.preventDefault();
            video.playbackRate = Math.max(0.0625, Math.round((video.playbackRate - 0.25) * 100) / 100);
            console.log('▶️ speed:', video.playbackRate);
        }
    }, true); // The "true" here forces our script to run BEFORE Chrome's default logic
}



const domain = location.hostname;
sites.forEach(([siteDomain, handler]) => {
    if (domain === siteDomain || domain.endsWith('.' + siteDomain)) {
        handler();
    }
});

videoPlayer();