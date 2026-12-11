(function (global) {
  'use strict';

  var ctx = null;
  var musicEnabled = true;
  var sfxEnabled = true;
  var musicTimer = null;
  var musicStep = 0;
  var hasInteracted = false;

  // Cheerful C-major pentatonic melody notes (Hz)
  var MELODY = [
    523.25, 659.25, 783.99, 659.25,
    880.0, 783.99, 659.25, 587.33,
    523.25, 587.33, 659.25, 783.99,
    659.25, 587.33, 523.25, 0
  ];
  var BASS = [
    261.63, 0, 196.0, 0,
    220.0, 0, 196.0, 0,
    174.61, 0, 261.63, 0,
    196.0, 0, 261.63, 0
  ];

  function ensureContext() {
    if (!ctx) {
      var AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playTone(freq, duration, type, volume, delay) {
    if (!sfxEnabled && !arguments[5]) return;
    var ac = ensureContext();
    if (!ac || !freq) return;

    var start = ac.currentTime + (delay || 0);
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, start);

    var vol = volume || 0.14;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function playMusicNote(freq, duration, volume) {
    if (!musicEnabled) return;
    var ac = ensureContext();
    if (!ac || !freq) return;

    var now = ac.currentTime;
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.032, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function startMusicLoop() {
    if (musicTimer || !musicEnabled || !hasInteracted) return;
    ensureContext();
    musicTimer = setInterval(function () {
      if (!musicEnabled) return;
      var m = MELODY[musicStep % MELODY.length];
      var b = BASS[musicStep % BASS.length];
      if (m) playMusicNote(m, 0.36, 0.026);
      if (b) playMusicNote(b, 0.45, 0.018);
      musicStep += 1;
    }, 430);
  }

  function stopMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function unlock() {
    hasInteracted = true;
    ensureContext();
    if (musicEnabled) {
      startMusicLoop();
    }
  }

  var SoundEngine = {
    unlock: unlock,
    setMusicEnabled: function (val) {
      musicEnabled = Boolean(val);
      if (musicEnabled && hasInteracted) {
        startMusicLoop();
      } else {
        stopMusicLoop();
      }
    },
    setSfxEnabled: function (val) {
      sfxEnabled = Boolean(val);
    },
    isMusicEnabled: function () { return musicEnabled; },
    isSfxEnabled: function () { return sfxEnabled; },

    playClick: function () {
      playTone(620, 0.07, 'sine', 0.09);
    },
    playWarp: function () {
      if (!sfxEnabled) return;
      var ac = ensureContext();
      if (!ac) return;
      var now = ac.currentTime;
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.55);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.95);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 1.05);
    },
    playPigeon: function () {
      playTone(540, 0.14, 'sine', 0.1, 0);
      playTone(680, 0.16, 'sine', 0.1, 0.12);
      playTone(610, 0.22, 'sine', 0.08, 0.28);
    },
    playMail: function () {
      playTone(440, 0.08, 'triangle', 0.12, 0);
      playTone(587, 0.12, 'triangle', 0.12, 0.09);
      playTone(880, 0.22, 'sine', 0.11, 0.2);
    },
    playMorseDot: function () {
      playTone(680, 0.11, 'square', 0.09, 0);
    },
    playMorseDash: function () {
      playTone(680, 0.32, 'square', 0.09, 0);
    },
    playSOS: function (onLamp) {
      // ... --- ...
      var pattern = [
        { t: 0, d: 0.11, dash: false },
        { t: 0.18, d: 0.11, dash: false },
        { t: 0.36, d: 0.11, dash: false },
        { t: 0.62, d: 0.3, dash: true },
        { t: 1.0, d: 0.3, dash: true },
        { t: 1.38, d: 0.3, dash: true },
        { t: 1.82, d: 0.11, dash: false },
        { t: 2.0, d: 0.11, dash: false },
        { t: 2.18, d: 0.11, dash: false }
      ];
      pattern.forEach(function (item) {
        setTimeout(function () {
          if (item.dash) SoundEngine.playMorseDash();
          else SoundEngine.playMorseDot();
          if (onLamp) {
            onLamp(true);
            setTimeout(function () { onLamp(false); }, item.d * 1000);
          }
        }, item.t * 1000);
      });
    },
    playPhoneRing: function () {
      for (var i = 0; i < 6; i++) {
        playTone(i % 2 === 0 ? 820 : 940, 0.08, 'triangle', 0.12, i * 0.09);
      }
      for (var j = 0; j < 6; j++) {
        playTone(j % 2 === 0 ? 820 : 940, 0.08, 'triangle', 0.12, 0.72 + j * 0.09);
      }
    },
    playPhonePickup: function () {
      playTone(320, 0.06, 'square', 0.08, 0);
      playTone(523.25, 0.16, 'sine', 0.12, 0.1);
      playTone(659.25, 0.22, 'sine', 0.12, 0.24);
    },
    playConnect: function () {
      playTone(440, 0.08, 'sine', 0.1, 0);
      playTone(660, 0.12, 'sine', 0.11, 0.07);
    },
    playPacketSend: function () {
      playTone(520, 0.09, 'sine', 0.1, 0);
      playTone(760, 0.09, 'sine', 0.1, 0.1);
      playTone(1040, 0.16, 'sine', 0.11, 0.2);
    },
    playSuccess: function () {
      playTone(523.25, 0.12, 'triangle', 0.14, 0);
      playTone(659.25, 0.12, 'triangle', 0.14, 0.11);
      playTone(783.99, 0.14, 'triangle', 0.14, 0.22);
      playTone(1046.5, 0.3, 'sine', 0.14, 0.34);
    },
    playRetry: function () {
      playTone(340, 0.14, 'sine', 0.1, 0);
      playTone(280, 0.22, 'sine', 0.1, 0.14);
    },
    playFanfare: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      var delays = [0, 0.12, 0.24, 0.36, 0.56, 0.72];
      var durs = [0.11, 0.11, 0.11, 0.18, 0.12, 0.45];
      for (var i = 0; i < notes.length; i++) {
        playTone(notes[i], durs[i], 'triangle', 0.15, delays[i]);
      }
    }
  };

  global.SoundEngine = SoundEngine;
})(window);
