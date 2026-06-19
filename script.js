const resultEl = document.getElementById('result');
const exprEl = document.getElementById('expr');
let cur = '0', op = null, prev = null, evaled = false, expr = '';

function upd(v, e) {
  let d = String(v);
  if (d !== 'ERR') {
    if (d.includes('.') && d.split('.')[1]?.length > 6) d = parseFloat(v).toFixed(6);
    if (d.length > 10) d = parseFloat(v).toPrecision(7);
  }
  resultEl.textContent = d;
  exprEl.textContent = e || '\u00a0';
}

function calc(k) {
  if (k === 'AC') { cur='0'; op=null; prev=null; evaled=false; expr=''; upd('0',''); return; }
  if (k === '±') { cur = String(parseFloat(cur) * -1); upd(cur, expr); return; }
  if (k === '%') { cur = String(parseFloat(cur) / 100); upd(cur, expr); return; }
  const ops = ['÷','×','−','+'];
  if (ops.includes(k)) {
    if (op && !evaled) { const r = ev(parseFloat(prev), parseFloat(cur), op); cur=String(r); expr=String(r)+' '+k; prev=r; }
    else { prev = parseFloat(cur); expr = cur + ' ' + k; }
    op = k; evaled = false; cur = '0'; upd(prev, expr); return;
  }
  if (k === '=') {
    if (op && prev !== null) {
      const a=parseFloat(prev), b=parseFloat(cur), es=expr+' '+cur, r=ev(a,b,op);
      cur=String(r); op=null; prev=null; evaled=true; upd(r, es);
    }
    return;
  }
  if (evaled) { cur='0'; evaled=false; }
  if (k==='.') { if (!cur.includes('.')) cur+='.'; }
  else cur = (cur==='0') ? k : cur+k;
  upd(cur, op ? String(prev)+' '+op+' '+cur : '');
}

function ev(a,b,o) {
  const r = o==='+'?a+b : o==='−'?a-b : o==='×'?a*b : b===0?'ERR':a/b;
  return r==='ERR'?'ERR': Math.round(r*1e10)/1e10;
}

document.addEventListener('keydown', e => {
  const m={'0':'0','1':'1','2':'2','3':'3','4':'4','5':'5','6':'6','7':'7','8':'8','9':'9','.':'.','Enter':'=','=':'=','/':'÷','*':'×','-':'−','+':'+','Escape':'AC','%':'%'};
  if (m[e.key]) { e.preventDefault(); calc(m[e.key]); }
});