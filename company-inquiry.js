(() => {
 const form = document.querySelector('#company-inquiry');
 if (!form) return;
 form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const status = form.querySelector('.inquiry-status');
  if (status) status.textContent = 'El envío de consultas estará disponible próximamente. Tus datos no se han enviado.';
 });
})();
