
let cur = '0', prev = '', op = null, resetNext = false;
 
function display() {
  document.getElementById('result').textContent = cur;
  document.getElementById('expr').textContent = op ? prev + ' ' + op : '';
  document.getElementById('ac').textContent = (cur !== '0' || prev) ? 'C' : 'AC';
}
 
function calc(type, val) {
  if (type === 'AC') {
    cur = '0'; prev = ''; op = null; resetNext = false;
 
  } else if (type === 'num') {
    if (resetNext) { cur = val; resetNext = false; }
    else cur = (cur === '0' && val !== '.') ? val : (cur.length < 12 ? cur + val : cur);
 
  } else if (type === 'dot') {
    if (resetNext) { cur = '0.'; resetNext = false; return display(); }
    if (!cur.includes('.')) cur += '.';
 
  } else if (type === '+/-') {
    cur = cur.startsWith('-') ? cur.slice(1) : (cur !== '0' ? '-' + cur : cur);
 
  } else if (type === '%') {
    cur = String(parseFloat(cur) / 100);
 
  } else if (type === 'op') {
    if (op && !resetNext) calc('=');
    prev = cur; op = val; resetNext = true;
 
  } else if (type === '=') {
    if (!op) return;
    let a = parseFloat(prev), b = parseFloat(cur), res;
    if (op === '+') res = a + b;
    else if (op === '−') res = a - b;
    else if (op === '×') res = a * b;
    else if (op === '÷') res = b !== 0 ? a / b : 'Error';
    document.getElementById('expr').textContent = prev + ' ' + op + ' ' + cur + ' =';
    cur = res === 'Error' ? 'Error' : String(parseFloat(res.toFixed(10)));
    op = null; prev = ''; resetNext = true;
  }
 
  display();
}
 
// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') calc('num', e.key);
  else if (e.key === '.') calc('dot');
  else if (e.key === '+') calc('op', '+');
  else if (e.key === '-') calc('op', '−');
  else if (e.key === '*') calc('op', '×');
  else if (e.key === '/') { e.preventDefault(); calc('op', '÷'); }
  else if (e.key === 'Enter' || e.key === '=') calc('=');
  else if (e.key === 'Backspace') {
    cur = cur.length > 1 ? cur.slice(0, -1) : '0';
    display();
  }
  else if (e.key === 'Escape') calc('AC');
  else if (e.key === '%') calc('%');
});
 