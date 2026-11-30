(() => {
 const form = document.querySelector('#company-inquiry');
 if (!form) return;
 form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const body = [['Nombre','name'],['Correo','email'],['Empresa','company'],['Teléfono','phone'],['Dirección','address'],['Consulta','message']].map(([label,key]) => `${label}: ${data.get(key) || 'No indicado'}`).join('\n\n');
  window.location.href = `mailto:ventas@ajjitec.com?subject=${encodeURIComponent('Consulta de aplicación / AJJITEC')}&body=${encodeURIComponent(body)}`;
 });
})();
