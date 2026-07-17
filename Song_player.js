
const songs = [
  { title: 'Song 1', file: 'songs/1.mp3' },
  { title: 'Song 2', file: 'songs/2.mp3' },
  { title: 'Song 3', file: 'songs/3.mp3' },
  { title: 'Song 4', file: 'songs/4.mp3' },
  { title: 'Song 5', file: 'songs/5.mp3' },
  { title: 'Song 6', file: 'songs/6.mp3' },
  { title: 'Song 7', file: 'songs/7.mp3' },
  { title: 'Song 8', file: 'songs/8.mp3' },
  { title: 'Song 9', file: 'songs/9.mp3' },
  { title: 'Song 10', file: 'songs/10.mp3' }
];

let currentIndex = 0;
let audio = new Audio(songs[currentIndex].file);

document.addEventListener('DOMContentLoaded', () => {
  const masterPlay = document.getElementById('masterPlay');
  const prevBtn = document.getElementById('previous');
  const nextBtn = document.getElementById('next');
  const progressBar = document.getElementById('myProgressBar');
  const titleEl = document.getElementById('masterSongName');
  const gif = document.getElementById('gif');
  const songButtons = document.querySelectorAll('.songPlayBtn');


  function loadSong(index) {
    audio.src = songs[index].file;
    titleEl.textContent = songs[index].title;
  }


  function resetAllRowIcons() {
    songButtons.forEach(btn => {
      btn.src = 'play_button.svg';
    });
  }


  function playSong() {
    audio.play();
    masterPlay.src = 'Pause_circle.png';
    gif.style.opacity = 1;
    if (songButtons[currentIndex]) {
      songButtons[currentIndex].src = 'Pause_circle.png';
    }
  }

  function pauseSong() {
    audio.pause();
    masterPlay.src = 'play_button.svg';
    gif.style.opacity = 0;
    if (songButtons[currentIndex]) {
      songButtons[currentIndex].src = 'play_button.svg';
    }
  }

  masterPlay.addEventListener('click', () => {
    if (audio.paused) {
      playSong();
    } else {
      pauseSong();
    }
  });


  function showSong(index) 
  {
    currentIndex = index;
    if (currentIndex < 0) currentIndex = songs.length - 1;
    if (currentIndex >= songs.length) currentIndex = 0;

    resetAllRowIcons();
    loadSong(currentIndex);
    audio.currentTime = 0;
    playSong();
  }

  nextBtn.addEventListener('click', () => {
    showSong(currentIndex + 1);
  });

  prevBtn.addEventListener('click', () => {
    showSong(currentIndex - 1);
  });

  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const percent = (audio.currentTime / audio.duration) * 100;
    progressBar.value = percent;
  });


  progressBar.addEventListener('input', () => {
    if (!audio.duration) return;
    audio.currentTime = (progressBar.value / 100) * audio.duration;
  });

  songButtons.forEach(btn => {
    const index = parseInt(btn.dataset.index, 10);
    btn.addEventListener('click', () => {
      if (currentIndex === index && !audio.paused) {

        pauseSong();
      } else {
        showSong(index);
      }
    });
  });

  audio.addEventListener('ended', () => {
    showSong(currentIndex + 1);
  });

  loadSong(currentIndex);
  progressBar.value = 0;
});