function openModal() {
  document.querySelector('.backdrop').classList.add('is-open');
  document.body.style.overflow = 'hidden';
}
 
function closeModal() {
  document.querySelector('.backdrop').classList.remove('is-open');
  document.body.style.overflow = '';
}
 
function closeModalOutside(e) {
  if (e.target === document.querySelector('.backdrop')) closeModal();
}