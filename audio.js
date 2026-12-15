/*
 * 聲音引擎
 *   moods      ：依劇情情緒切換的 BGM 音檔（交叉淡入淡出、循環播放）。
 *                 某個情緒沒有音檔時，自動改用 Web Audio 即時合成的配樂。
 *   broadcast  ：收音機彩蛋與槍決段落的「廣播」，例如國歌、國旗歌錄音
 *                 播放時會自動加上老收音機的失真與降速，營造詭異、諷刺感
 * 雨聲與各種音效都是即時合成。
 */
const AUDIO_FILES = {
  moods: {
    calm: "audio/calm.mp3",       // 序章：雨天、婚禮（melancholic melodies）
    uneasy: "audio/uneasy.mp3",   // 失聯、退信、鳳山（陰鬱な灰色の気配）
    hope: "audio/hope.mp3",       // 來信、光兒、相片（dreamlike piano and strings）
    snow: "audio/snow.mp3",       // 聖誕節快到了（snowfall music box）
    dread: "audio/dread.mp3",     // 敲門、報紙（Red moon）
    denial: "audio/denial.mp3",   // 綠線：不肯相信（scary music box, untuned）
    grief: "audio/grief.mp3",     // 遺物、家書、靈堂（残滓念）
    farewell: "audio/ending.mp3", // 紅、橘結局的靈堂：溫暖地收尾（微かな光，會一路延續到片尾）
    ending: "audio/ending.mp3"    // 黑幕與片尾名單（微かな光）
  },
  broadcast: null   // 例："audio/anthem.mp3"
};

const Sound = (() => {
  let ctx = null;
  let master, music, sfx, amb;
  let noiseBuf = null;
  let enabled = true;
  let mood = "silent";
  let rainGain = null;
  let droneNodes = [];
  let timer = null;
  let nextNoteAt = 0;
  let track = null; // { el, gain, mood }
  let broadcastNodes = [];

  // 每種心情：根音、音階、密度、濾波
  const MOODS = {
    silent: null,
    calm:   { root: 146.83, scale: [0, 3, 5, 7, 10, 12, 15], gap: [2.4, 4.2], cut: 900,  drone: [0, 7] },
    uneasy: { root: 138.59, scale: [0, 1, 5, 7, 8, 12, 13], gap: [3.2, 5.6], cut: 620,  drone: [0, 6] },
    hope:   { root: 174.61, scale: [0, 2, 4, 7, 9, 12, 14], gap: [2.0, 3.6], cut: 1100, drone: [0, 7] },
    dread:  { root: 110.0,  scale: [0, 1, 6, 7, 11, 12],    gap: [4.0, 7.0], cut: 420,  drone: [0, 1, 6] },
    grief:  { root: 130.81, scale: [0, 3, 5, 7, 8, 12, 15], gap: [3.0, 5.0], cut: 760,  drone: [0, 7] },
    ending: { root: 164.81, scale: [0, 3, 7, 10, 12, 15, 19], gap: [1.8, 3.0], cut: 1200, drone: [0, 7] },
    farewell: { root: 164.81, scale: [0, 4, 7, 9, 12, 14, 16], gap: [2.2, 3.6], cut: 1100, drone: [0, 7] },
    snow:   { root: 174.61, scale: [0, 2, 4, 7, 9, 12, 14], gap: [2.0, 3.6], cut: 1100, drone: [0, 7] },
    denial: { root: 110.0,  scale: [0, 1, 6, 7, 11, 12],    gap: [4.0, 7.0], cut: 420,  drone: [0, 1, 6] }
  };

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = enabled ? 0.9 : 0; master.connect(ctx.destination);
    music = ctx.createGain(); music.gain.value = 0.55; music.connect(master);
    sfx = ctx.createGain(); sfx.gain.value = 0.8; sfx.connect(master);
    amb = ctx.createGain(); amb.gain.value = 0.5; amb.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  function resume() {
    init();
    if (ctx && ctx.state === "suspended") ctx.resume();
  }

  function now() { return ctx ? ctx.currentTime : 0; }

  function noise({ dur = 0.2, type = "bandpass", freq = 1000, freqEnd = null, q = 1, gain = 0.3, attack = 0.005, dest = null, when = 0 }) {
    if (!ctx) return;
    const t = now() + when;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(dest || sfx);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }

  function tone({ freq, dur = 1, type = "sine", gain = 0.2, when = 0, dest = null, attack = 0.01 }) {
    if (!ctx) return;
    const t = now() + when;
    const o = ctx.createOscillator();
    o.type = type; o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || sfx);
    o.start(t); o.stop(t + dur + 0.05);
  }

  // 簡易鋼琴音色：數個泛音，指數衰減
  function piano(freq, { when = 0, vel = 0.5, dur = 2.6, dest = null } = {}) {
    if (!ctx) return;
    const t = now() + when;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(vel * 0.32, t + 0.008);
    out.gain.exponentialRampToValueAtTime(vel * 0.12, t + 0.35);
    out.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.setValueAtTime(Math.min(6000, freq * 9), t);
    lp.frequency.exponentialRampToValueAtTime(Math.max(300, freq * 2), t + dur);
    out.connect(lp); lp.connect(dest || sfx);
    [[1, 1], [2, 0.45], [3, 0.2], [4, 0.1], [5.02, 0.05]].forEach(([h, a]) => {
      const o = ctx.createOscillator();
      o.type = h === 1 ? "triangle" : "sine";
      o.frequency.value = freq * h * (1 + (Math.random() - 0.5) * 0.002);
      const g = ctx.createGain(); g.gain.value = a;
      o.connect(g); g.connect(out);
      o.start(t); o.stop(t + dur + 0.1);
    });
  }

  /* ---------- 環境：雨聲 ---------- */
  function setRain(level) {
    if (!ctx) return;
    if (!rainGain) {
      const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
      const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 900;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 6500;
      rainGain = ctx.createGain(); rainGain.gain.value = 0;
      src.connect(hp); hp.connect(lp); lp.connect(rainGain); rainGain.connect(amb);
      src.start();
    }
    rainGain.gain.setTargetAtTime(level * 0.22, now(), 1.2);
  }

  /* ---------- BGM ---------- */
  function stopDrone() {
    droneNodes.forEach(({ o, g }) => {
      g.gain.setTargetAtTime(0.0001, now(), 1.5);
      o.stop(now() + 6);
    });
    droneNodes = [];
  }

  function startDrone(m) {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = m.cut; lp.Q.value = 0.7;
    lp.connect(music);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = m.cut * 0.35;
    lfo.connect(lfoGain); lfoGain.connect(lp.frequency); lfo.start();
    droneNodes.push({ o: lfo, g: lfoGain });
    m.drone.forEach((semi, i) => {
      [-4, 4].forEach((cents) => {
        const o = ctx.createOscillator();
        o.type = i === 0 ? "triangle" : "sine";
        o.frequency.value = (m.root / 2) * Math.pow(2, semi / 12);
        o.detune.value = cents;
        const g = ctx.createGain();
        g.gain.value = 0.0001;
        g.gain.setTargetAtTime(i === 0 ? 0.07 : 0.04, now(), 2.5);
        o.connect(g); g.connect(lp); o.start();
        droneNodes.push({ o, g });
      });
    });
  }

  function scheduler() {
    const m = MOODS[mood];
    if (!m || !ctx || track) return;
    if (now() < nextNoteAt - 0.3) return;
    const steps = m.scale;
    const deg = steps[Math.floor(Math.random() * steps.length)];
    const octave = Math.random() < 0.3 ? 2 : 1;
    piano(m.root * octave * Math.pow(2, deg / 12), { vel: 0.22 + Math.random() * 0.12, dur: 4.5, dest: music, when: Math.max(0, nextNoteAt - now()) });
    if (Math.random() < 0.35) {
      const deg2 = steps[Math.floor(Math.random() * steps.length)];
      piano(m.root * Math.pow(2, deg2 / 12), { vel: 0.15, dur: 4, dest: music, when: Math.max(0, nextNoteAt - now()) + 0.42 });
    }
    nextNoteAt = Math.max(now(), nextNoteAt) + m.gap[0] + Math.random() * (m.gap[1] - m.gap[0]);
  }

  // 音檔 BGM：經過 GainNode（iOS 也能淡入淡出、靜音）
  function fadeOutTrack(t, sec = 2.5) {
    if (!t) return;
    t.gain.gain.cancelScheduledValues(now());
    t.gain.gain.setTargetAtTime(0, now(), sec / 4);
    setTimeout(() => { t.el.pause(); t.el.src = ""; }, sec * 1000 + 200);
  }
  function playTrack(name) {
    const src = AUDIO_FILES.moods[name];
    if (!src) return false;
    if (track && (track.mood === name || track.src === src)) { track.mood = name; return true; }
    const el = new Audio(src);
    el.loop = true; el.preload = "auto";
    const gain = ctx.createGain(); gain.gain.value = 0;
    ctx.createMediaElementSource(el).connect(gain); gain.connect(music);
    const t = { el, gain, mood: name, src };
    el.play().then(() => gain.gain.setTargetAtTime(1.5, now(), 0.8)).catch(() => {
      if (track === t) { track = null; startSynth(name); }
    });
    fadeOutTrack(track);
    track = t;
    return true;
  }
  function startSynth(next) {
    const m = MOODS[next];
    if (!m) return;
    startDrone(m);
    nextNoteAt = now() + 1.2;
    if (!timer) timer = setInterval(scheduler, 250);
  }

  function setMood(next) {
    if (!ctx || next === mood) { mood = next; return; }
    mood = next;
    stopDrone();
    if (playTrack(next)) return;
    fadeOutTrack(track); track = null;
    startSynth(next);
  }

  /* ---------- 音效 ---------- */
  const fx = {
    page() { noise({ dur: 0.32, type: "bandpass", freq: 2400, freqEnd: 700, q: 0.8, gain: 0.28, attack: 0.02 }); noise({ dur: 0.08, type: "highpass", freq: 3500, gain: 0.12, when: 0.22 }); },
    pen() { for (let i = 0; i < 7; i++) noise({ dur: 0.05 + Math.random() * 0.05, type: "bandpass", freq: 3000 + Math.random() * 2500, q: 3, gain: 0.07, when: i * 0.06 }); },
    bell() { tone({ freq: 1318.5, dur: 1.4, gain: 0.12 }); tone({ freq: 1760, dur: 1.6, gain: 0.08, when: 0.16 }); },
    knock() { [0, 0.22, 0.44, 1.1, 1.3].forEach((w) => { tone({ freq: 90, dur: 0.18, type: "sine", gain: 0.5, when: w }); noise({ dur: 0.06, type: "lowpass", freq: 600, gain: 0.25, when: w }); }); },
    sting() { tone({ freq: 77.8, dur: 3.5, type: "sawtooth", gain: 0.05 }); tone({ freq: 82.4, dur: 3.5, type: "sawtooth", gain: 0.05 }); noise({ dur: 2.5, type: "bandpass", freq: 300, freqEnd: 3000, q: 4, gain: 0.08, attack: 1.2 }); },
    heart() { [0, 0.3, 1.2, 1.5, 2.6, 2.9].forEach((w, i) => tone({ freq: 55, dur: 0.25, gain: i % 2 ? 0.35 : 0.5, when: w })); },
    fire() { noise({ dur: 2.4, type: "bandpass", freq: 900, q: 0.6, gain: 0.09, attack: 0.4 }); for (let i = 0; i < 16; i++) noise({ dur: 0.03, type: "highpass", freq: 2500, gain: 0.18, when: Math.random() * 2.2 }); },
    shutter() { noise({ dur: 0.05, type: "highpass", freq: 2000, gain: 0.4 }); noise({ dur: 0.07, type: "bandpass", freq: 1500, gain: 0.3, when: 0.09 }); },
    envelope() { noise({ dur: 0.5, type: "bandpass", freq: 1800, freqEnd: 900, q: 1.2, gain: 0.2, attack: 0.05 }); },
    applause() { for (let i = 0; i < 40; i++) noise({ dur: 0.04, type: "bandpass", freq: 1200 + Math.random() * 1800, q: 1.5, gain: 0.12, when: Math.random() * 2.2 }); },
    lullaby() { [0, 4, 7, 12, 7, 4, 0].forEach((s, i) => piano(261.63 * Math.pow(2, s / 12), { when: i * 0.55, vel: 0.28, dur: 2.2 })); }
  };

  /* ---------- 廣播（收音機） ---------- */
  function stopBroadcast() {
    broadcastNodes.forEach((n) => { try { n.stop ? n.stop() : n.pause(); } catch (e) {} });
    broadcastNodes = [];
  }

  async function broadcast(seconds = 10) {
    if (!ctx) return;
    stopBroadcast();
    // 收音機雜訊
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1800; bp.Q.value = 0.6;
    const g = ctx.createGain(); g.gain.value = 0.05;
    src.connect(bp); bp.connect(g); g.connect(sfx);
    src.start(); src.stop(now() + seconds);
    broadcastNodes.push(src);

    // 收音機音色鏈：頻寬限縮 + 失真
    const radioIn = ctx.createGain();
    const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 420;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2600;
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; curve[i] = Math.tanh(x * 3); }
    shaper.curve = curve;
    const out = ctx.createGain(); out.gain.value = 0.5;
    radioIn.connect(hp); hp.connect(lp); lp.connect(shaper); shaper.connect(out); out.connect(sfx);

    if (AUDIO_FILES.broadcast) {
      try {
        const el = new Audio(AUDIO_FILES.broadcast);
        el.playbackRate = 0.9; el.preservesPitch = false;
        ctx.createMediaElementSource(el).connect(radioIn);
        await el.play();
        broadcastNodes.push(el);
        setTimeout(() => el.pause(), seconds * 1000);
        return;
      } catch (e) { /* 改用合成 */ }
    }
    // 沒有音檔：原創、走音的進行曲片段，帶著顫音
    const notes = [0, 0, 4, 7, 7, 5, 4, 2, 0, 2, 4, 0, -5, -5, 0];
    notes.forEach((s, i) => {
      const t = now() + 0.6 + i * 0.42;
      const o = ctx.createOscillator(); o.type = "square";
      o.frequency.value = 233 * Math.pow(2, (s - 0.3) / 12);
      const vib = ctx.createOscillator(); vib.frequency.value = 5.5;
      const vg = ctx.createGain(); vg.gain.value = 4;
      vib.connect(vg); vg.connect(o.frequency);
      const eg = ctx.createGain();
      eg.gain.setValueAtTime(0.0001, t); eg.gain.exponentialRampToValueAtTime(0.06, t + 0.04);
      eg.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      o.connect(eg); eg.connect(radioIn);
      o.start(t); vib.start(t); o.stop(t + 0.45); vib.stop(t + 0.45);
    });
  }

  // 彈鋼琴時把背景音樂與雨聲壓低，讓琴聲成為主角
  function duck(on) {
    if (!ctx) return;
    music.gain.setTargetAtTime(on ? 0.06 : 0.55, now(), on ? 0.25 : 0.8);
    amb.gain.setTargetAtTime(on ? 0.12 : 0.5, now(), on ? 0.25 : 0.8);
  }

  function setEnabled(on) {
    enabled = on;
    if (master) master.gain.setTargetAtTime(on ? 0.9 : 0, now(), 0.1);
    if (track) on ? track.el.play().catch(() => {}) : track.el.pause();
  }

  return {
    resume, setMood, setRain, piano, broadcast, stopBroadcast, setEnabled, duck,
    get enabled() { return enabled; },
    play(name) { if (ctx && enabled && fx[name]) fx[name](); }
  };
})();
