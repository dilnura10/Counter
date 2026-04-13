let count = 0; document.getElementById('count').textContent = count;
function increase() { document.getElementById('count').textContent = ++count; }
function decrease() { document.getElementById('count').textContent = --count; }
function reset() { count = 0; document.getElementById('count').textContent = count; }