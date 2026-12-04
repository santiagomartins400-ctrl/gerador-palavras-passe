const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.<>?';

const el = {
  password: document.getElementById('password'),
  length: document.getElementById('length'),
  lengthValue: document.getElementById('length-value'),
  upper: document.getElementById('upper'),
  lower: document.getElementById('lower'),
  numbers: document.getElementById('numbers'),
  symbols: document.getElementById('symbols'),
  generate: document.getElementById('generate'),
  copy: document.getElementById('copy'),
  barFill: document.getElementById('bar-fill'),
  strengthLabel: document.getElementById('strength-label'),
  message: document.getElementById('message'),
};

// Número aleatório uniforme entre 0 e max-1, usando a API criptográfica do navegador
function randomInt(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let n;
  do {
    crypto.getRandomValues(buf);
    n = buf[0];
  } while (n >= limit);
  return n % max;
}

function pick(str) {
  return str[randomInt(str.length)];
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function generatePassword() {
  const sets = [];
  if (el.upper.checked) sets.push(UPPER);
  if (el.lower.checked) sets.push(LOWER);
  if (el.numbers.checked) sets.push(NUMBERS);
  if (el.symbols.checked) sets.push(SYMBOLS);

  if (sets.length === 0) {
    el.message.textContent = 'Escolhe pelo menos um tipo de carácter.';
    el.message.style.color = '#c62828';
    return null;
  }

  const length = Number(el.length.value);
  if (length < sets.length) {
    el.message.textContent = 'O comprimento é menor do que o número de tipos escolhidos.';
    el.message.style.color = '#c62828';
    return null;
  }

  const all = sets.join('');
  const chars = [];

  // Garante pelo menos um carácter de cada tipo escolhido
  for (const set of sets) chars.push(pick(set));
  while (chars.length < length) chars.push(pick(all));

  return shuffle(chars).join('');
}

function evaluateStrength(pwd) {
  let variety = 0;
  if (/[A-Z]/.test(pwd)) variety++;
  if (/[a-z]/.test(pwd)) variety++;
  if (/[0-9]/.test(pwd)) variety++;
  if (/[^A-Za-z0-9]/.test(pwd)) variety++;

  const score = pwd.length * 2 + variety * 8;
  if (pwd.length >= 16 && variety >= 3 && score >= 60) return { label: 'Forte', color: '#2e7d32', width: 100 };
  if (score >= 40) return { label: 'Média', color: '#f9a825', width: 66 };
  return { label: 'Fraca', color: '#c62828', width: 33 };
}

function render() {
  const pwd = generatePassword();
  if (pwd === null) return;

  el.password.value = pwd;
  const s = evaluateStrength(pwd);
  el.barFill.style.width = s.width + '%';
  el.barFill.style.background = s.color;
  el.strengthLabel.textContent = 'Força: ' + s.label;
  el.message.textContent = '';
}

el.length.addEventListener('input', () => {
  el.lengthValue.textContent = el.length.value;
  render();
});

[el.upper, el.lower, el.numbers, el.symbols].forEach(cb => cb.addEventListener('change', render));

el.generate.addEventListener('click', render);

el.copy.addEventListener('click', async () => {
  if (!el.password.value) return;
  try {
    await navigator.clipboard.writeText(el.password.value);
    el.message.style.color = '#2e7d32';
    el.message.textContent = 'Copiado para a área de transferência.';
  } catch {
    el.password.select();
    el.message.style.color = '#c62828';
    el.message.textContent = 'Não foi possível copiar. Copia manualmente.';
  }
});

render();
