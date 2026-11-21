// Ambient homepage film: muted infinite loop until the visitor clicks it.
// A click replays the whole film once (with sound); it then holds on the final frame.
// Clicking again replays it once more and freezes at the end again.
(() => {
  const film = document.getElementById('heroFilm');
  const replay = document.getElementById('filmReplay');
  const hero = document.querySelector('.cinema-hero');
  if (!film || !replay || !hero) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let oneShot = false;

  function updateButton(label) { replay.textContent = label; }

  function replayOnce() {
    oneShot = true;
    hero.classList.remove('film-ended');
    film.loop = false;
    film.muted = false; // A click is an explicit gesture, so audio may be enabled.
    try { film.currentTime = 0; } catch (_) {}
    updateButton('PLAYING · WILL HOLD AT END');
    const promise = film.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {
        // Some browsers may reject unmuted playback; retry muted but preserve one-shot behavior.
        film.muted = true;
        film.play().catch(() => updateButton('TAP TO PLAY FILM'));
      });
    }
  }

  film.addEventListener('ended', () => {
    if (!oneShot) return;
    film.pause();
    hero.classList.add('film-ended');
    updateButton('REPLAY FILM ↗');
  });

  replay.addEventListener('click', replayOnce);
  film.addEventListener('click', replayOnce);

  if (reducedMotion) {
    film.pause();
    film.removeAttribute('autoplay');
    film.loop = false;
    updateButton('PLAY FILM ↗');
  } else {
    film.muted = true;
    film.loop = true;
    const p = film.play();
    if (p && typeof p.catch === 'function') p.catch(() => updateButton('TAP TO PLAY FILM'));
  }
})();
