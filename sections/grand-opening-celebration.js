/* ==========================================
   HOTANI ACRYLIC STORE
   REALISTIC RELOAD FIREWORKS
   Four rockets, colorful aerial bursts, synced WebAudio
========================================== */

(function () {
    "use strict";

    // Prevent duplicate overlays if this script is accidentally injected twice.
    if (window.__hotaniReloadFireworksStarted) return;
    window.__hotaniReloadFireworksStarted = true;

    const style = document.createElement("style");
    style.textContent = `
        #hotani-fireworks-layer {
            position: fixed;
            inset: 0;
            z-index: 99999;
            overflow: hidden;
            pointer-events: none;
            contain: layout style paint;
        }

        .hotani-rocket {
            position: absolute;
            left: 50%;
            bottom: -8px;
            width: 8px;
            height: 22px;
            margin-left: -4px;
            opacity: 0;
            transform: translate(0, 0);
            animation: hotani-rocket-flight var(--flight-time) cubic-bezier(.22,.68,.25,1) forwards;
            will-change: transform, opacity;
        }

        .hotani-rocket-core {
            position: absolute;
            left: 2px;
            bottom: 0;
            width: 4px;
            height: 13px;
            border-radius: 50%;
            background: #fff;
            box-shadow: 0 0 5px 2px #fff, 0 0 12px 5px var(--rocket-color), 0 0 24px 8px var(--rocket-color);
        }

        .hotani-rocket-trail {
            position: absolute;
            left: 3px;
            bottom: -2px;
            width: 2px;
            height: 100px;
            transform: translateY(82px);
            transform-origin: bottom;
            background: linear-gradient(to top, transparent, var(--rocket-color) 40%, #fff 95%);
            filter: drop-shadow(0 0 5px var(--rocket-color));
            opacity: .95;
        }

        .hotani-rocket-smoke {
            position: absolute;
            left: 50%;
            bottom: 0;
            width: 22px;
            height: 22px;
            margin-left: -11px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(190,195,205,.34), rgba(100,105,115,0) 72%);
            animation: hotani-smoke-drift 1.25s ease-out forwards;
        }

        @keyframes hotani-rocket-flight {
            0% { opacity: 0; transform: translate(0, 0) scale(.8); }
            5% { opacity: 1; }
            88% { opacity: 1; }
            100% { opacity: 0; transform: translate(var(--rocket-x), var(--rocket-y)) scale(1.05); }
        }

        @keyframes hotani-smoke-drift {
            0% { opacity: .42; transform: translate(0,0) scale(.45); }
            100% { opacity: 0; transform: translate(var(--smoke-x), 38px) scale(2.8); }
        }

        .hotani-firework-burst {
            position: absolute;
            left: 50%;
            top: 0;
            width: 1px;
            height: 1px;
            pointer-events: none;
        }

        .hotani-firework-particle {
            position: absolute;
            left: 0;
            top: 0;
            width: var(--particle-width);
            height: var(--particle-height);
            border-radius: 999px;
            opacity: 0;
            background: linear-gradient(to bottom, #fff 0%, var(--particle-color) 45%, var(--particle-color) 100%);
            box-shadow: 0 0 5px 1px var(--particle-color), 0 0 12px 2px var(--particle-glow);
            transform: translate(0,0) rotate(var(--particle-angle));
            transform-origin: center;
            animation: hotani-firework-particle var(--particle-time) cubic-bezier(.12,.55,.22,1) var(--particle-delay) forwards;
            will-change: transform, opacity;
        }

        .hotani-firework-particle.core {
            width: 2px;
            height: 18px;
            box-shadow: 0 0 5px 2px #fff, 0 0 14px 3px var(--particle-color);
        }

        @keyframes hotani-firework-particle {
            0% {
                opacity: 0;
                transform: translate(0,0) rotate(var(--particle-angle)) scale(.2);
            }
            9% {
                opacity: 1;
                transform: translate(var(--particle-mid-x), var(--particle-mid-y)) rotate(var(--particle-angle)) scale(1);
            }
            58% {
                opacity: 1;
            }
            100% {
                opacity: 0;
                transform: translate(var(--particle-end-x), var(--particle-end-y)) rotate(var(--particle-angle-end)) scale(.12);
            }
        }

        .hotani-firework-glint {
            position: absolute;
            left: 0;
            top: 0;
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: #fff;
            box-shadow: 0 0 9px 4px var(--particle-color), 0 0 20px 7px var(--particle-glow);
            animation: hotani-glint 1.15s ease-out var(--glint-delay) forwards;
        }

        @keyframes hotani-glint {
            0% { opacity: 0; transform: scale(.2); }
            18% { opacity: 1; transform: scale(1.25); }
            100% { opacity: 0; transform: scale(.05); }
        }

        #hotani-fireworks-sound {
            position: fixed;
            left: 18px;
            bottom: 18px;
            z-index: 100001;
            border: 1px solid rgba(255,255,255,.28);
            border-radius: 28px;
            padding: 11px 17px;
            background: rgba(8, 35, 55, .94);
            color: #fff;
            font: 700 13px/1.2 Arial, sans-serif;
            letter-spacing: .2px;
            box-shadow: 0 4px 20px rgba(0,0,0,.28), 0 0 14px rgba(60,150,255,.2);
            cursor: pointer;
            pointer-events: auto;
            -webkit-tap-highlight-color: transparent;
        }
        #hotani-fireworks-sound:focus-visible {
            outline: 3px solid #ffd34e;
            outline-offset: 3px;
        }
        #hotani-fireworks-sound.enabled {
            background: rgba(5, 105, 73, .96);
        }
        @media (max-width: 600px) {
            #hotani-fireworks-sound {
                left: 12px;
                bottom: 12px;
                padding: 10px 14px;
                font-size: 12px;
            }
        }

        @media (max-width: 600px) {
            .hotani-rocket-trail { height: 76px; }
            .hotani-firework-particle { box-shadow: 0 0 4px 1px var(--particle-color), 0 0 9px 2px var(--particle-glow); }
        }

        @media (prefers-reduced-motion: reduce) {
            #hotani-fireworks-layer { display: none; }
        }
    `;
    document.head.appendChild(style);

    const layer = document.createElement("div");
    layer.id = "hotani-fireworks-layer";
    document.body.appendChild(layer);

    // A visible user-gesture control reliably unlocks browser audio.
    const soundButton = document.createElement("button");
    soundButton.id = "hotani-fireworks-sound";
    soundButton.type = "button";
    soundButton.textContent = "🔊 Enable Fireworks Sound";
    soundButton.setAttribute("aria-label", "Enable fireworks sound");
    document.body.appendChild(soundButton);

    const palette = [
        { name: "red", color: "#ff334f", glow: "rgba(255,45,80,.85)" },
        { name: "gold", color: "#ffd34e", glow: "rgba(255,190,45,.9)" },
        { name: "blue", color: "#36a8ff", glow: "rgba(40,145,255,.9)" },
        { name: "green", color: "#43ef9a", glow: "rgba(45,230,130,.88)" },
        { name: "purple", color: "#bd78ff", glow: "rgba(165,90,255,.9)" }
    ];

    let audioContext = null;
    let soundUnlocked = false;
    const startedAt = performance.now();
    const rocketPlan = [
        { launch: 350, flight: 1050, x: 0, y: .30, color: palette[0], count: 64 },
        { launch: 1750, flight: 1020, x: 0, y: .24, color: palette[1], count: 72 },
        { launch: 3150, flight: 1100, x: 0, y: .19, color: palette[2], count: 68 },
        { launch: 4550, flight: 1040, x: 0, y: .27, color: palette[3], count: 76 },
        { launch: 5950, flight: 1080, x: 0, y: .22, color: palette[4], count: 80 }
    ];

    function getAudioContext() {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        if (!audioContext) audioContext = new AudioContextClass();
        return audioContext;
    }

    function noiseBuffer(ctx, duration) {
        const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
        const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / length * .12);
        }
        return buffer;
    }

    function playLaunchSound(when) {
        const ctx = getAudioContext();
        if (!ctx || ctx.state !== "running") return;

        const source = ctx.createBufferSource();
        source.buffer = noiseBuffer(ctx, 1.05);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1500, when);
        filter.frequency.exponentialRampToValueAtTime(260, when + .92);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(.001, when);
        gain.gain.linearRampToValueAtTime(.12, when + .12);
        gain.gain.exponentialRampToValueAtTime(.001, when + .98);
        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        source.start(when);
        source.stop(when + 1.02);
    }

    function playExplosionSound(when, strength) {
        const ctx = getAudioContext();
        if (!ctx || ctx.state !== "running") return;

        const source = ctx.createBufferSource();
        source.buffer = noiseBuffer(ctx, 1.25);
        const low = ctx.createBiquadFilter();
        low.type = "lowpass";
        low.frequency.setValueAtTime(950, when);
        low.frequency.exponentialRampToValueAtTime(90, when + 1.05);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(.001, when);
        gain.gain.linearRampToValueAtTime(.32 * strength, when + .025);
        gain.gain.exponentialRampToValueAtTime(.001, when + 1.1);
        source.connect(low);
        low.connect(gain);
        gain.connect(ctx.destination);
        source.start(when);
        source.stop(when + 1.12);

        // A short low-frequency thump gives the burst a distant aerial boom.
        const boom = ctx.createOscillator();
        const boomGain = ctx.createGain();
        boom.type = "sine";
        boom.frequency.setValueAtTime(105, when);
        boom.frequency.exponentialRampToValueAtTime(38, when + .42);
        boomGain.gain.setValueAtTime(.001, when);
        boomGain.gain.linearRampToValueAtTime(.22 * strength, when + .018);
        boomGain.gain.exponentialRampToValueAtTime(.001, when + .48);
        boom.connect(boomGain);
        boomGain.connect(ctx.destination);
        boom.start(when);
        boom.stop(when + .5);
    }

    let soundSequenceScheduled = false;

    function scheduleSoundForRemainingRockets() {
        const ctx = getAudioContext();
        if (!ctx || soundSequenceScheduled) return;
        ctx.resume().then(() => {
            if (ctx.state !== "running" || soundSequenceScheduled) return;
            soundUnlocked = true;
            soundSequenceScheduled = true;
            const elapsed = performance.now() - startedAt;
            const now = ctx.currentTime;
            rocketPlan.forEach((rocket) => {
                const launchIn = rocket.launch - elapsed;
                const burstIn = rocket.launch + rocket.flight - elapsed;
                if (launchIn >= 0) playLaunchSound(now + launchIn / 1000);
                if (burstIn >= 0) playExplosionSound(now + burstIn / 1000, 1);
            });
            soundButton.textContent = "🔊 Fireworks Sound On";
            soundButton.classList.add("enabled");
            soundButton.setAttribute("aria-label", "Fireworks sound enabled");
        }).catch(() => {});
    }

    // Autoplay is attempted; if blocked, the visible button unlocks sound
    // with a genuine tap/click. Visual rockets never wait for audio.
    scheduleSoundForRemainingRockets();
    soundButton.addEventListener("click", function () {
        scheduleSoundForRemainingRockets();
        if (!soundUnlocked) {
            const ctx = getAudioContext();
            if (ctx) {
                ctx.resume().then(() => {
                    if (ctx.state === "running") scheduleSoundForRemainingRockets();
                }).catch(() => {});
            }
        }
    });
    ["pointerdown", "touchstart", "keydown"].forEach((eventName) => {
        window.addEventListener(eventName, function unlockAudio() {
            if (!soundUnlocked) scheduleSoundForRemainingRockets();
        }, { once: true, passive: true });
    });

    function addSmoke(x, y) {
        for (let i = 0; i < 5; i++) {
            const smoke = document.createElement("span");
            smoke.className = "hotani-rocket-smoke";
            smoke.style.left = "calc(50% + " + x + "px)";
            smoke.style.top = y + "px";
            smoke.style.setProperty("--smoke-x", ((Math.random() - .5) * 70) + "px");
            layer.appendChild(smoke);
            window.setTimeout(() => smoke.remove(), 1350);
        }
    }

    function explodeAt(x, y, color, count) {
        const burst = document.createElement("div");
        burst.className = "hotani-firework-burst";
        burst.style.left = "calc(50% + " + x + "px)";
        burst.style.top = y + "px";
        layer.appendChild(burst);

        for (let i = 0; i < count; i++) {
            const particle = document.createElement("span");
            const angle = Math.random() * Math.PI * 2;
            const distance = 85 + Math.random() * Math.min(175, window.innerWidth * .22);
            const dx = Math.cos(angle) * distance;
            const dy = Math.sin(angle) * distance;
            const fall = 45 + Math.random() * 100;
            const shade = Math.random() < .72 ? color : palette[Math.floor(Math.random() * palette.length)];
            particle.className = "hotani-firework-particle" + (i % 7 === 0 ? " core" : "");
            particle.style.setProperty("--particle-color", shade.color);
            particle.style.setProperty("--particle-glow", shade.glow);
            particle.style.setProperty("--particle-width", (2 + Math.random() * 2.2) + "px");
            particle.style.setProperty("--particle-height", (9 + Math.random() * 17) + "px");
            particle.style.setProperty("--particle-angle", (angle * 180 / Math.PI + 90) + "deg");
            particle.style.setProperty("--particle-angle-end", (angle * 180 / Math.PI + 90 + Math.random() * 260) + "deg");
            particle.style.setProperty("--particle-mid-x", (dx * .58) + "px");
            particle.style.setProperty("--particle-mid-y", (dy * .58) + "px");
            particle.style.setProperty("--particle-end-x", (dx * 1.22) + "px");
            particle.style.setProperty("--particle-end-y", (dy * 1.22 + fall) + "px");
            particle.style.setProperty("--particle-time", (1.25 + Math.random() * .9) + "s");
            particle.style.setProperty("--particle-delay", (Math.random() * .12) + "s");
            burst.appendChild(particle);
        }

        for (let i = 0; i < 12; i++) {
            const glint = document.createElement("span");
            glint.className = "hotani-firework-glint";
            glint.style.setProperty("--particle-color", color.color);
            glint.style.setProperty("--particle-glow", color.glow);
            glint.style.transform = "translate(" + ((Math.random() - .5) * 55) + "px," + ((Math.random() - .5) * 55) + "px)";
            glint.style.setProperty("--glint-delay", (Math.random() * .22) + "s");
            burst.appendChild(glint);
        }

        window.setTimeout(() => burst.remove(), 2700);
    }

    function launchRocket(rocket, index) {
        const x = rocket.x / 100 * window.innerWidth;
        const y = Math.max(80, Math.min(window.innerHeight * .42, window.innerHeight * rocket.y));
        const rocketNode = document.createElement("div");
        rocketNode.className = "hotani-rocket";
        rocketNode.style.setProperty("--rocket-x", x + "px");
        rocketNode.style.setProperty("--rocket-y", (-window.innerHeight + y) + "px");
        rocketNode.style.setProperty("--flight-time", rocket.flight + "ms");
        rocketNode.style.setProperty("--rocket-color", rocket.color.color);

        const trail = document.createElement("span");
        trail.className = "hotani-rocket-trail";
        const core = document.createElement("span");
        core.className = "hotani-rocket-core";
        rocketNode.appendChild(trail);
        rocketNode.appendChild(core);
        layer.appendChild(rocketNode);

        const smokeTimer = window.setInterval(() => {
            if (!rocketNode.isConnected) {
                window.clearInterval(smokeTimer);
                return;
            }
            addSmoke(x * .55, Math.max(0, window.innerHeight - (performance.now() - startedAt - rocket.launch) * .55));
        }, 125);

        window.setTimeout(() => {
            window.clearInterval(smokeTimer);
            rocketNode.remove();
            explodeAt(x, y, rocket.color, rocket.count);
        }, rocket.flight);
    }

    // Visual sequence is independent of audio permission.
    rocketPlan.forEach((rocket, index) => {
        window.setTimeout(() => launchRocket(rocket, index), rocket.launch);
    });

    // Remove the full-screen overlay after the final particles fade.
    const finalEnd = rocketPlan[rocketPlan.length - 1].launch +
        rocketPlan[rocketPlan.length - 1].flight + 2900;
    window.setTimeout(() => {
        layer.remove();
        soundButton.remove();
        style.remove();
        window.__hotaniReloadFireworksStarted = false;
    }, finalEnd);

})();
