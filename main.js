/* MUSIC */
const audio = document.getElementById('bgMusic');
const btn = document.getElementById('musicBtn');
const iconPlay = document.getElementById('iconPlay');
const iconPause = document.getElementById('iconPause');

function setIcons(playing) {
  iconPlay.style.display = playing ? 'none' : 'block';
  iconPause.style.display = playing ? 'block' : 'none';
}

audio.volume = 0.45;

audio.play()
  .then(() => setIcons(true))
  .catch(() => {
    setIcons(false);

    const unlock = () => {
      audio.play()
        .then(() => setIcons(true))
        .catch(() => {});

      document.removeEventListener('click', unlock);
      document.removeEventListener('touchstart', unlock);
    };

    document.addEventListener('click', unlock);
    document.addEventListener('touchstart', unlock);
  });

btn.addEventListener('click', (e) => {
  e.stopPropagation();

  if (audio.paused) {
    audio.play().then(() => setIcons(true));
  } else {
    audio.pause();
    setIcons(false);
  }
});

/* COUNTDOWN */
const weddingDate = new Date('2026-11-15T17:00:00');

function tick() {
  const diff = weddingDate - new Date();

  if (diff <= 0) {
    ['cd-d', 'cd-h', 'cd-m', 'cd-s'].forEach((id) => {
      document.getElementById(id).textContent = '00';
    });
    return;
  }

  document.getElementById('cd-d').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
  document.getElementById('cd-h').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
  document.getElementById('cd-m').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  document.getElementById('cd-s').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
}

tick();
setInterval(tick, 1000);

/* FADE-IN ON SCROLL */
const obs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach((el) => obs.observe(el));