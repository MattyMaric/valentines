const yesBtn = document.getElementById('yes');
const noBtn = document.getElementById('no');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('close');

let scale = 1;
let clicks = 0;

noBtn.addEventListener('click', () => {
  clicks += 1;
  // grow the yes button exponentially fast - fills phone screen by 7th click
  scale = 1 + (clicks * clicks * 0.12);
  if (scale > 8) scale = 8; // cap for phone screens
  yesBtn.style.transform = `scale(${scale})`;
  yesBtn.style.boxShadow = `0 12px 40px rgba(255,77,139,${Math.min(0.6, 0.1 * scale)})`;

  // playful wiggle of the No button so it's less satisfying
  noBtn.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-10px)' },
    { transform: 'translateX(8px)' },
    { transform: 'translateX(0)' }
  ], { duration: 420, easing: 'ease-out' });

  // optional cheeky text change when it's grown a lot
  if (clicks >= 7) {
    noBtn.textContent = "Stvarno misliš da imaš opciju?";
  } else if (clicks >= 5) {
    noBtn.textContent = "Baš si bezze >:(";
  } else if (clicks >= 3) {
    noBtn.textContent = "Štoooo?";
  } else if (clicks === 1) {
    noBtn.textContent = "Please :(";
  }
});

yesBtn.addEventListener('click', () => {
  // Redirect to the yes page
  window.location.href = 'yes.html';
});

closeBtn.addEventListener('click', () => {
  overlay.classList.add('hidden');
});

// keyboard accessibility: Enter/Space on focused buttons
[yesBtn, noBtn].forEach(b => {
  b.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') b.click();
  });
});
