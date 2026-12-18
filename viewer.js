'use strict';
(() => {
  const byId = id => document.getElementById(id);
  const viewer = byId('viewer');
  const range = byId('range');
  const caption = byId('caption');
  const modes = [...viewer.querySelectorAll('button[data-mode]')];
  const overlay = byId('overlay');
  const enlarged = byId('enlarged');
  const full = byId('long');
  const labels = {
    raw:'番組に映った実画面です。最下部にアドレス欄があります。',
    split:'左が実画面、右が復元図。境目を左右に動かせます。',
    mock:'見出しを読みやすく組み直した復元図です。点数は推定です。'
  };
  function position() {
    viewer.style.setProperty('--pos',range.value+'%');
    range.setAttribute('aria-valuetext','実画面 '+range.value+'%、復元図 '+(100-Number(range.value))+'%');
  }
  function select(mode) {
    if (mode === 'split' && (viewer.dataset.mode === 'split' || +range.value === 0 || +range.value === 100)) range.value='48';
    viewer.dataset.mode=mode;
    range.disabled=mode!=='split';
    caption.textContent=labels[mode];
    modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
    position();
  }
  range.addEventListener('input',position);
  modes.forEach(b => b.addEventListener('click',()=>select(b.dataset.mode)));
  position();
  for (const what of ['chat','lower']) {
    const fragment = byId(what+'-tpl').content;
    document.querySelectorAll('.'+what+'-here').forEach(el=>el.append(fragment.cloneNode(true)));
  }
  let trigger=null;
  function show(comparison) {
    if (typeof overlay.showModal !== 'function') {
      window.open(comparison?'./assets/original.jpg':'./assets/report.pdf','_blank','noopener');
      return;
    }
    trigger = comparison ? byId('enlarge-button') : byId('read-all');
    byId('dialog-title').textContent=comparison?'実画面と復元図の比較':'在宅WORKの復元図とLINEの要約';
    enlarged.hidden=!comparison;
    full.hidden=comparison;
    if (comparison) {
      const place=document.createElement('div');
      place.id='kept-space';
      place.className='viewer';
      place.setAttribute('aria-hidden','true');
      place.style.height=viewer.getBoundingClientRect().height+'px';
      viewer.before(place);
      enlarged.append(viewer);
    }
    document.body.classList.add('lock');
    overlay.showModal();
    overlay.querySelector('.modalcontent').scrollTop=0;
    byId('close').focus({preventScroll:true});
  }
  function restore() {
    const place=byId('kept-space');
    if (place) place.replaceWith(viewer);
    full.hidden=true;
    document.body.classList.remove('lock');
    if(trigger) trigger.focus({preventScroll:true});
  }
  byId('enlarge-button').addEventListener('click',()=>show(true));
  byId('read-all').addEventListener('click',()=>show(false));
  byId('close').addEventListener('click',()=>overlay.close());
  overlay.addEventListener('close',restore);
  overlay.addEventListener('click',ev=>{
    if (ev.target!==overlay) return;
    const b=overlay.getBoundingClientRect();
    if (ev.clientX < b.left || ev.clientX > b.right || ev.clientY < b.top || ev.clientY > b.bottom) overlay.close();
  });
})();