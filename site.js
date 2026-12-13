const player = document.querySelector('#player');
const playButton = document.querySelector('#play');
const chapterButtons = [...document.querySelectorAll('#chapters button')];
const watchLink = document.querySelector('#watch');

player.controls = false;
playButton.hidden = false;

function startVideo(time) {
  playButton.hidden = true;
  player.controls = true;
  if (time !== undefined) player.currentTime = time;
  player.play().catch(() => {
    // Keep the native play and fullscreen controls available if autoplay is blocked.
    player.controls = true;
  });
}

function showChapter() {
  const chapter = chapterButtons.findLast(button => player.currentTime + 0.02 >= Number(button.dataset.start));
  for (const button of chapterButtons) {
    if (chapter === button) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }
}

playButton.addEventListener('click', () => startVideo(0));
watchLink.addEventListener('click', () => startVideo());
player.addEventListener('timeupdate', showChapter);
player.addEventListener('ended', () => {
  player.controls = false;
  player.currentTime = 0;
  playButton.hidden = false;
});
for (const button of chapterButtons) {
  button.addEventListener('click', () => {
    startVideo(Number(button.dataset.start));
    const screen = player.getBoundingClientRect();
    if (screen.top < 0 || screen.bottom > window.innerHeight) {
      player.scrollIntoView({ block: 'center' });
    }
  });
}

const figure = document.querySelector('#figure');
const figureLink = document.querySelector('#enlarge');
const selectors = document.querySelectorAll('[data-figure]');
const descriptions = {
  overview: figure.alt,
  method: 'The planner decomposes putting a mug inside a cabinet into grasping it and placing it on the shelf. Keep, SeqAnd and Xor describe the available tree edits.'
};

for (const button of selectors) {
  button.addEventListener('click', () => {
    const key = button.dataset.figure;
    for (const tab of selectors) {
      tab.setAttribute('aria-pressed', String(tab === button));
      document.getElementById(tab.dataset.figure + '-text').hidden = tab !== button;
    }
    figure.src = 'assets/' + key + '.png';
    figure.alt = descriptions[key];
    figureLink.href = figure.src;
  });
}

const lightbox = document.querySelector('#lightbox');
figureLink.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || !lightbox.showModal) return;
  event.preventDefault();
  const enlarged = lightbox.querySelector('img');
  enlarged.alt = figure.alt;
  enlarged.src = figure.src;
  lightbox.showModal();
});
lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});

const copyButton = document.querySelector('#copy');
const copyLabel = copyButton.querySelector('span');
let resetCopy;
copyButton.addEventListener('click', async () => {
  const bibtex = document.querySelector('#bibtex');
  try {
    await navigator.clipboard.writeText(bibtex.textContent);
    copyLabel.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(bibtex);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyLabel.textContent = document.execCommand('copy') ? 'Copied' : 'Text selected';
  }
  clearTimeout(resetCopy);
  resetCopy = setTimeout(() => { copyLabel.textContent = 'Copy BibTeX'; }, 2400);
});
