(function (global) {
  'use strict';

  var STAGES = [
    {
      id: 1,
      era: 'ძველი დრო',
      title: 'საფოსტო მტრედი',
      storyParagraphs: [
        'იცოდი, რომ ადამიანები შეტყობინებებს მტრედებსაც ატანდნენ? სპეციალურად გაწვრთნილ მტრედებს შეეძლოთ თავიანთ ბუდესთან დაბრუნება.',
        'ადამიანებს პატარა წერილს მტრედის ფეხზე დამაგრებული სპეციალური სამაგრით აბამდნენ. ასე მნიშვნელოვანი ამბები შორ მანძილზე გადაიცემოდა!'
      ],
      fact: 'საინტერესო ფაქტი: საფოსტო მტრედი საათში 80 კილომეტრამდე სიჩქარით ფრენს!',
      storyArt: function () { return global.Illustrations.pigeonStory(); },
      taskTitle: 'მიაბი წერილი თეთრ მტრედს და გაუშვი მთებსა და სახლებზე დანიშნულების კოშკისკენ!'
    },
    {
      id: 2,
      era: 'ფოსტის ეპოქა',
      title: 'წერილები და ფოსტა',
      storyParagraphs: [
        'ძველად ადამიანები ერთმანეთს წერილებს უგზავნიდნენ. წერილს ქაღალდზე წერდნენ, კონვერტში ათავსებდნენ და ფოსტით გზავნიდნენ.',
        'წერილი გზას გადიოდა ცხენით, გემით ან მატარებლით. ზოგჯერ პასუხის მისაღებად რამდენიმე დღე ან კვირა იყო საჭირო.'
      ],
      fact: 'საინტერესო ფაქტი: პირველი საფოსტო მარკა 1840 წელს გაჩნდა!',
      storyArt: function () { return global.Illustrations.letterStory(); },
      taskTitle: 'შეადგინე წერილი მეგობრისთვის, ჩადე კონვერტში, დააკარი მარკა და გააგზავნე ფოსტით!'
    },
    {
      id: 3,
      era: 'XIX საუკუნე',
      title: 'ტელეგრაფი და მორზეს ანბანი',
      storyParagraphs: [
        'შემდეგ გამოიგონეს ტელეგრაფი. ის ელექტრული სიგნალების საშუალებით შორ მანძილზე შეტყობინებების გაგზავნის შესაძლებლობას იძლეოდა.',
        'ადამიანებმა შექმნეს სპეციალური კოდი — მორზეს ანბანი. მოკლე სიგნალი არის წერტილი (·), ხოლო გრძელი სიგნალი — ტირე (—).'
      ],
      fact: 'SOS სიგნალი: სამი მოკლე (· · ·), სამი გრძელი (— — —) და სამი მოკლე (· · ·) სიგნალი!',
      storyArt: function () { return global.Illustrations.telegraphStory(); },
      taskTitle: 'მოსინჯე ტელეგრაფის მექანიკური ღილაკი და ითამაშე: „გამოიცანი მორზეს კოდი“!'
    },
    {
      id: 4,
      era: '1876 წელი',
      title: 'ტელეფონის გამოგონება',
      storyParagraphs: [
        '1876 წელს ალექსანდერ გრემ ბელმა მიიღო ტელეფონის მნიშვნელოვანი პატენტი.',
        'ადამიანებს უკვე შეეძლოთ არა მხოლოდ წერილების გაგზავნა, არამედ ერთმანეთის ხმის მოსმენაც!'
      ],
      fact: 'როგორ მუშაობს? ხმის ტალღა სადენში ელექტრულ სიგნალად იქცევა და მეორე ყურმილში ისევ ხმად ბრუნდება!',
      storyArt: function () { return global.Illustrations.telephoneStory(); },
      taskTitle: '„დაურეკე მეგობარს“ — დააჭირე ტელეფონის ღილაკს და დააკვირდი ხმოვან ტალღებს!'
    },
    {
      id: 5,
      era: 'XX საუკუნე',
      title: 'პირველი კომპიუტერები',
      storyParagraphs: [
        'დროთა განმავლობაში ადამიანებმა კომპიუტერები შექმნეს. პირველი კომპიუტერები ძალიან დიდი იყო — ზოგიერთ მათგანს მთელი ოთახი ეკავა!',
        'მათ შეეძლოთ რთული გამოთვლების შესრულება და ინფორმაციის დამუშავება.'
      ],
      fact: 'პირველი ელექტრონული კომპიუტერი ENIAC დაახლოებით 27 ტონას იწონიდა!',
      storyArt: function () { return global.Illustrations.computerStory(); },
      taskTitle: '„იპოვე განსხვავებები“ — შეადარე ოთახისხელა და თანამედროვე კომპიუტერი!'
    },
    {
      id: 6,
      era: '1969 წელი',
      title: 'ARPANET — კომპიუტერების დაკავშირება',
      storyParagraphs: [
        'მეცნიერებს ახალი იდეა გაუჩნდათ: რა მოხდებოდა, თუ კომპიუტერებიც ერთმანეთს დაუკავშირდებოდნენ და ინფორმაციას გაუზიარებდნენ?',
        '1969 წელს შეიქმნა ერთ-ერთი პირველი მნიშვნელოვანი კომპიუტერული ქსელი — ARPANET. თავდაპირველად ის რამდენიმე კომპიუტერს აერთიანებდა.'
      ],
      fact: 'ARPANET გახდა თანამედროვე ინტერნეტის წინაპარი!',
      storyArt: function () { return global.Illustrations.arpanetStory(); },
      taskTitle: '„დააკავშირე კომპიუტერები“ — გააბი მანათობელი ხაზები რუკაზე და გაგზავნე მონაცემები!'
    },
    {
      id: 7,
      era: 'თანამედროვეობა',
      title: 'თანამედროვე ინტერნეტი',
      storyParagraphs: [
        'დროთა განმავლობაში შეიქმნა ახალი ტექნოლოგიები და საერთო წესები, რომელთა საშუალებითაც სხვადასხვა კომპიუტერული ქსელი ერთმანეთს დაუკავშირდა.',
        'ასე ჩამოყალიბდა თანამედროვე ინტერნეტი, რომელიც მთელ მსოფლიოს წამებში აერთიანებს!'
      ],
      fact: 'დღეს ინტერნეტით სარგებლობენ კომპიუტერით, ლეპტოპით, პლანშეტით და სმარტფონით!',
      storyArt: function () { return global.Illustrations.internetStory(); },
      taskTitle: 'დაათვალიერე ციფრული სამყარო და „გააგზავნე შეტყობინება მსოფლიოს გარშემო“!'
    }
  ];

  var activeChunk = 'story';

  function bind3DTilt(root) {
    root.querySelectorAll('[data-tilt="true"]').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - r.left) / r.width - 0.5;
        var dy = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(900px) rotateY(' + (dx * 7).toFixed(2) + 'deg) rotateX(' + (-dy * 6).toFixed(2) + 'deg)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = '';
      });
    });
  }

  function renderStage(stageId, container, appCtx) {
    var stage = STAGES.find(function (s) { return s.id === stageId; });
    if (!stage) return;

    var isDone = Boolean(appCtx.state.completedStages[stageId]);

    container.innerHTML =
      '<div class="stage-card">' +
        '<div class="stage-header">' +
          '<div>' +
            '<span class="stage-era-pill">ეტაპი ' + stage.id + ' / 7 • ' + stage.era + '</span>' +
            '<h2 class="stage-heading">' + stage.title + '</h2>' +
          '</div>' +
          '<div class="stage-status-badge ' + (isDone ? 'done' : '') + '">' +
            (isDone ? '✅ ეტაპი დასრულებულია!' : '🎯 შეასრულე დავალება შემდეგ ეტაპზე გადასასვლელად') +
          '</div>' +
        '</div>' +

        '<div class="chunk-tabs" role="tablist">' +
          '<button class="chunk-tab ' + (activeChunk === 'story' ? 'active' : '') + '" id="tab-story" role="tab">📖 ნაბიჯი 1: აღმოჩენა</button>' +
          '<button class="chunk-tab ' + (activeChunk === 'task' ? 'active' : '') + '" id="tab-task" role="tab">🎮 ნაბიჯი 2: ინტერაქტიული დავალება</button>' +
        '</div>' +

        '<div id="chunk-story-panel" class="' + (activeChunk === 'story' ? '' : 'hidden') + '">' +
          '<div class="story-split">' +
            '<div class="story-box">' +
              stage.storyParagraphs.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
              '<div class="fact-chip">💡 ' + stage.fact + '</div>' +
              '<div style="margin-top:18px;">' +
                '<button id="btn-go-task" class="btn-primary btn-lg">🎮 გადავიდეთ დავალებაზე ➡️</button>' +
              '</div>' +
            '</div>' +
            '<div class="illustration-panel">' + stage.storyArt() + '</div>' +
          '</div>' +
        '</div>' +

        '<div id="chunk-task-panel" class="workshop-panel ' + (activeChunk === 'task' ? '' : 'hidden') + '">' +
          '<div class="workshop-prompt"><span>🛠️</span><span>' + stage.taskTitle + '</span></div>' +
          '<div id="workshop-body"></div>' +
        '</div>' +
      '</div>';

    var tabStory = document.getElementById('tab-story');
    var tabTask = document.getElementById('tab-task');
    var btnGoTask = document.getElementById('btn-go-task');

    function switchChunk(next) {
      global.SoundEngine.playClick();
      activeChunk = next;
      tabStory.classList.toggle('active', next === 'story');
      tabTask.classList.toggle('active', next === 'task');
      document.getElementById('chunk-story-panel').classList.toggle('hidden', next !== 'story');
      document.getElementById('chunk-task-panel').classList.toggle('hidden', next !== 'task');
    }

    tabStory.addEventListener('click', function () { switchChunk('story'); });
    tabTask.addEventListener('click', function () { switchChunk('task'); });
    btnGoTask.addEventListener('click', function () { switchChunk('task'); });

    bind3DTilt(container);
    mountWorkshop(stageId, document.getElementById('workshop-body'), appCtx);
  }

  function mountWorkshop(stageId, root, appCtx) {
    if (stageId === 1) return mountStage1(root, appCtx);
    if (stageId === 2) return mountStage2(root, appCtx);
    if (stageId === 3) return mountStage3(root, appCtx);
    if (stageId === 4) return mountStage4(root, appCtx);
    if (stageId === 5) return mountStage5(root, appCtx);
    if (stageId === 6) return mountStage6(root, appCtx);
    if (stageId === 7) return mountStage7(root, appCtx);
  }

  /* ---------------- STAGE 1: 3D VALLEY + TRANSPARENT PIGEON ---------------- */
  function mountStage1(root, appCtx) {
    var attached = false;
    var flown = false;
    var ASSETS = global.Illustrations.ASSETS;

    root.innerHTML =
      '<div class="pigeon-3d-stage" id="pigeon-drop-zone">' +
        '<img src="' + ASSETS.stage1Valley + '" alt="ძველი ქალაქი, სახლები და მთები" class="pigeon-valley-bg" />' +
        '<div class="parallax-cloud cloud-a" aria-hidden="true"></div>' +
        '<div class="parallax-cloud cloud-b" aria-hidden="true"></div>' +
        '<div class="tower-beacon">🏁 დანიშნულების კოშკი</div>' +
        '<div id="pigeon-actor" class="pigeon-actor">' +
          '<img src="' + ASSETS.pigeonFlyer + '" alt="თეთრი საფოსტო მტრედი" class="pigeon-actor-img" />' +
          '<div id="pigeon-scroll-pill" class="attached-scroll-pill hidden">📜 წერილი</div>' +
        '</div>' +
        '<div id="pigeon-delivered-banner" class="pigeon-delivered-banner hidden">✅ წერილი მიტანილია კოშკში!</div>' +
      '</div>' +
      '<div class="pigeon-controls">' +
        '<div id="scroll-draggable" class="scroll-token" draggable="true">📜 პატარა წერილი (გადმოათრიე მტრედზე ან დააჭირე)</div>' +
        '<button id="btn-attach-scroll" class="btn-secondary">📎 მიამაგრე წერილი მტრედს</button>' +
        '<button id="btn-launch-pigeon" class="btn-primary" disabled>🕊️ გაუშვი მტრედი!</button>' +
      '</div>';

    var scrollToken = document.getElementById('scroll-draggable');
    var btnAttach = document.getElementById('btn-attach-scroll');
    var btnLaunch = document.getElementById('btn-launch-pigeon');
    var scrollPill = document.getElementById('pigeon-scroll-pill');
    var pigeonActor = document.getElementById('pigeon-actor');
    var dropZone = document.getElementById('pigeon-drop-zone');
    var deliveredBanner = document.getElementById('pigeon-delivered-banner');

    function attachScroll() {
      if (attached) return;
      attached = true;
      global.SoundEngine.playMail();
      scrollPill.classList.remove('hidden');
      scrollToken.classList.add('attached');
      scrollToken.textContent = '✅ წერილი მიბმულია მტრედის ფეხზე!';
      btnAttach.disabled = true;
      btnLaunch.disabled = false;
      appCtx.showMascot('შესანიშნავია! ახლა გაუშვი მტრედი ცაში!', 'success');
    }

    scrollToken.addEventListener('click', attachScroll);
    btnAttach.addEventListener('click', attachScroll);
    pigeonActor.addEventListener('click', attachScroll);

    scrollToken.addEventListener('dragstart', function (e) {
      e.dataTransfer.setData('text/plain', 'scroll');
    });
    dropZone.addEventListener('dragover', function (e) { e.preventDefault(); });
    dropZone.addEventListener('drop', function (e) {
      e.preventDefault();
      attachScroll();
    });

    btnLaunch.addEventListener('click', function () {
      if (!attached || flown) return;
      flown = true;
      btnLaunch.disabled = true;
      global.SoundEngine.playPigeon();
      pigeonActor.classList.add('is-flying');
      setTimeout(function () {
        deliveredBanner.classList.remove('hidden');
        appCtx.completeStage(1, 50, 'ყოჩაღ! კიდევ ერთი აღმოჩენა!');
      }, 3700);
    });
  }

  /* ---------------- STAGE 2: 3D POST OFFICE ---------------- */
  function mountStage2(root, appCtx) {
    var inEnvelope = false;
    var stamped = false;
    var sent = false;
    var selectedStamp = '🌸 ყვავილი';
    var ASSETS = global.Illustrations.ASSETS;

    root.innerHTML =
      '<div class="mail-builder">' +
        '<div class="letter-paper">' +
          '<h3>📝 დაწერე მოკლე მისალმება მეგობრისთვის:</h3>' +
          '<textarea id="letter-input" class="letter-textarea" placeholder="მაგ: გამარჯობა მეგობარო! როგორ ხარ?">გამარჯობა, მეგობარო! ძალიან მომენატრე!</textarea>' +
          '<div class="quick-chips">' +
            '<button class="chip-btn" data-msg="გამარჯობა, მეგობარო! როგორ ხარ?">👋 გამარჯობა!</button>' +
            '<button class="chip-btn" data-msg="გილოცავ დაბადების დღეს! 🎉">🎂 გილოცავ!</button>' +
            '<button class="chip-btn" data-msg="მალე გნახავ და ერთად ვითამაშოთ!">🤝 მალე გნახავ!</button>' +
          '</div>' +
          '<h3 style="margin-top:16px;">📮 აირჩიე საფოსტო მარკა:</h3>' +
          '<div class="stamp-picker">' +
            '<button class="stamp-option selected" data-stamp="🌸 ყვავილი">🌸 ყვავილი</button>' +
            '<button class="stamp-option" data-stamp="🏔️ მთა">🏔️ მთა</button>' +
            '<button class="stamp-option" data-stamp="🚀 ვარსკვლავი">🚀 ვარსკვლავი</button>' +
          '</div>' +
        '</div>' +

        '<div class="mail-desk-3d">' +
          '<img src="' + ASSETS.stage2Desk + '" alt="ისტორიული საფოსტო მაგიდა და ყუთი" class="mail-desk-bg" />' +
          '<div class="mail-desk-overlay">' +
            '<div id="env-3d-card" class="envelope-3d-card">' +
              '<div class="env-wax-seal" id="env-seal-icon">✉️</div>' +
              '<div id="env-stamp-badge" class="env-stamp-badge hidden">🌸 ყვავილი</div>' +
            '</div>' +
            '<div id="mail-journey-bar" class="mail-journey-bar hidden">🐎 ცხენით ➔ 🚢 გემით ➔ 🚂 მატარებლით გზაშია!</div>' +
            '<div class="mail-steps-btns">' +
              '<button id="btn-put-envelope" class="btn-secondary">1. ✉️ ჩადე კონვერტში</button>' +
              '<button id="btn-stick-stamp" class="btn-secondary" disabled>2. 📮 დააკარი მარკა</button>' +
              '<button id="btn-send-mail" class="btn-primary" disabled>3. 📬 ჩააგდე საფოსტო ყუთში!</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var letterInput = document.getElementById('letter-input');
    var envCard = document.getElementById('env-3d-card');
    var envSeal = document.getElementById('env-seal-icon');
    var stampBadge = document.getElementById('env-stamp-badge');
    var journeyBar = document.getElementById('mail-journey-bar');

    root.querySelectorAll('.chip-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        global.SoundEngine.playClick();
        letterInput.value = btn.getAttribute('data-msg');
      });
    });

    root.querySelectorAll('.stamp-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        global.SoundEngine.playClick();
        root.querySelectorAll('.stamp-option').forEach(function (b) { b.classList.remove('selected'); });
        btn.classList.add('selected');
        selectedStamp = btn.getAttribute('data-stamp');
        stampBadge.textContent = selectedStamp;
      });
    });

    var btnEnv = document.getElementById('btn-put-envelope');
    var btnStamp = document.getElementById('btn-stick-stamp');
    var btnSend = document.getElementById('btn-send-mail');

    btnEnv.addEventListener('click', function () {
      if (!letterInput.value.trim()) {
        global.SoundEngine.playRetry();
        appCtx.showMascot('ჯერ დაწერე მოკლე მისალმება!', 'retry');
        letterInput.focus();
        return;
      }
      if (inEnvelope) return;
      inEnvelope = true;
      global.SoundEngine.playMail();
      envCard.classList.add('packed');
      envSeal.textContent = '🔒';
      btnEnv.disabled = true;
      btnStamp.disabled = false;
      appCtx.showMascot('წერილი კონვერტშია! ახლა დააკარი მარკა.', 'success');
    });

    btnStamp.addEventListener('click', function () {
      if (!inEnvelope || stamped) return;
      stamped = true;
      global.SoundEngine.playClick();
      stampBadge.classList.remove('hidden');
      btnStamp.disabled = true;
      btnSend.disabled = false;
      appCtx.showMascot('მარკა დაკრულია! ჩააგდე საფოსტო ყუთში!', 'success');
    });

    btnSend.addEventListener('click', function () {
      if (!stamped || sent) return;
      sent = true;
      btnSend.disabled = true;
      global.SoundEngine.playMail();
      envCard.classList.add('mailed');
      setTimeout(function () {
        journeyBar.classList.remove('hidden');
        appCtx.completeStage(2, 50, 'შესანიშნავია! წერილი გზას გაუდგა!');
      }, 750);
    });
  }

  /* ---------------- STAGE 3: 3D BRASS TELEGRAPH & MORSE ---------------- */
  function mountStage3(root, appCtx) {
    var questions = [
      { code: '· · ·  — — —  · · ·', answer: 'SOS', options: ['SOS', 'OK', 'HI', 'GO'], audioType: 'sos' },
      { code: '· —', answer: 'A', options: ['A', 'E', 'O', 'T'], dotDash: ['.', '-'] },
      { code: '— — —', answer: 'O', options: ['O', 'S', 'A', 'E'], dotDash: ['-', '-', '-'] }
    ];
    var qIndex = 0;
    var solvedCount = 0;
    var ASSETS = global.Illustrations.ASSETS;

    root.innerHTML =
      '<div class="telegraph-hero-3d">' +
        '<img src="' + ASSETS.stage3Story + '" alt="ისტორიული ლითონის ტელეგრაფი" />' +
        '<div class="telegraph-hud-overlay">' +
          '<div class="telegraph-lamp-row">' +
            '<span>ელექტრული სიგნალის ნათურა:</span>' +
            '<div id="telegraph-lamp" class="telegraph-lamp"></div>' +
          '</div>' +
          '<div id="telegraph-tape" class="telegraph-tape-glow"></div>' +
          '<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">' +
            '<button id="btn-key-dot" class="telegraph-key-btn">⚡ წერტილი (·)</button>' +
            '<button id="btn-key-dash" class="telegraph-key-btn">⚡ ტირე (—)</button>' +
            '<button id="btn-hear-sos" class="btn-secondary">🆘 SOS სიგნალი</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="morse-showcase">' +
        '<div class="morse-card">' +
          '<strong>მოკლე სიგნალი — წერტილი</strong>' +
          '<div class="morse-symbols">·</div>' +
          '<button id="btn-hear-dot" class="btn-nav">🔊 მოისმინე წერტილი</button>' +
        '</div>' +
        '<div class="morse-card">' +
          '<strong>გრძელი სიგნალი — ტირე</strong>' +
          '<div class="morse-symbols">—</div>' +
          '<button id="btn-hear-dash" class="btn-nav">🔊 მოისმინე ტირე</button>' +
        '</div>' +
      '</div>' +

      '<div class="morse-quiz-box">' +
        '<h3 style="margin:0 0 10px;">🎯 თამაში: „გამოიცანი მორზეს კოდი“ (<span id="morse-q-num">1</span>/3)</h3>' +
        '<div class="morse-ref-grid">' +
          '<span class="morse-ref-pill">A = · —</span>' +
          '<span class="morse-ref-pill">E = ·</span>' +
          '<span class="morse-ref-pill">O = — — —</span>' +
          '<span class="morse-ref-pill">S = · · ·</span>' +
          '<span class="morse-ref-pill">T = —</span>' +
          '<span class="morse-ref-pill">SOS = ··· ——— ···</span>' +
        '</div>' +
        '<div id="morse-question-area" style="text-align:center;"></div>' +
      '</div>';

    var lamp = document.getElementById('telegraph-lamp');
    var tape = document.getElementById('telegraph-tape');

    function flashLamp(ms) {
      lamp.classList.add('lit');
      setTimeout(function () { lamp.classList.remove('lit'); }, ms);
    }

    document.getElementById('btn-hear-dot').addEventListener('click', function () {
      global.SoundEngine.playMorseDot();
      flashLamp(130);
    });
    document.getElementById('btn-hear-dash').addEventListener('click', function () {
      global.SoundEngine.playMorseDash();
      flashLamp(340);
    });
    document.getElementById('btn-hear-sos').addEventListener('click', function () {
      tape.textContent = '· · ·   — — —   · · ·';
      global.SoundEngine.playSOS(function (on) {
        lamp.classList.toggle('lit', on);
      });
    });

    document.getElementById('btn-key-dot').addEventListener('click', function () {
      global.SoundEngine.playMorseDot();
      flashLamp(130);
      tape.textContent = (tape.textContent + ' ·').slice(-26);
    });
    document.getElementById('btn-key-dash').addEventListener('click', function () {
      global.SoundEngine.playMorseDash();
      flashLamp(340);
      tape.textContent = (tape.textContent + ' —').slice(-26);
    });

    function playCodeSeq(seq) {
      var delay = 0;
      seq.forEach(function (sym) {
        setTimeout(function () {
          if (sym === '.') { global.SoundEngine.playMorseDot(); flashLamp(120); }
          else { global.SoundEngine.playMorseDash(); flashLamp(320); }
        }, delay);
        delay += (sym === '.' ? 220 : 420);
      });
    }

    function renderMorseQuestion() {
      var area = document.getElementById('morse-question-area');
      var qNum = document.getElementById('morse-q-num');
      if (qIndex >= questions.length) {
        area.innerHTML = '<div class="phone-speech-result">🎉 ყოჩაღ! ყველა მორზეს კოდი გამოიცანი!</div>';
        return;
      }
      qNum.textContent = String(qIndex + 1);
      var q = questions[qIndex];
      area.innerHTML =
        '<div class="morse-symbols" style="font-size:2rem;margin:10px 0;">' + q.code + '</div>' +
        '<button id="btn-play-q-morse" class="btn-nav" style="margin-bottom:10px;">🔊 მოისმინე ეს კოდი</button>' +
        '<div class="quiz-options-grid">' +
          q.options.map(function (opt) {
            return '<button class="option-btn" data-opt="' + opt + '">' + opt + '</button>';
          }).join('') +
        '</div>';

      document.getElementById('btn-play-q-morse').addEventListener('click', function () {
        if (q.audioType === 'sos') {
          global.SoundEngine.playSOS(function (on) { lamp.classList.toggle('lit', on); });
        } else {
          playCodeSeq(q.dotDash);
        }
      });

      area.querySelectorAll('.option-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (btn.getAttribute('data-opt') === q.answer) {
            btn.classList.add('correct');
            global.SoundEngine.playSuccess();
            appCtx.addScore(20, 1);
            solvedCount += 1;
            appCtx.showMascot('რა მაგარი ხარ! სწორია!', 'success');
            setTimeout(function () {
              qIndex += 1;
              if (solvedCount >= questions.length) {
                appCtx.completeStage(3, 40, 'შენ ნამდვილი გამომგონებელი ხარ!');
              }
              renderMorseQuestion();
            }, 850);
          } else {
            btn.classList.add('wrong');
            global.SoundEngine.playRetry();
            appCtx.showMascot('არაუშავს, კიდევ სცადე!', 'retry');
          }
        });
      });
    }

    renderMorseQuestion();
  }

  /* ---------------- STAGE 4: 3D GOLDEN TELEPHONE ---------------- */
  function mountStage4(root, appCtx) {
    var called = false;
    var ASSETS = global.Illustrations.ASSETS;

    root.innerHTML =
      '<div class="phone-3d-theater">' +
        '<div class="phone-3d-grid">' +
          '<div id="phone-left" class="phone-station-card">' +
            '<img src="' + ASSETS.stage4Story + '" alt="შენი სადენიანი ტელეფონი" />' +
            '<span class="phone-station-label">შენი ტელეფონი</span>' +
          '</div>' +
          '<div class="phone-wave-bridge">' +
            '<div id="wave-bars" class="wave-bars">' +
              '<div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div>' +
            '</div>' +
            '<span id="phone-bridge-txt" style="color:#fde047;font-weight:800;font-size:0.88rem;text-align:center;">დააჭირე დარეკვას</span>' +
          '</div>' +
          '<div id="phone-right" class="phone-station-card">' +
            '<img src="' + ASSETS.stage4Story + '" alt="მეგობრის სადენიანი ტელეფონი" />' +
            '<span class="phone-station-label">მეგობრის ტელეფონი</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="text-align:center;margin-bottom:14px;">' +
        '<button id="btn-call-friend" class="btn-primary btn-xl">☎️ დაურეკე მეგობარს</button>' +
      '</div>' +
      '<div id="phone-result" class="phone-speech-result hidden">' +
        '„გამარჯობა! ახლა უკვე შეგვიძლია ერთმანეთის ხმის გაგონება!“' +
      '</div>';

    var btnCall = document.getElementById('btn-call-friend');
    var phoneLeft = document.getElementById('phone-left');
    var phoneRight = document.getElementById('phone-right');
    var waveBars = document.getElementById('wave-bars');
    var bridgeTxt = document.getElementById('phone-bridge-txt');
    var resultBox = document.getElementById('phone-result');

    btnCall.addEventListener('click', function () {
      if (called) return;
      called = true;
      btnCall.disabled = true;
      btnCall.textContent = '📞 ზარი გადის...';
      bridgeTxt.textContent = '🔔 რეკავს...';
      phoneRight.classList.add('ringing');
      global.SoundEngine.playPhoneRing();

      setTimeout(function () {
        phoneRight.classList.remove('ringing');
        phoneLeft.style.borderColor = '#10b981';
        phoneRight.style.borderColor = '#10b981';
        waveBars.classList.add('active');
        bridgeTxt.textContent = '🔊 ხმის ტალღები მიედინება!';
        global.SoundEngine.playPhonePickup();
        resultBox.classList.remove('hidden');
        btnCall.textContent = '✅ ზარი შედგა!';
        appCtx.completeStage(4, 50, 'რა მაგარი ხარ! ხმა უკვე სადენით მიდის!');
      }, 1500);
    });
  }

  /* ---------------- STAGE 5: 3D COMPUTERS MORPH & DIFFERENCES ---------------- */
  function mountStage5(root, appCtx) {
    var ASSETS = global.Illustrations.ASSETS;
    var diffs = [
      { id: 'size', label: '1. ზომა (მთელი ოთახი vs მაგიდა)', found: false, x1: 22, y1: 35, x2: 50, y2: 52 },
      { id: 'screen', label: '2. ეკრანი (ნათურები vs ფერადი მონიტორი)', found: false, x1: 32, y1: 68, x2: 42, y2: 44 },
      { id: 'input', label: '3. მართვა (სადგურები vs კლავიატურა და მაუსი)', found: false, x1: 72, y1: 78, x2: 52, y2: 78 },
      { id: 'team', label: '4. მომხმარებელი (მთელი გუნდი vs ერთი მოსწავლე)', found: false, x1: 52, y1: 72, x2: 78, y2: 58 },
      { id: 'wifi', label: '5. კავშირი (სქელი კაბელები vs უსადენო Wi-Fi)', found: false, x1: 18, y1: 52, x2: 64, y2: 20 }
    ];

    root.innerHTML =
      '<div class="morph-controls">' +
        '<strong>⏳ დროის ტრანსფორმაცია (1946 ➔ დღეს):</strong>' +
        '<input id="morph-slider" type="range" min="0" max="100" value="50" class="morph-slider" />' +
        '<span id="morph-label" style="font-weight:800;color:#1d4ed8;">შედარება (<span id="diff-count">0</span>/5 ნაპოვნია)</span>' +
      '</div>' +

      '<div class="comp-3d-grid">' +
        '<div class="comp-photo-card" id="comp-old-card">' +
          '<img src="' + ASSETS.stage5Old + '" alt="პირველი კომპიუტერების ოთახი" />' +
          '<span class="comp-card-caption">1946 • ოთახისხელა კომპიუტერი</span>' +
          '<div id="pins-old"></div>' +
        '</div>' +
        '<div class="comp-photo-card" id="comp-new-card">' +
          '<img src="' + ASSETS.stage5Modern + '" alt="თანამედროვე კომპიუტერი" />' +
          '<span class="comp-card-caption">დღეს • თანამედროვე კომპიუტერი</span>' +
          '<div id="pins-new"></div>' +
        '</div>' +
      '</div>' +
      '<div id="diff-badges" class="diff-list"></div>';

    var pinsOld = document.getElementById('pins-old');
    var pinsNew = document.getElementById('pins-new');
    var badgesEl = document.getElementById('diff-badges');
    var countEl = document.getElementById('diff-count');
    var oldCard = document.getElementById('comp-old-card');
    var newCard = document.getElementById('comp-new-card');

    document.getElementById('morph-slider').addEventListener('input', function (e) {
      var val = Number(e.target.value);
      oldCard.style.opacity = String(1 - (val / 100) * 0.55);
      newCard.style.opacity = String(0.45 + (val / 100) * 0.55);
    });

    function renderPins() {
      var foundTotal = diffs.filter(function (d) { return d.found; }).length;
      countEl.textContent = String(foundTotal);

      pinsOld.innerHTML = diffs.map(function (d, idx) {
        return '<button class="hotspot-pin ' + (d.found ? 'found' : '') + '" data-idx="' + idx + '" style="left:' + d.x1 + '%;top:' + d.y1 + '%;" title="დააჭირე განსხვავებას">' + (d.found ? '✓' : (idx + 1)) + '</button>';
      }).join('');

      pinsNew.innerHTML = diffs.map(function (d, idx) {
        return '<button class="hotspot-pin ' + (d.found ? 'found' : '') + '" data-idx="' + idx + '" style="left:' + d.x2 + '%;top:' + d.y2 + '%;" title="დააჭირე განსხვავებას">' + (d.found ? '✓' : (idx + 1)) + '</button>';
      }).join('');

      badgesEl.innerHTML = diffs.map(function (d) {
        return '<span class="diff-badge ' + (d.found ? 'found' : '') + '">' + (d.found ? '✅ ' : '🔍 ') + d.label + '</span>';
      }).join('');

      root.querySelectorAll('.hotspot-pin').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var item = diffs[Number(btn.getAttribute('data-idx'))];
          if (item.found) return;
          item.found = true;
          global.SoundEngine.playSuccess();
          appCtx.addScore(15, 0);
          renderPins();
          if (diffs.every(function (x) { return x.found; })) {
            appCtx.completeStage(5, 35, 'ყოჩაღ! ხუთივე განსხვავება იპოვე!');
          } else {
            appCtx.showMascot('შესანიშნავია! ' + item.label, 'success');
          }
        });
      });
    }

    renderPins();
  }

  /* ---------------- STAGE 6: 3D ARPANET ---------------- */
  function mountStage6(root, appCtx) {
    var ASSETS = global.Illustrations.ASSETS;
    var nodes = [
      { id: 0, label: 'ლაბორატორია 1', x: 140, y: 95 },
      { id: 1, label: 'უნივერსიტეტი 2', x: 540, y: 85 },
      { id: 2, label: 'ცენტრი 3', x: 180, y: 215 },
      { id: 3, label: 'სადგური 4', x: 500, y: 215 }
    ];
    var edges = [];
    var selectedNode = null;
    var packetAnimated = false;

    root.innerHTML =
      '<div style="text-align:center;margin-bottom:10px;font-weight:800;">' +
        'დააჭირე ჯერ ერთ კომპიუტერს, შემდეგ მეორეს, რომ მანათობელი ხაზით დააკავშირო!' +
      '</div>' +
      '<div class="arpanet-3d-board">' +
        '<svg id="arpanet-svg" viewBox="0 0 680 295" xmlns="http://www.w3.org/2000/svg">' +
          '<image href="' + ASSETS.stage6Arpanet + '" x="0" y="0" width="680" height="295" preserveAspectRatio="xMidYMid slice" opacity="0.88"/>' +
          '<rect width="680" height="295" fill="rgba(2, 6, 23, 0.35)"/>' +
          '<g id="arp-edges"></g>' +
          '<g id="arp-packets"></g>' +
          '<g id="arp-nodes"></g>' +
        '</svg>' +
      '</div>' +
      '<div style="display:flex;justify-content:center;gap:12px;margin-top:14px;flex-wrap:wrap;">' +
        '<button id="btn-arp-clear" class="btn-nav">🔄 ხაზების გასუფთავება</button>' +
        '<button id="btn-arp-send" class="btn-primary" disabled>📡 გააგზავნე მონაცემები ქსელში!</button>' +
      '</div>';

    var edgesG = document.getElementById('arp-edges');
    var nodesG = document.getElementById('arp-nodes');
    var packetsG = document.getElementById('arp-packets');
    var btnSend = document.getElementById('btn-arp-send');

    function isConnectedGraph() {
      if (edges.length < 3) return false;
      var adj = [[], [], [], []];
      edges.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });
      var visited = { 0: true }, queue = [0];
      while (queue.length) {
        var curr = queue.shift();
        adj[curr].forEach(function (n) {
          if (!visited[n]) { visited[n] = true; queue.push(n); }
        });
      }
      return Object.keys(visited).length === nodes.length;
    }

    function drawNetwork() {
      edgesG.innerHTML = edges.map(function (e) {
        var a = nodes[e[0]], b = nodes[e[1]];
        return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>';
      }).join('');

      nodesG.innerHTML = nodes.map(function (n) {
        var isSel = selectedNode === n.id;
        return (
          '<g class="arp-node" data-id="' + n.id + '" transform="translate(' + (n.x - 36) + ',' + (n.y - 28) + ')">' +
            '<rect width="72" height="52" rx="12" fill="rgba(15,23,42,0.9)" stroke="' + (isSel ? '#facc15' : '#38bdf8') + '" stroke-width="' + (isSel ? '4' : '3') + '"/>' +
            '<rect x="10" y="9" width="52" height="28" rx="5" fill="' + (isSel ? '#fde047' : '#0ea5e9') + '"/>' +
            '<text x="36" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">' + n.label + '</text>' +
          '</g>'
        );
      }).join('');

      nodesG.querySelectorAll('.arp-node').forEach(function (g) {
        g.addEventListener('click', function () {
          var id = Number(g.getAttribute('data-id'));
          if (selectedNode === null) {
            selectedNode = id;
            global.SoundEngine.playClick();
          } else if (selectedNode === id) {
            selectedNode = null;
          } else {
            var a = Math.min(selectedNode, id), b = Math.max(selectedNode, id);
            if (!edges.some(function (e) { return e[0] === a && e[1] === b; })) {
              edges.push([a, b]);
              global.SoundEngine.playConnect();
            }
            selectedNode = null;
          }
          var ready = isConnectedGraph();
          btnSend.disabled = !ready;
          if (ready && !packetAnimated) {
            appCtx.showMascot('ქსელი მზადაა! დააჭირე „გააგზავნე მონაცემები“!', 'success');
          }
          drawNetwork();
        });
      });
    }

    document.getElementById('btn-arp-clear').addEventListener('click', function () {
      edges = []; selectedNode = null; btnSend.disabled = true; packetsG.innerHTML = '';
      global.SoundEngine.playClick();
      drawNetwork();
    });

    btnSend.addEventListener('click', function () {
      if (!isConnectedGraph()) return;
      packetAnimated = true;
      global.SoundEngine.playPacketSend();
      var step = 0;
      var anim = setInterval(function () {
        step += 1;
        var t = (step % 25) / 25;
        packetsG.innerHTML = edges.map(function (e) {
          var a = nodes[e[0]], b = nodes[e[1]];
          var px = a.x + (b.x - a.x) * t, py = a.y + (b.y - a.y) * t;
          return '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="9" fill="#fde047" stroke="#ffffff" stroke-width="2.5"/>';
        }).join('');
        if (step >= 50) {
          clearInterval(anim);
          appCtx.completeStage(6, 50, 'ყოჩაღ! შენ ააწყვე ARPANET ქსელი!');
        }
      }, 45);
    });

    drawNetwork();
  }

  /* ---------------- STAGE 7: 3D MODERN INTERNET ---------------- */
  function mountStage7(root, appCtx) {
    var ASSETS = global.Illustrations.ASSETS;
    var devices = [
      { icon: '🖥️', name: 'კომპიუტერი', desc: 'სამაგიდო კომპიუტერი სწავლასა და მუშაობაში გვეხმარება.' },
      { icon: '💻', name: 'ლეპტოპი', desc: 'პორტატული კომპიუტერი, რომლის წაღებაც ყველგან შეგვიძლია.' },
      { icon: '📱', name: 'სმარტფონი', desc: 'ჯიბის პატარა კომპიუტერი ზარებისა და ინტერნეტისთვის.' },
      { icon: '📲', name: 'პლანშეტი', desc: 'დიდი სენსორული ეკრანი ხატვისა და თამაშისთვის.' },
      { icon: '📹', name: 'ვიდეოზარი', desc: 'შეგვიძლია ერთმანეთი დავინახოთ და ვესაუბროთ ნებისმიერ ქვეყანაში!' },
      { icon: '📧', name: 'ელექტრონული ფოსტა', desc: 'წერილი წამებში ჩადის ადრესატთან!' },
      { icon: '🔄', name: 'ინფორმაციის გაცვლა', desc: 'ფოტოები, ვიდეოები და ცოდნა მთელ მსოფლიოში ვრცელდება!' }
    ];

    var recipients = [
      { id: 'tokyo', label: '🇯🇵 მეგობარი ტოკიოში', x: 525, y: 120, reply: 'კონიჩივა! შეტყობინება წამებში მივიღე! 🌸' },
      { id: 'paris', label: '🇫🇷 ბებია პარიზში', x: 265, y: 112, reply: 'ბონჟურ! რა კარგია, რომ მომწერე! 🥐' },
      { id: 'ny', label: '🇺🇸 კლასელი ნიუ-იორკში', x: 170, y: 122, reply: 'გამარჯობა! მალე ვიდეოზარით ვისაუბროთ! 🗽' },
      { id: 'london', label: '🇬🇧 მეცნიერი ლონდონში', x: 250, y: 98, reply: 'შესანიშნავია! ინტერნეტი გვაერთიანებს! 🌐' }
    ];
    var selectedRec = recipients[0];

    root.innerHTML =
      '<div class="modern-devices-grid">' +
        devices.map(function (d, i) {
          return '<button class="device-card ' + (i === 0 ? 'active' : '') + '" data-idx="' + i + '">' +
            '<span class="d-icon">' + d.icon + '</span><strong>' + d.name + '</strong>' +
          '</button>';
        }).join('') +
      '</div>' +
      '<div id="device-info-banner" style="background:#eff6ff;border:2px solid #93c5fd;border-radius:14px;padding:10px 16px;margin-bottom:16px;font-weight:700;text-align:center;">' +
        devices[0].icon + ' ' + devices[0].name + ': ' + devices[0].desc +
      '</div>' +

      '<div class="internet-sender-grid">' +
        '<div>' +
          '<h3 style="margin:0 0 10px;">🌍 გააგზავნე შეტყობინება მსოფლიოს გარშემო:</h3>' +
          '<label style="font-weight:700;display:block;margin-bottom:6px;">აირჩიე ადრესატი:</label>' +
          '<select id="inet-recipient" style="width:100%;padding:10px;border-radius:12px;border:2px solid #cbd5e1;font-weight:700;margin-bottom:12px;">' +
            recipients.map(function (r) { return '<option value="' + r.id + '">' + r.label + '</option>'; }).join('') +
          '</select>' +
          '<label style="font-weight:700;display:block;margin-bottom:6px;">დაწერე მოკლე შეტყობინება:</label>' +
          '<input id="inet-msg" type="text" value="გამარჯობა საქართველოდან!" style="width:100%;padding:10px 12px;border-radius:12px;border:2px solid #cbd5e1;font-weight:700;margin-bottom:12px;"/>' +
          '<button id="btn-inet-send" class="btn-primary btn-lg" style="width:100%;">🚀 გააგზავნე ინტერნეტით!</button>' +
          '<div id="inet-reply-box" class="phone-speech-result hidden" style="margin-top:12px;font-size:1rem;"></div>' +
        '</div>' +

        '<div class="world-3d-board">' +
          '<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg">' +
            '<image href="' + ASSETS.stage7Internet + '" x="0" y="0" width="640" height="270" preserveAspectRatio="xMidYMid slice"/>' +
            '<rect width="640" height="270" fill="rgba(2, 6, 23, 0.22)"/>' +
            '<circle cx="348" cy="116" r="9" fill="#fde047" stroke="#ffffff" stroke-width="2.5"/>' +
            '<text x="348" y="142" text-anchor="middle" font-size="13" font-weight="900" fill="#fef08a">🇬🇪 თბილისი</text>' +
            '<circle id="map-target-dot" cx="525" cy="120" r="9" fill="#38bdf8" stroke="#ffffff" stroke-width="2.5"/>' +
            '<path id="map-arc" d="M348 116 Q436 45 525 120" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="8 5"/>' +
            '<circle id="map-packet" cx="348" cy="116" r="9" fill="#f472b6" stroke="#ffffff" stroke-width="2" class="hidden"/>' +
          '</svg>' +
        '</div>' +
      '</div>';

    root.querySelectorAll('.device-card').forEach(function (card) {
      card.addEventListener('click', function () {
        global.SoundEngine.playClick();
        root.querySelectorAll('.device-card').forEach(function (c) { c.classList.remove('active'); });
        card.classList.add('active');
        var d = devices[Number(card.getAttribute('data-idx'))];
        document.getElementById('device-info-banner').textContent = d.icon + ' ' + d.name + ': ' + d.desc;
      });
    });

    var recSelect = document.getElementById('inet-recipient');
    var targetDot = document.getElementById('map-target-dot');
    var mapArc = document.getElementById('map-arc');
    var mapPacket = document.getElementById('map-packet');
    var replyBox = document.getElementById('inet-reply-box');

    function updateArc() {
      selectedRec = recipients.find(function (r) { return r.id === recSelect.value; }) || recipients[0];
      targetDot.setAttribute('cx', selectedRec.x);
      targetDot.setAttribute('cy', selectedRec.y);
      var midX = (348 + selectedRec.x) / 2;
      var midY = Math.min(116, selectedRec.y) - 62;
      mapArc.setAttribute('d', 'M348 116 Q' + midX + ' ' + midY + ' ' + selectedRec.x + ' ' + selectedRec.y);
    }

    recSelect.addEventListener('change', updateArc);

    document.getElementById('btn-inet-send').addEventListener('click', function () {
      var msg = document.getElementById('inet-msg').value.trim();
      if (!msg) {
        global.SoundEngine.playRetry();
        appCtx.showMascot('აკრიფე მოკლე შეტყობინება!', 'retry');
        return;
      }
      updateArc();
      global.SoundEngine.playPacketSend();
      mapPacket.classList.remove('hidden');

      var midX = (348 + selectedRec.x) / 2;
      var midY = Math.min(116, selectedRec.y) - 62;
      var step = 0;
      var anim = setInterval(function () {
        step += 1;
        var t = step / 25;
        var x = (1 - t) * (1 - t) * 348 + 2 * (1 - t) * t * midX + t * t * selectedRec.x;
        var y = (1 - t) * (1 - t) * 116 + 2 * (1 - t) * t * midY + t * t * selectedRec.y;
        mapPacket.setAttribute('cx', x.toFixed(1));
        mapPacket.setAttribute('cy', y.toFixed(1));
        if (step >= 25) {
          clearInterval(anim);
          replyBox.classList.remove('hidden');
          replyBox.innerHTML = '📩 <strong>' + selectedRec.label + ':</strong> ' + selectedRec.reply;
          appCtx.completeStage(7, 50, 'შესანიშნავია! შეტყობინება წამებში ჩავიდა!');
        }
      }, 35);
    });
  }

  global.StagesModule = {
    STAGES: STAGES,
    renderStage: renderStage,
    resetToStoryTab: function () { activeChunk = 'story'; }
  };
})(window);
