/* =========================================================
   Maríapaz English — lógica de la app (sin librerías)
   Rutas: #/  #/temas  #/tema/ID  #/tarjetas/ID  #/juego/TIPO/ID
          #/canciones  #/verbos  #/plan  #/stickers  #/papas
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Utilidades ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  let app = $("#app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const topicById = id => TOPICS.find(t => t.id === id);
  const songsFor = id => SONGS.filter(s => s.topics.includes(id));
  /* Robi: robot amigo original de la app (SVG) */
  function robotSVG(opts = {}) {
    const wave = opts.wave !== false;
    return `<svg class="robot ${opts.cls || ""}" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="rbHead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9F7BFF"/><stop offset="1" stop-color="#6A3DF0"/></linearGradient>
        <linearGradient id="rbBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7C4DFF"/><stop offset="1" stop-color="#5530D6"/></linearGradient>
      </defs>
      <line x1="100" y1="34" x2="100" y2="12" stroke="#5530D6" stroke-width="6" stroke-linecap="round"/>
      <path class="antenna-tip" d="M100 0 l5 9 10 1.5 -7.5 7 2 10 -9.5 -5 -9.5 5 2 -10 -7.5 -7 10 -1.5z" fill="#FFD54F"/>
      <rect x="18" y="66" width="16" height="34" rx="8" fill="#FF6CAB"/>
      <rect x="166" y="66" width="16" height="34" rx="8" fill="#FF6CAB"/>
      <rect x="30" y="32" width="140" height="112" rx="44" fill="url(#rbHead)"/>
      <rect x="46" y="50" width="108" height="74" rx="32" fill="#1E2A5A"/>
      <ellipse class="eye" cx="78" cy="82" rx="11" ry="14" fill="#4DE3FF"/>
      <ellipse class="eye" cx="122" cy="82" rx="11" ry="14" fill="#4DE3FF"/>
      <circle cx="82" cy="77" r="4" fill="#fff"/><circle cx="126" cy="77" r="4" fill="#fff"/>
      <ellipse cx="62" cy="104" rx="8" ry="5" fill="#FF6CAB" opacity=".7"/><ellipse cx="138" cy="104" rx="8" ry="5" fill="#FF6CAB" opacity=".7"/>
      <path class="mouth" d="M86 104 q14 13 28 0" stroke="#4DE3FF" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="62" y="148" width="76" height="56" rx="24" fill="url(#rbBody)"/>
      <path d="M100 186 c-12 -8 -18 -14 -12 -20 c4 -4 9 -2 12 2 c3 -4 8 -6 12 -2 c6 6 0 12 -12 20z" fill="#FF6CAB"/>
      <rect x="40" y="154" width="22" height="14" rx="7" fill="#7C4DFF" transform="rotate(25 50 160)"/>
      ${wave ? `<g class="arm-wave"><path d="M136 166 Q162 152 174 124" stroke="#7C4DFF" stroke-width="14" stroke-linecap="round" fill="none"/><circle cx="176" cy="116" r="11" fill="#FFD54F"/></g>` : `<rect x="138" y="154" width="22" height="14" rx="7" fill="#7C4DFF" transform="rotate(-25 150 160)"/>`}
    </svg>`;
  }
  const robiSay = (text, sub = "") => `<div class="robi-say"><div class="robot-wrap">${robotSVG({ wave: false })}</div><div class="bubble">${text}${sub ? `<small>${sub}</small>` : ""}</div></div>`;

  const PRAISE = ["Great job!", "Awesome!", "Super!", "Well done!", "Amazing!", "Fantastic!", "Yes! Good!"];
  const TRY = ["Try again!", "Oops! Try again", "Almost!"];

  /* ---------- Estado guardado en el dispositivo ---------- */
  const KEY = "mpz-english-v1";
  const defaults = { name: "Maríapaz", stars: 0, days: {}, plays: {}, startWeek: 1, sayMode: "auto" };
  let state;
  try { state = Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { state = Object.assign({}, defaults); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* almacenamiento no disponible */ } };

  function addStars(n) {
    const before = Math.floor(state.stars / 10);
    state.stars += n; save();
    const pill = $(".stars-pill"); $("#starCount").textContent = state.stars;
    pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump");
    if (Math.floor(state.stars / 10) > before && Math.floor(state.stars / 10) <= STICKERS.length) {
      const st = STICKERS[Math.floor(state.stars / 10) - 1];
      setTimeout(() => { toast(`¡Nuevo sticker! ${st}`); confetti([st, "⭐", st]); }, 600);
    }
  }
  function refreshHeader() {
    $("#starCount").textContent = state.stars;
    $("#kidName").textContent = state.name;
  }

  /* ---------- Voz en inglés (Web Speech API) ---------- */
  let voice = null;
  function pickVoice() {
    const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
    const en = vs.filter(v => /^en[-_]/i.test(v.lang));
    voice = en.find(v => /en[-_]US/i.test(v.lang) && /female|samantha|google us|zira|aria|jenny/i.test(v.name))
      || en.find(v => /en[-_]US/i.test(v.lang)) || en.find(v => /en[-_]GB/i.test(v.lang)) || en[0] || null;
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  // Devuelve una promesa que se cumple cuando termina de hablar (para encadenar pasos)
  function speak(text, opts = {}) {
    return new Promise(resolve => {
      if (!("speechSynthesis" in window)) return resolve();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace("{name}", state.name).replace("…", ""));
      u.lang = opts.lang || "en-US";
      if (!opts.lang && voice) u.voice = voice;
      u.rate = opts.rate || 0.82; u.pitch = 1.1;
      const bots = document.querySelectorAll(".robot");
      bots.forEach(b => b.classList.add("talking"));
      let done = false;
      const end = () => { if (done) return; done = true; bots.forEach(b => b.classList.remove("talking")); resolve(); };
      u.onend = end; u.onerror = end;
      setTimeout(end, 1200 + String(text).length * 110); // por si el navegador no avisa
      speechSynthesis.speak(u);
    });
  }

  /* ---------- Grabadora de voz (MediaRecorder) ---------- */
  const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const Mic = {
    stream: null, mr: null, timer: null, raf: null,
    async getStream() {
      if (this.stream && this.stream.active) return this.stream;
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      return this.stream;
    },
    // Graba hasta "ms" milisegundos. onLevel(0..1) sirve para el medidor. Devuelve {url, peak}
    async record(ms = 3000, onLevel) {
      const s = await this.getStream();
      const mr = new MediaRecorder(s); this.mr = mr;
      const chunks = []; let peak = 0;
      let an, ctx;
      try {
        ctx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx = ctx;
        const src = ctx.createMediaStreamSource(s); an = ctx.createAnalyser(); an.fftSize = 512; src.connect(an);
        const buf = new Uint8Array(an.fftSize);
        const loop = () => {
          an.getByteTimeDomainData(buf);
          let m = 0; for (const v of buf) m = Math.max(m, Math.abs(v - 128));
          const lvl = Math.min(1, m / 70); peak = Math.max(peak, lvl); if (onLevel) onLevel(lvl);
          this.raf = requestAnimationFrame(loop);
        };
        loop();
      } catch (e) { peak = 1; }
      return new Promise(resolve => {
        mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
        mr.onstop = () => {
          cancelAnimationFrame(this.raf); if (onLevel) onLevel(0);
          const blob = new Blob(chunks, { type: mr.mimeType || "audio/webm" });
          resolve({ url: chunks.length ? URL.createObjectURL(blob) : null, peak });
        };
        mr.start();
        this.timer = setTimeout(() => this.stop(), ms);
      });
    },
    stop() { clearTimeout(this.timer); if (this.mr && this.mr.state !== "inactive") this.mr.stop(); },
    play(url) {
      return new Promise(r => { if (!url) return r(); const a = new Audio(url); a.onended = r; a.onerror = r; a.play().catch(r); setTimeout(r, 6000); });
    },
    release() { this.stop(); if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; } },
  };
  const speakEs = t => speak(t, { lang: "es-ES", rate: 0.95 });

  /* ---------- Sonidos (sin archivos) ---------- */
  let actx;
  function tone(freqs, dur = 0.12, type = "sine") {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type; o.frequency.value = f;
        const t = actx.currentTime + i * dur;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
      });
    } catch (e) { /* sin audio */ }
  }
  const sfxOk = () => tone([660, 880, 1175], 0.1, "triangle");
  const sfxNo = () => tone([300, 220], 0.15, "sawtooth");
  const sfxWin = () => tone([523, 659, 784, 1047, 1319], 0.12, "triangle");

  /* ---------- Efectos ---------- */
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }
  function confetti(emojis = ["⭐", "🎉", "💖", "🌈", "✨"]) {
    const box = $("#confetti");
    for (let i = 0; i < 26; i++) {
      const s = document.createElement("span");
      s.textContent = pick(emojis);
      s.style.left = Math.random() * 100 + "vw";
      s.style.animationDelay = Math.random() * 0.5 + "s";
      s.style.fontSize = 24 + Math.random() * 24 + "px";
      box.appendChild(s); setTimeout(() => s.remove(), 2600);
    }
  }

  /* ---------- Dibujos: emoji, texto, figuras y preposiciones ---------- */
  const SHAPES = {
    circle: '<circle cx="50" cy="50" r="40"/>',
    square: '<rect x="12" y="12" width="76" height="76" rx="6"/>',
    triangle: '<polygon points="50,8 92,88 8,88"/>',
    rectangle: '<rect x="4" y="26" width="92" height="48" rx="6"/>',
    star: '<polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38"/>',
    heart: '<path d="M50 88 C10 60 4 38 18 22 C30 10 46 16 50 28 C54 16 70 10 82 22 C96 38 90 60 50 88Z"/>',
    oval: '<ellipse cx="50" cy="50" rx="44" ry="30"/>',
    diamond: '<polygon points="50,4 92,50 50,96 8,50"/>',
  };
  const SHAPE_COLORS = { circle: "#FF7043", square: "#42A5F5", triangle: "#66BB6A", rectangle: "#AB47BC", star: "#FFCA28", heart: "#EC407A", oval: "#26C6DA", diamond: "#7E57C2" };
  function prepSVG(p) {
    const box = '<rect x="30" y="45" width="40" height="35" rx="4" fill="#C58B54" stroke="#8D5A2B" stroke-width="3"/>';
    const boxOpen = '<path d="M30 45 h40 v35 h-40z" fill="#C58B54" stroke="#8D5A2B" stroke-width="3"/><path d="M30 45 l-8 -10 M70 45 l8 -10" stroke="#8D5A2B" stroke-width="3"/>';
    const ball = (x, y, r = 9, op = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E53935" opacity="${op}" stroke="#B71C1C" stroke-width="2"/>`;
    const ground = '<line x1="5" y1="92" x2="95" y2="92" stroke="#B0BEC5" stroke-width="3"/>';
    let inner = "";
    switch (p) {
      case "in": inner = boxOpen + ball(50, 62); break;
      case "on": inner = box + ball(50, 35); break;
      case "under": inner = '<rect x="30" y="20" width="40" height="30" rx="4" fill="#C58B54" stroke="#8D5A2B" stroke-width="3"/><line x1="35" y1="50" x2="35" y2="90" stroke="#8D5A2B" stroke-width="4"/><line x1="65" y1="50" x2="65" y2="90" stroke="#8D5A2B" stroke-width="4"/>' + ball(50, 82); break;
      case "next": inner = '<rect x="18" y="45" width="40" height="35" rx="4" fill="#C58B54" stroke="#8D5A2B" stroke-width="3"/>' + ball(74, 71); break;
      case "behind": inner = ball(62, 40, 13, .9) + box; break;
      case "front": inner = box + ball(50, 78, 12); break;
      case "between": inner = '<rect x="4" y="50" width="28" height="30" rx="4" fill="#C58B54" stroke="#8D5A2B" stroke-width="3"/><rect x="68" y="50" width="28" height="30" rx="4" fill="#C58B54" stroke="#8D5A2B" stroke-width="3"/>' + ball(50, 70); break;
      case "above": inner = box + ball(50, 14); break;
    }
    return `<svg class="prep-pic" viewBox="0 0 100 100" aria-hidden="true">${ground}${inner}</svg>`;
  }
  function pic(d) {
    if (d.startsWith("shape:")) { const k = d.slice(6); return `<svg class="shape-pic" viewBox="0 0 100 100" aria-hidden="true"><g fill="${SHAPE_COLORS[k]}" stroke="rgba(0,0,0,.15)" stroke-width="3">${SHAPES[k]}</g></svg>`; }
    if (d.startsWith("prep:")) return prepSVG(d.slice(5));
    if (/^\d+$/.test(d)) return `<span class="num-pic">${d}</span>`;
    if (/^[A-Za-zÁÉÍÓÚáéíóúñ]{2,4}$/.test(d)) return `<span class="txt-pic">${esc(d)}</span>`;
    return esc(d);
  }
  const W = w => ({ en: w[0], es: w[1], d: w[2] });

  /* ---------- Reproductor y envío al TV ---------- */
  const ytWatch = id => `https://www.youtube.com/watch?v=${id}`;
  const thumb = id => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
  let currentSong = null;
  function openSong(id) {
    const s = SONGS.find(x => x.id === id); if (!s) return;
    currentSong = s;
    $("#playerTitle").textContent = "🎵 " + s.t;
    const src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&modestbranding=1&autoplay=1&cc_load_policy=1&cc_lang_pref=en`;
    $("#videoWrap").innerHTML = `<iframe src="${src}" title="${esc(s.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    $("#player").hidden = false;
    state.plays[id] = (state.plays[id] || 0) + 1; save();
  }
  function closeSong() { $("#player").hidden = true; $("#videoWrap").innerHTML = ""; }
  function sendToTV(id) {
    // Abre la canción en la app de YouTube (Android/iPad). Allí se toca "Transmitir" y se elige el Smart TV.
    window.open(ytWatch(id), "_blank", "noopener");
    toast("Toca 📡 Transmitir en YouTube y elige el TV");
  }
  function sendListToTV(ids) {
    const list = ids.slice(0, 50).join(",");
    window.open(`https://www.youtube.com/watch_videos?video_ids=${list}`, "_blank", "noopener");
    toast("Lista abierta en YouTube: toca 📡 Transmitir");
  }
  $("#playerClose").onclick = closeSong;
  $("#player").addEventListener("click", e => { if (e.target.id === "player") closeSong(); });
  $("#playerTv").onclick = () => { if (currentSong) { closeSong(); sendToTV(currentSong.id); } };
  $("#playerYt").onclick = () => { if (currentSong) window.open(ytWatch(currentSong.id), "_blank", "noopener"); };

  function songCards(list, attr = "data-song") {
    return list.map(s => `
      <button class="tile song-card" ${attr}="${s.id}">
        <img loading="lazy" src="${thumb(s.id)}" alt="">
        ${s.buddy ? '<span class="buddy-tag">🤖 Buddy</span>' : ""}
        <span class="play">▶️</span>
        <div class="info"><div class="t">${esc(s.t)}</div><div class="s">${esc(s.ch)}${s.long ? " · recopilación larga" : ""}</div></div>
      </button>`).join("");
  }

  /* ---------- Plan semanal ---------- */
  function currentWeek() {
    for (const w of WEEKS) { for (let d = 0; d < 5; d++) if (!state.days[`${w.n}-${d}`]) return { w, d }; }
    return { w: WEEKS[11], d: 4 };
  }

  /* =========================================================
     VISTAS
     ========================================================= */
  function viewHome() {
    const { w, d } = currentWeek();
    const dp = DAY_PLAN[d];
    const t0 = topicById(w.topics[0]);
    const gameHref = dp.game === "cards" ? `#/tarjetas/${t0.id}` : `#/juego/${dp.game}/${t0.id}`;
    const hour = new Date().getHours();
    const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    app.innerHTML = `
      <section class="hello">
        <div class="mascot">${robotSVG()}</div>
        <div><h1>${greet}, ${esc(state.name)}!</h1><p>Robi: “Let's play and learn English!” ✨</p></div>
        <button class="speaker" id="hiBtn" aria-label="Escuchar saludo">🔊</button>
      </section>

      <a class="today-card" href="${gameHref}">
        <div class="big">${t0.icon}</div>
        <div><p>Semana ${w.n} · ${dp.d}</p><h2>${esc(w.title)}</h2><p>${esc(dp.what)}</p></div>
        <span class="btn btn-yellow">¡Vamos! ▶️</span>
      </a>

      <h2 class="section-title">¿Qué quieres hacer?</h2>
      <div class="grid big">
        <a class="tile colored menu-tile buddy-tile" href="#/buddy"><div class="emo">📺</div><div class="t">Buddy TV</div><div class="s">Todos los videos de Buddy</div></a>
        ${menuTile("#/canciones", "🎵", "Songs", "Canciones", "#FF6CAB")}
        ${menuTile("#/juego/say/mix", "🎤", "Say it!", "Graba tu voz", "#FF3D71")}
        ${menuTile("#/temas", "📚", "Topics", "24 temas", "#7C4DFF")}
        ${menuTile("#/juegos", "🎮", "Games", "Juegos", "#00BFA5")}
        ${menuTile("#/verbos", "🏃‍♀️", "Verbs", "50 verbos", "#43A047")}
        ${menuTile("#/plan", "🗓️", "My plan", "12 semanas", "#FF9800")}
        ${menuTile("#/stickers", "🏆", "Stickers", `${state.stars} estrellas`, "#FBC02D")}
      </div>
      <div class="btn-row" style="justify-content:flex-end;margin-top:22px">
        <a class="btn btn-soft btn-small" href="#/papas">👨‍👩‍👧 Para papás</a>
      </div>`;
    $("#hiBtn").onclick = () => speak(`${greet}, ${state.name}! Let's play and learn English!`);
  }
  const menuTile = (href, e, t, s, c) => `<a class="tile colored menu-tile" style="background:${c}" href="${href}"><div class="emo">${e}</div><div class="t">${t}</div><div class="s">${s}</div></a>`;

  function viewTopics() {
    app.innerHTML = `
      <h1 class="section-title">📚 Topics · Temas</h1>
      <p class="sub">Toca un tema para ver palabras, canciones y juegos.</p>
      <div class="grid">
        ${TOPICS.map(t => `
          <a class="tile colored" style="background:${t.color}" href="#/tema/${t.id}">
            <span class="num">${t.n}</span>
            <div class="emo">${t.icon}</div><div class="t">${t.en}</div><div class="s">${t.es}</div>
          </a>`).join("")}
      </div>`;
  }

  function gamesFor(t) {
    const g = [];
    if (t.numbers) g.push(["count", "🍎", "Count!", "Cuenta"]);
    if (t.letters) g.push(["letters", "🔤", "Letters", "Letras"]);
    if (t.qa) g.push(["qa", "❓", "Answer", "Responde"]);
    if (t.build) g.push(["build", "🧩", "Build it", "Arma la frase"]);
    if (t.verbs || t.simon) g.push(["simon", "🙆‍♀️", "Simon says", "Simón dice"]);
    g.push(["listen", "👂", "Listen", "Escucha y toca"]);
    g.push(["read", "📖", "Read", "Lee y elige"]);
    g.push(["memory", "🧠", "Memory", "Memoria"]);
    if (spellable(t).length >= 3) g.push(["spell", "🔡", "Spell", "Deletrea"]);
    if (hasRecognition || canRecord) g.push(["say", "🎤", "Say it", "Dilo y escúchate"]);
    return g;
  }
  const spellable = t => t.words.map(W).filter(w => /^[a-z]{2,7}$/i.test(w.en));

  function viewTopic(id) {
    const t = topicById(id); if (!t) return viewTopics();
    const all = songsFor(id);
    const buddyVids = all.filter(s => s.buddy);
    const songs = all.filter(s => !s.buddy);
    const searchQ = encodeURIComponent(`${t.en} song for kids`);
    app.innerHTML = `
      <section class="topic-hero" style="background:${t.color}">
        <div class="emo">${t.icon}</div>
        <div><p>Tema ${t.n}</p><h1>${t.en}</h1><p>${t.es} · ${t.words.length} palabras</p></div>
      </section>

      <h2 class="section-title">🃏 Words · Palabras</h2>
      <div class="btn-row"><a class="btn" href="#/tarjetas/${id}">Ver tarjetas 🃏</a>
        ${canRecord ? `<a class="btn btn-tv" href="#/tarjetas/${id}/grabar">🎙️ Repite y escucha tu voz</a>` : ""}
        <a class="btn btn-soft" href="#/juego/say/${id}">🎤 Say it!</a></div>

      <h2 class="section-title">🤖 Videos de Buddy</h2>
      ${buddyVids.length
        ? `<div class="grid big">${songCards(buddyVids)}</div>`
        : `<p class="sub">Buddy no tiene un video de este tema en la lista. Mira todos en <a href="#/buddy"><b>📺 Buddy TV</b></a> o usa las canciones de abajo 👇</p>`}

      <h2 class="section-title">🎮 Games · Juegos</h2>
      <div class="grid">
        ${gamesFor(t).map(g => `<a class="tile" href="#/juego/${g[0]}/${id}"><div class="emo">${g[1]}</div><div class="t">${g[2]}</div><div class="s">${g[3]}</div></a>`).join("")}
      </div>

      <h2 class="section-title">🎵 Songs · Canciones</h2>
      ${songs.length ? `
        <div class="btn-row"><button class="btn btn-tv" id="allTv">📺 Todas en el TV</button></div>
        <div class="grid big">${songCards(songs)}</div>` :
        `<p class="sub">Aún no hay canción para este tema.</p>
         <a class="btn btn-tv" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${searchQ}">🔎 Buscar en YouTube</a>`}
    `;
    const allBtn = $("#allTv"); if (allBtn) allBtn.onclick = () => sendListToTV(all.map(s => s.id));
  }

  function viewCards(id, mode) {
    const t = topicById(id); if (!t) return viewTopics();
    const isVerbs = !!t.verbs;
    let recMode = mode === "grabar" && canRecord;
    let busy = false;
    app.innerHTML = `
      <section class="topic-hero" style="background:${t.color}">
        <div class="emo">${t.icon}</div>
        <div><h1>${t.en}</h1><p id="cardsHint">${recMode ? "🎙️ Toca una tarjeta: Robi la dice, tú la repites y escuchas tu voz" : "Toca una tarjeta para escucharla 🔊"}</p></div>
      </section>
      <div class="btn-row">
        ${canRecord ? `<button class="btn btn-small ${recMode ? "mode-on" : "btn-soft"}" id="recMode">🎙️ Modo grabar mi voz</button>` : ""}
        <button class="btn btn-soft btn-small" id="toggleEs">🇪🇸 Ocultar español</button>
        <button class="btn btn-small" id="playAll">▶️ Escuchar todas</button>
        <a class="btn btn-ok btn-small" href="#/juego/listen/${id}">🎮 ¡A jugar!</a>
      </div>
      <div class="grid" id="cards">
        ${t.words.map((w, i) => `
          <button class="tile word-card" data-i="${i}">
            <div class="emo">${pic(w[2])}</div><div class="t">${esc(w[0].replace("{name}", state.name))}</div><div class="s">${esc(w[1])}</div>
          </button>`).join("")}
      </div>`;
    const cards = $("#cards");
    const sayCard = i => {
      const w = t.words[i];
      const el = cards.children[i];
      el.classList.remove("speaking"); void el.offsetWidth; el.classList.add("speaking");
      const extra = isVerbs ? `. ${VERBS[i][3]}` : (t.id === "alfabeto" ? `. ${w[0][0].toUpperCase()} is for ${w[0]}` : "");
      speak(w[0] + extra);
    };
    // Modo grabar: Robi dice la palabra → graba 3 s → reproduce la voz de la niña → Robi otra vez
    const recordCard = async i => {
      if (busy) return; busy = true;
      const w = t.words[i]; const el = cards.children[i];
      const hint = $("#cardsHint");
      try {
        hint.textContent = "👂 Escucha a Robi…";
        await speak(w[0]);
        hint.textContent = "🔴 ¡Ahora tú! Di: " + w[0];
        el.classList.add("rec"); tone([880], 0.08);
        const { url } = await Mic.record(2800);
        el.classList.remove("rec");
        hint.textContent = "🎧 ¡Escucha tu voz!";
        await Mic.play(url);
        hint.textContent = "🤖 Y así lo dice Robi…";
        await speak(w[0]);
        addStars(1); sfxOk();
        hint.textContent = "⭐ ¡Muy bien! Toca otra tarjeta";
      } catch (err) {
        el.classList.remove("rec");
        hint.textContent = "Permite el micrófono para grabar 🎙️ (necesita la app publicada con https)";
      }
      busy = false;
    };
    cards.addEventListener("click", e => { const b = e.target.closest(".word-card"); if (b) (recMode ? recordCard : sayCard)(+b.dataset.i); });
    const rm = $("#recMode");
    if (rm) rm.onclick = () => {
      recMode = !recMode; rm.classList.toggle("mode-on", recMode); rm.classList.toggle("btn-soft", !recMode);
      $("#cardsHint").textContent = recMode ? "🎙️ Toca una tarjeta: Robi la dice, tú la repites y escuchas tu voz" : "Toca una tarjeta para escucharla 🔊";
      if (!recMode) Mic.release();
    };
    $("#toggleEs").onclick = e => { app.classList.toggle("hide-es"); e.target.textContent = app.classList.contains("hide-es") ? "🇪🇸 Mostrar español" : "🇪🇸 Ocultar español"; };
    let playing = false;
    $("#playAll").onclick = async e => {
      if (playing) { playing = false; e.target.textContent = "▶️ Escuchar todas"; return; }
      playing = true; e.target.textContent = "⏸️ Parar";
      for (let i = 0; i < t.words.length && playing && location.hash.startsWith("#/tarjetas/"); i++) {
        sayCard(i); cards.children[i].scrollIntoView({ block: "center", behavior: "smooth" });
        await new Promise(r => setTimeout(r, 2200));
      }
      playing = false; if (e.target.isConnected) e.target.textContent = "▶️ Escuchar todas";
    };
  }

  function viewSongs(filter) {
    const topicsWithSongs = TOPICS.filter(t => songsFor(t.id).length);
    const list = filter === "buddy" ? SONGS.filter(s => s.buddy) : filter === "otras" ? SONGS.filter(s => !s.buddy) : filter ? songsFor(filter) : SONGS;
    app.innerHTML = `
      <h1 class="section-title">🎵 Songs · Canciones y videos</h1>
      <p class="sub">Toca una canción para verla aquí, o envíala al TV 📺</p>
      <div class="chips">
        <button class="chip ${!filter ? "on" : ""}" data-f="">Todas</button>
        <button class="chip ${filter === "buddy" ? "on" : ""}" data-f="buddy">🤖 Buddy</button>
        <button class="chip ${filter === "otras" ? "on" : ""}" data-f="otras">🎵 Canciones</button>
        ${topicsWithSongs.map(t => `<button class="chip ${filter === t.id ? "on" : ""}" data-f="${t.id}">${t.icon} ${t.es}</button>`).join("")}
      </div>
      <div class="btn-row"><button class="btn btn-tv" id="listTv">📺 Enviar ${filter ? "estas" : "toda la lista"} al TV (${list.length})</button></div>
      <div class="grid big">${songCards(list)}</div>`;
    app.querySelectorAll(".chip").forEach(c => c.onclick = () => viewSongs(c.dataset.f || ""));
    $("#listTv").onclick = () => sendListToTV(list.map(s => s.id));
  }

  /* Buddy TV: reproductor grande con TODOS los videos del canal + videos por tema */
  function viewBuddy(filter) {
    const vids = SONGS.filter(s => s.buddy);
    const topicsWith = TOPICS.filter(t => vids.some(v => v.topics.includes(t.id)));
    const list = filter ? vids.filter(v => v.topics.includes(filter)) : vids;
    const embedAll = `https://www.youtube-nocookie.com/embed/videoseries?list=${BUDDY.uploads}&rel=0&playsinline=1&modestbranding=1`;
    const embedOne = id => `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&modestbranding=1&autoplay=1`;
    let current = null; // null = lista completa del canal
    app.innerHTML = `
      <section class="buddy-hero">
        <h1>📺 Buddy TV</h1>
        <div class="tv-screen" id="tvScreen"></div>
        <div class="now-playing">
          <div class="np-title" id="npTitle">⭐ Todos los videos de Buddy (lista del canal)</div>
          <button class="btn btn-tv btn-small" id="npTv">📺 Ver en el TV</button>
          <button class="btn btn-soft btn-small" id="npAll">🔁 Todos los videos</button>
        </div>
      </section>
      ${robiSay("Pick a video!", "Elige un video de Buddy por tema 👇")}
      <div class="chips">
        <button class="chip ${!filter ? "on" : ""}" data-f="">Todos</button>
        ${topicsWith.map(t => `<button class="chip ${filter === t.id ? "on" : ""}" data-f="${t.id}">${t.icon} ${t.es}</button>`).join("")}
      </div>
      <div class="grid big" id="buddyGrid">${songCards(list, "data-buddy")}</div>
      <p class="sub" style="margin-top:14px">¿Falta algún video? La lista “Todos los videos” trae siempre lo nuevo del canal <a href="${BUDDY.channel}" target="_blank" rel="noopener"><b>@buddy_es</b></a>.</p>`;
    const screen = $("#tvScreen");
    const load = src => { screen.innerHTML = `<iframe src="${src}" title="Buddy TV" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; };
    const playAll = () => { current = null; load(embedAll); $("#npTitle").textContent = "⭐ Todos los videos de Buddy (lista del canal)"; app.querySelectorAll(".song-card").forEach(c => c.classList.remove("playing")); };
    playAll();
    $("#npAll").onclick = playAll;
    $("#npTv").onclick = () => {
      if (current) sendToTV(current);
      else { window.open(`https://www.youtube.com/playlist?list=${BUDDY.uploads}`, "_blank", "noopener"); toast("Toca ▶ y luego 📡 Transmitir en YouTube"); }
    };
    $("#buddyGrid").addEventListener("click", e => {
      const c = e.target.closest("[data-buddy]"); if (!c) return;
      const v = vids.find(x => x.id === c.dataset.buddy);
      current = v.id; load(embedOne(v.id)); $("#npTitle").textContent = "🤖 " + v.t;
      app.querySelectorAll(".song-card").forEach(x => x.classList.toggle("playing", x === c));
      state.plays[v.id] = (state.plays[v.id] || 0) + 1; save();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    app.querySelectorAll(".chip").forEach(ch => ch.onclick = () => { location.hash = ch.dataset.f ? `#/buddy/${ch.dataset.f}` : "#/buddy"; });
  }

  function viewGames() {
    const all = [
      ["listen", "👂", "Listen", "Escucha y toca"], ["read", "📖", "Read", "Lee y elige"], ["memory", "🧠", "Memory", "Memoria"],
      ["spell", "🔡", "Spell", "Deletrea"], ["count", "🍎", "Count!", "Cuenta (números)"], ["letters", "🔤", "Letters", "Letras ABC"],
      ["simon", "🙆‍♀️", "Simon says", "Simón dice (verbos)"], ["build", "🧩", "Build it", "Arma la frase"], ["qa", "❓", "Answer", "Responde"],
    ];
    if (hasRecognition || canRecord) all.push(["say", "🎤", "Say it", "Dilo y escucha tu voz"]);
    const defTopic = { count: "numeros", letters: "alfabeto", simon: "verbos", build: "escritura", qa: "preguntas" };
    app.innerHTML = `
      <h1 class="section-title">🎮 Games · Juegos</h1>
      <p class="sub">Elige un juego (usa palabras de todos los temas) o entra a un tema para jugar solo con sus palabras.</p>
      <div class="grid">${all.map(g => `<a class="tile" href="#/juego/${g[0]}/${defTopic[g[0]] || "mix"}"><div class="emo">${g[1]}</div><div class="t">${g[2]}</div><div class="s">${g[3]}</div></a>`).join("")}</div>
      <h2 class="section-title">🌐 Más juegos gratis en internet</h2>
      <div class="panel ext">${EXTERNAL.map(x => `<a href="${x.url}" target="_blank" rel="noopener"><b>${esc(x.name)}</b><br><small>${esc(x.desc)}</small></a>`).join("")}</div>`;
  }

  function viewVerbs() {
    const groups = [];
    for (let i = 0; i < VERBS.length; i += 5) groups.push(VERBS.slice(i, i + 5));
    app.innerHTML = `
      <section class="topic-hero" style="background:#43A047">
        <div class="emo">🏃‍♀️</div>
        <div><h1>Verbs</h1><p>50 verbos en grupos de 5 · toca para escuchar y ¡haz el movimiento!</p></div>
      </section>
      ${groups.map((g, gi) => `
        <div class="verb-group">
          <h3>Grupo ${gi + 1} ${g.map(v => v[2]).join("")}
            <a class="btn btn-ok btn-small" href="#/juego/simon/verbos-${gi}">🙆‍♀️ Simón dice</a>
            <a class="btn btn-small" href="#/juego/listen/verbos-${gi}">👂 Escucha</a>
          </h3>
          ${g.map((v, vi) => `
            <button class="verb-row" data-v="${gi * 5 + vi}">
              <span class="e">${v[2]}</span><span class="v">${esc(v[0])}</span><span class="x">${esc(v[1])}</span><span class="ex">${esc(v[3])}</span>
            </button>`).join("")}
        </div>`).join("")}`;
    app.addEventListener("click", e => {
      const b = e.target.closest(".verb-row"); if (!b) return;
      const v = VERBS[+b.dataset.v]; speak(`${v[0]}. ${v[3]}`);
    });
  }

  function viewPlan() {
    const cur = currentWeek();
    let html = `<h1 class="section-title">🗓️ Plan de 12 semanas</h1>
      <p class="sub">20–25 minutos al día, 5 días por semana. Toca el día cuando lo terminen ✅</p>
      <div class="day-plan"><b>Rutina de cada semana:</b><ul>${DAY_PLAN.map(d => `<li><b>${d.d}:</b> ${esc(d.what)}</li>`).join("")}</ul></div>`;
    let lastCycle = 0;
    WEEKS.forEach(w => {
      if (w.cycle !== lastCycle) { lastCycle = w.cycle; html += `<div class="cycle-title">Ciclo ${w.cycle}: ${CYCLES[w.cycle]}</div>`; }
      html += `
        <div class="week ${cur.w.n === w.n ? "current" : ""}" id="w${w.n}">
          <div class="week-head"><div class="week-num">${w.n}</div><div><h3>${esc(w.title)}</h3><p>🎯 ${esc(w.goal)}</p></div></div>
          <div class="days">${[0, 1, 2, 3, 4].map(d => `<button class="day ${state.days[`${w.n}-${d}`] ? "done" : ""}" data-k="${w.n}-${d}">${state.days[`${w.n}-${d}`] ? "✅" : "Día"} ${d + 1}</button>`).join("")}</div>
          <div class="week-topics">${w.topics.map(id => { const t = topicById(id); return `<a class="btn btn-soft btn-small" href="#/tema/${id}">${t.icon} ${t.es}</a>`; }).join("")}
            ${w.verbGroups ? `<a class="btn btn-soft btn-small" href="#/verbos">🏃‍♀️ Grupos ${w.verbGroups[0] + 1}–${w.verbGroups[4] + 1}</a>` : ""}
          </div>
        </div>`;
    });
    html += `<div class="panel"><h3>🏁 Al terminar</h3>Pequeña evaluación lúdica: imágenes (Escucha y toca), preguntas orales (Responde), deletreo (Deletrea) y frases cortas (Arma la frase).</div>`;
    app.innerHTML = html;
    app.querySelectorAll(".day").forEach(b => b.onclick = () => {
      const k = b.dataset.k;
      if (state.days[k]) { delete state.days[k]; } else { state.days[k] = Date.now(); addStars(5); sfxWin(); confetti(); toast("¡Día completado! +5 ⭐"); }
      save(); viewPlan();
    });
    const curEl = $(`#w${cur.w.n}`); if (curEl) setTimeout(() => curEl.scrollIntoView({ block: "center", behavior: "smooth" }), 100);
  }

  function viewStickers() {
    const unlocked = Math.min(Math.floor(state.stars / 10), STICKERS.length);
    const next = 10 - (state.stars % 10);
    app.innerHTML = `
      <div class="finish" style="padding-top:6px"><div class="trophy">🏆</div><h2>${state.stars} ⭐</h2>
      <p>${unlocked < STICKERS.length ? `¡Te faltan ${next} estrellas para el próximo sticker!` : "¡Tienes todos los stickers! 🎉"}</p></div>
      <div class="sticker-grid">${STICKERS.map((s, i) => `<div class="sticker ${i < unlocked ? "" : "locked"}">${i < unlocked ? s : "❔"}</div>`).join("")}</div>`;
  }

  function viewParents() {
    if (!sessionStorage.getItem("mpz-gate")) {
      const a = 3 + Math.floor(Math.random() * 7), b = 4 + Math.floor(Math.random() * 6);
      app.innerHTML = `<div class="gate"><h2>Solo para papás 👨‍👩‍👧</h2><p class="sub">Resuelve para entrar</p><div class="q">${a} × ${b} = ?</div>
        <input id="gateIn" type="number" inputmode="numeric" autocomplete="off"><div class="btn-row" style="justify-content:center"><button class="btn" id="gateBtn">Entrar</button></div></div>`;
      const go = () => { if (+$("#gateIn").value === a * b) { sessionStorage.setItem("mpz-gate", "1"); viewParents(); } else { sfxNo(); $("#gateIn").value = ""; } };
      $("#gateBtn").onclick = go; $("#gateIn").onkeydown = e => { if (e.key === "Enter") go(); };
      return;
    }
    const doneDays = Object.keys(state.days).length;
    const top = Object.entries(state.plays).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([id, n]) => { const s = SONGS.find(z => z.id === id); return s ? `${esc(s.t)} (${n})` : ""; }).filter(Boolean).join(", ") || "—";
    app.innerHTML = `
      <h1 class="section-title">👨‍👩‍👧 Para papás</h1>
      <div class="panel"><h3>📊 Progreso</h3>
        ⭐ Estrellas: <b>${state.stars}</b> · ✅ Días completados: <b>${doneDays}/60</b> · Semana actual: <b>${currentWeek().w.n}</b><br>
        🎵 Canciones más vistas: ${top}</div>

      <div class="panel"><h3>📺 Cómo enviar canciones al Smart TV</h3>
        <ol>
          <li>Tablet y TV en la <b>misma red Wi-Fi</b>, con la app <b>YouTube</b> instalada en ambos.</li>
          <li>En la app toca <b>📺 Ver en el TV</b> (o “Enviar toda la lista al TV”). Se abre la app de YouTube en la tablet.</li>
          <li>Toca el ícono <b>Transmitir</b> (rectángulo con ondas, arriba) y elige el TV. ¡Listo!</li>
          <li>Si el TV no aparece: en el TV abre YouTube → Configuración → <b>Vincular con código de TV</b>; en la tablet: YouTube → tu foto → Configuración → <b>Ver en TV</b> → ingresa el código.</li>
        </ol>
        <p class="hint">Consejo: inicia sesión en YouTube con la cuenta de un adulto y activa “Modo restringido”. YouTube Kids no permite videos embebidos, por eso se usa YouTube normal.</p>
        <div class="btn-row"><button class="btn btn-tv btn-small" id="allSongsTv">📺 Probar: toda la lista al TV</button></div>
      </div>

      <div class="panel"><h3>🎤 Say it (grabar y evaluar)</h3>
        <label class="toggle"><input type="radio" name="say" value="auto" ${state.sayMode !== "record" ? "checked" : ""}> Evaluar con el micrófono + escuchar su voz (recomendado)</label>
        <label class="toggle"><input type="radio" name="say" value="record" ${state.sayMode === "record" ? "checked" : ""}> Solo grabar y escuchar su voz (si en la tablet la evaluación falla o no se oye la grabación)</label>
        <p class="hint">La grabación se queda solo en la tablet: no se guarda ni se envía a ningún lado. El navegador pedirá permiso del micrófono la primera vez.</p></div>

      <div class="panel"><h3>✏️ Nombre</h3>
        <input id="nameIn" value="${esc(state.name)}" maxlength="20">
        <div class="btn-row"><button class="btn btn-small" id="saveName">Guardar</button></div></div>

      <div class="panel"><h3>💡 Consejos</h3><ul>
        <li>Mejor 20 minutos diarios que una sesión larga.</li>
        <li>Verbos de 5 en 5, siempre con movimiento (Simón dice).</li>
        <li>Instala la app en la tablet: menú del navegador ⋮ → <b>Agregar a pantalla de inicio</b>.</li>
        <li>Para agregar canciones: edita <code>js/data.js</code> → lista <code>SONGS</code>.</li></ul></div>

      <div class="panel ext"><h3>🌐 Recursos gratis</h3>${EXTERNAL.map(x => `<a href="${x.url}" target="_blank" rel="noopener"><b>${esc(x.name)}</b><br><small>${esc(x.desc)}</small></a>`).join("")}</div>

      <div class="panel"><h3>♻️ Reiniciar</h3><p class="sub">Borra estrellas, días y estadísticas de este dispositivo.</p>
        <button class="btn btn-small" style="background:var(--bad)" id="resetBtn">Reiniciar progreso</button></div>`;
    $("#allSongsTv").onclick = () => sendListToTV(SONGS.filter(s => !s.long).map(s => s.id));
    app.querySelectorAll('input[name="say"]').forEach(r => r.onchange = () => { state.sayMode = r.value; save(); toast("Guardado ✅"); });
    $("#saveName").onclick = () => { const v = $("#nameIn").value.trim(); if (v) { state.name = v; save(); refreshHeader(); toast("Nombre guardado ✅"); } };
    $("#resetBtn").onclick = () => { if (confirm("¿Seguro? Se borrará todo el progreso.")) { state = Object.assign({}, defaults, { name: state.name }); save(); refreshHeader(); viewParents(); } };
  }

  /* =========================================================
     JUEGOS
     ========================================================= */
  const hasRecognition = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  const ROUNDS = 8;

  function poolFor(topicId) {
    if (topicId === "mix") return TOPICS.filter(t => !["tiempo", "numeros", "preguntas"].includes(t.id)).flatMap(t => t.words.map(W));
    const m = /^verbos-(\d)$/.exec(topicId);
    if (m) return VERBS.slice(+m[1] * 5, +m[1] * 5 + 5).map(v => ({ en: v[0], es: v[1], d: v[2] }));
    const t = topicById(topicId); return t ? t.words.map(W) : [];
  }
  function uniqByPic(list) { const seen = new Set(); return list.filter(w => !seen.has(w.d) && seen.add(w.d)); }

  function gameShell(title, topicId) {
    const t = topicById(topicId);
    app.innerHTML = `<div class="game">
      <div class="prompt" style="font-size:22px;justify-content:space-between">
        <span>${title}</span><span style="color:var(--muted);font-size:18px">${t ? t.icon + " " + t.en : topicId.startsWith("verbos-") ? "🏃‍♀️ Verbs" : "🌈 Mix"}</span></div>
      <div class="progress"><i id="prog" style="width:0%"></i></div>
      <div id="stage"></div></div>`;
    return $("#stage");
  }
  const setProg = (i, n) => { const p = $("#prog"); if (p) p.style.width = (i / n * 100) + "%"; };

  function finish(stage, gotStars, again) {
    sfxWin(); confetti(); addStars(3);
    speak(pick(["Great job!", "You are a star!", "Amazing work!"]));
    stage.innerHTML = `<div class="finish"><div class="trophy">🏆</div><h2>${pick(["Great job!", "You did it!", "Super star!"])}</h2>
      <p>Ganaste ${gotStars + 3} ⭐</p>
      <div class="btn-row" style="justify-content:center">
        <button class="btn btn-ok" id="again">🔁 Otra vez</button>
        <button class="btn btn-soft" onclick="history.back()">⬅️ Volver</button></div></div>`;
    $("#again").onclick = again; setProg(1, 1);
  }

  /* Ronda genérica de opción múltiple */
  function choiceGame({ title, topicId, makeRound, again }) {
    const stage = gameShell(title, topicId);
    let i = 0, stars = 0;
    const next = () => {
      if (i >= ROUNDS) return finish(stage, stars, again);
      setProg(i, ROUNDS);
      const r = makeRound(i);
      let tries = 0;
      stage.innerHTML = `${r.head}<div class="options ${r.opts.length === 4 ? "four" : ""}">${r.opts.map((o, k) => `<button class="opt ${r.wordOpts ? "word" : ""}" data-k="${k}">${r.wordOpts ? esc(o.label) : pic(o.label)}</button>`).join("")}</div><div class="feedback" id="fb"></div>`;
      if (r.onShow) r.onShow(stage);
      stage.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        const o = r.opts[+b.dataset.k];
        if (o.ok) {
          b.classList.add("good"); sfxOk(); if (tries === 0) { stars++; addStars(1); }
          $("#fb").className = "feedback ok"; $("#fb").textContent = pick(PRAISE) + " ⭐";
          speak(r.sayOnOk || pick(PRAISE));
          stage.querySelectorAll(".opt").forEach(x => x.disabled = true);
          i++; setTimeout(next, 1400);
        } else {
          tries++; b.classList.add("bad"); sfxNo(); setTimeout(() => b.classList.remove("bad"), 450);
          $("#fb").className = "feedback no"; $("#fb").textContent = pick(TRY);
          if (r.sayOnBad) r.sayOnBad(o);
        }
      });
    };
    next();
  }

  function gameListen(topicId) {
    const pool = uniqByPic(poolFor(topicId));
    const order = shuffle(pool);
    choiceGame({
      title: "👂 Listen and touch", topicId, again: () => gameListen(topicId),
      makeRound: i => {
        const target = order[i % order.length];
        const others = shuffle(pool.filter(w => w.d !== target.d)).slice(0, Math.min(3, pool.length - 1));
        const opts = shuffle([target, ...others]).map(w => ({ label: w.d, ok: w === target, w }));
        return {
          head: `<div class="prompt"><button class="speaker pulse" id="spk">🔊</button><span>Touch… <b style="color:var(--primary)">?</b><span class="es">Escucha y toca el dibujo correcto</span></span></div>`,
          opts, sayOnOk: `${target.en}! ${pick(PRAISE)}`,
          sayOnBad: o => speak(`That is ${o.w.en}. Find ${target.en}`),
          onShow: () => { $("#spk").onclick = () => speak(target.en); setTimeout(() => speak(target.en), 350); },
        };
      },
    });
  }

  function gameRead(topicId) {
    const pool = uniqByPic(poolFor(topicId));
    const order = shuffle(pool);
    choiceGame({
      title: "📖 Read and choose", topicId, again: () => gameRead(topicId),
      makeRound: i => {
        const target = order[i % order.length];
        const others = shuffle(pool.filter(w => w.d !== target.d)).slice(0, 3);
        return {
          head: `<div class="big-word">${esc(target.en.replace("{name}", state.name))}</div><p class="sub">Lee la palabra y toca el dibujo · <button class="btn btn-soft btn-small" id="hint">🔊 Ayuda</button></p>`,
          opts: shuffle([target, ...others]).map(w => ({ label: w.d, ok: w === target, w })),
          sayOnOk: `${target.en}!`,
          onShow: () => { $("#hint").onclick = () => speak(target.en); },
        };
      },
    });
  }

  function gameCount() {
    const fruits = ["🍎", "🍌", "🍓", "🐟", "⭐", "🎈", "🐥", "🍪"];
    const numWords = topicById("numeros").words.slice(0, 20);
    choiceGame({
      title: "🍎 Count!", topicId: "numeros", again: gameCount,
      makeRound: i => {
        const max = i < 4 ? 10 : 20;
        const n = 1 + Math.floor(Math.random() * max);
        const f = pick(fruits);
        const set = new Set([n]); while (set.size < 4) { const x = Math.max(1, Math.min(20, n + Math.floor(Math.random() * 7) - 3)); set.add(x); }
        return {
          head: `<div class="prompt">How many? <span class="es">¿Cuántos hay? Cuenta en inglés</span></div>
                 <div style="font-size:${n > 12 ? 34 : 46}px;line-height:1.25;margin:6px auto 16px;max-width:620px">${f.repeat(n)}</div>`,
          opts: shuffle([...set]).map(x => ({ label: String(x), ok: x === n })),
          sayOnOk: `${numWords[n - 1][0]}! ${pick(PRAISE)}`,
          onShow: () => speak("How many?"),
        };
      },
    });
  }

  function gameLetters(topicId) {
    const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const pool = topicById("alfabeto").words;
    choiceGame({
      title: "🔤 Letters", topicId: topicId || "alfabeto", again: () => gameLetters(topicId),
      makeRound: () => {
        const L = pick(ABC);
        const ex = pool.find(w => w[0][0].toUpperCase() === L);
        const opts = shuffle([L, ...shuffle(ABC.filter(x => x !== L)).slice(0, 3)]).map(x => ({ label: x + x.toLowerCase(), ok: x === L }));
        return {
          head: `<div class="prompt"><button class="speaker pulse" id="spk">🔊</button><span>Find the letter<span class="es">Escucha la letra y tócala</span></span></div>`,
          opts, wordOpts: true,
          sayOnOk: ex ? `${L}. ${L} is for ${ex[0]}` : L,
          onShow: () => { const say = () => speak(L, { rate: 0.7 }); $("#spk").onclick = say; setTimeout(say, 300); },
        };
      },
    });
  }

  function gameQA() {
    const qs = shuffle(QA);
    choiceGame({
      title: "❓ Answer", topicId: "preguntas", again: gameQA,
      makeRound: i => {
        const q = qs[i % qs.length];
        return {
          head: `<div class="prompt"><button class="speaker" id="spk">🔊</button><span>${esc(q.q)}<span class="es">${esc(q.es)}</span></span></div>`,
          opts: shuffle(q.opts).map(o => ({ label: o, ok: o === q.a })),
          onShow: () => { $("#spk").onclick = () => speak(q.q); setTimeout(() => speak(q.q), 300); },
        };
      },
    });
  }

  function gameMemory(topicId) {
    const stage = gameShell("🧠 Memory", topicId);
    const words = shuffle(uniqByPic(poolFor(topicId))).slice(0, 6);
    const cards = shuffle(words.flatMap((w, k) => [{ k, face: pic(w.d), w, isWord: false }, { k, face: esc(w.en.replace("{name}", state.name)), w, isWord: true }]));
    stage.innerHTML = `<p class="sub">Encuentra la pareja: dibujo + palabra 🔍</p><div class="mem-grid">${cards.map((c, i) => `<button class="mem" data-i="${i}"><div class="in"><div class="f">❓</div><div class="b ${c.isWord ? "w" : ""}">${c.face}</div></div></button>`).join("")}</div>`;
    let open = [], found = 0, lock = false, moves = 0;
    stage.querySelectorAll(".mem").forEach(b => b.onclick = () => {
      if (lock || b.classList.contains("flip") || b.classList.contains("done")) return;
      const c = cards[+b.dataset.i]; b.classList.add("flip"); speak(c.w.en); open.push([b, c]);
      if (open.length === 2) {
        moves++; lock = true;
        const [[b1, c1], [b2, c2]] = open;
        if (c1.k === c2.k) {
          setTimeout(() => { b1.classList.add("done"); b2.classList.add("done"); sfxOk(); addStars(1); found++; setProg(found, words.length); open = []; lock = false;
            if (found === words.length) setTimeout(() => finish(stage, words.length, () => gameMemory(topicId)), 700); }, 500);
        } else {
          setTimeout(() => { b1.classList.remove("flip"); b2.classList.remove("flip"); open = []; lock = false; }, 1100);
        }
      }
    });
  }

  function gameSpell(topicId) {
    const t = topicById(topicId);
    let pool = t ? spellable(t) : poolFor(topicId).filter(w => /^[a-z]{2,7}$/i.test(w.en));
    if (pool.length < 3) pool = poolFor("lectura");
    const order = shuffle(pool);
    const stage = gameShell("🔡 Spell it", topicId);
    let i = 0, stars = 0; const N = Math.min(6, order.length);
    const next = () => {
      if (i >= N) return finish(stage, stars, () => gameSpell(topicId));
      setProg(i, N);
      const w = order[i]; const letters = w.en.toLowerCase().split("");
      const extras = shuffle("abcdefghijklmnopqrstuvwxyz".split("").filter(c => !letters.includes(c))).slice(0, letters.length > 4 ? 1 : 2);
      const tiles = shuffle([...letters, ...extras]);
      let pos = 0, errors = 0;
      stage.innerHTML = `<div class="big-pic">${pic(w.d)}</div>
        <div class="prompt"><button class="speaker" id="spk">🔊</button><span>Spell it!<span class="es">${esc(w.es)} · toca las letras en orden</span></span></div>
        <div class="slots">${letters.map(() => `<div class="slot"></div>`).join("")}</div>
        <div class="tiles">${tiles.map((c, k) => `<button class="ltile" data-k="${k}">${c}</button>`).join("")}</div><div class="feedback" id="fb"></div>`;
      const say = () => speak(w.en); $("#spk").onclick = say; setTimeout(say, 300);
      const slots = stage.querySelectorAll(".slot");
      stage.querySelectorAll(".ltile").forEach(b => b.onclick = () => {
        const c = tiles[+b.dataset.k];
        if (c === letters[pos]) {
          slots[pos].textContent = c; slots[pos].classList.add("filled"); b.classList.add("used"); pos++;
          speak(c.toUpperCase(), { rate: 0.9 }); tone([700], 0.08);
          if (pos === letters.length) {
            if (!errors) { stars++; addStars(1); }
            $("#fb").className = "feedback ok"; $("#fb").textContent = `${w.en.toUpperCase()} — ${pick(PRAISE)}`;
            setTimeout(() => speak(`${letters.join(", ")}. ${w.en}!`, { rate: 0.8 }), 400);
            i++; setTimeout(next, 2600);
          }
        } else { errors++; b.classList.add("bad"); sfxNo(); setTimeout(() => b.classList.remove("bad"), 450); }
      });
    };
    next();
  }

  function gameBuild() {
    const order = shuffle(SENTENCES);
    const stage = gameShell("🧩 Build the sentence", "escritura");
    let i = 0, stars = 0; const N = 6;
    const next = () => {
      if (i >= N) return finish(stage, stars, gameBuild);
      setProg(i, N);
      const s = order[i]; const words = s.w.map(x => x.replace("{name}", state.name));
      const tiles = shuffle(words.map((w, k) => ({ w, k })));
      let pos = 0, errors = 0;
      stage.innerHTML = `<div class="big-pic" style="font-size:90px">${s.e}</div>
        <div class="prompt"><button class="speaker" id="spk">🔊</button><span>Build it!<span class="es">${esc(s.es.replace("{name}", state.name))}</span></span></div>
        <div class="slots">${words.map(() => `<div class="slot wordslot"></div>`).join("")}</div>
        <div class="tiles">${tiles.map((x, k) => `<button class="ltile word" data-k="${k}">${esc(x.w)}</button>`).join("")}</div><div class="feedback" id="fb"></div>`;
      const sentence = words.join(" ") + ".";
      const say = () => speak(sentence); $("#spk").onclick = say; setTimeout(say, 300);
      const slots = stage.querySelectorAll(".slot");
      stage.querySelectorAll(".ltile").forEach(b => b.onclick = () => {
        const x = tiles[+b.dataset.k];
        if (x.w === words[pos]) {
          slots[pos].textContent = x.w; slots[pos].classList.add("filled"); b.classList.add("used"); pos++; speak(x.w); tone([700], 0.08);
          if (pos === words.length) {
            if (!errors) { stars++; addStars(1); }
            $("#fb").className = "feedback ok"; $("#fb").textContent = pick(PRAISE) + " ⭐";
            setTimeout(() => speak(sentence), 500); i++; setTimeout(next, 2600);
          }
        } else { errors++; b.classList.add("bad"); sfxNo(); setTimeout(() => b.classList.remove("bad"), 450); }
      });
    };
    next();
  }

  function gameSimon(topicId) {
    const pool = shuffle(poolFor(topicId)).slice(0, 6);
    const stage = gameShell("🙆‍♀️ Simon says", topicId);
    let i = 0;
    const next = () => {
      if (i >= pool.length) return finish(stage, pool.length, () => gameSimon(topicId));
      setProg(i, pool.length);
      const w = pool[i];
      const isInstr = /\s/.test(w.en) || /^[A-Z]/.test(w.en);
      const phrase = isInstr ? `Simon says: ${w.en}!` : `Simon says: ${w.en}! ${w.en}, ${w.en}, ${w.en}!`;
      stage.innerHTML = `<div class="simon-pic">${pic(w.d)}</div><div class="big-word">${esc(w.en)}</div><p class="sub">${esc(w.es)} · ¡Haz el movimiento! 🕺</p>
        <div class="timer run"><i></i></div>
        <div class="btn-row" style="justify-content:center"><button class="btn btn-soft" id="rep">🔊 Otra vez</button><button class="btn btn-ok" id="did">✅ ¡Lo hice!</button></div>`;
      speak(phrase);
      $("#rep").onclick = () => speak(phrase);
      $("#did").onclick = () => { sfxOk(); addStars(1); confetti(["⭐", w.d.length < 5 ? w.d : "🎉"]); i++; setTimeout(next, 700); };
    };
    next();
  }

  /* 🎤 Say it: Robi dice la palabra → la niña habla (se graba y, si se puede, se evalúa)
     → SIEMPRE escucha su propia voz antes de pasar a la siguiente */
  function gameSay(topicId) {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const useEval = !!Rec && state.sayMode !== "record";
    const pool = shuffle(uniqByPic(poolFor(topicId))).slice(0, 6);
    const stage = gameShell("🎤 Say it!", topicId);
    let i = 0, stars = 0;
    const norm = s => s.toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();
    const next = () => {
      if (i >= pool.length) { Mic.release(); return finish(stage, stars, () => gameSay(topicId)); }
      setProg(i, pool.length);
      const w = pool[i]; const target = norm(w.en);
      let tries = 0, lastUrl = null;
      stage.innerHTML = `
        ${robiSay(`Say: “${esc(w.en)}”`, `${esc(w.es)} · escucha, toca el micrófono y dilo`)}
        <div class="big-pic">${pic(w.d)}</div>
        <div class="big-word">${esc(w.en)}</div>
        <div class="voice-row">
          <button class="btn btn-soft" id="hear">🔊 Robi</button>
          <button class="btn rec-btn" id="mic">🎤 ¡Dilo!</button>
          <button class="btn btn-yellow" id="mine" hidden>🗣️ Mi voz</button>
        </div>
        <div class="meter" id="meter" hidden><i></i></div>
        <div class="feedback" id="fb"></div>
        <div class="voice-row" id="after"></div>`;
      const fb = (t, cls = "") => { const f = $("#fb"); if (f) { f.className = "feedback " + cls; f.textContent = t; } };
      const meter = $("#meter"), bar = meter.firstElementChild;
      const mic = $("#mic"), mine = $("#mine"), after = $("#after");
      $("#hear").onclick = () => speak(w.en);
      mine.onclick = () => Mic.play(lastUrl);
      setTimeout(() => speak(`Say: ${w.en}`), 300);

      const goNext = () => { i++; next(); };
      const showAfter = (ok) => {
        after.innerHTML = ok
          ? `<button class="btn btn-ok" id="nx">➡️ Siguiente</button>`
          : `<button class="btn btn-soft" id="again">🔁 Otra vez</button><button class="btn btn-ok" id="selfok">⭐ ¡Lo dije bien!</button><button class="btn btn-soft btn-small" id="skip">Saltar ⏭️</button>`;
        const nx = $("#nx"); if (nx) nx.onclick = goNext;
        const ag = $("#again"); if (ag) ag.onclick = () => { after.innerHTML = ""; fb(""); mic.click(); };
        const so = $("#selfok"); if (so) so.onclick = () => { sfxOk(); if (!tries || tries < 3) { stars++; addStars(1); } confetti(["⭐", "🎤"]); goNext(); };
        const sk = $("#skip"); if (sk) sk.onclick = goNext;
      };

      mic.onclick = async () => {
        if (mic.classList.contains("recording")) { Mic.stop(); return; }
        after.innerHTML = ""; tries++;
        let heard = null, recErr = false, rec = null;
        await speak(w.en); // modelo justo antes de hablar
        mic.classList.add("recording"); mic.textContent = "⏹️ Parar"; meter.hidden = false;
        fb("🔴 ¡Habla ahora!"); tone([880], 0.08);
        if (useEval) {
          try {
            rec = new Rec(); rec.lang = "en-US"; rec.maxAlternatives = 5; rec.interimResults = false;
            rec.onresult = ev => { heard = Array.from(ev.results[0]).map(a => norm(a.transcript)); };
            rec.onerror = () => { recErr = true; };
            rec.start();
          } catch (e) { recErr = true; }
        }
        let result = { url: null, peak: 0 };
        if (canRecord) {
          try { result = await Mic.record(3000, l => { bar.style.width = Math.round(l * 100) + "%"; }); }
          catch (e) { fb("Permite el micrófono 🎙️ (la app debe estar publicada con https)", "no"); }
        } else { await new Promise(r => setTimeout(r, 3000)); }
        try { if (rec) rec.stop(); } catch (e) { /* ya terminó */ }
        mic.classList.remove("recording"); mic.textContent = "🎤 ¡Dilo!"; meter.hidden = true;
        await new Promise(r => setTimeout(r, 700)); // espera el resultado del reconocimiento

        // 1) Siempre: escuchar su voz
        if (result.url && result.peak > 0.04) {
          lastUrl = result.url; mine.hidden = false;
          fb("🎧 ¡Escucha tu voz!");
          await Mic.play(result.url);
          fb("🤖 Robi lo dice así…"); await speak(w.en);
        } else if (canRecord && result.url) {
          fb("No escuché tu voz grabada 🤔 Acércate a la tablet");
        }

        // 2) Evaluar (si el reconocimiento funcionó)
        if (useEval && heard && !recErr) {
          const ok = heard.some(a => a === target || a.includes(target) || (target.includes(a) && a.length > 2));
          if (ok) {
            sfxOk(); if (tries === 1) { stars++; addStars(1); } else addStars(1);
            fb(`${pick(PRAISE)} ⭐`, "ok"); speak(pick(PRAISE)); confetti(["⭐", "🎉"]);
            showAfter(true);
          } else {
            sfxNo(); fb(`Escuché “${heard[0] || "…"}”. ¡Inténtalo otra vez!`, "no");
            showAfter(false);
          }
        } else {
          // Sin evaluación automática: ella compara su voz con la de Robi
          fb("¿Sonó como Robi? 🤖", "");
          showAfter(false);
        }
      };
    };
    next();
  }

  function viewGame(type, topicId) {
    if (window.speechSynthesis) speechSynthesis.cancel();
    switch (type) {
      case "listen": return gameListen(topicId);
      case "read": return gameRead(topicId);
      case "memory": return gameMemory(topicId);
      case "spell": return gameSpell(topicId);
      case "count": return gameCount();
      case "letters": return gameLetters(topicId);
      case "qa": return gameQA();
      case "build": return gameBuild();
      case "simon": return gameSimon(topicId === "mix" ? "verbos" : topicId);
      case "say": return (hasRecognition || canRecord) ? gameSay(topicId) : gameListen(topicId);
      default: return viewHome();
    }
  }

  /* =========================================================
     ROUTER
     ========================================================= */
  function route() {
    closeSong(); Mic.release();
    if (window.speechSynthesis) speechSynthesis.cancel();
    app.className = "";
    const parts = (location.hash.replace(/^#\/?/, "") || "").split("/");
    const [r, a, b] = parts;
    $("#backBtn").hidden = !r;
    // Reemplaza el contenedor para limpiar listeners de vistas anteriores
    const fresh = app.cloneNode(false); app.replaceWith(fresh); app = fresh;
    switch (r) {
      case "": case undefined: viewHome(); break;
      case "temas": viewTopics(); break;
      case "tema": viewTopic(a); break;
      case "tarjetas": viewCards(a, b); break;
      case "buddy": viewBuddy(a || ""); break;
      case "canciones": viewSongs(a || ""); break;
      case "juegos": viewGames(); break;
      case "juego": viewGame(a, b || "mix"); break;
      case "verbos": viewVerbs(); break;
      case "plan": viewPlan(); break;
      case "stickers": viewStickers(); break;
      case "papas": viewParents(); break;
      default: viewHome();
    }
    window.scrollTo(0, 0);
  }
  document.addEventListener("click", e => {
    const s = e.target.closest("[data-song]");
    if (s) { e.preventDefault(); openSong(s.dataset.song); }
  });
  $("#backBtn").onclick = () => (history.length > 1 ? history.back() : (location.hash = "#/"));
  window.addEventListener("hashchange", route);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeSong(); });

  if (location.protocol === "file:") $("#fileBanner").hidden = false;
  refreshHeader();
  $("#brandRobot").innerHTML = robotSVG({ wave: false });

  /* Pantalla de bienvenida: SIEMPRE al abrir la app.
     El toque en "Let's go" también activa el sonido (los navegadores lo exigen). */
  $("#splashRobot").innerHTML = robotSVG();
  $("#splashName").textContent = state.name;
  route();
  $("#splashBtn").onclick = () => {
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (e) { /* sin audio */ }
    sfxWin();
    speak(`Hello, ${state.name}! I'm Robi, your robot friend. Are you ready to play and learn English? Let's go!`);
    $("#splash").classList.add("hide");
    setTimeout(() => { $("#splash").hidden = true; }, 600);
  };

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
