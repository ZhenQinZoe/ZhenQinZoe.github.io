(() => {
  const button = document.querySelector('.name-pronunciation');
  const audio = document.querySelector('#name-pronunciation-audio');
  const error = document.querySelector('.name-pronunciation-error');
  if (!button || !audio || !error) return;

  function updateButton(playing) {
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', `${playing ? 'Stop' : 'Play'} Zhen Qin's name pronunciation`);
    button.title = playing ? 'Stop pronunciation' : 'Hear my name';
  }

  audio.addEventListener('playing', () => updateButton(true));
  audio.addEventListener('pause', () => updateButton(false));
  audio.addEventListener('ended', () => updateButton(false));
  audio.addEventListener('error', () => {
    updateButton(false);
    error.hidden = false;
  });

  button.addEventListener('click', () => {
    error.hidden = true;
    if (!audio.paused && !audio.ended) {
      audio.pause();
      audio.currentTime = 0;
      return;
    }

    audio.currentTime = 0;
    audio.play().catch(reason => {
      if (reason.name === 'AbortError') return;
      updateButton(false);
      error.hidden = false;
    });
  });

  button.hidden = false;
})();
