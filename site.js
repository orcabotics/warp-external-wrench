const player = document.querySelector('#player video');
const cover = document.querySelector('#player .cover');

cover.hidden = false;
player.controls = false;
cover.addEventListener('click', () => {
  cover.hidden = true;
  player.controls = true;
  player.focus({ preventScroll: true });
  player.play().catch(() => {
    // Native controls allow manual playback if the browser blocks the request.
    player.controls = true;
  });
});
