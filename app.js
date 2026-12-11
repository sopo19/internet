(function (global) {
  'use strict';

  var STORAGE_KEY = 'comm_time_machine_v1';

  var DEFAULT_STATE = {
    studentName: '',
    currentView: 'home',
    currentStage: 1,
    completedStages: {},
    completedGames: {},
    score: 0,
    stars: 0,
    musicEnabled: true,
    sfxEnabled: true,
    completionDate: ''
  };

  var state = loadState();
  var mascotTimer = null;

  function loadState() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      var parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_STATE, parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState() {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function formatGeorgianDate() {
    var months = [
      'იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი',
      'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'
    ];
    var d = new Date();
    return d.getDate() + ' ' + months[d.getMonth()] + ', ' + d.getFullYear();
  }

  /* ---------------- SEQUENTIAL GATING HELPERS ---------------- */
  function getMaxUnlockedStage() {
    var maxStage = 1;
    for (var i = 1; i <= 7; i++) {
      if (state.completedStages[i]) {
        maxStage = Math.min(7, i + 1);
      } else {
        break;
      }
    }
    return maxStage;
  }

  function areAllStagesDone() {
    for (var i = 1; i <= 7; i++) {
      if (!state.completedStages[i]) return false;
    }
    return true;
  }

  function areAllGamesDone() {
    for (var i = 1; i <= 5; i++) {
      if (!state.completedGames[i]) return false;
    }
    return true;
  }

  /* ---------------- CONFETTI ENGINE ---------------- */
  var confettiCanvas = document.getElementById('confetti-canvas');
  var confettiCtx = confettiCanvas.getContext('2d');
  var particles = [];
  var confettiRunning = false;

  function resizeConfetti() {
    confettiCanvas.width = global.innerWidth;
    confettiCanvas.height = global.innerHeight;
  }
  global.addEventListener('resize', resizeConfetti);
  resizeConfetti();

  function launchConfetti(count) {
    var colors = ['#38bdf8', '#facc15', '#f472b6', '#34d399', '#818cf8', '#fb923c'];
    var total = count || 80;
    for (var i = 0; i < total; i++) {
      particles.push({
        x: Math.random() * confettiCanvas.width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 6,
        vy: 3 + Math.random() * 5,
        size: 7 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length]
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(stepConfetti);
    }
  }

  function stepConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter(function (p) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.rot += p.vRot;
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      confettiCtx.restore();
      return p.y < confettiCanvas.height + 30;
    });
    if (particles.length > 0) {
      requestAnimationFrame(stepConfetti);
    } else {
      confettiRunning = false;
    }
  }

  /* ---------------- MASCOT FEEDBACK ---------------- */
  function speakGeorgianIfAvailable(text) {
    try {
      if (!state.sfxEnabled || !('speechSynthesis' in global)) return;
      var voices = global.speechSynthesis.getVoices() || [];
      var kaVoice = voices.find(function (v) { return (v.lang || '').toLowerCase().indexOf('ka') === 0; });
      if (!kaVoice) return;
      global.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.voice = kaVoice;
      utter.lang = kaVoice.lang;
      utter.rate = 1.0;
      global.speechSynthesis.speak(utter);
    } catch (e) {}
  }

  function showMascot(message, type) {
    var toast = document.getElementById('mascot-toast');
    var bubble = toast.querySelector('.mascot-bubble');
    var msgEl = document.getElementById('mascot-message');

    bubble.classList.remove('is-success', 'is-retry');
    if (type === 'success') bubble.classList.add('is-success');
    if (type === 'retry') bubble.classList.add('is-retry');

    msgEl.textContent = message;
    toast.classList.remove('hidden');

    if (type === 'success') {
      speakGeorgianIfAvailable(message);
    }

    if (mascotTimer) clearTimeout(mascotTimer);
    mascotTimer = setTimeout(function () {
      toast.classList.add('hidden');
    }, 3500);
  }

  /* ---------------- APP CONTEXT FOR MODULES ---------------- */
  var appCtx = {
    state: state,
    showMascot: showMascot,
    addScore: function (pts, starCount) {
      state.score += pts || 0;
      state.stars += starCount || 0;
      saveState();
      updateHUD();
    },
    completeStage: function (stageId, bonusPts, praise) {
      var firstTime = !state.completedStages[stageId];
      state.completedStages[stageId] = true;
      if (firstTime) {
        state.score += bonusPts || 50;
        state.stars += 2;
      }
      saveState();
      updateHUD();
      global.SoundEngine.playSuccess();
      launchConfetti(65);
      showMascot(praise || 'ყოჩაღ! კიდევ ერთი აღმოჩენა!', 'success');
      if (state.currentView === 'stage' && state.currentStage === stageId) {
        var badge = document.querySelector('.stage-status-badge');
        if (badge) {
          badge.classList.add('done');
          badge.textContent = '✅ ეტაპი დასრულებულია!';
        }
        renderStageDots();
        updateStageNextButton();
      }
    },
    completeGame: function (gameId, bonusPts, praise) {
      var firstTime = !state.completedGames[gameId];
      state.completedGames[gameId] = true;
      if (firstTime) {
        state.score += bonusPts || 50;
        state.stars += 2;
      }
      if (!state.completionDate && areAllGamesDone()) {
        state.completionDate = formatGeorgianDate();
      }
      saveState();
      updateHUD();
      global.SoundEngine.playFanfare();
      launchConfetti(85);
      showMascot(praise || 'შესანიშნავია! თამაში მოიგე!', 'success');
      if (state.currentView === 'games') {
        global.GamesModule.renderGamesHub(document.getElementById('games-container'), appCtx);
        updateGamesCertificateButton();
      }
    }
  };

  /* ---------------- HUD & NAVIGATION ---------------- */
  function updateAudioButtons() {
    var mMuted = !state.musicEnabled;
    var sMuted = !state.sfxEnabled;
    ['btn-music', 'home-btn-music'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.classList.toggle('muted', mMuted);
        el.setAttribute('aria-pressed', String(state.musicEnabled));
      }
    });
    ['btn-sfx', 'home-btn-sfx'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.classList.toggle('muted', sMuted);
        el.setAttribute('aria-pressed', String(state.sfxEnabled));
      }
    });
    var mIcon = document.getElementById('music-icon');
    var sIcon = document.getElementById('sfx-icon');
    if (mIcon) mIcon.textContent = state.musicEnabled ? '🎵' : '🔇';
    if (sIcon) sIcon.textContent = state.sfxEnabled ? '🔊' : '🔇';
  }

  function updateHUD() {
    var hud = document.getElementById('top-hud');
    hud.classList.toggle('hidden', state.currentView === 'home');

    var doneStages = Object.keys(state.completedStages).length;
    var doneGames = Object.keys(state.completedGames).length;
    var pct = Math.round(((doneStages + doneGames) / 12) * 100);

    document.getElementById('hud-score').textContent = String(state.score);
    document.getElementById('hud-stars').textContent = String(state.stars);
    document.getElementById('hud-progress-pct').textContent = pct + '%';
    document.getElementById('hud-progress-fill').style.width = pct + '%';

    var label = document.getElementById('hud-stage-label');
    if (state.currentView === 'stage') {
      label.textContent = 'ეტაპი ' + state.currentStage + ' / 7';
    } else if (state.currentView === 'games') {
      label.textContent = 'შემაჯამებელი თამაშები';
    } else if (state.currentView === 'final') {
      label.textContent = '🏆 ფინალური სერტიფიკატი';
    }
    updateAudioButtons();
  }

  function updateStageNextButton() {
    var nextBtn = document.getElementById('btn-next-stage');
    var unlocked = Boolean(state.completedStages[state.currentStage]);
    nextBtn.classList.toggle('btn-locked', !unlocked);
    nextBtn.classList.toggle('btn-next', unlocked);
    if (!unlocked) {
      nextBtn.textContent = '🔒 ჯერ დაასრულე დავალება';
    } else {
      nextBtn.textContent = state.currentStage === 7 ? '🎮 თამაშებზე გადასვლა ➡️' : 'შემდეგი ➡️';
    }
  }

  function updateGamesCertificateButton() {
    var btnCert = document.getElementById('btn-to-certificate');
    var unlocked = areAllGamesDone();
    btnCert.classList.toggle('btn-locked', !unlocked);
    btnCert.classList.toggle('btn-success', unlocked);
    btnCert.textContent = unlocked ? '🏆 ფინალური სერტიფიკატი ➡️' : '🔒 დაასრულე 5-ვე თამაში';
  }

  function renderStageDots() {
    var maxUnlocked = getMaxUnlockedStage();
    var dotsEl = document.getElementById('stage-dots');
    dotsEl.innerHTML = global.StagesModule.STAGES.map(function (s) {
      var isCur = state.currentStage === s.id;
      var isDone = Boolean(state.completedStages[s.id]);
      var isLocked = s.id > maxUnlocked;
      return '<button class="stage-dot ' +
        (isCur ? 'current ' : '') +
        (isDone ? 'done ' : '') +
        (isLocked ? 'locked' : '') +
        '" data-sid="' + s.id + '" title="' + (isLocked ? '🔒 ჯერ წინა ეტაპი დაასრულე' : s.title) + '" aria-label="ეტაპი ' + s.id + '"></button>';
    }).join('');

    dotsEl.querySelectorAll('.stage-dot').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = Number(btn.getAttribute('data-sid'));
        if (targetId > getMaxUnlockedStage()) {
          global.SoundEngine.playRetry();
          showMascot('ჯერ მიმდინარე ეტაპის დავალება დაასრულე!', 'retry');
          return;
        }
        global.SoundEngine.playClick();
        goToStage(targetId);
      });
    });
  }

  function showScreen(view) {
    state.currentView = view;
    saveState();

    document.getElementById('screen-home').classList.toggle('hidden', view !== 'home');
    document.getElementById('screen-stage').classList.toggle('hidden', view !== 'stage');
    document.getElementById('screen-games').classList.toggle('hidden', view !== 'games');
    document.getElementById('screen-final').classList.toggle('hidden', view !== 'final');

    if (view === 'stage') {
      document.body.setAttribute('data-era', 'stage-' + state.currentStage);
    } else {
      document.body.setAttribute('data-era', view);
    }

    updateHUD();
    global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goToStage(stageId) {
    var maxUnlocked = getMaxUnlockedStage();
    var target = Math.max(1, Math.min(maxUnlocked, stageId));
    state.currentStage = target;
    global.StagesModule.resetToStoryTab();
    showScreen('stage');
    global.StagesModule.renderStage(state.currentStage, document.getElementById('stage-container'), appCtx);
    renderStageDots();

    var prevBtn = document.getElementById('btn-prev-stage');
    prevBtn.textContent = state.currentStage === 1 ? '⬅️ მთავარი' : '⬅️ წინა';
    updateStageNextButton();
  }

  function goToGames() {
    if (!areAllStagesDone()) {
      global.SoundEngine.playRetry();
      showMascot('ჯერ შვიდივე ისტორიული ეტაპი დაასრულე!', 'retry');
      return;
    }
    showScreen('games');
    global.GamesModule.renderGamesHub(document.getElementById('games-container'), appCtx);
    updateGamesCertificateButton();
  }

  function goToFinal() {
    if (!areAllGamesDone()) {
      global.SoundEngine.playRetry();
      showMascot('სერტიფიკატის მისაღებად დაასრულე ხუთივე შემაჯამებელი თამაში!', 'retry');
      return;
    }
    if (!state.completionDate) {
      state.completionDate = formatGeorgianDate();
      saveState();
    }
    showScreen('final');
    document.getElementById('final-trophy-wrap').innerHTML = global.Illustrations.trophy();
    document.getElementById('cert-student-name').textContent = state.studentName.trim() || 'ახალგაზრდა მკვლევარი';
    document.getElementById('cert-score').textContent = String(state.score);
    document.getElementById('cert-stars').textContent = state.stars + ' ⭐';
    document.getElementById('cert-date').textContent = state.completionDate;

    global.SoundEngine.playFanfare();
    launchConfetti(140);
  }

  function playWarpAndGo(targetFn, labelText) {
    var overlay = document.getElementById('warp-overlay');
    var label = document.getElementById('warp-label');
    label.textContent = labelText || 'დროის მანქანა ირთვება...';
    overlay.classList.remove('hidden');
    global.SoundEngine.playWarp();
    setTimeout(function () {
      overlay.classList.add('hidden');
      targetFn();
    }, 1050);
  }

  /* ---------------- TIME MAP MODAL ---------------- */
  function openTimeMap() {
    global.SoundEngine.playClick();
    var modal = document.getElementById('map-modal');
    var grid = document.getElementById('map-nodes-grid');
    var maxUnlocked = getMaxUnlockedStage();
    var stagesDone = areAllStagesDone();
    var gamesDoneAll = areAllGamesDone();

    var cardsHtml = global.StagesModule.STAGES.map(function (s) {
      var isDone = Boolean(state.completedStages[s.id]);
      var isCur = state.currentView === 'stage' && state.currentStage === s.id;
      var isLocked = s.id > maxUnlocked;
      return (
        '<button class="map-node-card ' + (isDone ? 'done ' : '') + (isCur ? 'current ' : '') + (isLocked ? 'locked' : '') + '" data-target="stage" data-id="' + s.id + '">' +
          '<div class="map-node-svg">' + global.Illustrations.getMiniIcon(s.id) + '</div>' +
          '<div class="map-node-title">' + s.id + '. ' + s.title + '</div>' +
          '<span class="map-node-status">' +
            (isDone ? '✅ დასრულებული' : (isLocked ? '🔒 ჩაკეტილია' : (isCur ? '📍 მიმდინარე' : '🔓 გახსნილია'))) +
          '</span>' +
        '</button>'
      );
    }).join('');

    var gamesDoneCount = Object.keys(state.completedGames).length;
    cardsHtml +=
      '<button class="map-node-card ' + (gamesDoneAll ? 'done ' : '') + (state.currentView === 'games' ? 'current ' : '') + (!stagesDone ? 'locked' : '') + '" data-target="games">' +
        '<div class="map-node-svg">' + global.Illustrations.getMiniIcon('games') + '</div>' +
        '<div class="map-node-title">🎮 შემაჯამებელი თამაშები</div>' +
        '<span class="map-node-status">' + (!stagesDone ? '🔒 ჯერ დაასრულე 7 ეტაპი' : (gamesDoneCount + ' / 5 მოგებული')) + '</span>' +
      '</button>';

    cardsHtml +=
      '<button class="map-node-card ' + (state.currentView === 'final' ? 'current ' : '') + (!gamesDoneAll ? 'locked' : '') + '" data-target="final">' +
        '<div class="map-node-svg">' + global.Illustrations.getMiniIcon('final') + '</div>' +
        '<div class="map-node-title">🏆 ფინალური სერტიფიკატი</div>' +
        '<span class="map-node-status">' + (!gamesDoneAll ? '🔒 ჯერ მოიგე თამაშები' : '🎓 ჯილდო გახსნილია!') + '</span>' +
      '</button>';

    grid.innerHTML = cardsHtml;
    modal.classList.remove('hidden');

    grid.querySelectorAll('.map-node-card').forEach(function (card) {
      card.addEventListener('click', function () {
        if (card.classList.contains('locked')) {
          global.SoundEngine.playRetry();
          showMascot('ჯერ წინა დავალებები დაასრულე!', 'retry');
          return;
        }
        global.SoundEngine.playClick();
        modal.classList.add('hidden');
        var t = card.getAttribute('data-target');
        if (t === 'stage') goToStage(Number(card.getAttribute('data-id')));
        else if (t === 'games') goToGames();
        else if (t === 'final') goToFinal();
      });
    });
  }

  function closeTimeMap() {
    document.getElementById('map-modal').classList.add('hidden');
  }

  /* ---------------- CERTIFICATE PNG DOWNLOAD ---------------- */
  function downloadCertificatePng() {
    global.SoundEngine.playSuccess();
    var canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 820;
    var c = canvas.getContext('2d');

    var grad = c.createLinearGradient(0, 0, 1200, 820);
    grad.addColorStop(0, '#fef9c3');
    grad.addColorStop(0.5, '#fffbeb');
    grad.addColorStop(1, '#e0f2fe');
    c.fillStyle = grad;
    c.fillRect(0, 0, 1200, 820);

    c.strokeStyle = '#f59e0b';
    c.lineWidth = 22;
    c.strokeRect(24, 24, 1152, 772);

    c.setLineDash([16, 10]);
    c.strokeStyle = '#2563eb';
    c.lineWidth = 6;
    c.strokeRect(54, 54, 1092, 712);
    c.setLineDash([]);

    c.textAlign = 'center';
    c.fillStyle = '#92400e';
    c.font = 'bold 34px "Noto Sans Georgian", sans-serif';
    c.fillText('🏆 ციფრული სერტიფიკატი', 600, 138);

    c.fillStyle = '#1e293b';
    c.font = '900 46px "Noto Sans Georgian", sans-serif';
    c.fillText('„კომუნიკაციის ისტორიის მკვლევარი“', 600, 220);

    c.fillStyle = '#475569';
    c.font = '600 28px "Noto Sans Georgian", sans-serif';
    c.fillText('ენიჭება ახალგაზრდა მკვლევარს', 600, 290);

    var student = state.studentName.trim() || 'ახალგაზრდა მკვლევარი';
    c.fillStyle = '#1d4ed8';
    c.font = '900 54px "Noto Sans Georgian", sans-serif';
    c.fillText(student, 600, 378);

    c.strokeStyle = '#93c5fd';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(320, 400);
    c.lineTo(880, 400);
    c.stroke();

    c.fillStyle = '#1e293b';
    c.font = 'bold 28px "Noto Sans Georgian", sans-serif';
    c.fillText(
      'ქულები: ' + state.score + '   •   ვარსკვლავები: ' + state.stars + ' ⭐   •   თარიღი: ' + (state.completionDate || formatGeorgianDate()),
      600,
      490
    );

    c.fillStyle = '#78350f';
    c.font = 'bold 24px "Noto Sans Georgian", sans-serif';
    c.fillText('„ადამიანებს ყოველთვის სურდათ ერთმანეთთან დაკავშირება.', 600, 610);
    c.fillText('ყოველი ახალი გამოგონება კი სამყაროს უფრო ახლოს აერთიანებდა!“', 600, 650);

    c.fillStyle = '#0369a1';
    c.font = 'bold 22px "Noto Sans Georgian", sans-serif';
    c.fillText('კომუნიკაციის დროის მანქანა — მტრედიდან ინტერნეტამდე', 600, 725);

    var link = document.createElement('a');
    link.download = 'sertifikati-komunikaciis-istoria.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  /* ---------------- INITIALIZATION ---------------- */
  function init() {
    document.getElementById('hero-illustration-wrap').innerHTML = global.Illustrations.heroScene();

    var heroTilt = document.querySelector('.hero-3d-stage[data-tilt="true"]');
    if (heroTilt) {
      heroTilt.addEventListener('mousemove', function (e) {
        var r = heroTilt.getBoundingClientRect();
        var dx = (e.clientX - r.left) / r.width - 0.5;
        var dy = (e.clientY - r.top) / r.height - 0.5;
        heroTilt.style.transform = 'perspective(1000px) rotateY(' + (dx * 8).toFixed(2) + 'deg) rotateX(' + (-dy * 7).toFixed(2) + 'deg)';
      });
      heroTilt.addEventListener('mouseleave', function () {
        heroTilt.style.transform = '';
      });
    }

    var nameInput = document.getElementById('student-name-input');
    nameInput.value = state.studentName;
    nameInput.addEventListener('input', function () {
      state.studentName = nameInput.value;
      saveState();
    });

    var hasProgress = Object.keys(state.completedStages).length > 0 || state.currentStage > 1 || state.score > 0;
    var btnContinue = document.getElementById('btn-continue-journey');
    if (hasProgress) btnContinue.classList.remove('hidden');

    global.SoundEngine.setMusicEnabled(state.musicEnabled);
    global.SoundEngine.setSfxEnabled(state.sfxEnabled);
    updateAudioButtons();

    function toggleMusic() {
      global.SoundEngine.unlock();
      state.musicEnabled = !state.musicEnabled;
      global.SoundEngine.setMusicEnabled(state.musicEnabled);
      saveState();
      updateAudioButtons();
    }

    function toggleSfx() {
      global.SoundEngine.unlock();
      state.sfxEnabled = !state.sfxEnabled;
      global.SoundEngine.setSfxEnabled(state.sfxEnabled);
      saveState();
      updateAudioButtons();
      if (state.sfxEnabled) global.SoundEngine.playClick();
    }

    document.getElementById('btn-music').addEventListener('click', toggleMusic);
    document.getElementById('home-btn-music').addEventListener('click', toggleMusic);
    document.getElementById('btn-sfx').addEventListener('click', toggleSfx);
    document.getElementById('home-btn-sfx').addEventListener('click', toggleSfx);

    document.addEventListener('pointerdown', function () {
      global.SoundEngine.unlock();
    }, { once: true });

    document.getElementById('btn-start-journey').addEventListener('click', function () {
      global.SoundEngine.unlock();
      playWarpAndGo(function () { goToStage(1); }, '⏳ მივემგზავრებით დროის მანქანით...');
    });

    btnContinue.addEventListener('click', function () {
      global.SoundEngine.unlock();
      playWarpAndGo(function () {
        if (state.currentView === 'final' && areAllGamesDone()) goToFinal();
        else if (state.currentView === 'games' && areAllStagesDone()) goToGames();
        else goToStage(Math.min(getMaxUnlockedStage(), state.currentStage || 1));
      }, '🚀 ვაგრძელებთ მოგზაურობას...');
    });

    document.getElementById('btn-home').addEventListener('click', function () {
      global.SoundEngine.playClick();
      showScreen('home');
      if (Object.keys(state.completedStages).length > 0 || state.score > 0) {
        btnContinue.classList.remove('hidden');
      }
    });

    document.getElementById('btn-map').addEventListener('click', openTimeMap);
    document.getElementById('btn-games-map').addEventListener('click', openTimeMap);
    document.getElementById('btn-back-to-map').addEventListener('click', openTimeMap);
    document.getElementById('btn-close-map').addEventListener('click', closeTimeMap);
    document.getElementById('map-backdrop').addEventListener('click', closeTimeMap);

    document.getElementById('btn-prev-stage').addEventListener('click', function () {
      global.SoundEngine.playClick();
      if (state.currentStage <= 1) showScreen('home');
      else goToStage(state.currentStage - 1);
    });

    document.getElementById('btn-next-stage').addEventListener('click', function () {
      if (!state.completedStages[state.currentStage]) {
        global.SoundEngine.playRetry();
        showMascot('დაასრულე ამ ეტაპის დავალება, რომ შემდეგ ეტაპზე გადახვიდე!', 'retry');
        return;
      }
      global.SoundEngine.playClick();
      if (state.currentStage >= 7) goToGames();
      else goToStage(state.currentStage + 1);
    });

    document.getElementById('btn-games-prev').addEventListener('click', function () {
      global.SoundEngine.playClick();
      goToStage(7);
    });

    document.getElementById('btn-to-certificate').addEventListener('click', function () {
      goToFinal();
    });

    document.getElementById('btn-edit-cert-name').addEventListener('click', function () {
      var updated = global.prompt('შეიყვანე შენი სახელი სერტიფიკატისთვის:', state.studentName || '');
      if (updated !== null) {
        state.studentName = updated.trim();
        nameInput.value = state.studentName;
        document.getElementById('cert-student-name').textContent = state.studentName || 'ახალგაზრდა მკვლევარი';
        saveState();
      }
    });

    document.getElementById('btn-download-cert').addEventListener('click', downloadCertificatePng);
    document.getElementById('btn-replay-confetti').addEventListener('click', function () {
      global.SoundEngine.playFanfare();
      launchConfetti(120);
    });

    document.getElementById('btn-reset-progress').addEventListener('click', function () {
      if (global.confirm('გსურს თავიდან დაიწყო მოგზაურობა და გაასუფთაო ქულები?')) {
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        appCtx.state = state;
        saveState();
        nameInput.value = '';
        btnContinue.classList.add('hidden');
        showScreen('home');
      }
    });

    if (state.currentView === 'final' && areAllGamesDone()) {
      goToFinal();
    } else if (state.currentView === 'games' && areAllStagesDone()) {
      goToGames();
    } else if (state.currentView === 'stage') {
      goToStage(Math.min(getMaxUnlockedStage(), state.currentStage || 1));
    } else {
      showScreen('home');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
