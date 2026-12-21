/* ============ state ============ */
let queue = [];
let idx = 0;
let mode = 'essay';        // essay is the default
let sub = 0;               // step inside a question (MCQ mode)
let subList = [];          // MCQ steps for the current question
let revealed = false;
let answered = false;
let missed = [];
let runTitle = '';
let correctCount = 0;
let currentSectionId = null;
let lastScreen = 'home-screen';
const LS_KEY = 'physio_rev2_progress_v2';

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
function uniqueAll() {
    const seen = new Set();
    const out = [];
    const ordered = SECTIONS.filter(s => s.id !== 'exams').concat(SECTIONS.filter(s => s.id === 'exams'));
    ordered.forEach(s => s.questions.forEach(q => {
        const k = String(q.q) + '\u0001' + JSON.stringify(q.a) + '\u0001' + (q.img || '');
        if (seen.has(k)) return;
        seen.add(k);
        out.push(Object.assign({}, q, { secName: s.name }));
    }));
    return out;
}
function totalQuestions() { return uniqueAll().length; }
function loadProgress() { try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}'); } catch (e) { return {}; } }
function saveProgress(o) { try { localStorage.setItem(LS_KEY, JSON.stringify(o)); } catch (e) {} }
function sectionOf(id) { return SECTIONS.find(s => s.id === id); }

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
                <p>All ${totalQuestions()} questions from the ${SECTIONS.length} sections, shuffled</p>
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
    idx = 0; sub = 0; missed = []; correctCount = 0; runTitle = title; currentSectionId = sectionId;
    showScreen('quiz-screen');
    renderQuestion();
}
function startSection(id) {
    const sec = sectionOf(id);
    if (!sec) return;
    buildQueue(sec.questions, sec.name, sec.id);
}
function startAll() {
    buildQueue(shuffle(uniqueAll()), 'Mixed exam', null);
}

/* ============ MCQ steps ============ */
function pickDistractors(q, n) {
    let pool = (q.d || []).filter(t => t !== String(q.a));
    pool = Array.from(new Set(pool));
    if (pool.length < n) {
        const sec = sectionOf(currentSectionId || '');
        const source = sec ? sec.questions : queue;
        const isNum = /\d/.test(String(q.a));
        const extra = source
            .filter(o => !Array.isArray(o.a))
            .map(o => String(o.a))
            .filter(t => t !== String(q.a) && (/\d/.test(t) === isNum));
        pool = Array.from(new Set(pool.concat(extra)));
    }
    return shuffle(pool).slice(0, n);
}

function buildSteps(q) {
    if (Array.isArray(q.a) && q.topic) {
        const steps = q.a.map(item => {
            const opts = shuffle([item].concat(pickDistractors(q, 3)));
            return { stem: 'Which of the following is ' + q.topic + '?', opts: opts, ans: item, img: q.img };
        });
        if (q.a.length >= 3 && q.d && q.d.length) {
            const wrong = q.d[0];
            const opts = shuffle([q.a[0], q.a[1], q.a[2], wrong]);
            steps.push({ stem: 'Which of the following is NOT ' + q.topic + '?', opts: opts, ans: wrong, img: q.img });
        }
        return steps;
    }
    if (Array.isArray(q.a)) return [];
    const opts = shuffle([String(q.a)].concat(pickDistractors(q, 3)));
    return [{ stem: q.q, opts: opts, ans: String(q.a), img: q.img }];
}

/* ============ render ============ */
function setModeUI() {
    const badge = document.getElementById('mode-badge');
    const btn = document.getElementById('mode-btn');
    badge.innerText = mode === 'essay' ? 'Essay' : 'MCQ';
    btn.classList.toggle('mode-btn-on', mode === 'essay');
}

function renderQuestion() {
    const q = queue[idx];
    if (!q) return;
    revealed = false;
    answered = false;

    const counterEl = document.getElementById('counter');
    document.getElementById('bar').style.width = ((idx + 1) / queue.length * 100) + '%';
    setModeUI();
    document.getElementById('sec-info').innerText = q.secName ? (q.secName + ' · ' + runTitle) : runTitle;

    subList = (mode === 'mcq') ? buildSteps(q) : [];
    if (mode === 'mcq' && subList.length === 0) {
        mode = 'essay';
        setModeUI();
    }
    const step = (mode === 'mcq') ? subList[sub] : null;

    counterEl.innerText = (idx + 1) + ' / ' + queue.length + ((mode === 'mcq' && subList.length > 1) ? (' · ' + (sub + 1) + '/' + subList.length) : '');

    const stemRaw = step ? step.stem : q.q;
    document.getElementById('q-txt').innerHTML = esc(stemRaw).replace(/_{3,}/g, '<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>');

    const imgSrc = step ? step.img : q.img;
    const wrap = document.getElementById('q-img-wrapper');
    const img = document.getElementById('q-img');
    const loader = document.getElementById('img-loader');
    if (imgSrc) {
        wrap.style.display = 'flex';
        if (img.getAttribute('data-src') === imgSrc && img.style.display === 'block') {
            loader.style.display = 'none';
        } else {
            img.style.display = 'none';
            img.classList.remove('loaded');
            loader.style.display = 'flex';
            img.setAttribute('data-src', imgSrc);
            const pre = new Image();
            pre.onload = () => { img.src = imgSrc; img.style.display = 'block'; loader.style.display = 'none'; setTimeout(() => img.classList.add('loaded'), 20); };
            pre.onerror = () => { loader.innerHTML = '<span>Image unavailable</span>'; };
            pre.src = imgSrc;
        }
    } else {
        wrap.style.display = 'none';
        img.removeAttribute('data-src');
        img.src = '';
    }

    document.getElementById('answer-card').style.display = 'none';
    document.getElementById('essay-box').style.display = 'none';
    document.getElementById('opt-box').style.display = 'none';
    document.getElementById('essay-input').value = '';
    document.getElementById('essay-input').style.display = 'block';
    document.getElementById('reveal-btn').style.display = 'flex';

    if (mode === 'mcq' && step) {
        renderMCQ(step);
    } else {
        document.getElementById('essay-box').style.display = 'block';
    }
    document.getElementById('quiz-body').scrollTop = 0;
}

function renderMCQ(step) {
    const box = document.getElementById('opt-box');
    box.style.display = 'flex';
    box.innerHTML = '';
    step.opts.forEach(o => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'option-btn';
        b.innerText = o;
        b.onclick = () => {
            if (answered) return;
            answered = true;
            const ok = (o === step.ans);
            if (ok) { b.classList.add('correct'); correctCount++; }
            else {
                b.classList.add('wrong');
                Array.from(box.children).forEach(c => { if (c.innerText === step.ans) c.classList.add('correct'); });
                missed.push(queue[idx]);
            }
        };
        box.appendChild(b);
    });
}

function revealAnswer() {
    if (revealed) return;
    revealed = true;
    const q = queue[idx];
    const card = document.getElementById('answer-card');
    card.style.display = 'block';
    const at = document.getElementById('answer-text');
    if (Array.isArray(q.a)) {
        at.innerHTML = '<ul class="ans-list">' + q.a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
    } else {
        at.innerHTML = '<div class="ans-line">' + esc(q.a) + '</div>';
    }
    const noteEl = document.getElementById('answer-note');
    if (q.note) { noteEl.style.display = 'block'; noteEl.innerHTML = '⚠️ ' + esc(q.note); }
    else { noteEl.style.display = 'none'; }
    document.getElementById('essay-input').style.display = 'none';
    document.getElementById('reveal-btn').style.display = 'none';
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function grade(ok) {
    if (ok) correctCount++;
    else if (!missed.includes(queue[idx])) missed.push(queue[idx]);
    goNext();
}

/* ============ navigation ============ */
function goNext() {
    if (mode === 'mcq' && subList.length && sub < subList.length - 1) { sub++; renderQuestion(); return; }
    if (idx < queue.length - 1) { idx++; sub = 0; renderQuestion(); }
    else finishRun();
}
function goPrev() {
    if (mode === 'mcq' && sub > 0) { sub--; renderQuestion(); return; }
    if (idx > 0) { idx--; sub = 0; renderQuestion(); }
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
    sub = 0;
    renderQuestion();
}

/* ============ zaytouna ============ */
function openZaytouna() {
    const body = document.getElementById('zaytouna-body');
    let html = '';
    ZAYTOUNA.forEach(g => {
        html += `<div class="z-card"><h3>${esc(g.sec)} <span class="z-ar">${esc(g.ar)}</span></h3><ul>` +
            g.points.map(p => '<li>' + p + '</li>').join('') + '</ul></div>';
    });
    html += `<div class="z-card z-traps"><h3>غلطات في الشيت</h3><ul>` + TRAPS.map(t => '<li>' + t + '</li>').join('') + '</ul></div>';
    body.innerHTML = html;
    showScreen('zaytouna-screen');
}
function closeZaytouna() {
    showScreen(lastScreen === 'quiz-screen' ? 'quiz-screen' : 'home-screen');
}

/* ============ screens ============ */
function showScreen(id) {
    if (id !== 'zaytouna-screen') lastScreen = id;
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
    document.body.setAttribute('data-screen', id);
    history.pushState({ screen: id }, '', '#' + id);
}
function goHome() {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('home-screen').classList.add('active');
    document.body.setAttribute('data-screen', 'home-screen');
    lastScreen = 'home-screen';
    renderHome();
    history.pushState({ screen: 'home-screen' }, '', '#home-screen');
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

document.addEventListener('keydown', (e) => {
    if (!document.getElementById('quiz-screen').classList.contains('active')) return;
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft') goPrev();
});

renderHome();
