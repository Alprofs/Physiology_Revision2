/* ============ state ============ */
let queue = [];          // [{q,a,img,note,secName,secId,key}]
let idx = 0;
let mode = 'essay';      // essay (default) | mcq
let revealed = false;
let answered = false;
let missed = [];         // questions missed in this run
let runTitle = '';
let correctCount = 0;
let currentSectionId = null;
const LS_KEY = 'physio_rev2_progress_v1';

/* ============ helpers ============ */
function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
function totalQuestions() {
    return SECTIONS.reduce((n, s) => n + s.questions.length, 0);
}
function loadProgress() {
    try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}'); } catch (e) { return {}; }
}
function saveProgress(obj) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(obj)); } catch (e) {}
}

/* ============ home ============ */
function renderHome() {
    const grid = document.getElementById('sections-grid');
    const prog = loadProgress();
    let html = '';
    SECTIONS.forEach(sec => {
        const done = prog[sec.id] ? prog[sec.id].done || 0 : 0;
        html += `
        <button type="button" class="duo-card duo-card-${sec.color}" onclick="startSection('${sec.id}')">
            <div class="card-icon-bubble">
                <svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-7 14H7v-2h5v2zm5-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
            </div>
            <div class="card-content">
                <h2>${esc(sec.name)}</h2>
                <p>${esc(sec.desc)}</p>
                <span class="q-count">${sec.questions.length} questions${done ? ' · ' + done + ' done' : ''}</span>
            </div>
            <span class="card-arrow">
                <svg viewBox="0 0 24 24" class="svg-arrow"><path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6l-1.41-1.41z"/></svg>
            </span>
        </button>`;
    });
    html += `
        <button type="button" class="duo-card duo-card-yellow" onclick="startAll()">
            <div class="card-icon-bubble">
                <svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M12 2l2.4 6.9H22l-6 4.4 2.3 7-6.3-4.6L5.7 20l2.3-7-6-4.4h7.6z"/></svg>
            </div>
            <div class="card-content">
                <h2>Mixed exam</h2>
                <p>All ${totalQuestions()} questions from the six sections, in sheet order</p>
            </div>
            <span class="card-arrow">
                <svg viewBox="0 0 24 24" class="svg-arrow"><path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6l-1.41-1.41z"/></svg>
            </span>
        </button>
        <button type="button" class="duo-card duo-card-blue" onclick="openNumbers()">
            <div class="card-icon-bubble">
                <svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M4 4h16v2H4zm0 5h10v2H4zm0 5h16v2H4zm0 5h10v2H4z"/></svg>
            </div>
            <div class="card-content">
                <h2>الزيتونة · Numbers</h2>
                <p>Every number in the sheet, one screen</p>
            </div>
            <span class="card-arrow">
                <svg viewBox="0 0 24 24" class="svg-arrow"><path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6l-1.41-1.41z"/></svg>
            </span>
        </button>`;
    grid.innerHTML = html;
}

/* ============ start ============ */
function buildQueue(list, title, sectionId) {
    queue = list.map((q, i) => Object.assign({}, q, { key: (sectionId || 'all') + ':' + i }));
    idx = 0; missed = []; correctCount = 0; runTitle = title; currentSectionId = sectionId;
    document.getElementById('sec-info').innerText = title;
    showScreen('quiz-screen');
    renderQuestion();
}

function startSection(id) {
    const sec = SECTIONS.find(s => s.id === id);
    if (!sec) return;
    buildQueue(sec.questions, sec.name, sec.id);
}
function startAll() {
    const all = [];
    SECTIONS.forEach(s => s.questions.forEach(q => all.push(Object.assign({}, q, { secName: s.name }))));
    buildQueue(all, 'Mixed exam', null);
}

/* ============ question render ============ */
function renderQuestion() {
    const q = queue[idx];
    if (!q) return;
    revealed = false;
    answered = false;

    document.getElementById('counter').innerText = (idx + 1) + ' / ' + queue.length;
    document.getElementById('bar').style.width = ((idx + 1) / queue.length * 100) + '%';
    document.getElementById('mode-badge').innerText = mode === 'essay' ? 'Essay' : 'MCQ';
    document.getElementById('sec-info').innerText = q.secName ? (q.secName + ' · ' + runTitle) : runTitle;

    // question text: highlight the blank
    let stem = esc(q.q).replace(/_{3,}/g, '<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>');
    document.getElementById('q-txt').innerHTML = stem;

    // image
    const wrap = document.getElementById('q-img-wrapper');
    const img = document.getElementById('q-img');
    const loader = document.getElementById('img-loader');
    if (q.img) {
        wrap.style.display = 'flex';
        if (img.getAttribute('data-src') === q.img && img.style.display === 'block') {
            loader.style.display = 'none';
        } else {
            img.style.display = 'none';
            img.classList.remove('loaded');
            loader.style.display = 'flex';
            img.setAttribute('data-src', q.img);
            const pre = new Image();
            pre.onload = () => { img.src = q.img; img.style.display = 'block'; loader.style.display = 'none'; setTimeout(() => img.classList.add('loaded'), 20); };
            pre.onerror = () => { loader.innerHTML = '<span>Image unavailable</span>'; };
            pre.src = q.img;
        }
    } else {
        wrap.style.display = 'none';
        img.removeAttribute('data-src');
        img.src = '';
    }

    // reset panels
    document.getElementById('answer-card').style.display = 'none';
    document.getElementById('essay-box').style.display = 'none';
    document.getElementById('opt-box').style.display = 'none';
    document.getElementById('essay-input').value = '';
    document.getElementById('essay-input').style.display = 'block';
    document.getElementById('reveal-btn').style.display = 'flex';

    if (mode === 'mcq') {
        const opts = buildOptions(q);
        if (opts) {
            renderMCQ(q, opts);
        } else {
            mode = 'essay';
            document.getElementById('mode-badge').innerText = 'Essay';
            document.getElementById('essay-box').style.display = 'block';
        }
    } else {
        document.getElementById('essay-box').style.display = 'block';
    }
    document.getElementById('quiz-body').scrollTop = 0;
    window.scrollTo(0, 0);
}

function answerToString(a) {
    return Array.isArray(a) ? a.join(' | ') : String(a);
}

function buildOptions(q) {
    if (Array.isArray(q.a)) return null;                 // list answers: essay only
    const pool = [];
    const sec = SECTIONS.find(s => s.id === (currentSectionId || ''));
    const source = sec ? sec.questions : queue;
    source.forEach(o => {
        if (!Array.isArray(o.a)) pool.push(String(o.a));
    });
    const target = String(q.a);
    const isNum = /\d/.test(target);
    let cands = pool.filter(t => t !== target && (/\d/.test(t) === isNum));
    cands = Array.from(new Set(cands));
    if (cands.length < 3) {
        cands = Array.from(new Set(pool.filter(t => t !== target)));
    }
    if (cands.length < 3) return null;
    const picked = shuffle(cands).slice(0, 3);
    return shuffle([target].concat(picked));
}

function renderMCQ(q, opts) {
    document.getElementById('opt-box').style.display = 'flex';
    const box = document.getElementById('opt-box');
    box.innerHTML = '';
    opts.forEach(o => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'option-btn';
        b.innerText = o;
        b.onclick = () => {
            if (answered) return;
            answered = true;
            const ok = o === String(q.a);
            if (ok) { b.classList.add('correct'); correctCount++; }
            else {
                b.classList.add('wrong');
                Array.from(box.children).forEach(c => { if (c.innerText === String(q.a)) c.classList.add('correct'); });
                missed.push(q);
            }
            showAnswerCard(q);
        };
        box.appendChild(b);
    });
}

function revealAnswer() {
    if (revealed) return;
    revealed = true;
    showAnswerCard(queue[idx]);
}

function showAnswerCard(q) {
    document.getElementById('answer-card').style.display = 'block';
    const at = document.getElementById('answer-text');
    if (Array.isArray(q.a)) {
        at.innerHTML = '<ul class="ans-list">' + q.a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
    } else {
        at.innerHTML = '<div class="ans-line">' + esc(q.a) + '</div>';
    }
    const noteEl = document.getElementById('answer-note');
    if (q.note) { noteEl.style.display = 'block'; noteEl.innerHTML = '⚠️ ' + esc(q.note); }
    else { noteEl.style.display = 'none'; }
    // in essay mode, hide the input after revealing
    if (mode === 'essay') {
        document.getElementById('essay-input').style.display = 'none';
        document.getElementById('reveal-btn').style.display = 'none';
    }
    document.getElementById('answer-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function grade(ok) {
    const q = queue[idx];
    if (ok) { correctCount++; } else { if (!missed.includes(q)) missed.push(q); }
    goNext();
}

/* ============ navigation ============ */
function goNext() {
    if (idx < queue.length - 1) { idx++; renderQuestion(); }
    else { finishRun(); }
}
function goPrev() {
    if (idx > 0) { idx--; renderQuestion(); }
}

function finishRun() {
    const total = queue.length;
    const pct = total ? Math.round(correctCount / total * 100) : 0;
    if (currentSectionId) {
        const prog = loadProgress();
        prog[currentSectionId] = { done: total, score: pct };
        saveProgress(prog);
    }
    document.getElementById('done-emoji').innerText = pct >= 80 ? '🎉' : (pct >= 50 ? '💪' : '📚');
    document.getElementById('done-title').innerText = pct >= 80 ? 'Strong pass' : 'Keep going';
    document.getElementById('done-msg').innerHTML = 'You got <b>' + correctCount + '</b> of <b>' + total + '</b> (' + pct + '%).' +
        (missed.length ? '<br>' + missed.length + ' question(s) to review again.' : '<br>Nothing left behind. 👌');
    document.getElementById('repeat-btn').style.display = missed.length ? 'flex' : 'none';
    showScreen('done-screen');
}

function repeatMistakes() {
    const list = missed.slice();
    if (!list.length) return;
    buildQueue(list, runTitle + ' · missed', currentSectionId);
}

function toggleMode() {
    mode = (mode === 'essay') ? 'mcq' : 'essay';
    renderQuestion();
}

/* ============ numbers ============ */
function openNumbers() {
    const body = document.getElementById('numbers-body');
    body.innerHTML = NUMBERS.map(g => `
        <div class="num-card">
            <h3>${esc(g.sec)}</h3>
            <table>${g.rows.map(r => `<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td></tr>`).join('')}</table>
        </div>`).join('');
    showScreen('numbers-screen');
}

/* ============ screens ============ */
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
    history.pushState({ screen: id }, '', '#' + id);
}
function goHome(push) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('home-screen').classList.add('active');
    renderHome();
    if (push !== false) history.pushState({ screen: 'home-screen' }, '', '#home-screen');
}
window.addEventListener('popstate', (e) => {
    const id = (e.state && e.state.screen) || 'home-screen';
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active'); else document.getElementById('home-screen').classList.add('active');
});

function triggerCamouflageFlash() {
    const el = document.querySelector('.author-name');
    if (!el) return;
    el.classList.add('flash-triggered');
    setTimeout(() => el.classList.remove('flash-triggered'), 1100);
}

/* ============ keyboard ============ */
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('quiz-screen').classList.contains('active')) return;
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === ' ' && mode === 'essay' && !revealed && document.activeElement.id !== 'essay-input') { e.preventDefault(); revealAnswer(); }
});

renderHome();
