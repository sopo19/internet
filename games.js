(function (global) {
  'use strict';

  var GAME_TABS = [
    { id: 1, title: '1. 📜 დაალაგე ისტორია' },
    { id: 2, title: '2. 🔎 გამოიცანი მოწყობილობა' },
    { id: 3, title: '3. 🧭 რომელი გზით გავგზავნოთ?' },
    { id: 4, title: '4. ✅ მართალია თუ მცდარი?' },
    { id: 5, title: '5. 🧩 იპოვე წყვილი' }
  ];

  var activeGameId = 1;

  function renderGamesHub(container, appCtx) {
    var completedCount = Object.keys(appCtx.state.completedGames).length;

    container.innerHTML =
      '<div class="stage-card">' +
        '<div class="stage-header">' +
          '<div>' +
            '<span class="stage-era-pill">შემაჯამებელი თამაშები (' + completedCount + ' / 5 დასრულებული)</span>' +
            '<h2 class="stage-heading">შეამოწმე შენი ცოდნა თამაშით!</h2>' +
          '</div>' +
          '<div class="stage-status-badge ' + (completedCount === 5 ? 'done' : '') + '">' +
            (completedCount === 5 ? '🏆 ხუთივე თამაში მოგებულია!' : '🎯 დაასრულე ხუთივე თამაში სერტიფიკატისთვის') +
          '</div>' +
        '</div>' +

        '<div class="games-tabs">' +
          GAME_TABS.map(function (g) {
            var isDone = Boolean(appCtx.state.completedGames[g.id]);
            var isAct = activeGameId === g.id;
            return '<button class="game-tab-btn ' + (isAct ? 'active ' : '') + (isDone ? 'completed' : '') + '" data-gid="' + g.id + '">' +
              (isDone ? '✅ ' : '') + g.title +
            '</button>';
          }).join('') +
        '</div>' +

        '<div id="game-arena" class="workshop-panel"></div>' +
      '</div>';

    container.querySelectorAll('.game-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        global.SoundEngine.playClick();
        activeGameId = Number(btn.getAttribute('data-gid'));
        renderGamesHub(container, appCtx);
      });
    });

    var arena = document.getElementById('game-arena');
    if (activeGameId === 1) mountGame1(arena, appCtx);
    else if (activeGameId === 2) mountGame2(arena, appCtx);
    else if (activeGameId === 3) mountGame3(arena, appCtx);
    else if (activeGameId === 4) mountGame4(arena, appCtx);
    else if (activeGameId === 5) mountGame5(arena, appCtx);
  }

  /* GAME 1: Chronological Ordering with 3D Thumbnails */
  function mountGame1(arena, appCtx) {
    var items = [
      { id: 3, text: 'ტელეგრაფი და მორზეს ანბანი' },
      { id: 1, text: 'საფოსტო მტრედი' },
      { id: 6, text: 'ARPANET (პირველი ქსელი)' },
      { id: 2, text: 'წერილები და ფოსტა' },
      { id: 7, text: 'თანამედროვე ინტერნეტი' },
      { id: 4, text: 'ტელეფონი (1876)' },
      { id: 5, text: 'პირველი დიდი კომპიუტერები' }
    ];

    function drawList() {
      arena.innerHTML =
        '<div class="workshop-prompt"><span>📜</span><span>დაალაგე მოვლენები უძველესიდან უახლესამდე (ზემოდან ქვემოთ):</span></div>' +
        '<div class="timeline-sort-list">' +
          items.map(function (item, idx) {
            return (
              '<div class="sort-item">' +
                '<div class="sort-item-info">' +
                  '<span>' + (idx + 1) + '.</span>' +
                  '<div class="sort-thumb">' + global.Illustrations.getMiniIcon(item.id) + '</div>' +
                  '<span>' + item.text + '</span>' +
                '</div>' +
                '<div class="sort-arrows">' +
                  '<button class="arrow-btn" data-dir="-1" data-idx="' + idx + '" ' + (idx === 0 ? 'disabled' : '') + ' title="ზემოთ">⬆️</button>' +
                  '<button class="arrow-btn" data-dir="1" data-idx="' + idx + '" ' + (idx === items.length - 1 ? 'disabled' : '') + ' title="ქვემოთ">⬇️</button>' +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
        '<div style="text-align:center;">' +
          '<button id="btn-check-order" class="btn-primary btn-lg">✅ შეამოწმე თანმიმდევრობა</button>' +
        '</div>';

      arena.querySelectorAll('.arrow-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          global.SoundEngine.playClick();
          var idx = Number(btn.getAttribute('data-idx'));
          var dir = Number(btn.getAttribute('data-dir'));
          var target = idx + dir;
          var temp = items[idx];
          items[idx] = items[target];
          items[target] = temp;
          drawList();
        });
      });

      document.getElementById('btn-check-order').addEventListener('click', function () {
        var isCorrect = items.every(function (it, i) { return it.id === i + 1; });
        if (isCorrect) {
          appCtx.completeGame(1, 60, 'შესანიშნავია! ისტორია ზუსტად დაალაგე!');
        } else {
          global.SoundEngine.playRetry();
          appCtx.showMascot('მოდი, ერთად გავარკვიოთ! ჯერ მტრედი იყო, ბოლოს — ინტერნეტი.', 'retry');
        }
      });
    }

    drawList();
  }

  /* GAME 2: Guess the Device (3D Framed Scenes) */
  function mountGame2(arena, appCtx) {
    var ASSETS = global.Illustrations.ASSETS;
    var rounds = [
      { img: ASSETS.stage3Story, answer: 'ტელეგრაფი', options: ['ტელეგრაფი', 'სმარტფონი', 'ფოსტა', 'მტრედი'] },
      { img: ASSETS.stage4Story, answer: 'ძველი ტელეფონი', options: ['კომპიუტერი', 'ძველი ტელეფონი', 'მარკა', 'ARPANET'] },
      { img: ASSETS.stage1Story, answer: 'საფოსტო მტრედი', options: ['საფოსტო მტრედი', 'ინტერნეტი', 'ტელეგრაფი', 'ლეპტოპი'] },
      { img: ASSETS.stage5Old, answer: 'პირველი კომპიუტერი', options: ['პირველი კომპიუტერი', 'წერილი', 'ტელეფონი', 'საფოსტო ყუთი'] }
    ];
    var idx = 0;

    function drawRound() {
      if (idx >= rounds.length) {
        arena.innerHTML = '<div class="phone-speech-result">🎉 ყოჩაღ! ყველა მოწყობილობა გამოიცანი!</div>';
        return;
      }
      var r = rounds[idx];
      arena.innerHTML =
        '<div class="workshop-prompt"><span>🔎</span><span>რა საკომუნიკაციო საშუალებაა 3D სურათზე? (' + (idx + 1) + ' / ' + rounds.length + ')</span></div>' +
        '<div class="art-3d-frame" style="max-width:410px;margin:0 auto 16px;">' +
          '<img src="' + r.img + '" alt="გამოიცანი მოწყობილობა" class="art-3d-img" style="max-height:240px;"/>' +
          '<div class="art-3d-shine"></div>' +
        '</div>' +
        '<div class="quiz-options-grid">' +
          r.options.map(function (opt) {
            return '<button class="option-btn" data-opt="' + opt + '">' + opt + '</button>';
          }).join('') +
        '</div>';

      arena.querySelectorAll('.option-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (btn.getAttribute('data-opt') === r.answer) {
            btn.classList.add('correct');
            global.SoundEngine.playSuccess();
            appCtx.addScore(15, 1);
            appCtx.showMascot('რა მაგარი ხარ!', 'success');
            setTimeout(function () {
              idx += 1;
              if (idx >= rounds.length) {
                appCtx.completeGame(2, 40, 'შესანიშნავია! მოწყობილობებს შესანიშნავად ცნობ!');
              }
              drawRound();
            }, 750);
          } else {
            btn.classList.add('wrong');
            global.SoundEngine.playRetry();
            appCtx.showMascot('არაუშავს, კიდევ სცადე!', 'retry');
          }
        });
      });
    }

    drawRound();
  }

  /* GAME 3: Which Way to Send? */
  function mountGame3(arena, appCtx) {
    var scenarios = [
      {
        q: '1900 წელია. გემს ზღვაში დახმარება სჭირდება. რომელი გზით გაგზავნიან SOS სიგნალს?',
        answer: '⚡ ტელეგრაფი და მორზეს ანბანი',
        options: ['🕊️ საფოსტო მტრედი', '⚡ ტელეგრაფი და მორზეს ანბანი', '📱 ვიდეოზარი']
      },
      {
        q: 'დღეს გინდა სხვა ქვეყანაში მცხოვრებ მეგობარს სახეზე შეხედო და ისე ესაუბრო. რას აირჩევ?',
        answer: '🌍 თანამედროვე ინტერნეტი (ვიდეოზარი)',
        options: ['✉️ ქაღალდის წერილი', '⚡ ტელეგრაფი', '🌍 თანამედროვე ინტერნეტი (ვიდეოზარი)']
      },
      {
        q: '1880 წელია. გინდა მეგობრის ხმა გაიგონო სადენის მეორე ბოლოდან. რას გამოიყენებ?',
        answer: '☎️ ტელეფონი',
        options: ['☎️ ტელეფონი', '🕊️ საფოსტო მტრედი', '💻 დიდი კომპიუტერი']
      },
      {
        q: 'ძველ დროში ელექტროენერგია ჯერ არ არსებობდა, მაგრამ სასწრაფო მოკლე ცნობა შორს უნდა გაგზავნონ. რას იყენებდნენ?',
        answer: '🕊️ საფოსტო მტრედი',
        options: ['🕊️ საფოსტო მტრედი', '🌐 ARPANET', '📧 ელექტრონული ფოსტა']
      }
    ];
    var idx = 0;

    function drawScenario() {
      if (idx >= scenarios.length) {
        arena.innerHTML = '<div class="phone-speech-result">🎉 ბრავო! ყოველთვის სწორ გზას ირჩევ!</div>';
        return;
      }
      var s = scenarios[idx];
      arena.innerHTML =
        '<div class="workshop-prompt"><span>🧭</span><span>სიტუაცია ' + (idx + 1) + ' / ' + scenarios.length + '</span></div>' +
        '<div class="story-box" style="margin-bottom:16px;text-align:center;"><p style="font-weight:800;">' + s.q + '</p></div>' +
        '<div class="quiz-options-grid">' +
          s.options.map(function (opt) {
            return '<button class="option-btn" data-opt="' + opt + '">' + opt + '</button>';
          }).join('') +
        '</div>';

      arena.querySelectorAll('.option-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (btn.getAttribute('data-opt') === s.answer) {
            btn.classList.add('correct');
            global.SoundEngine.playSuccess();
            appCtx.addScore(15, 1);
            appCtx.showMascot('ყოჩაღ! ზუსტი არჩევანია!', 'success');
            setTimeout(function () {
              idx += 1;
              if (idx >= scenarios.length) {
                appCtx.completeGame(3, 40, 'შენ ნამდვილი გამომგონებელი ხარ!');
              }
              drawScenario();
            }, 750);
          } else {
            btn.classList.add('wrong');
            global.SoundEngine.playRetry();
            appCtx.showMascot('შენ ამას შეძლებ! დაფიქრდი ეპოქაზე.', 'retry');
          }
        });
      });
    }

    drawScenario();
  }

  /* GAME 4: True or False */
  function mountGame4(arena, appCtx) {
    var qs = [
      { stmt: 'საფოსტო მტრედებს ფეხზე პატარა წერილს უმაგრებდნენ.', isTrue: true },
      { stmt: 'ძველად წერილის ფოსტით მიღებას ყოველთვის მხოლოდ 5 წამი სჭირდებოდა.', isTrue: false },
      { stmt: 'მორზეს ანბანი წერტილებისა (·) და ტირეებისგან (—) შედგება.', isTrue: true },
      { stmt: 'პირველი კომპიუტერები იმდენად პატარა იყო, რომ ჯიბეში ეტეოდა.', isTrue: false },
      { stmt: 'ARPANET 1969 წელს შეიქმნა და კომპიუტერებს აკავშირებდა.', isTrue: true }
    ];
    var idx = 0;

    function drawTF() {
      if (idx >= qs.length) {
        arena.innerHTML = '<div class="phone-speech-result">🎉 შესანიშნავია! ყველა კითხვას უპასუხე!</div>';
        return;
      }
      var item = qs[idx];
      arena.innerHTML =
        '<div class="workshop-prompt"><span>✅</span><span>მართალია თუ მცდარი? (' + (idx + 1) + ' / ' + qs.length + ')</span></div>' +
        '<div class="story-box" style="margin-bottom:16px;text-align:center;"><p style="font-weight:800;font-size:1.25rem;">„' + item.stmt + '“</p></div>' +
        '<div class="quiz-options-grid">' +
          '<button class="option-btn" data-val="true">✅ მართალია</button>' +
          '<button class="option-btn" data-val="false">❌ მცდარია</button>' +
        '</div>';

      arena.querySelectorAll('.option-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var chosen = btn.getAttribute('data-val') === 'true';
          if (chosen === item.isTrue) {
            btn.classList.add('correct');
            global.SoundEngine.playSuccess();
            appCtx.addScore(15, 1);
            appCtx.showMascot('შესანიშნავია!', 'success');
            setTimeout(function () {
              idx += 1;
              if (idx >= qs.length) {
                appCtx.completeGame(4, 40, 'ყოჩაღ! კიდევ ერთი გამარჯვება!');
              }
              drawTF();
            }, 700);
          } else {
            btn.classList.add('wrong');
            global.SoundEngine.playRetry();
            appCtx.showMascot('არაუშავს, კიდევ სცადე!', 'retry');
          }
        });
      });
    }

    drawTF();
  }

  /* GAME 5: Find the Pair with 3D Thumbnails */
  function mountGame5(arena, appCtx) {
    var pairs = [
      { id: 'pigeon', artId: 1, left: 'საფოსტო მტრედი', right: 'ფეხზე მიბმული წერილით ბუდესთან ბრუნდებოდა' },
      { id: 'telegraph', artId: 3, left: 'ტელეგრაფი', right: 'წერტილებითა და ტირეებით აგზავნიდა სიგნალს' },
      { id: 'phone', artId: 4, left: 'ტელეფონი', right: 'ადამიანებს ხმის გაგონების საშუალება მისცა' },
      { id: 'arpanet', artId: 6, left: 'ARPANET', right: '1969 წელს რამდენიმე კომპიუტერი გააერთიანა' },
      { id: 'internet', artId: 7, left: 'თანამედროვე ინტერნეტი', right: 'მთელ მსოფლიოს წამებში აკავშირებს' }
    ];

    var rightShuffled = [pairs[2], pairs[4], pairs[0], pairs[3], pairs[1]];
    var matchedIds = {};
    var selectedLeft = null;

    function drawMatch() {
      var doneCount = Object.keys(matchedIds).length;
      arena.innerHTML =
        '<div class="workshop-prompt"><span>🧩</span><span>დააკავშირე მოწყობილობა და მისი დანიშნულება (' + doneCount + ' / 5):</span></div>' +
        '<div class="match-columns">' +
          '<div class="match-col">' +
            pairs.map(function (p) {
              var cls = matchedIds[p.id] ? 'matched' : (selectedLeft === p.id ? 'selected' : '');
              return '<button class="match-card ' + cls + '" data-side="left" data-id="' + p.id + '" ' + (matchedIds[p.id] ? 'disabled' : '') + '>' +
                '<div class="sort-thumb">' + global.Illustrations.getMiniIcon(p.artId) + '</div>' +
                '<span>' + p.left + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +
          '<div class="match-col">' +
            rightShuffled.map(function (p) {
              var cls = matchedIds[p.id] ? 'matched' : '';
              return '<button class="match-card ' + cls + '" data-side="right" data-id="' + p.id + '" ' + (matchedIds[p.id] ? 'disabled' : '') + '>' + p.right + '</button>';
            }).join('') +
          '</div>' +
        '</div>';

      arena.querySelectorAll('[data-side="left"]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          global.SoundEngine.playClick();
          selectedLeft = btn.getAttribute('data-id');
          drawMatch();
        });
      });

      arena.querySelectorAll('[data-side="right"]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (!selectedLeft) {
            global.SoundEngine.playRetry();
            appCtx.showMascot('ჯერ მარცხნივ აირჩიე მოწყობილობა!', 'retry');
            return;
          }
          var rightId = btn.getAttribute('data-id');
          if (rightId === selectedLeft) {
            matchedIds[rightId] = true;
            selectedLeft = null;
            global.SoundEngine.playSuccess();
            appCtx.addScore(15, 1);
            if (Object.keys(matchedIds).length === pairs.length) {
              appCtx.completeGame(5, 50, 'შესანიშნავია! ყველა წყვილი იპოვე!');
            } else {
              appCtx.showMascot('ყოჩაღ! ზუსტი წყვილია!', 'success');
            }
            drawMatch();
          } else {
            global.SoundEngine.playRetry();
            appCtx.showMascot('მოდი, ერთად გავარკვიოთ! სხვა წყვილი სცადე.', 'retry');
            selectedLeft = null;
            drawMatch();
          }
        });
      });
    }

    drawMatch();
  }

  global.GamesModule = {
    GAME_TABS: GAME_TABS,
    renderGamesHub: renderGamesHub
  };
})(window);
