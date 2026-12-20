(() => {
  const modal = document.createElement('dialog');
  modal.className = 'bw-viewer';
  modal.setAttribute('aria-label','放大檢視教科書圖片');
  modal.innerHTML = '<header><div class="bw-languages"></div><button type="button" class="bw-zoom">原尺寸</button><button type="button" class="bw-close">關閉</button></header><div class="bw-canvas"><img alt=""></div>';
  document.body.append(modal);
  const canvas = modal.querySelector('.bw-canvas'), full = canvas.firstElementChild;
  const zoom = modal.querySelector('.bw-zoom');
  let active, controls;
  function scale(original) {
    canvas.classList.toggle('full', original);
    zoom.textContent = original ? '符合視窗' : '原尺寸';
    canvas.scrollTo(0,0);
  }
  function change(img, bar, lang) {
    const zh = lang === 'zh';
    img.src = zh ? img.dataset.bwZh : img.dataset.bwEn;
    img.alt = img.dataset.bwAlt + (zh ? '（繁中標註版）' : '（英文原圖）');
    const anchor = img.closest('a.figure-img-wrap');
    if (anchor) anchor.href = img.src;
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang===lang)));
    if (modal.open && active===img) {
      full.src = img.src;
      full.alt = img.alt;
      modal.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
    }
  }
  function show(img, bar) {
    active=img; controls=bar;
    modal.querySelector('.bw-languages').innerHTML=bar.innerHTML;
    full.src=img.src; full.alt=img.alt;
    modal.showModal(); scale(false);
  }
  modal.querySelector('.bw-close').onclick=()=>modal.close();
  modal.addEventListener('click', e=>{
    if(e.target.dataset.lang) change(active, controls, e.target.dataset.lang);
    else if(e.target===full || e.target===zoom) scale(!canvas.classList.contains('full'));
    else if(e.target===modal) modal.close();
  });
  document.querySelectorAll('img[data-bw-en]').forEach(img=>{
    const wrap=img.closest('.figure-img-wrap') || img;
    const bar=wrap.previousElementSibling;
    img.dataset.bwZh=img.getAttribute('src');
    img.dataset.bwAlt=img.alt;
    img.tabIndex=0; img.setAttribute('role','button');
    img.setAttribute('aria-haspopup','dialog');
    change(img,bar,'zh');
    bar.addEventListener('click',e=>{if(e.target.dataset.lang) change(img,bar,e.target.dataset.lang)});
    wrap.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();show(img,bar)},true);
    img.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();show(img,bar)}});
  });
})();
