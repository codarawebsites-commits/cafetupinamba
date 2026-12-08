const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-nav');
const drawer = document.querySelector('.video-drawer');
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  // Keep the supplied video at its original quality and start it silently.
  heroVideo.defaultMuted = true;
  heroVideo.muted = true;
  heroVideo.volume = 0;
  const startHeroVideo = () => heroVideo.play().catch(() => {});
  heroVideo.addEventListener('canplay', startHeroVideo, { once: true });
  if (heroVideo.readyState >= 2) startHeroVideo();
}
function setVideoOpen(open) {
  document.body.classList.toggle('video-open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  if (open) drawer.querySelector('.drawer-close').focus();
  else {
    const video = drawer.querySelector('video');
    video.pause();
    video.currentTime = 0;
  }
}
document.querySelectorAll('[data-open-video]').forEach(button => button.addEventListener('click', () => setVideoOpen(true)));
document.querySelectorAll('[data-close-video]').forEach(button => button.addEventListener('click', () => setVideoOpen(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setVideoOpen(false); });
menuButton.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
const filterButtons = document.querySelectorAll('.filter-chip');
const photoCards = document.querySelectorAll('.gallery-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  photoCards.forEach(card => {
    card.hidden = selected !== 'all' && card.dataset.category !== selected;
  });
}));
document.getElementById('year').textContent = new Date().getFullYear();
