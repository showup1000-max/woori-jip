/* 소리: 버튼 효과음 + 배경음악. 파일 없이 폰 안에서 직접 만들어 냅니다(저작권 걱정 없는 직접 만든 소리). */
(function () {
  'use strict';
  var KEY = 'wj_snd';
  var pref = { sfx: true, bgm: true };
  try { var j = JSON.parse(localStorage.getItem(KEY)); if (j) { pref.sfx = j.sfx !== false; pref.bgm = j.bgm !== false; } } catch (e) {}
  function savePref() { try { localStorage.setItem(KEY, JSON.stringify(pref)); } catch (e) {} }

  var ctx = null, master = null, bgmGain = null, timer = null, nextT = 0, step = 0;
  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 1; master.connect(ctx.destination);
      bgmGain = ctx.createGain(); bgmGain.gain.value = 0.5; bgmGain.connect(master);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, t, dur, vol, type, dest) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  /* 효과음: '띠링' (높은 두 음), 체크 해제는 낮고 짧게 */
  function chime(up) {
    if (!pref.sfx || !ensure()) return;
    var t = ctx.currentTime + 0.005;
    if (up === false) { tone(523.25, t, 0.12, 0.10, 'sine'); return; }
    tone(1046.5, t, 0.16, 0.12, 'sine');
    tone(1568.0, t + 0.085, 0.30, 0.11, 'sine');
  }
  function tick() {
    if (!pref.sfx || !ensure()) return;
    var t = ctx.currentTime + 0.005;
    tone(880, t, 0.09, 0.09, 'triangle');
    tone(1318.5, t + 0.05, 0.16, 0.08, 'sine');
  }

  /* 배경음악: 느긋한 4마디 반복 (C - Am - F - G), 부드러운 코드 + 간단한 멜로디 */
  var BPM = 78, BEAT = 60 / BPM;
  var CH = [[261.63, 329.63, 392.0], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66]];
  var BASS = [130.81, 110.0, 87.31, 98.0];
  var MEL = [
    [659.25, 0, 783.99, 659.25, 587.33, 0, 523.25, 0],
    [523.25, 0, 659.25, 523.25, 440.0, 0, 523.25, 0],
    [698.46, 0, 659.25, 587.33, 523.25, 0, 440.0, 0],
    [587.33, 0, 659.25, 587.33, 493.88, 0, 587.33, 0]
  ];
  function scheduleBar(bar, t0) {
    var c = bar % 4, ch = CH[c];
    tone(BASS[c], t0, BEAT * 3.6, 0.07, 'sine', bgmGain);
    for (var i = 0; i < 8; i++) {
      var t = t0 + i * BEAT * 0.5;
      tone(ch[i % 3] * 1, t, BEAT * 0.9, 0.035, 'triangle', bgmGain);
      var m = MEL[c][i];
      if (m) tone(m, t, BEAT * 0.8, 0.045, 'sine', bgmGain);
    }
  }
  function pump() {
    if (!ctx) return;
    while (nextT < ctx.currentTime + 1.5) { scheduleBar(step, nextT); step++; nextT += BEAT * 4; }
  }
  function startBgm() {
    if (!pref.bgm || timer || !ensure()) return;
    nextT = ctx.currentTime + 0.1; step = 0;
    bgmGain.gain.cancelScheduledValues(ctx.currentTime);
    bgmGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    bgmGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1.5);
    pump(); timer = setInterval(pump, 400);
  }
  function stopBgm() {
    if (timer) { clearInterval(timer); timer = null; }
    if (ctx && bgmGain) { bgmGain.gain.cancelScheduledValues(ctx.currentTime); bgmGain.gain.setValueAtTime(0.0001, ctx.currentTime); }
  }

  /* 폰은 사용자가 화면을 한 번 누른 뒤에야 소리를 허락함 */
  var started = false;
  document.addEventListener('pointerdown', function (e) {
    if (!started) { started = true; ensure(); startBgm(); }
    var t = e.target && e.target.closest ? e.target.closest('.cb, button, .pf') : null;
    if (!t || t.disabled) return;
    if (t.classList.contains('cb')) { var on = !t.classList.contains('on'); chime(on); }
    else tick();
  }, true);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { stopBgm(); if (ctx && ctx.state === 'running') ctx.suspend(); }
    else if (started) { ensure(); startBgm(); }
  });

  function bonus() {   // 접속 보너스: 밝은 세 음
    if (!pref.sfx || !ensure()) return;
    var t = ctx.currentTime + 0.05;
    tone(784, t, 0.14, 0.11, 'sine'); tone(1046.5, t + 0.1, 0.14, 0.11, 'sine'); tone(1318.5, t + 0.2, 0.32, 0.11, 'sine');
  }
  window.WJSND = {
    bonus: bonus,
    get: function () { return { sfx: pref.sfx, bgm: pref.bgm }; },
    setSfx: function (v) { pref.sfx = !!v; savePref(); if (v) tick(); },
    setBgm: function (v) { pref.bgm = !!v; savePref(); if (v) startBgm(); else stopBgm(); }
  };
})();
