/* ==========================================================================
   Physiology Practical Revision · Part 2
   Same flow as the Cogno sheet app: Curtain/Essay mode is the default and the
   answer choices stay on screen in it; the eye button switches to MCQ grading.
   ========================================================================== */

let queue = [];              // questions of the current run
let idx = 0;                 // position in the queue
let sub = 0;                 // step inside a list-answer question (MCQ)
let steps = [];              // MCQ steps of the current question
let isEssayMode = true;      // Curtain / Essay mode is ON by default
let runTitle = '';
let currentSectionId = null;
let missed = [];
let correctCount = 0;
let lastScreen = 'home-screen';

const LS_KEY = 'physio_rev2_answers_v3';   // one record per question, written the moment it is answered
const R2_KEY = 'physio_rev2_round2_v1';    // the second round: questions he added by hand or keeps missing

/* ---------------- helpers ---------------- */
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
function qKey(q) { return String(q.q); }

function loadStore() {
    try {
        const raw = localStorage.getItem(LS_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
}
function persistStore(st) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(st)); return true; }
    catch (e) { return false; }
}
/* an answer is saved per question, not per section: a question he solved stays
   solved even if he leaves in the middle and comes back tomorrow */
function recordAnswer(q, pick, correct) {
    const st = loadStore();
    const prev = st[qKey(q)] || {};
    st[qKey(q)] = Object.assign({}, prev, { pick: pick, correct: correct, done: true, at: Date.now() });
    persistStore(st);
}
function recordReveal(q) {
    const st = loadStore();
    const prev = st[qKey(q)] || {};
    st[qKey(q)] = Object.assign({}, prev, { revealed: true, at: Date.now() });
    persistStore(st);
}
function answeredCount(questions) {
    const st = loadStore();
    let n = 0;
    questions.forEach(q => { const r = st[qKey(q)]; if (r && (r.done || r.revealed)) n++; });
    return n;
}
function sectionOf(id) { return SECTIONS.find(s => s.id === id); }

/* ---------------- second round ----------------
   Same idea as the Morphology_3 mistakes list: a question stays in the round
   until it is passed. He adds one by hand from the curtain, and a wrong MCQ
   answer drops it in on its own. */
function loadR2() {
    try {
        const raw = localStorage.getItem(R2_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
}
function saveR2(o) {
    try { localStorage.setItem(R2_KEY, JSON.stringify(o)); return true; }
    catch (e) { return false; }
}
function r2Entry(q) {
    return loadR2()[qKey(q)] || { added: false, wrong: 0, right: 0, unresolved: false };
}
function inRound2(q) { return !!r2Entry(q).unresolved; }
function toggleRound2(q) {
    const all = loadR2();
    const k = qKey(q);
    const e = all[k] || { added: false, wrong: 0, right: 0, unresolved: false };
    if (e.unresolved) { e.unresolved = false; e.added = false; }
    else { e.unresolved = true; e.added = true; }
    all[k] = e;
    saveR2(all);
}
function markRound2(q, correct) {
    const all = loadR2();
    const k = qKey(q);
    const e = all[k] || { added: false, wrong: 0, right: 0, unresolved: false };
    if (correct) {
        e.right++;
        if (e.unresolved && !e.added) e.unresolved = false;   // passed on its own
    } else {
        e.wrong++;
        e.unresolved = true;                                  // missed: comes back in round 2
    }
    all[k] = e;
    saveR2(all);
}
function round2List() {
    const all = loadR2();
    return uniqueAll().filter(q => { const e = all[qKey(q)]; return !!(e && e.unresolved); });
}
function round2Count() { return round2List().length; }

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

/* ---------------- home ---------------- */
function renderHome() {
    const grid = document.getElementById('sections-grid');
    /* the order he asked for: previous-exam (بصمجة) questions first, then every
       section, then the all-questions exam, and الزيتونة last of all */
    const ordered = SECTIONS.filter(s => s.id === 'exams')
        .concat(SECTIONS.filter(s => s.id !== 'exams'));
    let html = '';
    ordered.forEach(sec => {
        const done = answeredCount(sec.questions);
        html += `
        <button type="button" class="duo-card duo-card-${sec.color}" onclick="startSection('${sec.id}')">
            <div class="card-icon-bubble">
                <svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-7 14H7v-2h5v2zm5-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
            </div>
            <div class="card-content">
                <h2>${esc(sec.name)} <span class="card-ar">${esc(sec.ar || '')}</span></h2>
                <p>${esc(sec.desc)}</p>
                <span class="q-count">${done ? done + ' of ' + sec.questions.length + ' done' : sec.questions.length + ' questions'}</span>
            </div>
            <span class="card-arrow">
                <svg viewBox="0 0 24 24" class="svg-arrow"><path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6l-1.41-1.41z"/></svg>
            </span>
        </button>`;
    });
    const mixedDone = answeredCount(uniqueAll());
    const r2n = round2Count();
    html += `
        <button type="button" class="duo-card duo-card-yellow" onclick="startAll()">
            <div class="card-icon-bubble">
                <svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M12 2l2.4 6.9H22l-6 4.4 2.3 7-6.3-4.6L5.7 20l2.3-7-6-4.4h7.6z"/></svg>
            </div>
            <div class="card-content">
                <h2>Mixed exam <span class="card-ar">كل الأسئلة</span></h2>
                <p>All ${totalQuestions()} questions from the ${SECTIONS.length} sections, shuffled</p>
                <span class="q-count">${mixedDone ? mixedDone + ' of ' + totalQuestions() + ' done' : totalQuestions() + ' questions'}</span>
            </div>
            <span class="card-arrow">
                <svg viewBox="0 0 24 24" class="svg-arrow"><path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6l-1.41-1.41z"/></svg>
            </span>
        </button>
        <button type="button" class="duo-card duo-card-round2${r2n ? '' : ' is-empty'}" onclick="startRound2()">
            <div class="card-icon-bubble">
                <svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M17 3H7a2 2 0 0 0-2 2v16l7-3l7 3V5a2 2 0 0 0-2-2z"/></svg>
            </div>
            <div class="card-content">
                <h2>Round 2 <span class="card-ar">الجولة التانية</span></h2>
                <p>الأسئلة اللي مش حافظها: بتتجمّع من وضع الستارة ومن الغلط في الأسئلة</p>
                <span class="q-count">${r2n ? r2n + ' question' + (r2n > 1 ? 's' : '') + ' waiting' : 'مفيش أسئلة لسه · ضيف من جوه السؤال'}</span>
            </div>
            <span class="card-arrow">
                <svg viewBox="0 0 24 24" class="svg-arrow"><path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6l-1.41-1.41z"/></svg>
            </span>
        </button>
        <button type="button" class="duo-card duo-card-zaytouna" onclick="openZaytouna()">
            <div class="card-icon-bubble">
                <svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M17 3c-6 0-11 4-11 10 0 1.6.4 3 1 4.3C4.8 18.4 3 20.7 3 20.7l1.4 1.3S6.2 19.6 8.3 18.4c1.3.7 2.9 1.1 4.7 1.1 6 0 8-5.5 8-11V3h-4z"/></svg>
            </div>
            <div class="card-content">
                <h2>الزيتونة</h2>
                <p>زيتونة كل قسم: اللي الدكتور مركز عليه والغلطات اللي في الشيت</p>
                <span class="q-count">${ZAYTOUNA.length} sections</span>
            </div>
            <span class="card-arrow">
                <svg viewBox="0 0 24 24" class="svg-arrow"><path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6l-1.41-1.41z"/></svg>
            </span>
        </button>`;
    grid.innerHTML = html;
}

/* ---------------- start a run ---------------- */
function pickDistractors(q, n, pool) {
    let opts = (q.d || []).filter(t => t !== String(q.a));
    opts = Array.from(new Set(opts));
    if (opts.length < n && pool) {
        const isNum = /\d/.test(String(q.a));
        const extra = pool
            .filter(o => !Array.isArray(o.a))
            .map(o => String(o.a))
            .filter(t => t !== String(q.a) && (/\d/.test(t) === isNum));
        opts = Array.from(new Set(opts.concat(extra)));
    }
    return shuffle(opts).slice(0, n);
}

function mcqStepsFor(q, pool) {
    if (Array.isArray(q.a) && q.topic) {
        const built = q.a.map(item => {
            const opts = shuffle([item].concat(pickDistractors(q, 3, pool)));
            return { stem: 'Which of the following is ' + q.topic + '?', opts: opts, ans: item, img: q.img };
        });
        if (q.a.length >= 3 && q.d && q.d.length) {
            const wrong = q.d[0];
            const opts = shuffle([q.a[0], q.a[1], q.a[2], wrong]);
            built.push({ stem: 'Which of the following is NOT ' + q.topic + '?', opts: opts, ans: wrong, img: q.img });
        }
        return built;
    }
    if (Array.isArray(q.a)) return [];
    return [{ stem: q.q, opts: shuffle([String(q.a)].concat(pickDistractors(q, 3, pool))), ans: String(q.a), img: q.img }];
}

function buildQueue(list, title, sectionId) {
    const pool = sectionId ? (sectionOf(sectionId) || { questions: list }).questions : list;
    const store = loadStore();
    queue = list.map(q => {
        const item = Object.assign({}, q);
        item.mcq = mcqStepsFor(q, pool);
        item.essayOpts = (typeof q.a === 'string')
            ? shuffle([String(q.a)].concat(pickDistractors(q, 3, pool)))
            : null;
        item.pick = null;
        item.done = false;
        item.wrong = false;
        item.revealed = false;
        const rec = store[qKey(q)];
        if (rec) {
            item.pick = rec.pick || null;
            if (rec.done) { item.done = true; item.wrong = rec.correct === false; }
            if (rec.revealed) item.revealed = true;
        }
        return item;
    });
    idx = 0; sub = 0; steps = [];
    correctCount = queue.filter(item => item.done && !item.wrong).length;
    missed = queue.filter(item => item.done && item.wrong);
    runTitle = title; currentSectionId = sectionId;
    /* coming back to a section picks up at the first question he has not done */
    if (sectionId) {
        const firstOpen = queue.findIndex(item => !(item.done || item.revealed));
        if (firstOpen > 0) idx = firstOpen;
    }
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

function startRound2() {
    const list = round2List();
    if (!list.length) return;
    buildQueue(shuffle(list), 'Round 2 · ' + list.length + ' questions', null);
}

/* ---------------- mode ---------------- */
function applyModeUI() {
    const badge = document.getElementById('mode-badge');
    const btn = document.getElementById('study-mode-toggle');
    if (badge) {
        badge.innerText = isEssayMode ? 'Curtain / Essay' : 'MCQ Mode';
        badge.style.background = isEssayMode ? '#E6F9D5' : '#F0F0F0';
        badge.style.color = isEssayMode ? '#46A302' : '#666';
    }
    if (btn) {
        btn.style.color = isEssayMode ? '#58CC02' : '#777';
        btn.style.borderColor = isEssayMode ? '#58CC02' : 'var(--border-color)';
    }
}

function toggleStudyMode() {
    isEssayMode = !isEssayMode;
    sub = 0;
    applyModeUI();
    renderQuestion();
}

/* ---------------- render ---------------- */
function renderQuestion() {
    const q = queue[idx];
    if (!q) return;

    document.getElementById('bar').style.width = ((idx + 1) / queue.length * 100) + '%';
    document.getElementById('round-info').innerText = runTitle;
    applyModeUI();

    steps = (!isEssayMode) ? (q.mcq || []) : [];
    if (!isEssayMode && steps.length === 0) { isEssayMode = true; applyModeUI(); }
    const step = (!isEssayMode) ? steps[sub] : null;

    const counterEl = document.getElementById('counter');
    counterEl.innerText = (idx + 1) + ' / ' + queue.length +
        ((!isEssayMode && steps.length > 1) ? (' · ' + (sub + 1) + '/' + steps.length) : '');

    const stemRaw = step ? step.stem : q.q;
    document.getElementById('q-txt').innerHTML = esc(stemRaw).replace(/_{3,}/g, '<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>');

    /* image */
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
            loader.innerHTML = '<div class="spinner"></div><span>Loading image...</span>';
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
        img.style.display = 'none';
    }

    /* the second-round control sits on the question, curtain mode only */
    const r2Row = document.getElementById('r2-row');
    const r2Btn = document.getElementById('r2-btn');
    if (r2Row && r2Btn) {
        if (isEssayMode) {
            const on = inRound2(q);
            r2Row.style.display = 'flex';
            r2Btn.classList.toggle('on', on);
            document.getElementById('r2-label').innerText = on ? 'In Round 2 · tap to remove' : 'Add to Round 2';
        } else {
            r2Row.style.display = 'none';
        }
    }

    /* options / curtain / hint */
    const optBox = document.getElementById('opt-box');
    const curtainBox = document.getElementById('essay-curtain');
    const hintBox = document.getElementById('hint-box');
    const hintContent = document.getElementById('hint-content');

    if (isEssayMode) {
        /* the reveal sits right under the question; the choices follow it */
        document.getElementById('quiz-body').insertBefore(curtainBox, optBox);
        curtainBox.style.display = 'block';
        hintBox.style.display = 'none';
        const sheet = document.getElementById('curtain-sheet');
        const content = document.getElementById('curtain-content');
        if (q.revealed) { sheet.style.display = 'none'; content.style.display = 'block'; }
        else { sheet.style.display = 'flex'; content.style.display = 'none'; }

        const ansEl = document.getElementById('essay-ans-text');
        if (Array.isArray(q.a)) {
            ansEl.innerHTML = '<ul class="ans-list">' + q.a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
        } else {
            ansEl.innerHTML = esc(q.a);
        }
        const explEl = document.getElementById('essay-expl-text');
        explEl.innerHTML = q.note ? ('⚠️ ' + esc(q.note)) : '';
        explEl.style.display = q.note ? 'block' : 'none';

        /* essay mode shows the question and the curtain only - the choices come
           back when he taps the eye and switches to MCQ */
        optBox.innerHTML = '';
        optBox.style.display = 'none';
    } else {
        document.getElementById('quiz-body').insertBefore(curtainBox, document.getElementById('hint-box'));
        curtainBox.style.display = 'none';
        optBox.style.display = 'grid';
        optBox.innerHTML = '';
        step.opts.forEach(o => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'option-btn' + (o.length > 34 ? ' long' : '');
            b.innerText = o;
            if (q.done) {
                b.disabled = true;
                if (o === step.ans) b.classList.add('correct');
                else if (o === q.pick) b.classList.add('wrong');
            } else {
                b.onclick = () => selectOption(o, step);
            }
            optBox.appendChild(b);
        });
        if (q.done && q.note) {
            hintContent.innerHTML = '⚠️ ' + esc(q.note);
            hintBox.style.display = 'block';
        } else {
            hintBox.style.display = 'none';
        }
    }

    /* footer */
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const nextLabel = document.getElementById('next-label');
    prevBtn.disabled = (idx === 0 && sub === 0);
    if (isEssayMode) {
        nextBtn.disabled = false;
        nextLabel.innerText = (idx === queue.length - 1) ? 'Finish' : 'Next';
    } else {
        nextBtn.disabled = !q.done;
        nextLabel.innerText = (idx === queue.length - 1 && sub === steps.length - 1) ? 'Finish Round' : 'Next';
    }

    equalizeOptions();
    document.getElementById('quiz-body').scrollTop = 0;
}

/* every choice gets the same box, measured from the tallest one, so the right
   answer cannot be spotted by a different shape or a different length */
function equalizeOptions() {
    const btns = Array.from(document.querySelectorAll('#opt-box .option-btn'));
    if (!btns.length) return;
    btns.forEach(b => { b.style.height = 'auto'; });
    const tallest = Math.max.apply(null, btns.map(b => b.offsetHeight));
    btns.forEach(b => { b.style.height = tallest + 'px'; });
}
window.addEventListener('resize', () => {
    if (document.getElementById('quiz-screen').classList.contains('active')) equalizeOptions();
});

function toggleCurrentRound2() {
    const q = queue[idx];
    if (!q) return;
    toggleRound2(q);
    renderQuestion();
}

function hideCurtain() {
    const q = queue[idx];
    if (!q) return;
    q.revealed = false;
    const st = loadStore();
    const k = qKey(q);
    if (st[k]) { st[k].revealed = false; persistStore(st); }
    renderQuestion();
}

function revealCurtain() {
    document.getElementById('curtain-sheet').style.display = 'none';
    document.getElementById('curtain-content').style.display = 'block';
    const q = queue[idx];
    if (q) { q.revealed = true; recordReveal(q); }
}

function selectOption(opt, step) {
    const q = queue[idx];
    if (q.done) return;
    q.pick = opt;
    q.done = true;
    recordAnswer(q, opt, opt === step.ans);
    markRound2(q, opt === step.ans);
    if (opt === step.ans) { correctCount++; }
    else { q.wrong = true; if (missed.indexOf(q) === -1) missed.push(q); }
    renderQuestion();
}

/* ---------------- navigation ---------------- */
function goNext() {
    if (!isEssayMode && sub < steps.length - 1) { sub++; renderQuestion(); return; }
    if (idx < queue.length - 1) { idx++; sub = 0; renderQuestion(); }
    else finishRun();
}
function goPrev() {
    if (sub > 0) { sub--; renderQuestion(); return; }
    if (idx > 0) { idx--; sub = 0; renderQuestion(); }
}

function finishRun() {
    const total = queue.length;
    const pct = total ? Math.round(correctCount / total * 100) : 0;
    if (currentSectionId) {
        const st = loadStore();
        st['__score__' + currentSectionId] = { score: pct, at: Date.now() };
        persistStore(st);
    }
    const title = document.getElementById('win-title');
    const msg = document.getElementById('win-msg');
    const reviewBtn = document.getElementById('win-review-btn');
    if (isEssayMode) {
        title.innerText = 'Section reviewed!';
        msg.innerText = "You've pulled every curtain in this section.";
        reviewBtn.style.display = 'none';
    } else {
        title.innerText = pct >= 80 ? 'Practice Mastered!' : 'Keep going';
        msg.innerText = 'You got ' + correctCount + ' of ' + total + ' (' + pct + '%)' +
            (missed.length ? ' · ' + missed.length + ' question(s) to review again.' : '.');
        reviewBtn.style.display = missed.length ? 'flex' : 'none';
    }
    document.getElementById('win-overlay').style.display = 'flex';
    confettiEffect();
}

function reviewMissed() {
    const list = missed.slice();
    if (!list.length) return;
    document.getElementById('win-overlay').style.display = 'none';
    buildQueue(list, runTitle + ' · missed', currentSectionId);
}

function closeWinOverlay() {
    document.getElementById('win-overlay').style.display = 'none';
    goHome();
}

function confettiEffect() {
    if (typeof confetti === 'function') {
        confetti({ particleCount: 180, spread: 90, origin: { y: 0.6 } });
    }
}

/* ---------------- translate the question ---------------- */
function openTranslation() {
    const q = queue[idx];
    if (!q) return;
    const body = document.getElementById('trans-body');
    const note = document.getElementById('trans-note');
    const ar = q.tar || '';
    body.innerHTML = ar
        ? esc(ar).replace(/_{3,}/g, '<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>')
        : 'مفيش ترجمة محفوظة للسؤال ده.';
    const step = (!isEssayMode && steps[sub]) ? steps[sub] : null;
    note.innerHTML = '<div class="trans-orig" dir="ltr">' + esc(q.q) + '</div>' +
        ((step && step.stem !== q.q)
            ? '<div>الترجمة دي للسؤال الأصلي في الشيت، والاختيارات هنا متولّدة من نفس السؤال.</div>'
            : '');
    document.getElementById('trans-overlay').classList.add('open');
}
function closeTranslation() {
    document.getElementById('trans-overlay').classList.remove('open');
}

/* ---------------- zaytouna ---------------- */
function openZaytouna() {
    const body = document.getElementById('zaytouna-body');
    let html = '';
    ZAYTOUNA.forEach(g => {
        html += '<div class="z-card"><h3>' + esc(g.sec) + ' <span class="z-ar">' + esc(g.ar) + '</span></h3><ul>' +
            g.points.map(p => '<li>' + p + '</li>').join('') + '</ul></div>';
    });
    html += '<div class="z-card z-traps"><h3>غلطات في الشيت</h3><ul>' + TRAPS.map(t => '<li>' + t + '</li>').join('') + '</ul></div>';
    body.innerHTML = html;
    showScreen('zaytouna-screen');
}
function closeZaytouna() {
    showScreen(lastScreen === 'quiz-screen' ? 'quiz-screen' : 'home-screen');
}

/* ---------------- screens ---------------- */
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
    document.getElementById('win-overlay').style.display = 'none';
    lastScreen = 'home-screen';
    renderHome();
    history.pushState({ screen: 'home-screen' }, '', '#home-screen');
}
window.addEventListener('popstate', (e) => {
    const id = (e.state && e.state.screen) || 'home-screen';
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
    else document.getElementById('home-screen').classList.add('active');
});

function triggerCamouflageFlash() {
    const el = document.querySelector('.author-name');
    if (!el) return;
    el.classList.remove('flash-triggered');
    void el.offsetWidth;
    el.classList.add('flash-triggered');
}

document.addEventListener('keydown', (e) => {
    if (!document.getElementById('quiz-screen').classList.contains('active')) return;
    if (e.key === 'Escape') closeTranslation();
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft') goPrev();
});

renderHome();
