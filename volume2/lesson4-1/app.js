'use strict';
var LESSONS = [window.D41, window.D42];
var KEYS = ['omar-v2-l4-1-v1', 'omar-v2-l4-2-v1'];
var li = 0;
var $ = function(id){ return document.getElementById(id); };
function node(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
function L(){ return LESSONS[li]; }
function C(){ return L().concepts; }
var S = { attempts: [], sel: {} };
var view = 'home', ci = 0, qi = 0, shown = Date.now(), answered = false;

function load(){ S = { attempts: [], sel: {} }; try { var o = JSON.parse(localStorage.getItem(KEYS[li]) || 'null'); if (o && Array.isArray(o.attempts)) S = { attempts: o.attempts, sel: o.sel || {} }; } catch(e){} }
function save(){ try { localStorage.setItem(KEYS[li], JSON.stringify(S)); } catch(e){} }
load();

function latest(){ var m = new Map(); S.attempts.forEach(function(a){ m.set(a.c + ':' + a.qi, a); }); return m; }
function conceptStats(i){
  var m = latest(), r = 0, w = 0;
  m.forEach(function(a){ if (a.c === i) { a.ok ? r++ : w++; } });
  return { r: r, w: w, done: r + w, total: C()[i].questions.length };
}
function overall(){
  var m = latest(), r = 0, w = 0, total = 0;
  m.forEach(function(a){ a.ok ? r++ : w++; });
  C().forEach(function(c){ total += c.questions.length; });
  return { r: r, w: w, done: r + w, total: total };
}

function renderHero(){
  $('hero-kicker').textContent = 'Grade 7 · Maths · ' + L().lesson;
  $('hero-title').textContent = L().title;
  $('hero-sub').textContent = L().essential;
  document.title = "Omar's Maths · " + L().lesson + " · " + L().title;
}
function renderSwitcher(){
  var box = $('switcher'); if (!box) return;
  box.replaceChildren();
  LESSONS.forEach(function(ls, i){
    var label = ls.lesson.replace('Volume 2 · ', '') + ' · ' + (i === 0 ? 'Write and solve two-step equations' : 'Solve equations using the distributive property');
    var b = node('button', 'sw' + (i === li ? ' on' : ''), label);
    b.type = 'button';
    b.setAttribute('aria-pressed', i === li ? 'true' : 'false');
    b.addEventListener('click', function(){ if (i !== li) switchLesson(i); });
    box.appendChild(b);
  });
}
function switchLesson(i){
  save(); li = i; load(); ci = 0; qi = 0; answered = false;
  renderHero(); renderSwitcher(); showHome();
  window.scrollTo(0, 0);
}
function renderNav(){
  var nav = $('nav'); nav.replaceChildren();
  var home = node('button'); home.type = 'button';
  home.appendChild(node('b', null, '·'));
  home.appendChild(document.createTextNode('Lesson home'));
  if (view === 'home') home.setAttribute('aria-current', 'true');
  home.addEventListener('click', showHome);
  nav.appendChild(home);
  C().forEach(function(c, i){
    var b = node('button'); b.type = 'button';
    b.appendChild(node('b', null, String(i + 1)));
    b.appendChild(document.createTextNode(c.title));
    var st = conceptStats(i);
    b.appendChild(node('span', 'n', st.done + '/' + st.total));
    if (view !== 'home' && view !== 'report' && i === ci) b.setAttribute('aria-current', 'true');
    b.addEventListener('click', function(){ showConcept(i); });
    nav.appendChild(b);
  });
  var rep = node('button'); rep.type = 'button';
  rep.appendChild(node('b', null, '★'));
  rep.appendChild(document.createTextNode('My result'));
  if (view === 'report') rep.setAttribute('aria-current', 'true');
  rep.addEventListener('click', showReport);
  nav.appendChild(rep);
}
function renderStats(){
  var o = overall();
  $('stats').textContent = o.r + ' right · ' + o.w + ' wrong · ' + (o.done ? Math.round(o.r * 100 / o.done) + '%' : '—');
  $('progress').value = o.done; $('progress').max = o.total;
  $('railbar').value = o.done; $('railbar').max = o.total;
  $('railnote').textContent = o.done ? o.done + ' of ' + o.total + ' questions answered' : 'No answers yet';
  $('counter').textContent = view === 'home' ? L().lesson
    : view === 'report' ? 'My result · ' + L().lesson
    : view === 'practice' ? 'Question ' + (qi + 1) + ' of ' + C()[ci].questions.length
    : 'Idea ' + (ci + 1) + ' of ' + C().length;
}

function showHome(){
  view = 'home'; renderNav(); renderStats();
  var b = $('body'); b.replaceChildren();
  b.appendChild(node('h2', null, 'What this lesson teaches'));
  b.appendChild(node('p', 'idea', L().essential));
  b.appendChild(node('h3', null, 'By the end you can'));
  var ol = node('ol'); ol.style.cssText = 'margin:0;padding-left:1.2em;font-size:.92rem;color:#2c4750';
  L().objectives.forEach(function(t){ ol.appendChild(node('li', null, t)); });
  b.appendChild(ol);
  b.appendChild(node('h3', null, 'Key vocabulary'));
  var vw = node('div', 'vocab');
  L().vocab.forEach(function(v){
    var d = node('div', 'vc');
    d.appendChild(node('b', null, v.w));
    d.appendChild(node('span', null, v.d));
    d.appendChild(node('i', null, v.e));
    vw.appendChild(d);
  });
  b.appendChild(vw);
  b.appendChild(node('h3', null, 'The lesson in ' + C().length + ' steps'));
  C().forEach(function(c, i){
    var ex = node('div', 'ex');
    ex.appendChild(node('span', 'tag', 'Idea ' + (i + 1)));
    ex.appendChild(node('p', null, c.title));
    ex.appendChild(node('div', 'quiet', c.blurb));
    var st = conceptStats(i);
    var go = node('button', 'btn primary', st.done ? 'Continue · ' + st.done + '/' + st.total : 'Start');
    go.type = 'button'; go.style.marginTop = '8px';
    go.addEventListener('click', function(){ showConcept(i); });
    ex.appendChild(go);
    b.appendChild(ex);
  });
}

function showConcept(i){
  ci = i; view = 'concept'; renderNav(); renderStats();
  var c = C()[i], b = $('body'); b.replaceChildren();
  b.appendChild(node('h2', null, c.title));
  b.appendChild(node('p', 'idea', c.idea));
  b.appendChild(node('h3', null, 'Remember'));
  var box = node('div', 'rules');
  c.rules.forEach(function(r){
    var d = node('div', 'rule');
    d.appendChild(node('b', null, r.name));
    d.appendChild(document.createTextNode(r.text));
    box.appendChild(d);
  });
  b.appendChild(box);
  b.appendChild(node('h3', null, 'Worked examples'));
  c.examples.forEach(function(e){
    var ex = node('div', 'ex');
    ex.appendChild(node('span', 'tag', e.title));
    ex.appendChild(node('p', 'mono', e.prompt));
    var ol = node('ol');
    e.steps.forEach(function(s){ ol.appendChild(node('li', 'mono', s)); });
    ex.appendChild(ol);
    if (e.why) ex.appendChild(node('p', 'why', e.why));
    if (e.check) ex.appendChild(node('p', 'check', e.check));
    b.appendChild(ex);
  });
  var foot = node('div', 'foot');
  var go = node('button', 'btn primary', 'Start practice →');
  go.type = 'button'; go.addEventListener('click', function(){ showPractice(i, 0); });
  foot.appendChild(go);
  var back = node('button', 'btn ghost', '← Lesson map');
  back.type = 'button'; back.addEventListener('click', showHome);
  foot.appendChild(back);
  b.appendChild(foot);
}

function showPractice(i, q){
  ci = i; qi = Math.max(0, Math.min(q, C()[i].questions.length - 1)); view = 'practice';
  answered = false; shown = Date.now(); renderNav(); renderStats();
  var c = C()[i], Q = c.questions[qi], b = $('body'); b.replaceChildren();
  var meta = node('div', 'meta');
  meta.appendChild(node('span', 'badge', 'Idea ' + (i + 1)));
  meta.appendChild(node('span', 'src', Q.src));
  b.appendChild(meta);
  b.appendChild(node('p', 'prompt mono', Q.prompt));
  var sel = null;
  if (Q.type === 'mc'){
    var opts = node('div', 'opts');
    Q.options.forEach(function(o, k){
      var btn = node('button', 'opt'); btn.type = 'button';
      btn.appendChild(node('span', 'k', String.fromCharCode(65 + k)));
      btn.appendChild(node('span', null, o));
      btn.dataset.k = String(k);
      btn.addEventListener('click', function(){
        if (answered) return;
        opts.querySelectorAll('.opt').forEach(function(x){ x.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        sel = k; S.sel[i + ':' + qi] = k;
        $('check').disabled = false;
      });
      opts.appendChild(btn);
    });
    b.appendChild(opts);
  } else {
    var box = node('div', 'numbox');
    box.appendChild(node('span', 'hint', 'x ='));
    var inp = node('input'); inp.type = 'text'; inp.id = 'numin';
    inp.inputMode = 'decimal'; inp.autocomplete = 'off';
    inp.setAttribute('aria-label', 'Your answer for x');
    inp.value = S.sel[i + ':' + qi] != null ? String(S.sel[i + ':' + qi]) : '';
    inp.addEventListener('input', function(){ $('check').disabled = inp.value.trim() === ''; });
    inp.addEventListener('keydown', function(e){ if (e.key === 'Enter'){ e.preventDefault(); if (!$('check').disabled) $('check').click(); } });
    box.appendChild(inp);
    box.appendChild(node('span', 'hint', Q.hint || 'Type the number only.'));
    b.appendChild(box);
    if (inp.value) $('check').disabled = false;
  }
  var fb = node('div', 'feedback'); fb.id = 'feedback'; fb.hidden = true; fb.setAttribute('role', 'status');
  b.appendChild(fb);
  var foot = node('div', 'foot');
  var check = node('button', 'btn primary', 'Check answer'); check.id = 'check'; check.type = 'button';
  check.disabled = true;
  check.addEventListener('click', function(){
    if (answered) return;
    var ok, given;
    if (Q.type === 'mc'){
      if (sel == null) return;
      ok = Number(sel) === Q.ans; given = Q.options[sel];
    } else {
      var raw = ($('numin') ? $('numin').value : '').replace(/[−–]/g, '-').replace(/,/g, '.').trim();
      var v = parseFloat(raw);
      if (isNaN(v)) return;
      ok = Math.abs(v - Q.ans) <= (Q.tol || 1e-6); given = raw;
      S.sel[i + ':' + qi] = raw;
    }
    answered = true;
    S.attempts.push({ c: i, qi: qi, ok: ok, input: given, sec: Math.round((Date.now() - shown) / 1000), t: Date.now() });
    save(); renderStats();
    if (Q.type === 'mc'){
      document.querySelectorAll('.opt').forEach(function(x){
        x.disabled = true;
        var k = Number(x.dataset.k);
        if (k === Q.ans) x.classList.add('right');
        else if (k === Number(sel)) x.classList.add('wrong');
      });
    } else if ($('numin')) { $('numin').disabled = true; }
    fb.hidden = false; fb.className = 'feedback' + (ok ? ' good' : '');
    fb.appendChild(node('div', 'head', ok ? 'Correct!' : 'Not quite. The answer is ' + (Q.type === 'mc' ? Q.options[Q.ans] : 'x = ' + Q.ans) + '.'));
    if (Q.steps && Q.steps.length){
      var ol = node('ol');
      Q.steps.forEach(function(s){ ol.appendChild(node('li', 'mono', s)); });
      fb.appendChild(ol);
    }
    if (Q.check) fb.appendChild(node('div', 'check', 'Check your solution: ' + Q.check.replace(/^Check: /, '')));
    if (Q.why) fb.appendChild(node('p', 'why', Q.why));
    check.disabled = true;
    if ($('next')) $('next').focus();
  });
  foot.appendChild(check);
  var next = node('button', 'btn', qi === c.questions.length - 1 ? 'Finish idea →' : 'Next →');
  next.id = 'next'; next.type = 'button';
  next.addEventListener('click', function(){
    if (qi < c.questions.length - 1) showPractice(i, qi + 1);
    else if (i < C().length - 1) showConcept(i + 1);
    else showReport();
  });
  foot.appendChild(next);
  var back = node('button', 'btn ghost', '← Idea ' + (i + 1));
  back.type = 'button'; back.addEventListener('click', function(){ showConcept(i); });
  foot.appendChild(back);
  b.appendChild(foot);
}

/* ---------- Exam target: chance of scoring 98% or more ---------- */
function binomAtLeast(N, p, k){
  if (k > N) return 0;
  if (k <= 0) return 1;
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  var q = 1 - p, logC = 0, i;
  for (i = 1; i <= k; i++) logC += Math.log((N - k + i) / i);
  var t = Math.exp(logC + k * Math.log(p) + (N - k) * Math.log(q));
  var sum = t;
  for (var c = k; c < N; c++){
    t = t * ((N - c) / (c + 1)) * (p / q);
    sum += t;
  }
  return Math.min(1, sum);
}
function neededP(N, k, target){
  var lo = 0, hi = 1;
  for (var i = 0; i < 60; i++){
    var mid = (lo + hi) / 2;
    if (binomAtLeast(N, mid, k) >= target) hi = mid; else lo = mid;
  }
  return hi;
}
function pct(x){
  if (x >= 0.995) return '100%';
  if (x >= 0.005) return Math.round(x * 100) + '%';
  if (x > 0) return '<1%';
  return '0%';
}
function examN(){
  var v = parseInt(localStorage.getItem('omar-exam-n') || '25', 10);
  if (!v || v < 10 || v > 60) v = 25;
  return v;
}
function examBlock(){
  var o = overall();
  var acc = o.done ? o.r / o.done : null;
  var wrap = node('div', 'exam');
  var head = node('div', 'exam-head');
  head.appendChild(node('b', null, 'Exam target'));
  head.appendChild(node('span', 'quiet', 'Your chance of scoring 98% or more'));
  wrap.appendChild(head);
  var lab = node('label', 'exam-n');
  lab.appendChild(document.createTextNode('Exam questions'));
  var inp = node('input'); inp.type = 'number'; inp.id = 'examN';
  inp.min = '10'; inp.max = '60'; inp.step = '1';
  inp.value = String(examN());
  lab.appendChild(inp);
  wrap.appendChild(lab);
  var grid = node('div', 'exam-grid');
  wrap.appendChild(grid);
  var line = node('p', 'exam-line');
  wrap.appendChild(line);
  var tbl = node('table', 'exam-table');
  var thead = node('tr');
  var th1 = node('th', null, 'Accuracy in practice'); th1.style.width = '58%';
  var th2 = node('th', null, 'Chance on 25 questions'); th2.style.textAlign = 'right';
  thead.appendChild(th1); thead.appendChild(th2);
  tbl.appendChild(thead);
  [['90%', '7%'], ['95%', '28%'], ['96%', '36%'], ['98%', '60%'], ['99%', '78%'], ['100%', '100%']].forEach(function(r){
    var tr = node('tr');
    tr.appendChild(node('td', null, r[0]));
    var td = node('td', null, r[1]); td.style.textAlign = 'right';
    tr.appendChild(td);
    tbl.appendChild(tr);
  });
  wrap.appendChild(tbl);

  function draw(){
    var N = parseInt(inp.value, 10);
    if (!N || N < 10) N = 10;
    if (N > 60) N = 60;
    if (String(N) !== inp.value) inp.value = String(N);
    try { localStorage.setItem('omar-exam-n', String(N)); } catch(e){}
    var k = Math.ceil(0.98 * N), allowed = N - k;
    grid.replaceChildren();
    function cell(label, value){
      var d = node('div');
      d.appendChild(node('span', null, label));
      d.appendChild(node('b', null, value));
      grid.appendChild(d);
    }
    cell('Allowed mistakes', allowed + ' of ' + N);
    cell('Chance of 98%+', acc == null ? '—' : pct(binomAtLeast(N, acc, k)));
    cell('Accuracy for 95% confidence', acc == null ? '—' : (neededP(N, k, 0.95) * 100).toFixed(1) + '%');
    if (acc == null){
      line.textContent = 'Answer some questions first and your chance of reaching 98% appears here.';
    } else if (acc >= 1){
      line.textContent = 'Target reached — keep it clean.';
    } else {
      var first = allowed === 0
        ? '98% on a ' + N + '-question exam means zero mistakes.'
        : '98% on a ' + N + '-question exam allows ' + allowed + (allowed === 1 ? ' mistake.' : ' mistakes.');
      line.textContent = first + ' One clean run of all ' + o.total + ' questions in this lesson is the only proof.';
    }
  }
  inp.addEventListener('input', draw);
  inp.addEventListener('change', draw);
  draw();
  return wrap;
}

function showReport(){
  view = 'report'; renderNav(); renderStats();
  var b = $('body'); b.replaceChildren();
  b.appendChild(node('h2', null, 'My result · ' + L().lesson));
  var m = latest(), list = Array.from(m.values());
  var right = list.filter(function(a){ return a.ok; }).length;
  var wrong = list.length - right;
  var grid = node('div', 'metrics');
  [[String(list.length), 'Answered'], [String(right), 'Right'], [String(wrong), 'Wrong'],
   [list.length ? Math.round(right * 100 / list.length) + '%' : '—', 'Accuracy']].forEach(function(p){
    var d = node('div', 'metric'); d.appendChild(node('b', null, p[0])); d.appendChild(node('span', null, p[1])); grid.appendChild(d);
  });
  b.appendChild(grid);
  var o = overall();
  b.appendChild(node('p', 'quiet', o.done < o.total
    ? 'You have answered ' + o.done + ' of the ' + o.total + ' questions in ' + L().lesson + '.'
    : 'You have answered all ' + o.total + ' questions in ' + L().lesson + '.'));
  b.appendChild(examBlock());
  b.appendChild(node('h3', null, 'By idea'));
  var t = node('table');
  C().forEach(function(c, i){
    var st = conceptStats(i), tr = node('tr'), name = node('td');
    name.appendChild(node('div', null, c.title));
    var bar = node('div', 'cbar'), fill = node('i');
    fill.style.width = Math.round(st.done * 100 / st.total) + '%'; bar.appendChild(fill); name.appendChild(bar);
    var num = node('td', 'n', st.r + ' ✓ / ' + st.w + ' ✗');
    tr.appendChild(name); tr.appendChild(num); t.appendChild(tr);
  });
  b.appendChild(t);
  if (list.length){
    b.appendChild(node('h3', null, 'Every question you answered'));
    var ul = node('ul', 'att');
    list.slice().sort(function(a, b2){ return b2.t - a.t; }).forEach(function(a){
      var q = C()[a.c].questions[a.qi], li2 = node('li');
      li2.appendChild(node('span', 'mk ' + (a.ok ? 'y' : 'n'), a.ok ? '✓' : '✗'));
      li2.appendChild(node('span', 'ans', q.src + ' · ' + q.prompt + ' → your answer: ' + (a.input || '(blank)')));
      ul.appendChild(li2);
    });
    b.appendChild(ul);
  } else {
    b.appendChild(node('p', 'empty', 'No answers yet. Start with Idea 1 and the result will appear here.'));
  }
  var foot = node('div', 'foot');
  var back = node('button', 'btn ghost', '← Lesson map'); back.type = 'button';
  back.addEventListener('click', showHome); foot.appendChild(back);
  if (list.length){
    var reset = node('button', 'btn', 'Start over');
    reset.type = 'button';
    reset.addEventListener('click', function(){
      if (!confirm('Clear your answers in ' + L().lesson + ' and start again?')) return;
      S = { attempts: [], sel: {} }; save(); showHome();
    });
    foot.appendChild(reset);
  }
  b.appendChild(foot);
}
renderHero(); renderSwitcher(); showHome();
