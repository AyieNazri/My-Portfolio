/**
 * 8-BIT CYBERPUNK SFX ENGINE (Web Audio API)
 * Zero external audio assets; muted by default until user enables SFX.
 */

window.CyberSFX = (function () {
  let enabled = false;
  let audioCtx = null;

  function ensureContext() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, volume, slideTo) {
    if (!enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(volume || 0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    isEnabled: function () {
      return enabled;
    },
    setEnabled: function (val) {
      enabled = Boolean(val);
      if (enabled) {
        this.boot();
      }
      return enabled;
    },
    hover: function () {
      playTone(680, 0.035, 'square', 0.025, 860);
    },
    click: function () {
      playTone(520, 0.06, 'square', 0.045, 240);
    },
    confirm: function () {
      if (!enabled) return;
      playTone(440, 0.06, 'square', 0.04);
      setTimeout(function () {
        playTone(660, 0.09, 'square', 0.04);
      }, 65);
    },
    boot: function () {
      if (!enabled) return;
      playTone(330, 0.06, 'square', 0.04);
      setTimeout(function () {
        playTone(440, 0.06, 'square', 0.04);
      }, 65);
      setTimeout(function () {
        playTone(660, 0.11, 'square', 0.045);
      }, 130);
    }
  };
})();
