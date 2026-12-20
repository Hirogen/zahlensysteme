/* luecken.js – Lückentext mit Wortkasten, Vokabeltabelle zum Abdecken, Vokabeltrainer und Druckblätter.
   Braucht vokabeln.js. Nutzt die Klassen aus assets/style.css (.ueb, .fb …) und vokabeln.css. */
(function () {
  'use strict';
  const V = window.Vokabeln;
  const $ = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('en:' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('en:' + k, JSON.stringify(v)); } catch (e) { /* egal */ } }
  };
  /* Wörter, die in einem Lückentext beim ersten Prüfen falsch waren (für den Trainer) */
  function missedWords() {
    const out = new Set();
    for (const t of V.TEXTS) { const s = store.get(t.id); if (s && s.missed) s.missed.forEach(w => out.add(w)); }
    return Array.from(out);
  }

  /* ---------- Lückentext ---------- */
  function mount(el, opts) {
    const t = V.text(opts.text), p = V.parsed(t.id), n = p.gaps.length;
    let hard = false, state, firstScore, checks;

    function start() {
      state = p.gaps.map(() => 'open'); firstScore = null; checks = 0; render();
    }
    function render() {
      const best = store.get(t.id);
      el.className = 'ueb lt';
      el.innerHTML =
        '<div class="ueb-head"><span class="ueb-title">Lückentext: ' + esc(t.title) + '</span><span class="ueb-meta">' + n + ' Lücken' + (best ? ' · Bestwert ' + best.best + ' %' : '') + '</span></div>' +
        '<div class="tabs"><button type="button" data-m="0" aria-pressed="' + !hard + '">Mit Wortkasten</button><button type="button" data-m="1" aria-pressed="' + hard + '">Ohne Wortkasten (schwer)</button></div>' +
        (hard ? '<p class="hint">Ohne Wortkasten: In der Klammer steht die deutsche Bedeutung. Achte auf die richtige Form (Mehrzahl, Vergangenheit).</p>'
              : '<div class="bank" aria-label="Wortkasten">' + V.bank(t.id).map(w => '<span data-w="' + esc(V.norm(w)) + '">' + esc(w) + '</span>').join('') + '</div>') +
        '<div class="lt-body"></div>' +
        '<div class="ueb-row"><button type="button" class="chk">Prüfen</button><button type="button" class="ghost sol" hidden>Lösungen zeigen</button><button type="button" class="ghost again" hidden>Nochmal von vorn</button></div>' +
        '<div class="lt-fb"></div>';
      const body = el.querySelector('.lt-body');
      for (const part of p.parts) {
        if (typeof part === 'string') { body.appendChild(document.createTextNode(part)); continue; }
        const w = $('<span class="g"><sup>' + (part.i + 1) + '</sup><input type="text" data-i="' + part.i + '" size="10" aria-label="Lücke ' + (part.i + 1) + '" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off">' +
          (hard ? '<small>(' + esc(part.de) + ')</small>' : '') + '</span>');
        body.appendChild(w);
      }
      const inputs = Array.from(body.querySelectorAll('input'));
      inputs.forEach((inp, k) => {
        inp.addEventListener('input', () => { inp.size = Math.max(10, inp.value.length + 1); inp.classList.remove('bad', 'close'); markBank(); });
        inp.addEventListener('keydown', e => {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          const next = inputs.slice(k + 1).concat(inputs.slice(0, k)).find(x => !x.readOnly && !x.value.trim());
          if (next) next.focus(); else el.querySelector('.chk').focus();
        });
      });
      el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { const h = b.dataset.m === '1'; if (h !== hard) { hard = h; start(); } });
      el.querySelector('.chk').onclick = checkAll;
      el.querySelector('.sol').onclick = reveal;
      el.querySelector('.again').onclick = start;
    }
    /* Wörter im Kasten durchstreichen, sobald sie in einer Lücke stehen */
    function markBank() {
      const used = Array.from(el.querySelectorAll('.lt-body input')).map(x => V.norm(x.value)).filter(Boolean);
      el.querySelectorAll('.bank span').forEach(s => {
        const k = used.indexOf(s.dataset.w);
        s.classList.toggle('used', k >= 0);
        if (k >= 0) used.splice(k, 1);
      });
    }
    function checkAll() {
      const inputs = Array.from(el.querySelectorAll('.lt-body input'));
      const empty = inputs.filter(x => !x.readOnly && !x.value.trim());
      const fb = el.querySelector('.lt-fb');
      if (checks === 0 && empty.length > n / 2) {
        fb.innerHTML = '<div class="fb warn">Fülle zuerst so viele Lücken wie möglich aus – raten ist erlaubt, das hilft beim Merken.</div>';
        empty[0].focus(); return;
      }
      checks++;
      let close = 0;
      inputs.forEach((inp, i) => {
        if (state[i] === 'ok') return;
        const res = V.compare(p.gaps[i].answers, inp.value);
        inp.classList.remove('bad', 'close');
        if (res.ok) { state[i] = 'ok'; inp.readOnly = true; inp.classList.add('ok'); inp.value = p.gaps[i].answer; inp.size = Math.max(10, inp.value.length + 1); }
        else { state[i] = 'bad'; inp.classList.add(res.close ? 'close' : 'bad'); if (res.close) close++; }
      });
      markBank();
      const right = state.filter(s => s === 'ok').length;
      if (firstScore === null) {
        firstScore = right;
        const pct = Math.round(100 * right / n), old = store.get(t.id);
        store.set(t.id, { pct, best: Math.max(pct, old && old.best || 0), hard, missed: p.gaps.filter((g, i) => state[i] !== 'ok').map(g => g.lemma), at: Date.now() });
      }
      if (right === n) return done();
      fb.innerHTML = '<div class="fb bad"><div class="verdict">' + right + ' von ' + n + ' richtig.</div>' +
        '<p>Rote Lücken sind falsch' + (close ? ', <span class="lt-close">orange</span> fast richtig (Schreibweise oder Form prüfen)' : '') +
        '. Verbessere sie und prüfe noch einmal – erst wenn du nicht weiterkommst: „Lösungen zeigen“.</p></div>';
      el.querySelector('.sol').hidden = false;
      const first = inputs.find(x => !x.readOnly); if (first) first.focus({ preventScroll: true });
    }
    function reveal() {
      el.querySelectorAll('.lt-body input').forEach((inp, i) => {
        if (state[i] === 'ok') return;
        inp.value = p.gaps[i].answer; inp.readOnly = true; inp.classList.remove('bad', 'close'); inp.classList.add('shown');
        inp.size = Math.max(10, inp.value.length + 1); state[i] = 'shown';
      });
      markBank(); done();
    }
    function done() {
      const pct = Math.round(100 * firstScore / n);
      const wrong = p.gaps.filter((g, i) => state[i] === 'shown');
      const s = store.get(t.id) || {};
      el.querySelector('.chk').hidden = true; el.querySelector('.sol').hidden = true; el.querySelector('.again').hidden = false;
      el.querySelector('.lt-fb').innerHTML = '<div class="fb ' + (pct >= 80 ? 'ok' : 'warn') + '"><div class="verdict">Beim ersten Prüfen: ' + firstScore + ' von ' + n + ' richtig (' + pct + ' %).</div>' +
        (wrong.length ? '<p>Diese Wörter noch einmal anschauen:</p><ul class="lt-wrong">' + wrong.map(g => '<li><b>' + esc(g.lemma) + '</b> – ' + esc(g.de) + '</li>').join('') + '</ul>' : '') +
        '<p>' + (pct === 100 && !hard ? 'Perfekt! Schaffst du es auch <b>ohne Wortkasten</b>?' :
                 pct === 100 ? 'Perfekt – diese Wörter sitzen.' :
                 'Lies den fertigen Text einmal laut durch. Mach den Text später (in ein paar Stunden oder morgen) noch einmal – erst dann bleiben die Wörter hängen.') + '</p></div>';
      if (opts.onDone) opts.onDone(s);
    }
    start();
  }

  /* ---------- Vokabeltabelle zum Abdecken ---------- */
  function vocab(el, opts) {
    let list = V.VOCAB;
    if (opts.text) { const lem = V.parsed(opts.text).gaps.map(g => g.lemma); list = list.filter(v => lem.includes(v.en)); }
    if (opts.unit) list = list.filter(v => v.unit === opts.unit);
    list = list.slice().sort((a, b) => V.bare(a.en).localeCompare(V.bare(b.en), 'en', { sensitivity: 'base' }));
    el.classList.add('voc');
    el.innerHTML = (opts.plain ? '' : '<div class="tabs no-print"><button type="button" data-c="" aria-pressed="true">Alles zeigen</button><button type="button" data-c="hide-de" aria-pressed="false">Deutsch abdecken</button><button type="button" data-c="hide-en" aria-pressed="false">Englisch abdecken</button></div>' +
      '<p class="hint no-print cover-hint" hidden>Sag das abgedeckte Wort laut (oder schreib es auf), dann tippe auf die Zeile zum Aufdecken.</p>') +
      '<table class="voctab"><tbody>' + list.map(v => '<tr><td class="en">' + esc(v.en) + '</td><td class="de">' + esc(v.de) + '</td>' + (opts.ref ? '<td class="ref">' + (v.ref === 'WB' ? 'WB' : 'U' + v.unit + '/' + v.ref) + '</td>' : '') + '</tr>').join('') + '</tbody></table>';
    const tab = el.querySelector('table');
    el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
      el.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
      tab.className = 'voctab ' + b.dataset.c;
      tab.querySelectorAll('tr.open').forEach(r => r.classList.remove('open'));
      el.querySelector('.cover-hint').hidden = !b.dataset.c;
    });
    tab.addEventListener('click', e => { const tr = e.target.closest('tr'); if (tr) tr.classList.toggle('open'); });
  }

  /* ---------- Vokabeltrainer (endlos) ---------- */
  function trainer(el, opts) {
    opts = opts || {};
    let unit = 0, kind = 'mix', onlyMissed = false, r = V.rng(Date.now() ^ (Math.random() * 1e9)), task, right = 0, total = 0, recent = [];
    function next() {
      const missed = missedWords();
      const spec = { kind: kind === 'mix' ? r.pick(['de2en', 'de2en', 'luecke', 'en2de']) : kind };
      if (unit) spec.unit = unit;
      if (onlyMissed && missed.length) spec.words = missed.filter(w => !unit || V.VOCAB.find(v => v.en === w).unit === unit);
      if (spec.words && !spec.words.length) delete spec.words;
      let tries = 0;
      do { task = V.make(spec, r); } while (recent.includes(task.lemma) && ++tries < 20);
      recent.push(task.lemma); if (recent.length > 12) recent.shift();
      render();
    }
    function render() {
      const missed = missedWords().length;
      el.className = 'ueb';
      el.innerHTML = '<div class="ueb-head"><span class="ueb-title">Vokabeltrainer</span><span class="ueb-meta">' + right + ' von ' + total + ' richtig</span></div>' +
        '<div class="checks"><label>Unit <select class="u"><option value="0">2 und 7</option><option value="2">nur Unit 2</option><option value="7">nur Unit 7</option></select></label>' +
        '<label>Art <select class="k"><option value="mix">gemischt</option><option value="de2en">Deutsch → Englisch</option><option value="luecke">Satz mit Lücke</option><option value="en2de">Englisch → Deutsch</option></select></label>' +
        '<label><input type="checkbox" class="m"' + (onlyMissed ? ' checked' : '') + (missed ? '' : ' disabled') + '> nur meine Fehlerwörter (' + missed + ')</label></div>' +
        '<div class="ueb-q">' + task.prompt + '</div>';
      el.querySelector('.u').value = unit; el.querySelector('.k').value = kind;
      el.querySelector('.u').onchange = e => { unit = +e.target.value; next(); };
      el.querySelector('.k').onchange = e => { kind = e.target.value; next(); };
      el.querySelector('.m').onchange = e => { onlyMissed = e.target.checked; next(); };
      if (task.choices) {
        const c = $('<div class="choices"></div>');
        task.choices.forEach(ch => { const b = $('<button class="ghost" type="button"></button>'); b.textContent = ch; b.onclick = () => answer(ch); c.appendChild(b); });
        el.appendChild(c);
      } else {
        const row = $('<form class="ueb-row" autocomplete="off"><input type="text" class="txt" aria-label="Deine Antwort" placeholder="englisches Wort" spellcheck="false" autocapitalize="off" autocorrect="off"><button type="submit">Prüfen</button></form>');
        row.onsubmit = e => { e.preventDefault(); answer(row.querySelector('input').value); };
        el.appendChild(row);
        if (total) row.querySelector('input').focus({ preventScroll: true });
      }
    }
    function answer(input) {
      const res = V.check(task, input);
      const old = el.querySelector('.fb'); if (old) old.remove();
      if (res.invalid) { el.appendChild($('<div class="fb warn">Schreib zuerst eine Antwort – raten ist erlaubt.</div>')); return; }
      total++; if (res.ok) right++;
      el.querySelectorAll('.ueb-row input,.choices button,.ueb-row button').forEach(x => x.disabled = true);
      el.querySelector('.ueb-meta').textContent = right + ' von ' + total + ' richtig';
      const fb = $('<div class="fb ' + (res.ok ? 'ok' : 'bad') + '"><div class="verdict">' + (res.ok ? '✓ Richtig!' : res.close ? '✗ Fast – achte auf die Schreibweise.' : '✗ Leider nicht.') + '</div>' +
        (!res.ok && !task.choices ? '<p class="hint">Deine Antwort: ' + esc(input) + '</p>' : '') +
        '<div class="sol">' + task.solution + '</div><div class="ueb-row"><button type="button" class="next">Nächstes Wort →</button></div></div>');
      el.appendChild(fb);
      fb.querySelector('.next').onclick = next;
      fb.querySelector('.next').focus({ preventScroll: true });
    }
    next();
  }

  /* ---------- Druckblätter ---------- */
  function sheet(el, opts) {
    const ids = (opts && opts.texts) || V.TEXTS.map(t => t.id);
    let html = '';
    ids.forEach((id, k) => {
      const t = V.text(id), p = V.parsed(id);
      html += '<section class="blatt"><h2>' + (V.TEXTS.indexOf(t) + 1) + ' · ' + esc(t.title) + ' <small>Unit ' + t.unit + '</small></h2>' +
        '<div class="bank">' + V.bank(id).map(w => '<span>' + esc(w) + '</span>').join('') + '</div><p class="lt-print">' +
        p.parts.map(x => typeof x === 'string' ? esc(x) : '<span class="pg"><sup>' + (x.i + 1) + '</sup><i style="min-width:' + Math.max(6, Math.round(x.answer.length * 0.72 + 3)) + 'em"></i></span>').join('') + '</p></section>';
    });
    html += '<section class="blatt loes"><h2>Lösungen</h2>' + ids.map(id => {
      const t = V.text(id), p = V.parsed(id);
      return '<p><b>' + (V.TEXTS.indexOf(t) + 1) + ' · ' + esc(t.title) + ':</b> ' + p.gaps.map(g => '<span class="l"><sup>' + (g.i + 1) + '</sup> ' + esc(g.answer) + '</span>').join(' ') + '</p>';
    }).join('') + '</section>';
    el.innerHTML = html;
  }

  window.Luecken = { mount, vocab, trainer, sheet, store, missedWords };
})();
