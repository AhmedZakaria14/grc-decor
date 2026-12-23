const menuButton = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

function setMenuOpen(open) {
  mobileMenu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
}

menuButton.addEventListener('click', () => setMenuOpen(!mobileMenu.classList.contains('open')));
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
    setMenuOpen(false);
    menuButton.focus();
  }
});
window.matchMedia('(max-width: 950px)').addEventListener('change', () => setMenuOpen(false));
