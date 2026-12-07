/* ==========================================
   HOTANI ACRYLIC STORE
   RELOAD + REPLAY FIREWORKS SHOW
   GRAND OPENING GOLDEN HERO BURST
========================================== */
(function () {
    "use strict";
    if (window.__hotaniReloadFireworksInstalled) return;
    window.__hotaniReloadFireworksInstalled = true;

    const style = document.createElement("style");
    style.textContent = `
        #hotani-fireworks-layer {
            position: fixed; inset: 0; z-index: 99999;
            overflow: hidden; pointer-events: none;
            contain: layout style paint;
        }
        .hotani-rocket {
            position: absolute; left: 50%; bottom: -10px;
            width: 8px; height: 24px; margin-left: -4px;
            opacity: 0; animation: hotani-rocket-flight var(--flight-time) cubic-bezier(.22,.68,.25,1) forwards;
            will-change: transform, opacity;
        }
        .hotani-rocket.hero { width: 14px; height: 38px; margin-left: -7px; }
        .hotani-rocket-core {
            position: absolute; left: 2px; bottom: 0; width: 4px; height: 14px;
            border-radius: 50%; background: #fff;
            box-shadow: 0 0 6px 3px #fff, 0 0 16px 7px var(--rocket-color), 0 0 32px 12px var(--rocket-color);
        }
        .hotani-rocket.hero .hotani-rocket-core { left: 4px; width: 6px; height: 22px; }
        .hotani-rocket-trail {
            position: absolute; left: 3px; bottom: -2px; width: 2px; height: 110px;
            transform: translateY(86px); transform-origin: bottom;
            background: linear-gradient(to top, transparent, var(--rocket-color) 40%, #fff 95%);
            filter: drop-shadow(0 0 6px var(--rocket-color)); opacity: .98;
        }
        .hotani-rocket.hero .hotani-rocket-trail { left: 6px; width: 3px; height: 145px; }
        .hotani-rocket-smoke {
            position: absolute; width: 22px; height: 22px; border-radius: 50%;
            background: radial-gradient(circle, rgba(190,195,205,.32), rgba(100,105,115,0) 72%);
            animation: hotani-smoke-drift 1.25s ease-out forwards;
        }
        @keyframes hotani-rocket-flight {
            0% { opacity: 0; transform: translate(0,0) scale(.8); }
            5% { opacity: 1; }
            88% { opacity: 1; }
            100% { opacity: 0; transform: translate(var(--rocket-x), var(--rocket-y)) scale(1.08); }
        }
        @keyframes hotani-smoke-drift {
            0% { opacity: .42; transform: translate(0,0) scale(.45); }
            100% { opacity: 0; transform: translate(var(--smoke-x),38px) scale(2.8); }
        }
        .hotani-firework-burst { position: absolute; width: 1px; height: 1px; pointer-events: none; }
        .hotani-firework-particle {
            position: absolute; left: 0; top: 0; width: var(--particle-width); height: var(--particle-height);
            border-radius: 999px; opacity: 0;
            background: linear-gradient(to bottom,#fff 0%,var(--particle-color) 45%,var(--particle-color) 100%);
            box-shadow: 0 0 6px 2px var(--particle-color),0 0 14px 3px var(--particle-glow);
            transform: translate(0,0) rotate(var(--particle-angle));
            animation: hotani-firework-particle var(--particle-time) cubic-bezier(.12,.55,.22,1) var(--particle-delay) forwards;
            will-change: transform,opacity;
        }
        .hotani-firework-particle.core { width: 2px; height: 20px; box-shadow: 0 0 6px 2px #fff,0 0 16px 4px var(--particle-color); }
        @keyframes hotani-firework-particle {
            0% { opacity: 0; transform: translate(0,0) rotate(var(--particle-angle)) scale(.2); }
            9% { opacity: 1; transform: translate(var(--particle-mid-x),var(--particle-mid-y)) rotate(var(--particle-angle)) scale(1); }
            58% { opacity: 1; }
            100% { opacity: 0; transform: translate(var(--particle-end-x),var(--particle-end-y)) rotate(var(--particle-angle-end)) scale(.12); }
        }
        .hotani-firework-glint {
            position: absolute; left: 0; top: 0; width: 6px; height: 6px; border-radius: 50%;
            background: #fff; box-shadow: 0 0 10px 4px var(--particle-color),0 0 22px 8px var(--particle-glow);
            animation: hotani-glint 1.25s ease-out var(--glint-delay) forwards;
        }
        @keyframes hotani-glint {
            0% { opacity: 0; transform: scale(.2); }
            18% { opacity: 1; transform: scale(1.3); }
            100% { opacity: 0; transform: scale(.05); }
        }
        .hotani-grand-opening {
            position:absolute; left:50%; top:22%; transform:translate(-50%,-50%) scale(.82);
            display:flex; flex-direction:column; align-items:center; gap:8px;
            white-space:nowrap; text-align:center; opacity:0;
            font-family:Georgia, 'Times New Roman', serif;
            font-size:clamp(27px,6vw,68px); font-weight:900; letter-spacing:.12em;
            animation:hotani-grand-appear .9s cubic-bezier(.16,1,.3,1) forwards;
            isolation:isolate; padding:10px 24px;
        }
        .hotani-grand-opening-line {
            position:relative; display:block; padding:2px 12px;
            background:linear-gradient(105deg,#8d5b12 0%,#f8df91 15%,#fffdf0 28%,#c18b2e 42%,#fff4c5 55%,#9b6a1b 72%,#fff0b0 88%,#b77d20 100%);
            background-size:260% 100%; background-position:0% 50%;
            -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent;
            -webkit-text-stroke:1px rgba(255,246,205,.65);
            filter:drop-shadow(0 2px 1px #123c32) drop-shadow(0 0 5px rgba(255,255,235,.9)) drop-shadow(0 0 13px rgba(255,190,65,.95)) drop-shadow(0 0 25px rgba(5,48,38,.9));
            animation:hotani-theme-shimmer 3s ease-in-out infinite, hotani-theme-glow 1.6s ease-in-out infinite alternate;
        }
        .hotani-grand-opening-line.brand { font-size:.58em; letter-spacing:.2em; }
        @keyframes hotani-theme-shimmer {
            0% { background-position:0% 50%; }
            50% { background-position:130% 50%; }
            100% { background-position:260% 50%; }
        }
        @keyframes hotani-theme-glow {
            from { filter:drop-shadow(0 2px 1px #123c32) drop-shadow(0 0 4px rgba(255,255,235,.72)) drop-shadow(0 0 10px rgba(255,190,65,.72)); }
            to { filter:drop-shadow(0 2px 1px #123c32) drop-shadow(0 0 8px rgba(255,255,245,1)) drop-shadow(0 0 18px rgba(255,190,65,1)) drop-shadow(0 0 28px rgba(5,48,38,.95)); }
        }
        .hotani-title-spark {
            position:absolute; width:5px; height:5px; border-radius:50%;
            background:#fffef0; box-shadow:0 0 7px 3px #fff,0 0 17px 7px #ffc43b,0 0 28px 10px #e99a16;
            animation:hotani-title-spark 1.15s ease-in-out infinite alternate;
            pointer-events:none;
        }
        @keyframes hotani-title-spark {
            from { opacity:.2; transform:scale(.4); }
            to { opacity:1; transform:scale(1.6); }
        }
        .hotani-grand-opening::after {
            content: ''; position: absolute; inset: -12px -24px;
            border-top: 1px solid rgba(255,231,165,.85); border-bottom: 1px solid rgba(255,231,165,.75);
            filter: drop-shadow(0 0 7px #ffc44d); opacity: .8;
        }
        .hotani-grand-opening.fade-out { animation: hotani-grand-fade 2.4s cubic-bezier(.22,.72,.25,1) forwards; }
        @keyframes hotani-grand-appear {
            0% { opacity: 0; transform: translate(-50%,-50%) scale(.65); letter-spacing: .22em; }
            70% { opacity: 1; transform: translate(-50%,-50%) scale(1.06); }
            100% { opacity: 1; transform: translate(-50%,-50%) scale(1); letter-spacing: .12em; }
        }
        @keyframes hotani-grand-fade {
            0% { opacity:1; transform:translate(-50%,-50%) scale(1); filter:blur(0); }
            35% { opacity:.92; transform:translate(-43%,-53%) scale(.98); filter:blur(.3px); }
            72% { opacity:.48; transform:translate(-18%,-62%) scale(.91); filter:blur(2px); }
            100% { opacity:0; transform:translate(34%,-76%) scale(.78); filter:blur(7px); }
        }
        #hotani-fireworks-sound {
            position: fixed; left: 18px; bottom: 18px; z-index: 100001;
            border: 1px solid rgba(255,255,255,.28); border-radius: 28px;
            padding: 11px 17px; background: rgba(8,35,55,.94); color: #fff;
            font: 700 13px/1.2 Arial,sans-serif; letter-spacing: .2px;
            box-shadow: 0 4px 20px rgba(0,0,0,.28),0 0 14px rgba(60,150,255,.2);
            cursor: pointer; pointer-events: auto; -webkit-tap-highlight-color: transparent;
        }
        #hotani-fireworks-sound:focus-visible { outline: 3px solid #ffd34e; outline-offset: 3px; }
        #hotani-fireworks-sound.enabled { background: rgba(5,105,73,.96); }
        #hotani-fireworks-sound:disabled { opacity: .7; cursor: wait; }
        @media (max-width:600px) {
            .hotani-rocket-trail { height: 78px; }
            .hotani-rocket.hero .hotani-rocket-trail { height: 112px; }
            #hotani-fireworks-sound { left: 12px; bottom: 12px; padding: 10px 14px; font-size: 12px; }
        }
        @media (prefers-reduced-motion:reduce) { #hotani-fireworks-layer { display:none; } }
    `;
    document.head.appendChild(style);

    let layer = document.getElementById("hotani-fireworks-layer");
    if (!layer) {
        layer = document.createElement("div");
        layer.id = "hotani-fireworks-layer";
        document.body.appendChild(layer);
    }

    let soundButton = document.getElementById("hotani-fireworks-sound");
    if (!soundButton) {
        soundButton = document.createElement("button");
        soundButton.id = "hotani-fireworks-sound";
        soundButton.type = "button";
        document.body.appendChild(soundButton);
    }
    soundButton.textContent = "🎆 Celebration";
    soundButton.setAttribute("aria-label","Celebration: replay fireworks");

    const palette = [
        { name:"red", color:"#ff334f", glow:"rgba(255,45,80,.9)" },
        { name:"gold", color:"#ffd34e", glow:"rgba(255,190,45,.95)" },
        { name:"blue", color:"#36a8ff", glow:"rgba(40,145,255,.95)" },
        { name:"green", color:"#43ef9a", glow:"rgba(45,230,130,.92)" },
        { name:"purple", color:"#bd78ff", glow:"rgba(165,90,255,.95)" }
    ];

    let audioContext = null;
    let soundEnabled = false;
    let active = false;
    let runToken = 0;
    let runTimers = [];
    let audioBuffers = null;
    let runStartedAt = 0;
    let audioScheduledForRun = -1;

    const rocketPlan = [
        { launch:250, flight:1380, y:.205, x:.50, color:palette[1], count:170, hero:true },
        { launch:3400, flight:1050, y:.255, x:.22, color:palette[0], count:88 },
        { launch:4850, flight:1080, y:.215, x:.79, color:palette[2], count:92 },
        { launch:6300, flight:1080, y:.245, x:.43, color:palette[4], count:92 },
        { launch:7750, flight:1120, y:.22, x:.72, color:palette[3], count:96 }
    ];

    function later(fn, delay, token) {
        const id = window.setTimeout(() => { if (token === runToken) fn(); }, delay);
        runTimers.push(id);
        return id;
    }
    function clearRunTimers() {
        runTimers.forEach(id => window.clearTimeout(id));
        runTimers = [];
    }

    function getAudioContext() {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        if (!audioContext) audioContext = new AudioContextClass();
        return audioContext;
    }

    function makeNoiseBuffer(ctx,duration) {
        const length = Math.max(1,Math.floor(ctx.sampleRate*duration));
        const buffer = ctx.createBuffer(1,length,ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i=0;i<length;i++) data[i]=(Math.random()*2-1)*(1-i/length*.12);
        return buffer;
    }

    function playLaunchSound(ctx,when,strength) {
        const source=ctx.createBufferSource();
        source.buffer=makeNoiseBuffer(ctx,1.12);
        const filter=ctx.createBiquadFilter(); filter.type="lowpass";
        filter.frequency.setValueAtTime(1650,when);
        filter.frequency.exponentialRampToValueAtTime(230,when+.98);
        const gain=ctx.createGain(); gain.gain.setValueAtTime(.001,when);
        gain.gain.linearRampToValueAtTime(.13*strength,when+.13);
        gain.gain.exponentialRampToValueAtTime(.001,when+1.05);
        source.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
        source.start(when); source.stop(when+1.08);
    }

    function playExplosionSound(ctx,when,strength) {
        const source=ctx.createBufferSource(); source.buffer=makeNoiseBuffer(ctx,1.35);
        const low=ctx.createBiquadFilter(); low.type="lowpass";
        low.frequency.setValueAtTime(1050,when);
        low.frequency.exponentialRampToValueAtTime(75,when+1.12);
        const gain=ctx.createGain(); gain.gain.setValueAtTime(.001,when);
        gain.gain.linearRampToValueAtTime(.31*strength,when+.025);
        gain.gain.exponentialRampToValueAtTime(.001,when+1.18);
        source.connect(low); low.connect(gain); gain.connect(ctx.destination);
        source.start(when); source.stop(when+1.2);

        const boom=ctx.createOscillator(); const boomGain=ctx.createGain();
        boom.type="sine"; boom.frequency.setValueAtTime(112,when);
        boom.frequency.exponentialRampToValueAtTime(34,when+.48);
        boomGain.gain.setValueAtTime(.001,when);
        boomGain.gain.linearRampToValueAtTime(.23*strength,when+.02);
        boomGain.gain.exponentialRampToValueAtTime(.001,when+.52);
        boom.connect(boomGain); boomGain.connect(ctx.destination);
        boom.start(when); boom.stop(when+.54);
    }

    function scheduleRunAudio(token) {
        if (!soundEnabled || token !== runToken || audioScheduledForRun === token) return;
        const ctx=getAudioContext(); if (!ctx) return;
        ctx.resume().then(() => {
            if (ctx.state!=="running" || token!==runToken || !active || audioScheduledForRun===token) return;
            audioScheduledForRun=token;
            const elapsed=performance.now()-runStartedAt;
            const start=ctx.currentTime+.06;
            rocketPlan.forEach((rocket) => {
                const launchDelay=rocket.launch-elapsed;
                const burstDelay=rocket.launch+rocket.flight-elapsed;
                const power=rocket.hero?1.55:1;
                if(launchDelay>=0) playLaunchSound(ctx,start+launchDelay/1000,rocket.hero?1.4:1);
                if(burstDelay>=0) playExplosionSound(ctx,start+burstDelay/1000,power);
            });
        }).catch(()=>{});
    }

    function addSmoke(x,y,token) {
        for(let i=0;i<4;i++) {
            const smoke=document.createElement("span");
            smoke.className="hotani-rocket-smoke";
            smoke.style.left="calc(50% + "+x+"px)";
            smoke.style.top=y+"px";
            smoke.style.setProperty("--smoke-x",((Math.random()-.5)*70)+"px");
            layer.appendChild(smoke);
            later(()=>smoke.remove(),1350,token);
        }
    }

    function explodeAt(y,xOffset,color,count,hero,token) {
        if(token!==runToken) return;
        const burst=document.createElement("div");
        burst.className="hotani-firework-burst";
        burst.style.left="calc(50% + "+xOffset+"px)"; burst.style.top=y+"px";
        layer.appendChild(burst);
        const total=count;
        for(let i=0;i<total;i++) {
            const particle=document.createElement("span");
            const angle=Math.random()*Math.PI*2;
            const distance=(hero?115:88)+Math.random()*Math.min(hero?225:185,window.innerWidth*(hero?.28:.23));
            const dx=Math.cos(angle)*distance, dy=Math.sin(angle)*distance;
            const fall=55+Math.random()*125;
            const shade=hero?color:(Math.random()<.76?color:palette[Math.floor(Math.random()*palette.length)]);
            particle.className="hotani-firework-particle"+(i%7===0?" core":"");
            particle.style.setProperty("--particle-color",shade.color);
            particle.style.setProperty("--particle-glow",shade.glow);
            particle.style.setProperty("--particle-width",(hero?2.4:2)+Math.random()*2.4+"px");
            particle.style.setProperty("--particle-height",(hero?12:9)+Math.random()*19+"px");
            particle.style.setProperty("--particle-angle",(angle*180/Math.PI+90)+"deg");
            particle.style.setProperty("--particle-angle-end",(angle*180/Math.PI+90+Math.random()*260)+"deg");
            particle.style.setProperty("--particle-mid-x",dx*.58+"px");
            particle.style.setProperty("--particle-mid-y",dy*.58+"px");
            particle.style.setProperty("--particle-end-x",dx*1.22+"px");
            particle.style.setProperty("--particle-end-y",(dy*1.22+fall)+"px");
            particle.style.setProperty("--particle-time",(1.35+Math.random()*.95)+"s");
            particle.style.setProperty("--particle-delay",(Math.random()*.12)+"s");
            burst.appendChild(particle);
        }
        for(let i=0;i<(hero?26:12);i++) {
            const glint=document.createElement("span");
            glint.className="hotani-firework-glint";
            glint.style.setProperty("--particle-color",color.color);
            glint.style.setProperty("--particle-glow",color.glow);
            glint.style.transform="translate("+((Math.random()-.5)*(hero?95:55))+"px,"+((Math.random()-.5)*(hero?95:55))+"px)";
            glint.style.setProperty("--glint-delay",(Math.random()*.22)+"s");
            burst.appendChild(glint);
        }
        later(()=>burst.remove(),3000,token);

        if(hero) {
            const title=document.createElement("div");
            title.className="hotani-grand-opening";
            const headline=document.createElement("span");
            headline.className="hotani-grand-opening-line";
            headline.textContent="GRAND OPENING";
            const brandline=document.createElement("span");
            brandline.className="hotani-grand-opening-line brand";
            brandline.textContent="HOTANI ACRYLIC";
            title.append(headline,brandline);
            for(let i=0;i<14;i++) {
                const spark=document.createElement("i");
                spark.className="hotani-title-spark";
                spark.style.left=(Math.random()*112-6)+"%";
                spark.style.top=(Math.random()*125-12)+"%";
                spark.style.animationDelay=(Math.random()*.9)+"s";
                title.appendChild(spark);
            }
            layer.appendChild(title);
            window.__hotaniGrandOpeningTitle=title;
        }
    }

    function launchRocket(rocket,token) {
        if(token!==runToken) return;
        const y=Math.max(75,Math.min(window.innerHeight*.42,window.innerHeight*rocket.y));
        const xOffset=(rocket.x-.5)*window.innerWidth;
        const node=document.createElement("div");
        node.className="hotani-rocket"+(rocket.hero?" hero":"");
        node.style.setProperty("--rocket-x",xOffset+"px");
        node.style.setProperty("--rocket-y",(-window.innerHeight+y)+"px");
        node.style.setProperty("--flight-time",rocket.flight+"ms");
        node.style.setProperty("--rocket-color",rocket.color.color);
        const trail=document.createElement("span"); trail.className="hotani-rocket-trail";
        const core=document.createElement("span"); core.className="hotani-rocket-core";
        node.appendChild(trail); node.appendChild(core); layer.appendChild(node);

        const start=performance.now();
        const smokeTimer=window.setInterval(()=>{
            if(token!==runToken||!node.isConnected){window.clearInterval(smokeTimer);return;}
            const progress=Math.min(1,(performance.now()-start)/rocket.flight);
            addSmoke(xOffset*progress,window.innerHeight-progress*(window.innerHeight-y),token);
        },120);
        later(()=>{
            window.clearInterval(smokeTimer);
            node.remove();
            explodeAt(y,xOffset,rocket.color,rocket.count,!!rocket.hero,token);
        },rocket.flight,token);
    }

    function startShow(fromButton) {
        active=true;
        runToken++;
        const token=runToken;
        runStartedAt=performance.now();
        audioScheduledForRun=-1;
        clearRunTimers();
        layer.replaceChildren();
        window.__hotaniGrandOpeningTitle=null;
        soundButton.disabled=false;
        soundButton.textContent="🎆 Celebration";
        scheduleRunAudio(token);

        rocketPlan.forEach(rocket=>{
            later(()=>launchRocket(rocket,token),rocket.launch,token);
        });

        const last=rocketPlan[rocketPlan.length-1];
        const titleFadeAt=last.launch+last.flight+2100;
        later(()=>{
            const title=window.__hotaniGrandOpeningTitle;
            if(title) title.classList.add("fade-out");
        },titleFadeAt,token);

        const finishAt=titleFadeAt+2450;
        later(()=>{
            if(token!==runToken) return;
            layer.replaceChildren();
            active=false;
            soundButton.disabled=false;
            soundButton.textContent="🎆 Celebration";
        },finishAt,token);
    }

    function enableSoundAndReplay() {
        const ctx=getAudioContext();
        if(!ctx) {
            soundButton.textContent="Sound Not Supported";
            return;
        }
        ctx.resume().then(()=>{
            if(ctx.state==="running") {
                soundEnabled=true;
                soundButton.classList.add("enabled");
                soundButton.textContent="🎆 Celebration";
                startShow(true);
            }
        }).catch(()=>{});
    }

    soundButton.addEventListener("click",()=>{
        if(!soundEnabled) enableSoundAndReplay();
        else startShow(true);
    });

    // Attempt automatic sound on reload. If browser blocks it, button remains
    // visible and the first click both enables audio and starts the full show.
    startShow(false);

})();
