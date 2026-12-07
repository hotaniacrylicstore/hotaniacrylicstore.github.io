
/* ==========================================
   HOTANI ACRYLIC STORE
   GRAND OPENING CELEBRATION
   PARTY POPPER + FIREWORKS SOUND
   SAVED SOUND PREFERENCE
========================================== */

(function () {

    "use strict";

    // HOMEPAGE ONLY
    const path = window.location.pathname;

    if (
        path.includes("/pages/") ||
        (path !== "/" && !path.endsWith("/index.html"))
    ) {
        return;
    }

    // SOUND PREFERENCE
    const soundPreferenceKey = "hotani-celebration-sound-enabled";

    // ==========================================
    // CELEBRATION CSS
    // ==========================================

    const style = document.createElement("style");

    style.textContent = `

        #hotani-celebration-layer {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 99999;
            overflow: hidden;
        }

        .hotani-fountain {
            position: absolute;
            bottom: 16px;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background: radial-gradient(circle, #ffffff 0 16%, #fff7c9 30%, #ffb52b 52%, rgba(255,105,0,0) 78%);
            filter: drop-shadow(0 0 18px #fff3bd) drop-shadow(0 0 34px rgba(255,145,20,1));
            z-index: 2;
        }
        .hotani-fountain.left { left: 8%; }
        .hotani-fountain.right { right: 8%; }
        .hotani-fountain-spark {
            position: absolute;
            bottom: 5px;
            width: var(--spark-width);
            height: var(--spark-height);
            border-radius: 50%;
            opacity: 0;
            background: linear-gradient(to top, #ff4b00 0%, #ff9d16 24%, #fff1a1 64%, #ffffff 100%);
            box-shadow: 0 0 6px 2px #ffb51f, 0 0 15px 4px rgba(255,190,75,.98);
            animation: hotani-fountain-rise var(--spark-time) cubic-bezier(.12,.78,.2,1) var(--spark-delay) both;
            will-change: transform, opacity;
        }
        .hotani-fountain-spark.hot {
            background: linear-gradient(to top, #ff5100 0%, #ffb72e 30%, #fff3b0 68%, #ffffff 100%);
            box-shadow: 0 0 9px 3px #ffc13a, 0 0 22px 6px rgba(255,230,170,1);
        }
        .hotani-fountain-spark.core {
            width: 2px !important;
            height: var(--spark-height);
            background: linear-gradient(to top, rgba(255,150,30,.2), #fff4b5 28%, #ffffff 82%);
            box-shadow: 0 0 5px 2px rgba(255,248,210,.95), 0 0 13px 4px rgba(255,220,150,.85);
        }
        @keyframes hotani-fountain-rise {
            0% { opacity: 0; transform: translate(0,0) scale(.35) rotate(0); }
            5% { opacity: 1; }
            72% { opacity: 1; }
            100% { opacity: 0; transform: translate(var(--spark-x), var(--spark-y)) scale(.12) rotate(var(--spark-rotation)); }
        }

        .hotani-center-popper {
            position: absolute;
            left: 50%;
            top: 45%;
            font-size: 90px;
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
            animation: hotani-popper-center 1.5s ease-out forwards;
            filter: drop-shadow(0 8px 15px rgba(0,0,0,.25));
        }

        @keyframes hotani-popper-center {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0) rotate(-25deg);
            }
            35% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.35) rotate(12deg);
            }
            55% {
                transform: translate(-50%, -50%) scale(1) rotate(-8deg);
            }
            70% {
                transform: translate(-50%, -50%) scale(1.1) rotate(5deg);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(1.5) rotate(20deg);
            }
        }

        .hotani-burst-piece {
            position: absolute;
            left: 50%;
            top: 45%;
            width: 11px;
            height: 17px;
            opacity: 0;
            transform: translate(-50%, -50%);
            animation: hotani-burst-fly var(--duration) cubic-bezier(.15,.65,.25,1) forwards;
            animation-delay: var(--delay);
        }

        .hotani-burst-piece.circle {
            width: 10px;
            height: 10px;
            border-radius: 50%;
        }

        .hotani-burst-piece.ribbon {
            width: 7px;
            height: 25px;
            border-radius: 5px;
        }

        @keyframes hotani-burst-fly {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) translate(0,0) rotate(0deg) scale(.5);
            }
            65% {
                opacity: 1;
            }
            100% {
                opacity: 0;
                transform:
                    translate(-50%, -50%)
                    translate(var(--x), var(--y))
                    rotate(var(--rotation))
                    scale(1);
            }
        }

        .hotani-falling-piece {
            position: absolute;
            top: -30px;
            width: 10px;
            height: 17px;
            opacity: 0;
            animation: hotani-fall 4.5s ease-in forwards;
        }

        @keyframes hotani-fall {
            0% {
                opacity: 1;
                transform: translateY(0) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translateY(110vh) rotate(1000deg);
            }
        }

        #hotani-celebrate-sound {
            position: fixed;
            left: 18px;
            right: auto;
            bottom: 18px;
            z-index: 100000;
            border: 0;
            border-radius: 30px;
            padding: 12px 18px;
            background: #075b50;
            color: white;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 4px 18px rgba(0,0,0,.22);
            transition: .3s ease;
            pointer-events: auto;
        }

        #hotani-celebrate-sound:hover {
            background: #063e37;
            transform: scale(1.06);
        }

        @media (max-width: 600px) {
            .hotani-center-popper {
                font-size: 72px;
            }

            #hotani-celebrate-sound {
                left: 12px;
                bottom: 12px;
                padding: 10px 14px;
                font-size: 12px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .hotani-center-popper,
            .hotani-burst-piece,
            .hotani-falling-piece,
            .hotani-fountain,
            .hotani-fountain-spark {
                animation: none;
                display: none;
            }
        }

    `;

    document.head.appendChild(style);


    // ==========================================
    // CELEBRATION LAYER
    // ==========================================

    const layer = document.createElement("div");

    layer.id = "hotani-celebration-layer";

    document.body.appendChild(layer);


    // ==========================================
    // SOUND BUTTON
    // ==========================================

    const soundButton = document.createElement("button");

    soundButton.id = "hotani-celebrate-sound";
    soundButton.type = "button";
    soundButton.textContent = "🔊 Celebrate";

    document.body.appendChild(soundButton);


    // ==========================================
    // CONFETTI COLORS
    // ==========================================

    const colors = [
        "#e8c547",
        "#ffffff",
        "#0c806e",
        "#f28c28",
        "#e84b65",
        "#8b5cf6",
        "#ff4fa3",
        "#00c8ff",
        "#ffdf00"
    ];


    // ==========================================
    // FIREWORKS SOUND
    // ==========================================

    let audioContext = null;

    function playFireworksSound() {

        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) return;

        try {

            audioContext = audioContext || new AudioContext();

            audioContext.resume().then(function () {

                const ctx = audioContext;

                // FIREWORKS WHOOSH

                const bufferSize = ctx.sampleRate * 1.5;

                const noiseBuffer = ctx.createBuffer(
                    1,
                    bufferSize,
                    ctx.sampleRate
                );

                const output = noiseBuffer.getChannelData(0);

                for (let i = 0; i < bufferSize; i++) {
                    output[i] = Math.random() * 2 - 1;
                }

                const noise = ctx.createBufferSource();

                noise.buffer = noiseBuffer;

                const filter = ctx.createBiquadFilter();

                filter.type = "lowpass";

                filter.frequency.setValueAtTime(
                    2500,
                    ctx.currentTime
                );

                filter.frequency.exponentialRampToValueAtTime(
                    250,
                    ctx.currentTime + 1.1
                );

                const whooshGain = ctx.createGain();

                whooshGain.gain.setValueAtTime(
                    0.001,
                    ctx.currentTime
                );

                whooshGain.gain.linearRampToValueAtTime(
                    0.20,
                    ctx.currentTime + 0.25
                );

                whooshGain.gain.exponentialRampToValueAtTime(
                    0.001,
                    ctx.currentTime + 1.2
                );

                noise.connect(filter);
                filter.connect(whooshGain);
                whooshGain.connect(ctx.destination);

                noise.start();
                noise.stop(ctx.currentTime + 1.25);


                // FIREWORK CRACKERS

                const bursts = [
                    { time: 0.35, frequency: 85, volume: 0.23 },
                    { time: 0.55, frequency: 120, volume: 0.20 },
                    { time: 0.78, frequency: 95, volume: 0.22 },
                    { time: 1.00, frequency: 150, volume: 0.19 },
                    { time: 1.20, frequency: 110, volume: 0.21 }
                ];

                bursts.forEach(function (burst) {

                    const start = ctx.currentTime + burst.time;

                    const oscillator = ctx.createOscillator();
                    const gain = ctx.createGain();

                    oscillator.type = "sawtooth";

                    oscillator.frequency.setValueAtTime(
                        burst.frequency * 3,
                        start
                    );

                    oscillator.frequency.exponentialRampToValueAtTime(
                        burst.frequency,
                        start + 0.12
                    );

                    gain.gain.setValueAtTime(0.001, start);

                    gain.gain.linearRampToValueAtTime(
                        burst.volume,
                        start + 0.015
                    );

                    gain.gain.exponentialRampToValueAtTime(
                        0.001,
                        start + 0.35
                    );

                    oscillator.connect(gain);
                    gain.connect(ctx.destination);

                    oscillator.start(start);
                    oscillator.stop(start + 0.4);

                });

            }).catch(function (error) {

                console.log("Fireworks sound blocked:", error);

            });

        } catch (error) {

            console.log("Fireworks sound unavailable:", error);

        }

    }


    // ==========================================
    // CENTER PARTY POPPER
    // ==========================================

    function launchFountain(side) {
        const base = document.createElement("div");
        base.className = "hotani-fountain " + side;
        layer.appendChild(base);

        // A realistic 5-second flower-pot fountain:
        // brief ignition, dense white-hot central jet, outward orange sparks,
        // then a fast taper. Particle travel stays quick rather than blinking.
        const total = 250;
        for (let i = 0; i < total; i++) {
            const spark = document.createElement("span");
            const p = Math.random();
            let delay;

            if (p < 0.08) {
                delay = Math.random() * 0.22;              // ignition
            } else if (p < 0.88) {
                delay = 0.18 + Math.random() * 3.15;       // dense main spray
            } else {
                delay = 3.25 + Math.random() * 0.95;      // quick dying tail
            }

            const height = 190 + Math.random() * Math.min(470, window.innerHeight * 0.68);
            const spread = 12 + (height / Math.max(1, window.innerHeight)) * 185;
            const drift = (Math.random() - 0.5) * spread;
            const isCore = Math.random() < 0.42;
            const isHot = !isCore && Math.random() < 0.42;

            spark.className = "hotani-fountain-spark" +
                (isCore ? " core" : (isHot ? " hot" : ""));
            spark.style.left = (50 + (Math.random() - 0.5) * (isCore ? 13 : 38)) + "%";
            spark.style.setProperty("--spark-x", (drift + (Math.random() - 0.5) * 28) + "px");
            spark.style.setProperty("--spark-y", (-height) + "px");
            spark.style.setProperty("--spark-time", (0.48 + Math.random() * 0.62) + "s");
            spark.style.setProperty("--spark-delay", delay + "s");
            spark.style.setProperty("--spark-width", (isCore ? 1.5 : 1.8 + Math.random() * 2.8) + "px");
            spark.style.setProperty("--spark-height", (isCore ? 24 + Math.random() * 35 : 7 + Math.random() * 17) + "px");
            spark.style.setProperty("--spark-rotation", (Math.random() * 760 - 380) + "deg");
            base.appendChild(spark);
            window.setTimeout(() => spark.remove(), 5000);
        }

        // Short, bright base flare gives the impression of a real ignited pot.
        window.setTimeout(() => base.remove(), 5100);
    }

    function launchConfetti() {
        const burstColors = ["#e8c547", "#ffffff", "#0c806e", "#f28c28", "#e84b65", "#8b5cf6", "#ff4fa3", "#00c8ff"];
        for (let i = 0; i < 85; i++) {
            const piece = document.createElement("span");
            const kind = i % 3 === 0 ? "circle" : (i % 3 === 1 ? "ribbon" : "");
            piece.className = "hotani-burst-piece" + (kind ? " " + kind : "");
            const angle = Math.random() * Math.PI * 2;
            const distance = 150 + Math.random() * 360;
            piece.style.setProperty("--x", (Math.cos(angle) * distance) + "px");
            piece.style.setProperty("--y", (Math.sin(angle) * distance + 130) + "px");
            piece.style.setProperty("--rotation", (Math.random() * 1100 - 550) + "deg");
            piece.style.setProperty("--duration", (1.8 + Math.random() * 1.4) + "s");
            piece.style.setProperty("--delay", (Math.random() * 0.18) + "s");
            piece.style.background = burstColors[i % burstColors.length];
            layer.appendChild(piece);
            window.setTimeout(() => piece.remove(), 3600);
        }
    }

    function launchCenterPopper() {
        playFireworksSound();

        const popper = document.createElement("div");
        popper.className = "hotani-center-popper";
        popper.textContent = "🎉";
        layer.appendChild(popper);
        window.setTimeout(() => popper.remove(), 1700);

        // Symmetrical decorative fountain animations and visible confetti.
        launchFountain("left");
        launchFountain("right");
        launchConfetti();

        window.dispatchEvent(new Event("hotani:celebration-burst"));
    }


    // ==========================================
    // CELEBRATE BUTTON
    // SAME BUTTON NAME
    // ==========================================

    soundButton.addEventListener("click", function () {

        // SAVE VISITOR SOUND PREFERENCE
        localStorage.setItem(soundPreferenceKey, "yes");

        // REPEAT POPPER AND SOUND
        launchCenterPopper();

    });


    // ==========================================
    // AUTOMATIC CELEBRATION AFTER WEBSITE LOAD
    // ==========================================

    let celebrationStarted = false;

    function startCelebration() {

        if (celebrationStarted) return;

        celebrationStarted = true;

        // PLAY AUTOMATIC SOUND ONLY IF VISITOR
        // HAS PREVIOUSLY ENABLED IT

        if (
            localStorage.getItem(soundPreferenceKey) === "yes"
        ) {
            playFireworksSound();
        }

        // PARTY POPPER ANIMATION
        launchCenterPopper();

    }

    window.addEventListener(
        "hotani:site-ready",
        startCelebration,
        { once: true }
    );


    // FALLBACK IF WEBSITE IS ALREADY LOADED

    if (
        document.documentElement.classList.contains("hotani-site-loaded")
    ) {
        startCelebration();
    }

})();
