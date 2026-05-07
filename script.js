// ── CONFIG ──────────────────────────────────────────────
const SECRET_CODE = "1162004";

// ── STATE ───────────────────────────────────────────────
let current = '';
let previous = '';
let operator = null;
let justEvaled = false;

// ── DOM REFS ────────────────────────────────────────────
const displayEl     = document.getElementById('display');
const prevEl        = document.getElementById('prev-expression');
const calcScreen    = document.getElementById('calculator-screen');
const libScreen     = document.getElementById('library-screen');
const calcDisplay   = document.querySelector('.calc-display');
const searchBar     = document.getElementById('search-bar');
const cardCountEl   = document.getElementById('card-count');
const recentlyCopied = document.getElementById('recently-copied');
const toast         = document.getElementById('toast');
const scrollTopBtn  = document.getElementById('scroll-top');

// ── FAVORITES (localStorage) ─────────────────────────────
let favorites = JSON.parse(localStorage.getItem('jpl_favorites') || '[]');

function saveFavorites() {
  localStorage.setItem('jpl_favorites', JSON.stringify(favorites));
}

// ── CALCULATOR ──────────────────────────────────────────

function updateDisplay() {
  displayEl.textContent = current === '' ? '0' : current;
  displayEl.classList.remove('error');
}

function appendDigit(d) {
  if (justEvaled) { current = ''; justEvaled = false; }
  if (d === '.' && current.includes('.')) return;
  if (current.length >= 18) return;
  current += d;
  updateDisplay();
}

function appendOperator(op) {
  if (current === '' && previous === '') return;
  if (current !== '' && previous !== '' && operator) {
    evaluate(false);
  }
  if (current !== '') {
    previous = current;
    current = '';
  }
  operator = op;
  prevEl.textContent = previous + ' ' + op;
  justEvaled = false;
}

function evaluate(commit = true) {
  if (operator === null || previous === '') return;
  const a = parseFloat(previous);
  const b = parseFloat(current === '' ? previous : current);
  let result;
  switch (operator) {
    case '+': result = a + b; break;
    case '−': result = a - b; break;
    case '×': result = a * b; break;
    case '÷':
      if (b === 0) { showError('ERR: ÷0'); return; }
      result = a / b; break;
    default: return;
  }
  // Round floating point noise
  result = parseFloat(result.toPrecision(12));

  if (commit) {
    prevEl.textContent = previous + ' ' + operator + ' ' + (current || previous) + ' =';
    current = String(result);
    operator = null;
    previous = '';
    justEvaled = true;
    updateDisplay();
  } else {
    previous = String(result);
    current = '';
  }
}

function percentage() {
  if (current === '') return;
  current = String(parseFloat(current) / 100);
  updateDisplay();
}

function clearAll() {
  current = ''; previous = ''; operator = null; justEvaled = false;
  prevEl.textContent = '';
  displayEl.textContent = '0';
  displayEl.classList.remove('error');
}

function backspace() {
  if (justEvaled) { clearAll(); return; }
  current = current.slice(0, -1);
  updateDisplay();
}

function showError(msg) {
  displayEl.textContent = msg;
  displayEl.classList.add('error');
  calcDisplay.classList.add('shake');
  setTimeout(() => calcDisplay.classList.remove('shake'), 500);
  current = ''; previous = ''; operator = null; justEvaled = false;
  prevEl.textContent = '';
}

// ── SECRET CODE CHECK ────────────────────────────────────
function trySecret() {
  if (current === SECRET_CODE) {
    openLibrary();
  } else {
    const a = parseFloat(previous);
    const b = parseFloat(current === '' ? previous : current);
    if (operator && previous !== '') {
      evaluate(true);
    } else {
      // No operator — just wrong passcode attempt
      calcDisplay.classList.add('shake');
      displayEl.classList.add('error');
      setTimeout(() => {
        calcDisplay.classList.remove('shake');
        displayEl.classList.remove('error');
        updateDisplay();
      }, 500);
    }
  }
}

// ── BUTTON CLICK HANDLER ─────────────────────────────────
document.querySelector('.calc-buttons').addEventListener('click', e => {
  const btn = e.target.closest('.btn');
  if (!btn) return;
  const val = btn.dataset.val;
  const action = btn.dataset.action;

  if (val !== undefined) { appendDigit(val); return; }
  if (action === 'op') { appendOperator(btn.dataset.op); return; }

  switch (action) {
    case 'clear':   clearAll();   break;
    case 'back':    backspace();  break;
    case 'pct':     percentage(); break;
    case 'eq':      trySecret();  break;
  }
});

// ── KEYBOARD SUPPORT ─────────────────────────────────────
document.addEventListener('keydown', e => {
  if (libScreen.style.display !== 'none' && !libScreen.classList.contains('hidden')) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      searchBar.focus();
    }
    return;
  }

  if (e.ctrlKey || e.metaKey) return;

  if (e.key >= '0' && e.key <= '9') appendDigit(e.key);
  else if (e.key === '.') appendDigit('.');
  else if (e.key === '+') appendOperator('+');
  else if (e.key === '-') appendOperator('−');
  else if (e.key === '*') appendOperator('×');
  else if (e.key === '/') { e.preventDefault(); appendOperator('÷'); }
  else if (e.key === '%') percentage();
  else if (e.key === 'Enter' || e.key === '=') trySecret();
  else if (e.key === 'Backspace') backspace();
  else if (e.key === 'Escape') clearAll();
});

// ── LIBRARY OPEN / CLOSE ─────────────────────────────────
function openLibrary() {
  prevEl.textContent = '';
  current = ''; operator = null; previous = '';
  displayEl.textContent = '0';
  displayEl.classList.remove('error');

  calcScreen.classList.add('hidden');
  libScreen.style.display = 'block';
  setTimeout(() => libScreen.classList.remove('hidden'), 10);

  renderCards(programs);
  searchBar.value = '';
  updateCardCount(programs.length, programs.length);
}

document.getElementById('back-btn').addEventListener('click', () => {
  libScreen.classList.add('hidden');
  setTimeout(() => {
    libScreen.style.display = 'none';
    calcScreen.classList.remove('hidden');
  }, 350);
});

// ── RENDER CARDS ─────────────────────────────────────────
function renderCards(list) {
  const container = document.getElementById('cards-container');
  // Favorites first
  const sorted = [...list].sort((a, b) => {
    const af = favorites.includes(a.id) ? 0 : 1;
    const bf = favorites.includes(b.id) ? 0 : 1;
    return af - bf || a.id - b.id;
  });

  container.innerHTML = sorted.map(p => {
    const isFav = favorites.includes(p.id);
    const escapedCode = escapeHtml(p.code);
    return `
    <div class="program-card${isFav ? ' favorited' : ''}" id="card-${p.id}">
      <div class="card-header" onclick="toggleCard(${p.id})">
        <span class="card-num">Q.${p.id}</span>
        <span class="card-title">${p.title}</span>
        <span class="lang-badge">${p.language}</span>
        <button class="fav-btn${isFav ? ' active' : ''}" onclick="toggleFav(event,${p.id})" title="Favourite">★</button>
        <span class="expand-icon">▼</span>
      </div>
      <div class="card-body">
        <div class="section-label">Question</div>
        <div class="question-text">${p.question}</div>

        <div class="section-label">Code</div>
        <div class="code-block">
          <pre>${escapedCode}</pre>
        </div>
        <button class="copy-btn" id="copy-${p.id}" onclick="copyCode(${p.id})">
          <span>⧉</span> Copy Code
        </button>

        <div class="section-label">Output</div>
        <div class="output-block">${escapeHtml(p.output)}</div>

        <div class="section-label">Explanation</div>
        <div class="explanation-text">${p.explanation}</div>
      </div>
    </div>`;
  }).join('');

  updateCardCount(sorted.length, programs.length);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateCardCount(shown, total) {
  cardCountEl.textContent = `Showing ${shown} of ${total} programs`;
}

// ── TOGGLE CARD ──────────────────────────────────────────
function toggleCard(id) {
  const card = document.getElementById('card-' + id);
  card.classList.toggle('open');
}

// ── FAVORITES ────────────────────────────────────────────
function toggleFav(e, id) {
  e.stopPropagation();
  const idx = favorites.indexOf(id);
  if (idx === -1) favorites.push(id);
  else favorites.splice(idx, 1);
  saveFavorites();
  const query = searchBar.value.trim().toLowerCase();
  const filtered = query ? filterPrograms(query) : programs;
  renderCards(filtered);
}

// ── SEARCH ───────────────────────────────────────────────
function filterPrograms(q) {
  return programs.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.language.toLowerCase().includes(q) ||
    p.question.toLowerCase().includes(q) ||
    p.code.toLowerCase().includes(q) ||
    p.explanation.toLowerCase().includes(q)
  );
}

searchBar.addEventListener('input', () => {
  const q = searchBar.value.trim().toLowerCase();
  const results = q ? filterPrograms(q) : programs;
  renderCards(results);
});

// Ctrl+K to focus search
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    if (!libScreen.classList.contains('hidden') && libScreen.style.display !== 'none') {
      e.preventDefault();
      searchBar.focus();
    }
  }
});

// ── COPY CODE ────────────────────────────────────────────
function copyCode(id) {
  const prog = programs.find(p => p.id === id);
  if (!prog) return;

  navigator.clipboard.writeText(prog.code).then(() => {
    const btn = document.getElementById('copy-' + id);
    if (btn) {
      btn.textContent = '✓ Copied!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerHTML = '<span>⧉</span> Copy Code';
        btn.classList.remove('copied');
      }, 2000);
    }
    showToast('✓ Copied: ' + prog.title);
    showRecentlyCopied(prog.title);
  });
}

// ── TOAST ────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

// ── RECENTLY COPIED BANNER ───────────────────────────────
let rcTimer;
function showRecentlyCopied(title) {
  recentlyCopied.textContent = '◉ Last copied: ' + title;
  recentlyCopied.classList.add('visible');
  clearTimeout(rcTimer);
  rcTimer = setTimeout(() => recentlyCopied.classList.remove('visible'), 5000);
}

// ── SCROLL-TO-TOP ────────────────────────────────────────
libScreen.addEventListener('scroll', () => {
  if (libScreen.scrollTop > 300) scrollTopBtn.classList.add('visible');
  else scrollTopBtn.classList.remove('visible');
});

scrollTopBtn.addEventListener('click', () => {
  libScreen.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── INIT ─────────────────────────────────────────────────
libScreen.style.display = 'none';
updateDisplay();
