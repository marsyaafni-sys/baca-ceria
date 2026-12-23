/**
 * Custom Mihua-Style Doodle Animal Mascot SVGs
 */
const CATEGORY_MASCOTS = {
    alfabet: `
        <svg class="w-28 h-28 shrink-0" viewBox="0 0 120 120" aria-hidden="true">
            <path d="M22 110 C18 76 26 42 42 36 C42 20 78 20 78 36 C94 42 102 76 98 110 Z" fill="#2A9D8F"/>
            <path d="M28 58 L42 63 M24 72 L40 77 M92 58 L78 63 M96 72 L80 77" stroke="#A3E635" stroke-width="6" stroke-linecap="round"/>
            <rect x="52" y="34" width="5" height="13" rx="2.5" fill="#18181B"/>
            <rect x="63" y="34" width="5" height="13" rx="2.5" fill="#18181B"/>
            <circle cx="44" cy="48" r="5" fill="#FDBA74" opacity="0.85"/>
            <circle cx="76" cy="48" r="5" fill="#FDBA74" opacity="0.85"/>
            <path d="M52 54 Q60 64 68 53" fill="none" stroke="#18181B" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M40 88 L60 99 L40 110 Z M80 88 L60 99 L80 110 Z" fill="#F9A8D4"/>
            <circle cx="60" cy="99" r="4.5" fill="#F472B6"/>
        </svg>`,
    suku_kata: `
        <svg class="w-28 h-28 shrink-0" viewBox="0 0 120 120" aria-hidden="true">
            <path d="M62 24 L62 12 M78 24 L78 12" stroke="#18181B" stroke-width="4" stroke-linecap="round"/>
            <circle cx="62" cy="12" r="5" fill="#FFFFFF" stroke="#18181B" stroke-width="3.5"/>
            <circle cx="78" cy="12" r="5" fill="#FFFFFF" stroke="#18181B" stroke-width="3.5"/>
            <path d="M88 26 C100 22 102 36 88 38" fill="#FEF08A" stroke="#18181B" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M88 38 C98 44 98 52 88 58 C98 64 98 72 88 78 C98 84 98 92 88 98 C98 104 98 110 88 116" fill="none" stroke="#18181B" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M46 116 L46 26 C46 22 88 22 88 26 L88 116 Z" fill="#FBBF24"/>
            <rect x="22" y="28" width="32" height="24" rx="11" fill="#FDE047"/>
            <path d="M30 35 L35 41 L40 35 M35 41 L35 47" fill="none" stroke="#18181B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="64" y="54" width="24" height="16" rx="7" fill="#F97316"/>
            <rect x="52" y="78" width="20" height="14" rx="6" fill="#F97316"/>
            <rect x="66" y="98" width="22" height="14" rx="6" fill="#F97316"/>
            <rect x="60" y="29" width="4" height="9" rx="2" fill="#18181B"/>
            <rect x="70" y="29" width="4" height="9" rx="2" fill="#18181B"/>
            <circle cx="56" cy="40" r="3.5" fill="#FB923C" opacity="0.7"/>
        </svg>`,
    kata: `
        <svg class="w-28 h-28 shrink-0" viewBox="0 0 120 120" aria-hidden="true">
            <path d="M42 30 L42 12 L52 22 L62 10 L72 22 L82 12 L82 30 Z" fill="#F59E0B"/>
            <circle cx="42" cy="12" r="3.5" fill="#EF4444"/>
            <circle cx="62" cy="10" r="3.5" fill="#EF4444"/>
            <circle cx="82" cy="12" r="3.5" fill="#EF4444"/>
            <rect x="40" y="27" width="44" height="5" rx="2.5" fill="#18181B"/>
            <rect x="40" y="30" width="44" height="88" rx="18" fill="#7DD3FC"/>
            <rect x="54" y="42" width="5" height="12" rx="2.5" fill="#18181B"/>
            <rect x="64" y="42" width="5" height="12" rx="2.5" fill="#18181B"/>
            <ellipse cx="42" cy="59" rx="23" ry="7" fill="#EA580C" transform="rotate(-6 42 59)"/>
            <path d="M56 64 Q64 73 71 62" fill="none" stroke="#18181B" stroke-width="4" stroke-linecap="round"/>
            <path d="M42 94 Q50 84 58 94 T74 94 T84 90" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        </svg>`,
    kalimat: `
        <svg class="w-28 h-28 shrink-0" viewBox="0 0 120 120" aria-hidden="true">
            <ellipse cx="60" cy="34" rx="24" ry="6" fill="#18181B"/>
            <path d="M46 32 L54 12 L66 12 L74 32 Z" fill="#18181B"/>
            <path d="M24 98 C16 98 18 82 26 78 C28 50 38 32 60 32 C82 32 92 50 94 78 C102 82 104 98 96 98 C90 106 80 106 76 100 C70 108 50 108 44 100 C40 106 30 106 24 98 Z" fill="#8B5CF6"/>
            <rect x="52" y="52" width="5" height="12" rx="2.5" fill="#18181B"/>
            <rect x="63" y="52" width="5" height="12" rx="2.5" fill="#18181B"/>
            <circle cx="38" cy="64" r="6" fill="#F472B6"/>
            <circle cx="82" cy="64" r="6" fill="#F472B6"/>
            <circle cx="60" cy="74" r="12" fill="#FBBF24"/>
            <path d="M55 72 Q60 80 65 72" fill="none" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round"/>
        </svg>`
};

/**
 * Small Doodle Icons for headers & badges
 */
const SMALL_DOODLE_ICONS = {
    alfabet: `<svg class="w-9 h-9" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="32" fill="#2A9D8F"/><rect x="33" y="24" width="4" height="11" rx="2" fill="#18181B"/><rect x="43" y="24" width="4" height="11" rx="2" fill="#18181B"/><path d="M32 42 Q40 50 48 42" fill="none" stroke="#18181B" stroke-width="4" stroke-linecap="round"/><path d="M26 56 L40 62 L26 68 Z M54 56 L40 62 L54 68 Z" fill="#F9A8D4"/></svg>`,
    suku_kata: `<svg class="w-9 h-9" viewBox="0 0 80 80" aria-hidden="true"><rect x="20" y="16" width="40" height="52" rx="14" fill="#FBBF24"/><rect x="10" y="22" width="22" height="16" rx="8" fill="#FDE047"/><rect x="44" y="42" width="16" height="12" rx="5" fill="#F97316"/><circle cx="36" cy="28" r="2.5" fill="#18181B"/><circle cx="46" cy="28" r="2.5" fill="#18181B"/></svg>`,
    kata: `<svg class="w-9 h-9" viewBox="0 0 80 80" aria-hidden="true"><rect x="22" y="14" width="36" height="56" rx="14" fill="#7DD3FC"/><ellipse cx="26" cy="40" rx="16" ry="5" fill="#EA580C"/><circle cx="36" cy="28" r="2.5" fill="#18181B"/><circle cx="44" cy="28" r="2.5" fill="#18181B"/><path d="M28 16 L32 6 L40 12 L48 6 L52 16 Z" fill="#F59E0B"/></svg>`,
    kalimat: `<svg class="w-9 h-9" viewBox="0 0 80 80" aria-hidden="true"><ellipse cx="40" cy="24" rx="16" ry="4" fill="#18181B"/><path d="M31 24 L36 10 L44 10 L49 24 Z" fill="#18181B"/><path d="M16 64 C16 36 24 24 40 24 C56 24 64 36 64 64 Z" fill="#8B5CF6"/><circle cx="40" cy="50" r="8" fill="#FBBF24"/><circle cx="35" cy="36" r="2.5" fill="#18181B"/><circle cx="45" cy="36" r="2.5" fill="#18181B"/></svg>`,
    home_tip: `<svg class="w-10 h-10 shrink-0" viewBox="0 0 90 90" aria-hidden="true"><circle cx="24" cy="28" r="10" fill="#7DD3FC"/><circle cx="66" cy="28" r="10" fill="#7DD3FC"/><rect x="18" y="24" width="54" height="48" rx="18" fill="#7DD3FC"/><ellipse cx="38" cy="54" rx="22" ry="18" fill="#CBD5E1"/><rect x="34" y="38" width="4" height="9" rx="2" fill="#18181B"/><rect x="44" y="38" width="4" height="9" rx="2" fill="#18181B"/><ellipse cx="26" cy="50" rx="6" ry="4.5" fill="#18181B"/><path d="M38 56 Q44 63 50 55" fill="none" stroke="#18181B" stroke-width="3.5" stroke-linecap="round"/></svg>`
};

/**
 * CORE STATE, PROGRESS & UTILITIES
 */
const STORAGE_KEY = 'bacaceria_progress_v1';
const PROFILE_KEY = 'bacaceria_profile_v1';
let soundEnabled = true;
let voiceTempo = 'slow';
let preferredVoiceURI = '';
let audioCtx = null;
let spellingRunId = 0;

const state = {
    view: 'home',
    categoryId: 'alfabet',
    subIndex: 0,
    cardIndex: 0,
    quizQuestions: [],
    quizIndex: 0,
    correctCount: 0,
    wrongCount: 0,
    missedItems: [],
    answered: false,
    selectedTiles: []
};

function loadProgress() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { stars: {} };
}

let progress = loadProgress();
const LOGIN_AVATAR_KEYS = ['alfabet', 'suku_kata', 'kata', 'kalimat'];
let selectedLoginAvatar = 'alfabet';

function loadProfile() {
    try {
        const raw = localStorage.getItem(PROFILE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
                return {
                    name: typeof parsed.name === 'string' ? parsed.name.trim().slice(0, 16) : '',
                    avatar: LOGIN_AVATAR_KEYS.includes(parsed.avatar) ? parsed.avatar : 'alfabet'
                };
            }
        }
    } catch (e) {}
    return { name: '', avatar: 'alfabet' };
}

let userProfile = loadProfile();

function saveProfile() {
    try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
    } catch (e) {}
}

function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[ch]));
}

function updateOpeningGreeting() {
    const hint = document.getElementById('opening-user-hint');
    if (!hint) return;
    if (userProfile && userProfile.name) {
        hint.textContent = `Halo, ${userProfile.name}! Ketuk Mulai untuk belajar ✨`;
    } else {
        hint.textContent = 'Masuk atau langsung ketuk Mulai ✨';
    }
}

function renderLoginAvatars() {
    const grid = document.getElementById('login-avatar-grid');
    if (!grid) return;
    grid.innerHTML = LOGIN_AVATAR_KEYS.map(k => {
        const active = selectedLoginAvatar === k;
        const label = (typeof DATA !== 'undefined' && DATA[k]) ? DATA[k].name : k;
        return `
            <button type="button" onclick="selectLoginAvatar('${k}')" aria-label="Pilih karakter ${label}"
                class="btn-3d rounded-2xl p-2 flex items-center justify-center border-2 transition ${
                    active
                        ? 'bg-[#FFF4D6] border-[#FCCA59] ring-2 ring-[#F5793B] scale-105 shadow-md'
                        : 'bg-white border-[#E7DAC9] hover:border-[#FCCA59] opacity-85'
                }">
                ${SMALL_DOODLE_ICONS[k]}
            </button>
        `;
    }).join('');
}

function selectLoginAvatar(key) {
    playPop();
    selectedLoginAvatar = key;
    renderLoginAvatars();
}

function openLoginModal() {
    playPop();
    const m = document.getElementById('login-modal');
    const input = document.getElementById('login-name-input');
    selectedLoginAvatar = userProfile.avatar || 'alfabet';
    if (input) input.value = userProfile.name || '';
    renderLoginAvatars();
    if (m) {
        m.classList.remove('hidden');
        m.classList.add('flex');
    }
    setTimeout(() => { if (input) input.focus(); }, 120);
}

function closeLoginModal() {
    playPop();
    const m = document.getElementById('login-modal');
    if (m) {
        m.classList.add('hidden');
        m.classList.remove('flex');
    }
}

function saveLoginProfile() {
    const input = document.getElementById('login-name-input');
    const name = input ? input.value.trim().slice(0, 16) : '';
    if (!name) {
        showToast('Isi nama panggilan dulu ya! 😊');
        if (input) input.focus();
        return;
    }
    userProfile = { name, avatar: LOGIN_AVATAR_KEYS.includes(selectedLoginAvatar) ? selectedLoginAvatar : 'alfabet' };
    saveProfile();
    updateOpeningGreeting();
    closeLoginModal();
    showToast(`Selamat datang, ${name}! 🎉`);
    const splash = document.getElementById('opening-screen');
    if (splash && !splash.classList.contains('hidden')) {
        render();
        enterApp();
    } else if (state.view === 'home') {
        render();
    }
}

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {}
}

function recordStars(key, stars) {
    const prev = progress.stars[key] || 0;
    if (stars > prev) {
        progress.stars[key] = stars;
        saveProgress();
    }
}

function getCategoryStars(catId) {
    const cat = DATA[catId];
    if (!cat) return 0;
    if (catId === 'kalimat') return progress.stars['kalimat_0'] || 0;
    return cat.subChapters.reduce((sum, _, idx) => sum + (progress.stars[`${catId}_${idx}`] || 0), 0);
}

function getCategoryMaxStars(catId) {
    const cat = DATA[catId];
    if (!cat) return 3;
    return catId === 'kalimat' ? 3 : cat.subChapters.length * 3;
}

function updateTotalStarsUI() {
    const total = Object.values(progress.stars).reduce((a, b) => a + b, 0);
    const el = document.getElementById('total-stars-count');
    if (el) el.textContent = String(total);
}

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.remove('opacity-0', 'translate-y-3');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => {
        t.classList.add('opacity-0', 'translate-y-3');
    }, 2200);
}

function spawnConfetti(count = 16) {
    const icons = ['⭐', '✨', '🎉', '💛', '💚', '💙', '🩷'];
    for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'confetti-piece';
        el.textContent = icons[Math.floor(Math.random() * icons.length)];
        const startX = window.innerWidth * (0.25 + Math.random() * 0.5);
        const startY = window.innerHeight * 0.45;
        el.style.left = `${startX}px`;
        el.style.top = `${startY}px`;
        el.style.setProperty('--dx', `${(Math.random() - 0.5) * 280}px`);
        el.style.setProperty('--dy', `${-120 - Math.random() * 200}px`);
        el.style.setProperty('--rot', `${(Math.random() - 0.5) * 540}deg`);
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1000);
    }
}

/**
 * WEB AUDIO API SOUND EFFECTS
 */
function getAudioCtx() {
    if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

function playTone(freq, duration = 0.12, type = 'sine', vol = 0.14, delay = 0) {
    if (!soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
}

function playPop() { playTone(520, 0.08, 'sine', 0.12); }
function playCorrect() {
    playTone(523.25, 0.12, 'triangle', 0.16, 0);
    playTone(659.25, 0.14, 'triangle', 0.16, 0.1);
    playTone(783.99, 0.22, 'triangle', 0.18, 0.2);
}
function playWrong() {
    playTone(260, 0.16, 'sawtooth', 0.09, 0);
    playTone(200, 0.22, 'sawtooth', 0.09, 0.14);
}
function playFanfare() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playTone(f, 0.2, 'triangle', 0.16, i * 0.11);
    });
}
function playWelcomeJingle() {
    [392.0, 523.25, 659.25, 783.99, 659.25, 1046.5].forEach((f, i) => {
        playTone(f, 0.16, 'triangle', 0.15, i * 0.09);
    });
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    const icon = document.getElementById('sound-icon');
    if (icon) icon.textContent = soundEnabled ? '🔊' : '🔇';
    if (!soundEnabled && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        cancelSpellingAnimation();
    } else {
        playPop();
    }
    showToast(soundEnabled ? 'Suara aktif 🔊' : 'Suara dibisukan 🔇');
}

/**
 * INDONESIAN PHONETICS & SPEECH SYNTHESIS
 */
const ID_LETTER_PHONETICS = {
    A: 'a', B: 'bé', C: 'cé', D: 'dé', E: 'é', F: 'éf', G: 'gé',
    H: 'ha', I: 'i', J: 'jé', K: 'ka', L: 'él', M: 'ém', N: 'én',
    O: 'o', P: 'pé', Q: 'ki', R: 'ér', S: 'és', T: 'té', U: 'u',
    V: 'vé', W: 'wé', X: 'éks', Y: 'yé', Z: 'zét'
};

const ID_SYLLABLE_PHONETICS = {
    ba: 'ba', bi: 'bi', bu: 'bu', be: 'bé', bo: 'bo',
    ca: 'ca', ci: 'ci', cu: 'cu', ce: 'cé', co: 'co',
    da: 'da', di: 'di', du: 'du', de: 'dé', do: 'do',
    ga: 'ga', gi: 'gi', gu: 'gu', ge: 'gé', go: 'go',
    ka: 'ka', ki: 'ki', ku: 'ku', ke: 'ké', ko: 'ko',
    la: 'la', li: 'li', lu: 'lu', le: 'lé', lo: 'lo',
    ma: 'ma', mi: 'mi', mu: 'mu', me: 'mé', mo: 'mo',
    na: 'na', ni: 'ni', nu: 'nu', ne: 'né', no: 'no',
    pa: 'pa', pi: 'pi', pu: 'pu', pe: 'pé', po: 'po',
    ra: 'ra', ri: 'ri', ru: 'ru', re: 'ré', ro: 'ro',
    sa: 'sa', si: 'si', su: 'su', se: 'sé', so: 'so',
    ta: 'ta', ti: 'ti', tu: 'tu', te: 'té', to: 'to',
    lah: 'lah', nah: 'nah'
};

function getLetterPhonetic(letter) {
    const up = String(letter).trim().toUpperCase();
    return ID_LETTER_PHONETICS[up] || up.toLowerCase();
}

function getIndonesianSpeechText(raw) {
    const s = String(raw || '').trim();
    if (s.length === 1 && /^[A-Za-z]$/.test(s)) {
        return getLetterPhonetic(s);
    }
    const low = s.toLowerCase();
    if (ID_SYLLABLE_PHONETICS[low]) return ID_SYLLABLE_PHONETICS[low];
    return low;
}

function getSelectedVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (preferredVoiceURI) {
        const match = voices.find(v => v.voiceURI === preferredVoiceURI);
        if (match) return match;
    }
    return voices.find(v => v.lang && v.lang.toLowerCase().startsWith('id')) || null;
}

function refreshVoices() {
    const select = document.getElementById('voice-select');
    const hint = document.getElementById('voice-status-hint');
    if (!select || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    const idVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('id'));
    const list = idVoices.length ? idVoices : voices;
    select.innerHTML = `<option value="">Otomatis (Indonesia Terbaik)</option>` +
        list.map(v => `<option value="${v.voiceURI}" ${v.voiceURI === preferredVoiceURI ? 'selected' : ''}>${v.name} (${v.lang})</option>`).join('');
    if (hint) {
        hint.textContent = idVoices.length
            ? `${idVoices.length} suara Bahasa Indonesia tersedia di perangkat.`
            : 'Menggunakan suara bawaan perangkat (id-ID).';
    }
}

function setPreferredVoice(uri) {
    preferredVoiceURI = uri;
    playPop();
}

function setVoiceTempo(mode) {
    voiceTempo = mode === 'normal' ? 'normal' : 'slow';
    updateTempoButtons();
    playPop();
}

function updateTempoButtons() {
    const slowBtn = document.getElementById('tempo-slow-btn');
    const normalBtn = document.getElementById('tempo-normal-btn');
    if (!slowBtn || !normalBtn) return;
    if (voiceTempo === 'slow') {
        slowBtn.className = 'btn-3d border-2 border-amber-400 bg-amber-100 text-amber-900 rounded-2xl py-2.5 px-3 font-bold text-sm';
        normalBtn.className = 'btn-3d border-2 border-slate-200 bg-slate-50 text-slate-600 rounded-2xl py-2.5 px-3 font-bold text-sm';
    } else {
        normalBtn.className = 'btn-3d border-2 border-sky-400 bg-sky-100 text-sky-900 rounded-2xl py-2.5 px-3 font-bold text-sm';
        slowBtn.className = 'btn-3d border-2 border-slate-200 bg-slate-50 text-slate-600 rounded-2xl py-2.5 px-3 font-bold text-sm';
    }
}

function openVoiceModal() {
    playPop();
    refreshVoices();
    updateTempoButtons();
    const m = document.getElementById('voice-modal');
    if (m) {
        m.classList.remove('hidden');
        m.classList.add('flex');
    }
}

function closeVoiceModal() {
    playPop();
    const m = document.getElementById('voice-modal');
    if (m) {
        m.classList.add('hidden');
        m.classList.remove('flex');
    }
}

function getEffectiveRate(baseRate) {
    const factor = voiceTempo === 'slow' ? 0.92 : 1.08;
    return Math.max(0.55, Math.min(1.05, (baseRate || 0.78) * factor));
}

function speakText(text, btnEl = null, rate = 0.78) {
    if (!soundEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(getIndonesianSpeechText(text));
    utter.lang = 'id-ID';
    const voice = getSelectedVoice();
    if (voice) utter.voice = voice;
    utter.rate = getEffectiveRate(rate);
    utter.pitch = 1.04;
    if (btnEl) {
        btnEl.classList.add('speaking');
        utter.onend = utter.onerror = () => btnEl.classList.remove('speaking');
    }
    window.speechSynthesis.speak(utter);
}

function speakOneStep(text, rate = 0.72) {
    speakText(text, null, rate);
}

function cancelSpellingAnimation() {
    spellingRunId++;
    document.querySelectorAll('.tile-active').forEach(el => el.classList.remove('tile-active'));
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function speakSequence(steps, btnEl = null) {
    if (!soundEnabled || !('speechSynthesis' in window)) return;
    cancelSpellingAnimation();
    const runId = spellingRunId;
    if (btnEl) btnEl.classList.add('speaking');

    let idx = 0;
    const next = () => {
        if (runId !== spellingRunId) return;
        if (idx >= steps.length) {
            if (btnEl) btnEl.classList.remove('speaking');
            return;
        }
        const step = steps[idx++];
        const utter = new SpeechSynthesisUtterance(getIndonesianSpeechText(step.text));
        utter.lang = 'id-ID';
        const voice = getSelectedVoice();
        if (voice) utter.voice = voice;
        utter.rate = getEffectiveRate(step.rate || 0.75);
        utter.pitch = 1.04;
        utter.onend = utter.onerror = () => {
            setTimeout(next, step.pause || 220);
        };
        window.speechSynthesis.speak(utter);
    };
    next();
}

function playSpellingSequence(steps) {
    if (!soundEnabled) return;
    cancelSpellingAnimation();
    const runId = spellingRunId;
    const canSpeak = 'speechSynthesis' in window;
    let idx = 0;

    const runStep = () => {
        if (runId !== spellingRunId) return;
        document.querySelectorAll('.tile-active').forEach(el => el.classList.remove('tile-active'));
        if (idx >= steps.length) return;

        const step = steps[idx++];
        document.querySelectorAll(step.selector).forEach(el => el.classList.add('tile-active'));

        if (!canSpeak) {
            setTimeout(runStep, step.duration || 850);
            return;
        }

        const utter = new SpeechSynthesisUtterance(getIndonesianSpeechText(step.speech));
        utter.lang = 'id-ID';
        const voice = getSelectedVoice();
        if (voice) utter.voice = voice;
        const mappedRate = step.rate && step.rate < 0.6 ? 0.74 : 0.8;
        utter.rate = getEffectiveRate(mappedRate);
        utter.pitch = 1.03;

        let done = false;
        const advance = () => {
            if (done || runId !== spellingRunId) return;
            done = true;
            setTimeout(runStep, 260);
        };
        utter.onend = advance;
        utter.onerror = advance;
        window.speechSynthesis.speak(utter);
        setTimeout(advance, Math.max(1800, (step.duration || 950) + 1100));
    };
    runStep();
}

function testIndonesianVoice(btn) {
    if (!soundEnabled) {
        soundEnabled = true;
        const icon = document.getElementById('sound-icon');
        if (icon) icon.textContent = '🔊';
    }
    speakSequence([
        { text: 'C', rate: 0.72, pause: 300 },
        { text: 'A', rate: 0.72, pause: 350 },
        { text: 'CA', rate: 0.78, pause: 100 }
    ], btn);
}

/**
 * LEARNING DATA (ALFABET, SUKU KATA, KATA, KALIMAT)
 */
const LETTER_BANK = {
    A: { word: 'Apel', emoji: '🍎', blank: '_pel' },
    B: { word: 'Bola', emoji: '⚽', blank: '_ola' },
    C: { word: 'Ceri', emoji: '🍒', blank: '_eri' },
    D: { word: 'Domba', emoji: '🐑', blank: '_omba' },
    E: { word: 'Elang', emoji: '🦅', blank: '_lang' },
    F: { word: 'Foto', emoji: '📷', blank: '_oto' },
    G: { word: 'Gajah', emoji: '🐘', blank: '_ajah' },
    H: { word: 'Harimau', emoji: '🐯', blank: '_arimau' },
    I: { word: 'Ikan', emoji: '🐟', blank: '_kan' },
    J: { word: 'Jeruk', emoji: '🍊', blank: '_eruk' },
    K: { word: 'Kucing', emoji: '🐱', blank: '_ucing' },
    L: { word: 'Lampu', emoji: '💡', blank: '_ampu' },
    M: { word: 'Mangga', emoji: '🥭', blank: '_angga' },
    N: { word: 'Nanas', emoji: '🍍', blank: '_anas' },
    O: { word: 'Obor', emoji: '🔥', blank: '_bor' },
    P: { word: 'Pisang', emoji: '🍌', blank: '_isang' },
    Q: { word: 'Quran', emoji: '📖', blank: '_uran' },
    R: { word: 'Rusa', emoji: '🦌', blank: '_usa' },
    S: { word: 'Sapi', emoji: '🐄', blank: '_api' },
    T: { word: 'Topi', emoji: '🧢', blank: '_opi' },
    U: { word: 'Ular', emoji: '🐍', blank: '_lar' },
    V: { word: 'Vas', emoji: '🏺', blank: '_as' },
    W: { word: 'Wortel', emoji: '🥕', blank: '_ortel' },
    X: { word: 'Xilofon', emoji: '🎹', blank: '_ilofon' },
    Y: { word: 'Yoyo', emoji: '🪀', blank: '_oyo' },
    Z: { word: 'Zebra', emoji: '🦓', blank: '_ebra' }
};

const DATA = {
    alfabet: {
        id: 'alfabet',
        name: 'Alfabet',
        desc: 'Kenali huruf vokal & konsonan A–Z dengan suara seru!',
        cardBg: '#267F53',
        pillBg: '#D8E7C5',
        pillText: '#1A5638',
        color: 'from-[#267F53] to-[#4A9E74]',
        shadow: 'btn-shadow-green',
        bgSoft: 'bg-[#EEF5E7]',
        borderSoft: 'border-[#A8BF8A]',
        textAccent: 'text-[#1E6341]',
        subChapters: [
            { title: 'Huruf Vokal', subtitle: 'A, I, U, E, O', letters: ['A', 'I', 'U', 'E', 'O'] },
            { title: 'Konsonan Awal', subtitle: 'B, C, D, F, G', letters: ['B', 'C', 'D', 'F', 'G'] },
            { title: 'Konsonan Tengah 1', subtitle: 'H, J, K, L, M', letters: ['H', 'J', 'K', 'L', 'M'] },
            { title: 'Konsonan Tengah 2', subtitle: 'N, P, Q, R, S', letters: ['N', 'P', 'Q', 'R', 'S'] },
            { title: 'Konsonan Akhir', subtitle: 'T, V, W, X, Y, Z', letters: ['T', 'V', 'W', 'X', 'Y', 'Z'] }
        ]
    },
    suku_kata: {
        id: 'suku_kata',
        name: 'Suku Kata',
        desc: 'Eja & gabung huruf seperti B - A = BA jadi kata!',
        cardBg: '#F5793B',
        pillBg: '#FFCB7C',
        pillText: '#8A3A12',
        color: 'from-[#F5793B] to-[#F08C21]',
        shadow: 'btn-shadow-orange',
        bgSoft: 'bg-[#FFF3E6]',
        borderSoft: 'border-[#FFB876]',
        textAccent: 'text-[#B84C19]',
        subChapters: [
            {
                title: '1 Suku Kata',
                subtitle: 'BA, CA, DA, GA, KA...',
                items: [
                    { word: 'ba', parts: ['ba'], example: 'Baju', emoji: '👕' },
                    { word: 'ca', parts: ['ca'], example: 'Cabe', emoji: '🌶️' },
                    { word: 'da', parts: ['da'], example: 'Dadu', emoji: '🎲' },
                    { word: 'ga', parts: ['ga'], example: 'Gajah', emoji: '🐘' },
                    { word: 'ka', parts: ['ka'], example: 'Kaki', emoji: '🦶' },
                    { word: 'gi', parts: ['gi'], example: 'Gigi', emoji: '🦷' }
                ]
            },
            {
                title: '2 Suku Kata',
                subtitle: 'ba-ru, ru-sa, bu-ku...',
                items: [
                    { word: 'baru', parts: ['ba', 'ru'], emoji: '✨' },
                    { word: 'rusa', parts: ['ru', 'sa'], emoji: '🦌' },
                    { word: 'buku', parts: ['bu', 'ku'], emoji: '📚' },
                    { word: 'mata', parts: ['ma', 'ta'], emoji: '👀' },
                    { word: 'bola', parts: ['bo', 'la'], emoji: '⚽' },
                    { word: 'sapi', parts: ['sa', 'pi'], emoji: '🐄' }
                ]
            },
            {
                title: '3 Suku Kata',
                subtitle: 'se-ko-lah, ce-la-na...',
                items: [
                    { word: 'sekolah', parts: ['se', 'ko', 'lah'], emoji: '🏫' },
                    { word: 'celana', parts: ['ce', 'la', 'na'], emoji: '👖' },
                    { word: 'sepatu', parts: ['se', 'pa', 'tu'], emoji: '👟' },
                    { word: 'boneka', parts: ['bo', 'ne', 'ka'], emoji: '🧸' },
                    { word: 'kamera', parts: ['ka', 'me', 'ra'], emoji: '📷' },
                    { word: 'kereta', parts: ['ke', 're', 'ta'], emoji: '🚂' }
                ]
            }
        ]
    },
    kata: {
        id: 'kata',
        name: 'Kata',
        desc: 'Latih membaca dari 1 kata hingga 4 kata utuh!',
        cardBg: '#6698CC',
        pillBg: '#DCE7FB',
        pillText: '#1E3F66',
        color: 'from-[#6698CC] to-[#99B7F5]',
        shadow: 'btn-shadow-blue',
        bgSoft: 'bg-[#EEF4FC]',
        borderSoft: 'border-[#99B7F5]',
        textAccent: 'text-[#315D8E]',
        subChapters: [
            {
                title: '1 Kata',
                subtitle: 'ibu, ayah, bola, roti...',
                items: [
                    { text: 'ibu', emoji: '👩' },
                    { text: 'ayah', emoji: '👨' },
                    { text: 'bola', emoji: '⚽' },
                    { text: 'roti', emoji: '🍞' },
                    { text: 'susu', emoji: '🥛' },
                    { text: 'kucing', emoji: '🐱' }
                ]
            },
            {
                title: '2 Kata',
                subtitle: 'ibu masak, adik main...',
                items: [
                    { text: 'ibu masak', emoji: '👩‍🍳' },
                    { text: 'adik main', emoji: '🧸' },
                    { text: 'ayah baca', emoji: '📰' },
                    { text: 'kakak lari', emoji: '🏃' },
                    { text: 'kucing tidur', emoji: '😴' },
                    { text: 'burung terbang', emoji: '🐦' }
                ]
            },
            {
                title: '3 Kata',
                subtitle: 'ibu masak ikan...',
                items: [
                    { text: 'ibu masak ikan', emoji: '🐟' },
                    { text: 'adik minum susu', emoji: '🥛' },
                    { text: 'budi naik sepeda', emoji: '🚲' },
                    { text: 'siti baca buku', emoji: '📖' },
                    { text: 'ayah beli roti', emoji: '🍞' },
                    { text: 'kakak main bola', emoji: '⚽' }
                ]
            },
            {
                title: '4 Kata',
                subtitle: 'ibu masak ikan goreng...',
                items: [
                    { text: 'ibu masak ikan goreng', emoji: '🍳' },
                    { text: 'adik minum susu hangat', emoji: '🥛' },
                    { text: 'budi pergi ke sekolah', emoji: '🏫' },
                    { text: 'siti baca buku cerita', emoji: '📚' },
                    { text: 'ayah cuci mobil biru', emoji: '🚙' },
                    { text: 'kakak makan apel merah', emoji: '🍎' }
                ]
            }
        ]
    },
    kalimat: {
        id: 'kalimat',
        name: 'Kalimat',
        desc: 'Kuis seru menyusun & melengkapi kalimat sederhana!',
        cardBg: '#D96F96',
        pillBg: '#FDE0EB',
        pillText: '#71334B',
        color: 'from-[#D96F96] to-[#F296BD]',
        shadow: 'btn-shadow-pink',
        bgSoft: 'bg-[#FDF0F5]',
        borderSoft: 'border-[#F49AA2]',
        textAccent: 'text-[#A63A59]',
        subChapters: []
    }
};

/**
 * QUIZ GENERATORS (10 QUESTIONS PER QUIZ)
 */
function buildAlfabetQuiz(subIdx) {
    const sub = DATA.alfabet.subChapters[subIdx];
    const letters = sub.letters;
    const allLetters = Object.keys(LETTER_BANK);
    const qs = [];

    const makeOptions = (correct) => {
        const pool = shuffle(letters.filter(l => l !== correct));
        const extra = shuffle(allLetters.filter(l => l !== correct && !pool.includes(l)));
        return shuffle([correct, ...pool.slice(0, 2), ...extra].slice(0, 4));
    };

    for (let i = 0; i < 10; i++) {
        const target = letters[i % letters.length];
        const info = LETTER_BANK[target];
        const mode = i % 3;

        if (mode === 0) {
            qs.push({
                type: 'mcq',
                badge: 'Kenali Huruf',
                prompt: `Mana huruf "${target} ${target.toLowerCase()}"?`,
                audioText: `Huruf ${target}`,
                emoji: '👂',
                options: makeOptions(target),
                answer: target,
                explanation: `Ini adalah huruf ${target} ${target.toLowerCase()} seperti pada kata ${info.word}.`
            });
        } else if (mode === 1) {
            qs.push({
                type: 'mcq',
                badge: 'Huruf Awal',
                prompt: `Gambar ${info.word} diawali huruf apa?`,
                audioText: `${info.word}. Diawali huruf apa?`,
                emoji: info.emoji,
                options: makeOptions(target),
                answer: target,
                explanation: `${info.word} diawali huruf ${target}.`
            });
        } else {
            qs.push({
                type: 'mcq',
                badge: 'Lengkapi Huruf',
                prompt: `Lengkapi kata: ${info.blank}`,
                audioText: `Lengkapi kata ${info.word}`,
                emoji: info.emoji,
                options: makeOptions(target),
                answer: target,
                explanation: `Huruf yang hilang adalah ${target} sehingga menjadi ${info.word}.`
            });
        }
    }
    return qs;
}

function buildSukuKataQuiz(subIdx) {
    const sub = DATA.suku_kata.subChapters[subIdx];
    const items = sub.items;
    const qs = [];

    for (let i = 0; i < 10; i++) {
        const item = items[i % items.length];
        const mode = i % 3;

        if (mode === 0) {
            if (item.parts.length === 1) {
                const letters = item.parts[0].toUpperCase().split('');
                const formula = `${letters.join(' - ')} = ?`;
                const distractors = shuffle(items.filter(x => x.word !== item.word)).slice(0, 3).map(x => x.word.toUpperCase());
                qs.push({
                    type: 'mcq',
                    badge: 'Eja Suku Kata',
                    prompt: `Gabungkan huruf: ${formula}`,
                    audioText: `${letters.join(', ')}. Dibaca apa?`,
                    emoji: item.emoji,
                    options: shuffle([item.word.toUpperCase(), ...distractors]),
                    answer: item.word.toUpperCase(),
                    explanation: `${letters.join(' - ')} = ${item.word.toUpperCase()}${item.example ? ` (seperti pada kata ${item.example})` : ''}.`
                });
            } else {
                const distractors = shuffle(items.filter(x => x.word !== item.word)).slice(0, 3).map(x => x.word.toUpperCase());
                qs.push({
                    type: 'mcq',
                    badge: 'Gabung Suku Kata',
                    prompt: `Jika digabung: ${item.parts.map(p => `[${p.toUpperCase()}]`).join(' + ')} = ?`,
                    audioText: item.parts.join(' ... '),
                    emoji: item.emoji,
                    options: shuffle([item.word.toUpperCase(), ...distractors]),
                    answer: item.word.toUpperCase(),
                    explanation: `${item.parts.map(p => p.toUpperCase()).join(' + ')} dibaca "${item.word.toUpperCase()}".`
                });
            }
        } else if (mode === 1) {
            const countStr = `${item.parts.length} suku kata`;
            qs.push({
                type: 'mcq',
                badge: 'Hitung Suku Kata',
                prompt: `Berapa suku kata pada "${item.word.toUpperCase()}"?`,
                audioText: `Berapa suku kata pada ${item.word}?`,
                emoji: item.emoji,
                options: ['1 suku kata', '2 suku kata', '3 suku kata'],
                answer: countStr,
                explanation: `"${item.word.toUpperCase()}" (${item.parts.map(p => p.toUpperCase()).join('-')}) punya ${item.parts.length} suku kata.`
            });
        } else {
            if (item.parts.length >= 2) {
                const missIdx = Math.min(1, item.parts.length - 1);
                const correctPart = item.parts[missIdx].toUpperCase();
                const masked = item.parts.map((p, idx) => idx === missIdx ? '___' : p.toUpperCase()).join('-');
                const allParts = items.flatMap(x => x.parts.map(p => p.toUpperCase())).filter(p => p !== correctPart);
                const distractors = shuffle([...new Set(allParts)]).slice(0, 3);
                qs.push({
                    type: 'mcq',
                    badge: 'Lengkapi Suku Kata',
                    prompt: `Lengkapi: ${masked}`,
                    audioText: `Lengkapi kata ${item.word}`,
                    emoji: item.emoji,
                    options: shuffle([correctPart, ...distractors]),
                    answer: correctPart,
                    explanation: `Suku kata yang hilang adalah "${correctPart}" → ${item.word.toUpperCase()}.`
                });
            } else {
                const distractors = shuffle(items.filter(x => x.word !== item.word)).slice(0, 3).map(x => x.word.toUpperCase());
                qs.push({
                    type: 'mcq',
                    badge: 'Tebak Suku Kata',
                    prompt: `Dengarkan! Suku kata mana yang disebutkan?`,
                    audioText: `${item.parts[0].toUpperCase().split('').join(', ')}, ${item.word}`,
                    emoji: '🔊',
                    options: shuffle([item.word.toUpperCase(), ...distractors]),
                    answer: item.word.toUpperCase(),
                    explanation: `Suku kata yang dibacakan adalah "${item.word.toUpperCase()}".`
                });
            }
        }
    }
    return qs;
}

function buildKataQuiz(subIdx) {
    const sub = DATA.kata.subChapters[subIdx];
    const items = sub.items;
    const qs = [];

    for (let i = 0; i < 10; i++) {
        const item = items[i % items.length];
        const mode = i % 3;

        if (mode === 0) {
            const distractors = shuffle(items.filter(x => x.text !== item.text)).slice(0, 3).map(x => x.text);
            qs.push({
                type: 'mcq',
                badge: 'Cocokkan Gambar',
                prompt: `Pilih bacaan yang tepat untuk gambar ini:`,
                audioText: item.text,
                emoji: item.emoji,
                options: shuffle([item.text, ...distractors]),
                answer: item.text,
                explanation: `Gambar ${item.emoji} sesuai dengan "${item.text}".`
            });
        } else if (mode === 1) {
            const isSingle = subIdx === 0;
            const units = isSingle ? item.text.toUpperCase().split('') : item.text.split(' ');
            qs.push({
                type: 'arrange',
                badge: isSingle ? 'Susun Huruf' : 'Susun Kata',
                prompt: isSingle ? 'Susun huruf menjadi kata yang benar:' : 'Susun kata menjadi urutan yang benar:',
                audioText: item.text,
                emoji: item.emoji,
                tiles: shuffle(units),
                joiner: isSingle ? '' : ' ',
                answer: isSingle ? item.text.toUpperCase() : item.text,
                explanation: `Susunan yang benar adalah "${item.text}".`
            });
        } else {
            const words = item.text.split(' ');
            if (words.length >= 2) {
                const missIdx = words.length - 1;
                const targetWord = words[missIdx];
                const masked = words.map((w, idx) => idx === missIdx ? '___' : w).join(' ');
                const otherWords = items.flatMap(x => x.text.split(' ')).filter(w => w !== targetWord);
                const distractors = shuffle([...new Set(otherWords)]).slice(0, 3);
                qs.push({
                    type: 'mcq',
                    badge: 'Lengkapi Frasa',
                    prompt: `Lengkapi: "${masked}"`,
                    audioText: item.text,
                    emoji: item.emoji,
                    options: shuffle([targetWord, ...distractors]),
                    answer: targetWord,
                    explanation: `Kata yang tepat adalah "${targetWord}" → "${item.text}".`
                });
            } else {
                const distractors = shuffle(items.filter(x => x.text !== item.text)).slice(0, 3).map(x => x.text);
                qs.push({
                    type: 'mcq',
                    badge: 'Tebak Kata',
                    prompt: `Dengarkan suara! Kata mana yang benar?`,
                    audioText: item.text,
                    emoji: '🎧',
                    options: shuffle([item.text, ...distractors]),
                    answer: item.text,
                    explanation: `Kata yang disebutkan adalah "${item.text}".`
                });
            }
        }
    }
    return qs;
}

function buildKalimatQuiz() {
    return [
        {
            type: 'arrange',
            badge: 'Susun Kalimat',
            prompt: 'Susun kata menjadi kalimat yang benar:',
            audioText: 'Ayah sedang bekerja dan adik sedang belajar',
            emoji: '👨‍👧',
            tiles: shuffle(['Ayah', 'sedang', 'bekerja', 'dan', 'adik', 'sedang', 'belajar']),
            joiner: ' ',
            answer: 'Ayah sedang bekerja dan adik sedang belajar',
            explanation: 'Susunan yang benar: "Ayah sedang bekerja dan adik sedang belajar".'
        },
        {
            type: 'mcq',
            badge: 'Lengkapi Kalimat',
            prompt: 'Ibu memasak sayur di ___.',
            audioText: 'Ibu memasak sayur di dapur',
            emoji: '👩‍🍳',
            options: shuffle(['dapur', 'sepeda', 'awan', 'buku']),
            answer: 'dapur',
            explanation: 'Ibu memasak sayur di dapur.'
        },
        {
            type: 'mcq',
            badge: 'Pilih Kalimat Benar',
            prompt: 'Mana susunan kalimat yang benar?',
            audioText: 'Kucing kecil sedang tidur di bawah meja',
            emoji: '🐱',
            options: shuffle([
                'Kucing kecil sedang tidur di bawah meja',
                'Tidur bawah meja di sedang kucing kecil',
                'Meja kucing kecil tidur bawah di sedang',
                'Sedang di kucing meja kecil bawah tidur'
            ]),
            answer: 'Kucing kecil sedang tidur di bawah meja',
            explanation: 'Kalimat dimulai dengan subjek: "Kucing kecil sedang tidur di bawah meja".'
        },
        {
            type: 'arrange',
            badge: 'Susun Kalimat',
            prompt: 'Susun kata menjadi kalimat yang benar:',
            audioText: 'Budi pergi ke sekolah naik sepeda',
            emoji: '🚲',
            tiles: shuffle(['Budi', 'pergi', 'ke', 'sekolah', 'naik', 'sepeda']),
            joiner: ' ',
            answer: 'Budi pergi ke sekolah naik sepeda',
            explanation: 'Kalimat yang tepat: "Budi pergi ke sekolah naik sepeda".'
        },
        {
            type: 'mcq',
            badge: 'Lengkapi Kalimat',
            prompt: 'Siti ___ buku cerita sebelum tidur.',
            audioText: 'Siti membaca buku cerita sebelum tidur',
            emoji: '📖',
            options: shuffle(['membaca', 'berenang', 'terbang', 'memasak']),
            answer: 'membaca',
            explanation: 'Kata kerja yang cocok untuk buku adalah "membaca".'
        },
        {
            type: 'mcq',
            badge: 'Pilih Kalimat Benar',
            prompt: 'Mana susunan kalimat yang tepat?',
            audioText: 'Adik senang bermain bola di taman',
            emoji: '⚽',
            options: shuffle([
                'Adik senang bermain bola di taman',
                'Taman di bola bermain senang adik',
                'Bola adik taman bermain di senang',
                'Senang di taman adik bola bermain'
            ]),
            answer: 'Adik senang bermain bola di taman',
            explanation: 'Susunan yang runtut: "Adik senang bermain bola di taman".'
        },
        {
            type: 'arrange',
            badge: 'Susun Kalimat',
            prompt: 'Susun kata menjadi kalimat yang benar:',
            audioText: 'Kakak minum susu hangat pagi ini',
            emoji: '🥛',
            tiles: shuffle(['Kakak', 'minum', 'susu', 'hangat', 'pagi', 'ini']),
            joiner: ' ',
            answer: 'Kakak minum susu hangat pagi ini',
            explanation: 'Susunan yang benar: "Kakak minum susu hangat pagi ini".'
        },
        {
            type: 'mcq',
            badge: 'Lengkapi Kalimat',
            prompt: 'Rani membawa payung karena di luar sedang ___.',
            audioText: 'Rani membawa payung karena di luar sedang hujan',
            emoji: '☔',
            options: shuffle(['hujan', 'pelangi', 'malam', 'lapar']),
            answer: 'hujan',
            explanation: 'Payung dipakai saat hujan turun.'
        },
        {
            type: 'mcq',
            badge: 'Pilih Kalimat Benar',
            prompt: 'Mana kalimat yang paling benar?',
            audioText: 'Kami mencuci tangan sebelum makan bersama',
            emoji: '🧼',
            options: shuffle([
                'Kami mencuci tangan sebelum makan bersama',
                'Sebelum makan mencuci kami bersama tangan',
                'Tangan bersama makan kami mencuci sebelum',
                'Mencuci sebelum kami bersama makan tangan'
            ]),
            answer: 'Kami mencuci tangan sebelum makan bersama',
            explanation: 'Susunan yang benar: "Kami mencuci tangan sebelum makan bersama".'
        },
        {
            type: 'arrange',
            badge: 'Susun Kalimat',
            prompt: 'Susun kata menjadi kalimat yang benar:',
            audioText: 'Burung kecil terbang di atas awan',
            emoji: '🐦',
            tiles: shuffle(['Burung', 'kecil', 'terbang', 'di', 'atas', 'awan']),
            joiner: ' ',
            answer: 'Burung kecil terbang di atas awan',
            explanation: 'Susunan yang benar: "Burung kecil terbang di atas awan".'
        }
    ];
}

/**
 * NAVIGATION ACTIONS
 */
function goHome() {
    playPop();
    cancelSpellingAnimation();
    state.view = 'home';
    render();
}

function exitActivity() {
    playPop();
    cancelSpellingAnimation();
    state.view = state.categoryId === 'kalimat' ? 'home' : 'subchapters';
    state.answered = false;
    state.selectedTiles = [];
    render();
}

function enterApp() {
    playWelcomeJingle();
    spawnConfetti(22);
    const splash = document.getElementById('opening-screen');
    if (splash) {
        splash.classList.add('opening-exit');
        setTimeout(() => {
            splash.classList.add('hidden');
        }, 480);
    }
}

function openCategory(catId) {
    playPop();
    state.categoryId = catId;
    if (catId === 'kalimat') {
        state.subIndex = 0;
        startQuiz();
    } else {
        state.view = 'subchapters';
        render();
    }
}

function openLesson(subIdx) {
    playPop();
    state.subIndex = subIdx;
    state.cardIndex = 0;
    state.view = 'lesson';
    render();
}

function startQuiz(subIdx = null) {
    playPop();
    if (subIdx !== null) state.subIndex = subIdx;
    if (state.categoryId === 'alfabet') state.quizQuestions = buildAlfabetQuiz(state.subIndex);
    else if (state.categoryId === 'suku_kata') state.quizQuestions = buildSukuKataQuiz(state.subIndex);
    else if (state.categoryId === 'kata') state.quizQuestions = buildKataQuiz(state.subIndex);
    else state.quizQuestions = buildKalimatQuiz();

    state.quizIndex = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.missedItems = [];
    state.answered = false;
    state.selectedTiles = [];
    state.view = 'quiz';
    render();
}

function changeCard(delta) {
    playPop();
    cancelSpellingAnimation();
    const len = getLessonCards().length;
    state.cardIndex = Math.max(0, Math.min(len - 1, state.cardIndex + delta));
    render();
}

function getLessonCards() {
    const cat = state.categoryId;
    const sub = DATA[cat].subChapters[state.subIndex];
    if (cat === 'alfabet') return sub.letters;
    return sub.items;
}

/**
 * QUIZ INTERACTION LOGIC
 */
function answerMCQ(option, btnEl) {
    if (state.answered) return;
    state.answered = true;
    const q = state.quizQuestions[state.quizIndex];
    const isCorrect = option === q.answer;

    if (isCorrect) {
        state.correctCount++;
        playCorrect();
        spawnConfetti(14);
        btnEl.classList.add('!bg-emerald-500', '!text-white', '!border-emerald-700');
    } else {
        state.wrongCount++;
        playWrong();
        state.missedItems.push({ prompt: q.prompt, answer: q.answer, explanation: q.explanation });
        btnEl.classList.add('!bg-rose-500', '!text-white', '!border-rose-700', 'animate-shake');
        document.querySelectorAll('[data-opt]').forEach(el => {
            if (el.getAttribute('data-opt') === q.answer) {
                el.classList.add('!bg-emerald-500', '!text-white', '!border-emerald-700');
            }
        });
    }

    showQuizFeedback(isCorrect, q.explanation);
}

function toggleTile(tileIdx) {
    if (state.answered) return;
    playPop();
    const pos = state.selectedTiles.indexOf(tileIdx);
    if (pos >= 0) {
        state.selectedTiles.splice(pos, 1);
    } else {
        state.selectedTiles.push(tileIdx);
    }
    renderQuiz();
}

function clearTiles() {
    if (state.answered) return;
    playPop();
    state.selectedTiles = [];
    renderQuiz();
}

function checkArrangeAnswer() {
    if (state.answered) return;
    const q = state.quizQuestions[state.quizIndex];
    const formed = state.selectedTiles.map(idx => q.tiles[idx]).join(q.joiner);
    if (!formed) {
        showToast('Ketuk kata atau huruf terlebih dahulu!');
        return;
    }
    state.answered = true;
    const isCorrect = formed.toLowerCase().trim() === q.answer.toLowerCase().trim();
    if (isCorrect) {
        state.correctCount++;
        playCorrect();
        spawnConfetti(16);
    } else {
        state.wrongCount++;
        playWrong();
        state.missedItems.push({ prompt: q.prompt, answer: q.answer, explanation: q.explanation });
    }
    showQuizFeedback(isCorrect, q.explanation);
}

function showQuizFeedback(isCorrect, explanation) {
    const box = document.getElementById('quiz-feedback');
    if (!box) return;
    box.className = `quiz-feedback-card mt-5 p-4 rounded-3xl border-4 text-center view-enter ${
        isCorrect
            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
            : 'bg-rose-50 border-rose-300 text-rose-800'
    }`;
    box.innerHTML = `
        <div class="text-2xl font-bold mb-1">${isCorrect ? '🎉 Hebat! Jawabanmu Benar!' : '💪 Yuk Belajar Lagi!'}</div>
        <p class="font-nunito font-bold text-sm sm:text-base mb-3">${explanation}</p>
        <button onclick="nextQuestion()"
            class="btn-3d quiz-next-button ${isCorrect ? 'bg-emerald-500 btn-shadow-green' : 'bg-amber-500 btn-shadow-amber'} text-white font-bold text-base sm:text-lg px-7 py-2.5 rounded-2xl border-2 border-white">
            ${state.quizIndex < state.quizQuestions.length - 1 ? 'Soal Berikutnya →' : 'Lihat Hasil Kuis 🏆'}
        </button>
    `;
}

function nextQuestion() {
    playPop();
    if (state.quizIndex < state.quizQuestions.length - 1) {
        state.quizIndex++;
        state.answered = false;
        state.selectedTiles = [];
        render();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    playFanfare();
    spawnConfetti(28);
    const stars = state.correctCount >= 8 ? 3 : (state.correctCount >= 5 ? 2 : (state.correctCount >= 1 ? 1 : 0));
    recordStars(`${state.categoryId}_${state.subIndex}`, stars);
    state.view = 'result';
    render();
}

/**
 * RENDERERS
 */
function render() {
    const root = document.getElementById('app-root');
    const homeBtn = document.getElementById('top-home-btn');
    const shell = document.querySelector('.mobile-shell');
    if (shell) shell.classList.toggle('session-screen', state.view === 'lesson' || state.view === 'quiz');
    if (homeBtn) homeBtn.classList.toggle('invisible', state.view === 'home');

    if (state.view === 'home') renderHome(root);
    else if (state.view === 'subchapters') renderSubChapters(root);
    else if (state.view === 'lesson') renderLesson(root);
    else if (state.view === 'quiz') renderQuiz(root);
    else if (state.view === 'result') renderResult(root);

    if (root && root.scrollTo) root.scrollTo({ top: 0, behavior: 'smooth' });
    updateTotalStarsUI();
}

function renderHome(root) {
    const cats = [DATA.alfabet, DATA.suku_kata, DATA.kata, DATA.kalimat];
    const greeting = userProfile && userProfile.name
        ? `Halo, ${escapeHtml(userProfile.name)}! Pilih kategori`
        : 'Pilih kategori belajar';
    root.innerHTML = `
        <div class="view-enter flex flex-col">
            <div class="home-intro mb-4 px-0.5 flex items-center justify-between gap-2">
                <div>
                    <span class="home-eyebrow">RUANG BELAJAR CERIA</span>
                    <h1 class="text-2xl font-bold text-slate-900 leading-tight">
                        ${greeting}
                    </h1>
                    <p class="font-nunito font-bold text-xs text-slate-500">
                        Ketuk salah satu kartu untuk mulai bermain!
                    </p>
                </div>
                ${userProfile && userProfile.avatar ? `
                    <button onclick="openLoginModal()" title="Ganti Profil"
                        class="btn-3d bg-[#F2E9DD] rounded-2xl p-1 shrink-0 border-2 border-white shadow-sm">
                        ${SMALL_DOODLE_ICONS[userProfile.avatar] || SMALL_DOODLE_ICONS.home_tip}
                    </button>
                ` : ''}
            </div>

            <div class="flex flex-col gap-3 w-full">
                ${cats.map(c => {
                    const earned = getCategoryStars(c.id);
                    const max = getCategoryMaxStars(c.id);
                    const pct = max ? Math.round((earned / max) * 100) : 0;
                    return `
                        <button onclick="openCategory('${c.id}')"
                            style="background-color: ${c.cardBg};"
                            class="cat-card-stack w-full rounded-[1.75rem] pl-4 pr-1 pt-3 pb-1 text-white text-left flex items-center justify-between gap-2 relative overflow-hidden shadow-md">
                            <div class="flex flex-col items-start justify-center pb-2.5 flex-1 min-w-0 z-10">
                                <span style="background-color: ${c.pillBg}; color: ${c.pillText};"
                                    class="inline-flex items-center gap-1 font-bold text-base px-3.5 py-0.5 rounded-full mb-2 shadow-sm">
                                    ${c.name}
                                </span>
                                <p class="font-nunito font-bold text-white/95 text-xs leading-snug pr-1">
                                    ${c.desc}
                                </p>
                                <div class="flex items-center gap-1.5 mt-2.5">
                                    <span class="bg-white/20 text-white text-[11px] font-nunito font-extrabold px-2.5 py-0.5 rounded-full">
                                        ⭐ ${earned}/${max}
                                    </span>
                                    ${pct === 100 ? `<span class="bg-yellow-300 text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full">Selesai!</span>` : ''}
                                </div>
                                <div class="home-progress-track" role="progressbar" aria-label="Progres ${c.name}" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                                    <span class="home-progress-fill" style="width: ${pct}%"></span>
                                </div>
                            </div>
                            <div class="category-mascot -mb-2 -mr-1 shrink-0 pointer-events-none">
                                ${CATEGORY_MASCOTS[c.id]}
                            </div>
                        </button>
                    `;
                }).join('')}
            </div>

            <div class="mt-4 bg-[#F2E9DD] rounded-2xl px-4 py-3 flex items-center gap-3">
                ${SMALL_DOODLE_ICONS.home_tip}
                <p class="font-nunito font-bold text-xs text-slate-600 leading-snug">
                    Kumpulkan bintang di tiap sub-bab <b>Alfabet</b>, <b>Suku Kata</b>, <b>Kata</b>, hingga kuis <b>Kalimat</b>!
                </p>
            </div>
        </div>
    `;
}

function renderSubChapters(root) {
    const cat = DATA[state.categoryId];
    root.innerHTML = `
        <div class="view-enter">
            <div class="bg-gradient-to-r ${cat.color} border-4 border-white rounded-[1.8rem] p-4 text-white shadow-xl mb-4 flex items-center gap-3">
                <div class="w-14 h-14 shrink-0 rounded-2xl bg-white/95 flex items-center justify-center border-2 border-white shadow-sm">
                    ${SMALL_DOODLE_ICONS[cat.id]}
                </div>
                <div>
                    <h2 class="text-2xl font-bold leading-tight">${cat.name}</h2>
                    <p class="font-nunito font-bold text-white/95 text-xs">${cat.desc}</p>
                </div>
            </div>

            <div class="grid grid-cols-1 gap-3">
                ${cat.subChapters.map((sub, idx) => {
                    const stars = progress.stars[`${cat.id}_${idx}`] || 0;
                    return `
                        <div class="bg-white border-4 ${cat.borderSoft} rounded-[1.8rem] p-4 shadow-md flex flex-col gap-3">
                            <div class="flex items-start justify-between gap-2">
                                <div class="flex items-center gap-3 min-w-0">
                                    <div class="w-11 h-11 shrink-0 rounded-2xl ${cat.bgSoft} border-2 ${cat.borderSoft} ${cat.textAccent} font-bold text-xl flex items-center justify-center">
                                        ${idx + 1}
                                    </div>
                                    <div class="min-w-0">
                                        <h3 class="text-lg font-bold text-slate-800 leading-tight truncate">${sub.title}</h3>
                                        <p class="font-nunito font-bold text-slate-500 text-xs truncate">${sub.subtitle}</p>
                                    </div>
                                </div>
                                <div class="text-sm tracking-tight shrink-0 bg-amber-50 border-2 border-amber-200 px-2 py-1 rounded-xl">
                                    ${'⭐'.repeat(stars)}${'<span class="opacity-25">⭐</span>'.repeat(3 - stars)}
                                </div>
                            </div>
                            <div class="grid grid-cols-2 gap-2.5">
                                <button onclick="openLesson(${idx})"
                                    class="btn-3d btn-shadow-slate bg-sky-100 hover:bg-sky-200 text-sky-800 font-bold text-sm sm:text-base py-2.5 rounded-2xl border-2 border-white">
                                    📚 Belajar
                                </button>
                                <button onclick="startQuiz(${idx})"
                                    class="btn-3d ${cat.shadow} bg-gradient-to-b ${cat.color} text-white font-bold text-sm sm:text-base py-2.5 rounded-2xl border-2 border-white">
                                    🎮 Kuis 10 Soal
                                </button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderLesson(root) {
    const cat = DATA[state.categoryId];
    const sub = cat.subChapters[state.subIndex];
    const cards = getLessonCards();
    const card = cards[state.cardIndex];
    const progressPct = Math.round(((state.cardIndex + 1) / cards.length) * 100);
    const totalStars = Object.values(progress.stars).reduce((sum, stars) => sum + stars, 0);
    const lessonHint = cat.id === 'alfabet'
        ? 'Dengarkan bunyi huruf, lalu kenali gambar dan katanya.'
        : cat.id === 'suku_kata'
            ? 'Amati cara suku kata disusun, lalu ucapkan perlahan.'
            : 'Amati gambar dan baca kata dengan suara lantang.';
    let cardHTML = '';

    if (cat.id === 'alfabet') {
        const info = LETTER_BANK[card];
        const phonetic = getLetterPhonetic(card);
        cardHTML = `
            <div class="text-7xl sm:text-8xl font-bold text-orange-500 leading-none mb-2">
                ${card} <span class="text-orange-400">${card.toLowerCase()}</span>
            </div>
            <div class="text-sm font-nunito font-extrabold text-orange-600 bg-orange-50 inline-block px-3 py-1 rounded-full border border-orange-200 mb-2">
                Dibaca: "${phonetic}"
            </div>
            <div class="text-7xl sm:text-8xl my-3">${info.emoji}</div>
            <div class="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">${info.word}</div>
            <button onclick='speakSequence([{ text: "Huruf", rate: 0.78, pause: 200 }, { text: ${JSON.stringify(phonetic)}, rate: 0.66, pause: 380 }, { text: ${JSON.stringify(info.word)}, rate: 0.78, pause: 100 }], this)'
                class="btn-3d btn-shadow-amber bg-amber-400 text-slate-900 font-bold text-lg px-7 py-3 rounded-2xl border-2 border-white inline-flex items-center gap-2">
                <span>🔊</span> Dengarkan
            </button>
        `;
    } else if (cat.id === 'suku_kata') {
        const syllablePillColors = [
            'bg-emerald-50 border-emerald-300 text-emerald-800',
            'bg-sky-50 border-sky-300 text-sky-800',
            'bg-amber-50 border-amber-300 text-amber-800'
        ];

        if (card.parts.length === 1) {
            const syl = card.parts[0].toUpperCase();
            const letters = syl.split('');
            const seqSteps = [
                ...letters.map((l, i) => ({
                    selector: `.sk-letter-${i}`,
                    speech: l,
                    duration: 950,
                    rate: 0.56
                })),
                {
                    selector: `.sk-result`,
                    speech: syl,
                    duration: 1150,
                    rate: 0.62
                },
                ...(card.example ? [{
                    selector: `.sk-example`,
                    speech: card.example,
                    duration: 1250,
                    rate: 0.66
                }] : [])
            ];
            const seqJSON = JSON.stringify(seqSteps).replace(/'/g, '&#39;');

            cardHTML = `
                <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 my-4">
                    ${letters.map((l, i) => `
                        <button onclick='speakOneStep(${JSON.stringify(l)}, 0.56); playPop();'
                            class="sk-letter-${i} tile-transition btn-3d bg-orange-100 border-4 border-orange-300 text-orange-700 font-bold text-4xl sm:text-6xl w-16 h-16 sm:w-24 sm:h-24 rounded-3xl shadow-md flex items-center justify-center">
                            ${l}
                        </button>
                        ${i < letters.length - 1 ? `<span class="text-3xl sm:text-5xl font-bold text-slate-400">−</span>` : ''}
                    `).join('')}
                    <span class="text-3xl sm:text-5xl font-bold text-slate-400">=</span>
                    <button onclick='speakOneStep(${JSON.stringify(syl)}, 0.62); playPop();'
                        class="sk-result tile-transition btn-3d bg-emerald-500 border-4 border-emerald-600 text-white font-bold text-4xl sm:text-6xl px-5 sm:px-7 h-16 sm:h-24 rounded-3xl shadow-lg flex items-center justify-center">
                        ${syl}
                    </button>
                </div>

                <div class="sk-example tile-transition inline-flex items-center gap-3 bg-sky-50 border-4 border-sky-200 rounded-3xl px-5 py-3 my-3">
                    <span class="text-4xl sm:text-5xl">${card.emoji}</span>
                    <div class="text-left">
                        <div class="text-xs font-nunito font-extrabold text-sky-600 uppercase">Contoh Kata</div>
                        <div class="text-2xl sm:text-3xl font-bold text-slate-800">
                            <span class="text-emerald-600">${syl}</span> → ${card.example || syl}
                        </div>
                    </div>
                </div>

                <div class="mt-4">
                    <button onclick='playSpellingSequence(${seqJSON})'
                        class="btn-3d btn-shadow-amber bg-amber-400 text-slate-900 font-bold text-lg px-7 py-3 rounded-2xl border-2 border-white inline-flex items-center gap-2">
                        <span>🔊</span> Eja & Baca (${letters.join(' - ')} = ${syl})
                    </button>
                </div>
            `;
        } else {
            const seqSteps = [];
            card.parts.forEach((p, sIdx) => {
                const up = p.toUpperCase();
                up.split('').forEach((l, lIdx) => {
                    seqSteps.push({
                        selector: `.sk-p${sIdx}-l${lIdx}`,
                        speech: l,
                        duration: 900,
                        rate: 0.56
                    });
                });
                seqSteps.push({
                    selector: `.sk-p${sIdx}-res`,
                    speech: up,
                    duration: 1100,
                    rate: 0.62
                });
            });
            seqSteps.push({
                selector: `.sk-full-word`,
                speech: card.word,
                duration: 1300,
                rate: 0.66
            });
            const seqJSON = JSON.stringify(seqSteps).replace(/'/g, '&#39;');

            cardHTML = `
                <div class="text-6xl sm:text-7xl my-2">${card.emoji}</div>

                <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 my-4">
                    ${card.parts.map((p, sIdx) => {
                        const up = p.toUpperCase();
                        const letters = up.split('');
                        const colorCls = syllablePillColors[sIdx % syllablePillColors.length];
                        return `
                            <button onclick='speakOneStep(${JSON.stringify(up)}, 0.62); playPop();'
                                class="sk-p${sIdx}-res tile-transition btn-3d ${colorCls} border-4 rounded-3xl px-3.5 sm:px-4 py-2.5 shadow-sm flex flex-col items-center">
                                <div class="flex items-center gap-1 text-base sm:text-lg font-extrabold opacity-90">
                                    ${letters.map((l, lIdx) => `
                                        <span class="sk-p${sIdx}-l${lIdx} tile-transition px-1 rounded-lg">${l}</span>
                                        ${lIdx < letters.length - 1 ? `<span class="opacity-60">−</span>` : ''}
                                    `).join('')}
                                </div>
                                <div class="text-xs font-bold opacity-60 leading-none my-0.5">=</div>
                                <div class="text-2xl sm:text-3xl font-bold leading-tight">${up}</div>
                            </button>
                            ${sIdx < card.parts.length - 1 ? `<span class="text-2xl sm:text-3xl font-bold text-slate-400">+</span>` : ''}
                        `;
                    }).join('')}
                </div>

                <div class="sk-full-word tile-transition inline-flex items-center gap-2 bg-emerald-500 border-4 border-emerald-600 text-white font-bold text-3xl sm:text-4xl px-7 py-2.5 rounded-3xl shadow-md mb-4">
                    <span>→</span>
                    <span>${card.parts.map(p => p.toUpperCase()).join('-')}</span>
                </div>

                <div>
                    <button onclick='playSpellingSequence(${seqJSON})'
                        class="btn-3d btn-shadow-amber bg-amber-400 text-slate-900 font-bold text-lg px-7 py-3 rounded-2xl border-2 border-white inline-flex items-center gap-2">
                        <span>🔊</span> Eja Pelan & Baca
                    </button>
                </div>
            `;
        }
    } else if (cat.id === 'kata') {
        const words = card.text.split(' ');
        cardHTML = `
            <div class="text-7xl sm:text-8xl mb-3">${card.emoji}</div>
            <div class="flex flex-wrap items-center justify-center gap-2.5 mb-5">
                ${words.map(w => `
                    <span class="bg-sky-100 border-4 border-sky-300 text-sky-800 font-bold text-2xl sm:text-4xl px-4 py-2 rounded-2xl">${w}</span>
                `).join('')}
            </div>
            <button onclick='speakText(${JSON.stringify(card.text)}, this, 0.85)'
                class="btn-3d btn-shadow-amber bg-amber-400 text-slate-900 font-bold text-lg px-7 py-3 rounded-2xl border-2 border-white inline-flex items-center gap-2">
                <span>🔊</span> Dengarkan
            </button>
        `;
    }

    root.innerHTML = `
        <div class="activity-page lesson-page view-enter">
            <div class="activity-topbar">
                <button onclick="exitActivity()" aria-label="Keluar dari belajar" class="activity-close">×</button>
                <div class="activity-progress">
                    <div class="activity-progress-copy">
                        <span>${cat.name} · ${sub.title}</span>
                        <span>Kartu ${state.cardIndex + 1} / ${cards.length}</span>
                    </div>
                    <div class="activity-progress-track" role="progressbar" aria-label="Progres belajar" aria-valuenow="${progressPct}" aria-valuemin="0" aria-valuemax="100">
                        <span class="activity-progress-fill" style="width: ${progressPct}%; background: ${cat.cardBg}"></span>
                    </div>
                </div>
                <div class="activity-score" aria-label="${totalStars} bintang terkumpul">⭐ <span>${totalStars}</span></div>
            </div>

            <section class="lesson-panel">
                <div class="lesson-heading">
                    <span class="lesson-eyebrow">BELAJAR HARI INI</span>
                    <h1>${sub.title}</h1>
                    <p>${lessonHint}</p>
                </div>
                <div class="lesson-stage text-center">
                    ${cardHTML}
                </div>
            </section>

            <div class="lesson-navigation">
                <button onclick="changeCard(-1)" ${state.cardIndex === 0 ? 'disabled' : ''}
                    class="btn-3d lesson-nav-button disabled:opacity-40">
                    ← Kembali
                </button>
                <button onclick="changeCard(1)" ${state.cardIndex === cards.length - 1 ? 'disabled' : ''}
                    class="btn-3d lesson-nav-button lesson-nav-next disabled:opacity-40">
                    Lanjut →
                </button>
            </div>

            <button onclick="startQuiz()"
                class="btn-3d ${cat.shadow} lesson-start w-full bg-gradient-to-r ${cat.color} text-white font-bold text-lg py-3.5 rounded-3xl border-4 border-white">
                🎮 Latihan soal
            </button>
        </div>
    `;
}

function renderQuiz(root = document.getElementById('app-root')) {
    const cat = DATA[state.categoryId];
    const q = state.quizQuestions[state.quizIndex];
    const progressPct = Math.round(((state.quizIndex + 1) / state.quizQuestions.length) * 100);
    const titleText = cat.id === 'kalimat' ? 'Kuis Kalimat (10 Soal)' : `${cat.name} • ${cat.subChapters[state.subIndex].title}`;
    const totalStars = Object.values(progress.stars).reduce((sum, stars) => sum + stars, 0);
    const instruction = q.type === 'arrange'
        ? 'Ketuk kata atau huruf untuk menyusunnya, lalu periksa jawabanmu.'
        : 'Pilih satu jawaban yang paling tepat untuk melanjutkan.';

    let interactionHTML = '';
    if (q.type === 'mcq') {
        interactionHTML = `
            <div class="quiz-choices grid grid-cols-1 ${q.options[0].length <= 16 ? 'sm:grid-cols-2' : ''} gap-3 mt-5">
                ${q.options.map((opt, index) => `
                    <button data-opt="${opt.replace(/"/g, '&quot;')}"
                        onclick='answerMCQ(${JSON.stringify(opt)}, this)'
                        class="btn-3d quiz-choice bg-white hover:bg-sky-50 text-slate-800 font-bold text-lg sm:text-xl py-3.5 px-5 rounded-2xl border-4 border-slate-200 text-center">
                        <span class="quiz-choice-letter">${String.fromCharCode(65 + index)}</span>
                        <span class="quiz-choice-text">${opt}</span>
                    </button>
                `).join('')}
            </div>
        `;
    } else if (q.type === 'arrange') {
        const chosenWords = state.selectedTiles.map((tIdx) => `
            <button onclick="toggleTile(${tIdx})"
                class="btn-3d quiz-selected-tile text-white font-bold text-base sm:text-lg px-4 py-2 rounded-2xl border-2 shadow">
                ${q.tiles[tIdx]}
            </button>
        `).join('');

        const poolWords = q.tiles.map((tile, idx) => {
            const used = state.selectedTiles.includes(idx);
            return `
                <button onclick="toggleTile(${idx})" ${used || state.answered ? 'disabled' : ''}
                    class="btn-3d quiz-tile ${used ? 'opacity-25 scale-95' : 'bg-white hover:bg-amber-50 border-slate-200 btn-shadow-slate'} text-slate-800 font-bold text-base sm:text-lg px-4 py-2.5 rounded-2xl border-4">
                    ${tile}
                </button>
            `;
        }).join('');

        interactionHTML = `
            <div class="quiz-arrange mt-5">
                <div class="quiz-arrange-slot min-h-[68px] border-4 border-dashed rounded-3xl p-3 flex flex-wrap items-center justify-center gap-2 mb-4">
                    ${chosenWords || '<span class="font-nunito font-bold text-slate-400 text-sm">Ketuk kata/huruf di bawah untuk menyusun...</span>'}
                </div>
                <div class="quiz-tile-bank flex flex-wrap items-center justify-center gap-2.5 mb-5">
                    ${poolWords}
                </div>
                <div class="quiz-arrange-actions flex items-center justify-center gap-3">
                    <button onclick="clearTiles()" ${state.answered ? 'disabled' : ''}
                        class="btn-3d btn-shadow-slate bg-slate-200 text-slate-700 font-bold px-5 py-2.5 rounded-2xl border-2 border-white disabled:opacity-40">
                        🔄 Ulang
                    </button>
                    <button onclick="checkArrangeAnswer()" ${state.answered ? 'disabled' : ''}
                        class="btn-3d btn-shadow-green bg-emerald-500 text-white font-bold text-lg px-7 py-2.5 rounded-2xl border-2 border-white disabled:opacity-40">
                        Cek Jawaban ✓
                    </button>
                </div>
            </div>
        `;
    }

    root.innerHTML = `
        <div class="activity-page quiz-page view-enter">
            <div class="activity-topbar">
                <button onclick="exitActivity()" aria-label="Keluar dari kuis" class="activity-close">×</button>
                <div class="activity-progress">
                    <div class="activity-progress-copy">
                        <span>${titleText}</span>
                        <span>${state.quizIndex + 1} / ${state.quizQuestions.length}</span>
                    </div>
                    <div class="activity-progress-track" role="progressbar" aria-label="Progres kuis" aria-valuenow="${progressPct}" aria-valuemin="0" aria-valuemax="100">
                        <span class="activity-progress-fill" style="width: ${progressPct}%; background: ${cat.cardBg}"></span>
                    </div>
                </div>
                <div class="activity-score" aria-label="${totalStars} bintang terkumpul">⭐ <span>${totalStars}</span></div>
            </div>

            <section class="quiz-panel" aria-labelledby="quiz-question-title">
                <div class="quiz-prompt">
                    <span class="quiz-badge ${cat.bgSoft} ${cat.textAccent}">${q.badge}</span>
                    <h1 id="quiz-question-title">${q.prompt}</h1>
                    <p class="quiz-instruction">${instruction}</p>
                    <div class="quiz-illustration" aria-hidden="true">${q.emoji}</div>
                    <button onclick='speakText(${JSON.stringify(q.audioText)}, this, 0.85)'
                        class="btn-3d quiz-audio-button">
                        <span>🔊</span> Dengarkan soal
                    </button>
                </div>
                <div class="quiz-answer-area">
                    ${interactionHTML}
                </div>
                <div id="quiz-feedback" aria-live="polite"></div>
            </section>
        </div>
    `;
}

function renderResult(root) {
    const cat = DATA[state.categoryId];
    const stars = state.correctCount >= 8 ? 3 : (state.correctCount >= 5 ? 2 : (state.correctCount >= 1 ? 1 : 0));
    const msg = stars === 3 ? 'Luar Biasa!'
        : stars === 2 ? 'Kerja Bagus!'
        : 'Tetap Semangat!';
    const subMsg = stars === 3 ? 'Kamu hebat sekali! 🏆'
        : stars === 2 ? 'Terus berlatih ya! 👏'
        : 'Yuk coba lagi pasti bisa! 💪';

    const hasNextSub = cat.id !== 'kalimat' && state.subIndex < cat.subChapters.length - 1;

    const reviewHTML = state.missedItems.length > 0 ? `
        <div class="mt-5 bg-[#FFF9E6] border-4 border-[#FDE68A] rounded-3xl p-4 text-left">
            <h4 class="font-bold text-base text-[#92400E] mb-2">💡 Saran & Ulasan Belajar:</h4>
            <ul class="space-y-2">
                ${state.missedItems.slice(0, 5).map(m => `
                    <li class="bg-white rounded-2xl p-2.5 border-2 border-amber-100 text-xs font-nunito font-bold text-slate-700">
                        <div class="text-slate-500">${m.prompt}</div>
                        <div class="text-emerald-700 mt-0.5">✓ ${m.explanation}</div>
                    </li>
                `).join('')}
            </ul>
        </div>
    ` : `
        <div class="mt-5 bg-emerald-100 border-4 border-emerald-300 rounded-3xl p-3.5 text-emerald-800 font-nunito font-extrabold text-sm">
            🌟 Sempurna! Tidak ada jawaban yang salah!
        </div>
    `;

    root.innerHTML = `
        <div class="view-enter max-w-md mx-auto text-center pt-2">
            <div class="bg-[#D5F7EE] border-4 border-white rounded-[2.4rem] p-5 shadow-xl relative overflow-visible">
                <div class="flex items-end justify-center gap-2 -mt-10 mb-2">
                    <span class="text-4xl ${stars >= 1 ? 'drop-shadow-md' : 'opacity-25'} -rotate-12">⭐</span>
                    <span class="text-6xl ${stars >= 2 ? 'drop-shadow-lg' : 'opacity-25'} -mt-3">⭐</span>
                    <span class="text-4xl ${stars >= 3 ? 'drop-shadow-md' : 'opacity-25'} rotate-12">⭐</span>
                </div>

                <div class="flex justify-center my-1">
                    <svg class="w-24 h-24 animate-owl" viewBox="0 0 110 110" aria-hidden="true">
                        <path d="M40 34 L55 8 L70 34 Z" fill="#A855F7"/>
                        <circle cx="55" cy="8" r="5" fill="#FDE047"/>
                        <rect x="38" y="31" width="34" height="5" rx="2.5" fill="#18181B"/>
                        <circle cx="24" cy="40" r="11" fill="#A855F7"/>
                        <circle cx="24" cy="40" r="6" fill="#FFFFFF"/>
                        <circle cx="86" cy="40" r="11" fill="#A855F7"/>
                        <circle cx="86" cy="40" r="6" fill="#FFFFFF"/>
                        <path d="M18 82 C16 44 26 32 55 32 C84 32 94 44 92 82 C92 94 80 98 55 98 C30 98 18 94 18 82 Z" fill="#67E8F9"/>
                        <path d="M33 65 C33 88 77 88 77 65" fill="none" stroke="#18181B" stroke-width="5" stroke-linecap="round"/>
                        <ellipse cx="55" cy="66" rx="18" ry="15" fill="#38BDF8"/>
                        <path d="M55 62 L55 77" stroke="#18181B" stroke-width="4.5" stroke-linecap="round"/>
                        <ellipse cx="55" cy="62" rx="6" ry="4.5" fill="#18181B"/>
                        <ellipse cx="42" cy="51" rx="3.2" ry="5" fill="#18181B"/>
                        <ellipse cx="68" cy="51" rx="3.2" ry="5" fill="#18181B"/>
                    </svg>
                </div>

                <h2 class="text-3xl font-bold text-[#0F766E] mb-0.5">${msg}</h2>
                <p class="font-nunito font-extrabold text-sm text-slate-600 mb-4">${subMsg}</p>

                <div class="bg-white rounded-3xl p-4 shadow-inner border-2 border-emerald-100">
                    <div class="text-xs font-nunito font-extrabold text-slate-400 uppercase tracking-wider mb-2">Skor Kuis</div>
                    <div class="grid grid-cols-2 gap-3">
                        <div class="bg-emerald-50 border-2 border-emerald-200 rounded-2xl py-3 px-2">
                            <div class="text-3xl font-bold text-emerald-600">${state.correctCount}</div>
                            <div class="font-nunito font-extrabold text-xs text-emerald-800">Benar</div>
                        </div>
                        <div class="bg-rose-50 border-2 border-rose-200 rounded-2xl py-3 px-2">
                            <div class="text-3xl font-bold text-rose-500">${state.wrongCount}</div>
                            <div class="font-nunito font-extrabold text-xs text-rose-700">Salah</div>
                        </div>
                    </div>
                </div>

                ${reviewHTML}

                <div class="grid grid-cols-2 gap-3 mt-5">
                    <button onclick="startQuiz()"
                        class="btn-3d btn-shadow-orange bg-[#FF8533] text-white font-bold text-base py-3 rounded-2xl border-2 border-white">
                        🔄 Ulangi
                    </button>
                    ${hasNextSub ? `
                        <button onclick="openLesson(${state.subIndex + 1})"
                            class="btn-3d ${cat.shadow} bg-gradient-to-r ${cat.color} text-white font-bold text-base py-3 rounded-2xl border-2 border-white">
                            Lanjut →
                        </button>
                    ` : `
                        <button onclick="goHome()"
                            class="btn-3d btn-shadow-blue bg-[#1B96FF] text-white font-bold text-base py-3 rounded-2xl border-2 border-white">
                            🏠 Beranda
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
}

/**
 * BOOTSTRAP
 */
window.onload = function () {
    const soundIcon = document.getElementById('sound-icon');
    if (soundIcon) soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
    if ('speechSynthesis' in window) {
        refreshVoices();
        window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
    updateTempoButtons();
    updateOpeningGreeting();
    renderLoginAvatars();

    const nameInput = document.getElementById('login-name-input');
    if (nameInput) {
        nameInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') saveLoginProfile();
        });
    }
    const loginModal = document.getElementById('login-modal');
    if (loginModal) {
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) closeLoginModal();
        });
    }
    const voiceModal = document.getElementById('voice-modal');
    if (voiceModal) {
        voiceModal.addEventListener('click', (e) => {
            if (e.target === voiceModal) closeVoiceModal();
        });
    }

    render();
};
