(() => {
 const triggers = [...document.querySelectorAll('.header-cta')];
 if (!triggers.length) return;
 const dialog = document.createElement('dialog');
 dialog.className = 'contact-dialog';
 dialog.setAttribute('aria-label', 'Contactar a AJJITEC');
 document.body.append(dialog);
 let loaded = false;
 let lastTrigger;
 const close = () => dialog.close();
 const load = async () => {
  if (loaded) return;
  const response = await fetch('contact-form.html?v=no-arrows-1');
  if (!response.ok) throw new Error('No se pudo cargar el formulario');
  dialog.innerHTML = '<button class="contact-dialog-close" type="button" aria-label="Cerrar formulario">×</button>' + await response.text();
  dialog.querySelector('.contact-dialog-close').addEventListener('click', close);
  const form = dialog.querySelector('form');
  form.addEventListener('submit', event => {
   event.preventDefault();
   if (form.reportValidity()) form.querySelector('.inquiry-status').textContent = 'El envío de consultas estará disponible próximamente. Tus datos no se han enviado.';
  });
  loaded = true;
 };
 triggers.forEach(trigger => trigger.addEventListener('click', async event => {
  event.preventDefault();
  lastTrigger = trigger;
  dialog.showModal();
  document.body.classList.add('contact-dialog-open');
  dialog.innerHTML ||= '<p class="contact-dialog-loading" role="status">Cargando formulario…</p>';
  try { await load(); dialog.querySelector('input')?.focus(); }
  catch { dialog.innerHTML = '<button class="contact-dialog-close" aria-label="Cerrar formulario">×</button><p class="contact-dialog-loading">No pudimos cargar el formulario. Inténtalo nuevamente.</p>'; dialog.querySelector('button').addEventListener('click', close); }
 }));
 dialog.addEventListener('click', event => { if(event.target === dialog) { const r=dialog.getBoundingClientRect(); if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) close(); } });
 dialog.addEventListener('close', () => { document.body.classList.remove('contact-dialog-open'); lastTrigger?.focus(); });
})();
