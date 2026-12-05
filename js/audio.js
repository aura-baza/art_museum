// =========================================================================
// MÚSICA AMBIENTAL SUAVE (WEB AUDIO API) - SIN ARCHIVOS EXTERNOS
// =========================================================================
let audioCtx = null;
let musicPlaying = false;
let musicInterval = null;

function toggleAmbientMusic() {
  const btn = document.getElementById('audioToggleBtn');
  if (!musicPlaying) {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66]; // Pentatónica suave Do mayor
      let idx = 0;

      const playNote = () => {
        if (!musicPlaying) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[idx % notes.length], audioCtx.currentTime);
        idx++;
        gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.035, audioCtx.currentTime + 0.6);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 3.2);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 3.3);
      };

      musicPlaying = true;
      playNote();
      musicInterval = setInterval(playNote, 2400);
      btn.textContent = '🎵 Música: On';
    } catch (e) {
      btn.textContent = '🎵 No disponible';
    }
  } else {
    musicPlaying = false;
    clearInterval(musicInterval);
    btn.textContent = '🎵 Música: Off';
  }
}
