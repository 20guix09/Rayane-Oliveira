(() => {
  const root=document.documentElement;
  clearTimeout(window.rayaneIntroFallback);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const replay=document.getElementById('replay-opening');
  let openingTimer;
  function finishOpening(){
    root.classList.remove('intro-pending');
    root.classList.add('site-ready');
    try{sessionStorage.setItem('rayane-intro-v3','1')}catch(e){}
  }
  function showOpening(){
    clearTimeout(openingTimer);
    if(reduced.matches){finishOpening();return}
    root.classList.remove('site-ready');
    root.classList.add('intro-pending');
    openingTimer=setTimeout(finishOpening,1900);
  }
  if(root.classList.contains('intro-pending'))showOpening();
  else root.classList.add('site-ready');
  replay.addEventListener('click',showOpening);
  window.addEventListener('pageshow',event=>{if(event.persisted)finishOpening()});
  const dialog=document.getElementById('share-dialog');
  const input=document.getElementById('share-url');
  const copyButton=document.getElementById('copy-button');
  const status=document.getElementById('copy-status');
  document.getElementById('share-button').addEventListener('click',async()=>{
    const url=location.href.split('#')[0];
    if(navigator.share){try{await navigator.share({title:'Rayane Oliveira · Psicopedagogia',url});return}catch(error){if(error.name==='AbortError')return}}
    input.value=url;status.textContent='';copyButton.textContent='Copiar link';dialog.showModal();
  });
  copyButton.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(input.value);copyButton.textContent='Link copiado';status.textContent='Pronto. O link foi copiado.'}
    catch{input.focus();input.select();status.textContent='Selecione o endereço acima e copie o link.'}
  });
})();
