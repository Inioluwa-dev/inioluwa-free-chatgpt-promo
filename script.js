const POST_URL_REGEX = /^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/inioluwa_xyz\/status\/\d+(\b|\/|\?|#|$)/i;
const CHECK_DELAY_MS = 1800;

const linkInput = document.getElementById('link');
const error1 = document.getElementById('e1');
const error2 = document.getElementById('e2');
const okBadge = document.getElementById('ok1');
const continueBtn = document.getElementById('continue-btn');
const followLink = document.getElementById('follow-link');
const doneBtn = document.getElementById('done');

let followed = false;
let checking = false;
let checkAttempts = 0;

function show(stepNumber) {
  [1, 2, 3].forEach((index) => {
    document.getElementById(`s${index}`).classList.toggle('hidden', index !== stepNumber);
    document.getElementById(`b${index}`).classList.toggle('on', index <= stepNumber);
  });
}

function handleStep1() {
  const value = linkInput.value.trim();

  if (!POST_URL_REGEX.test(value)) {
    error1.textContent = 'paste a valid @inioluwa_xyz post link first.';
    return;
  }

  error1.textContent = '';
  okBadge.style.display = 'block';
  show(2);
}

function unlockConfirmButton() {
  if (followed && !checking) {
    doneBtn.disabled = false;
  }
}

function handleStep2() {
  if (checking || doneBtn.disabled) {
    return;
  }

  checking = true;
  checkAttempts += 1;
  error2.textContent = '';
  doneBtn.disabled = true;
  doneBtn.textContent = 'checking if you followed...';

  window.setTimeout(() => {
    checking = false;

    if (checkAttempts === 1) {
      followed = false;
      doneBtn.textContent = 'i followed, unlock';
      doneBtn.disabled = true;
      error2.textContent = "you didn't follow yet. go follow @inioluwa_xyz and try again.";
      return;
    }

    doneBtn.textContent = 'i followed, unlock';
    show(3);
  }, CHECK_DELAY_MS);
}

continueBtn.addEventListener('click', handleStep1);

linkInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    handleStep1();
  }
});

linkInput.addEventListener('input', () => {
  if (error1.textContent) {
    error1.textContent = '';
  }
});

followLink.addEventListener('click', () => {
  followed = true;
  error2.textContent = '';
});

doneBtn.addEventListener('click', handleStep2);

window.addEventListener('focus', unlockConfirmButton);

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    unlockConfirmButton();
  }
});
