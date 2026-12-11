(function (global) {
  'use strict';

  var ASSETS = {
    hero: 'assets/hero-time-machine.jpg',
    stage1Story: 'assets/stage1-pigeon.jpg',
    stage1Valley: 'assets/stage1-valley.jpg',
    pigeonFlyer: 'assets/pigeon-flyer.png',
    stage2Story: 'assets/stage2-postman.jpg',
    stage2Desk: 'assets/stage2-desk.jpg',
    stage3Story: 'assets/stage3-telegraph.jpg',
    stage4Story: 'assets/stage4-telephone.jpg',
    stage5Old: 'assets/stage5-old-computer.jpg',
    stage5Modern: 'assets/stage5-modern-computer.jpg',
    stage6Arpanet: 'assets/stage6-arpanet.jpg',
    stage7Internet: 'assets/stage7-internet.jpg',
    trophy: 'assets/trophy-3d.jpg'
  };

  function artFrame(src, alt, extraClass) {
    return (
      '<div class="art-3d-frame ' + (extraClass || '') + '" data-tilt="true">' +
        '<img src="' + src + '" alt="' + alt + '" class="art-3d-img" loading="eager" />' +
        '<div class="art-3d-shine" aria-hidden="true"></div>' +
      '</div>'
    );
  }

  var Art = {
    ASSETS: ASSETS,

    heroScene: function () {
      return (
        '<div class="hero-3d-stage" data-tilt="true">' +
          '<img src="' + ASSETS.hero + '" alt="კომუნიკაციის დროის მანქანა — მტრედი, წერილი, ტელეგრაფი, ტელეფონი და კომპიუტერი" class="hero-3d-img" />' +
          '<div class="hero-orbit-glow" aria-hidden="true"></div>' +
        '</div>'
      );
    },

    pigeonStory: function () {
      return artFrame(ASSETS.stage1Story, 'საფოსტო მტრედი ცაში წერილით');
    },

    letterStory: function () {
      return artFrame(ASSETS.stage2Story, 'პატარა ფოსტალიონი ისტორიულ ფოსტაში');
    },

    telegraphStory: function () {
      return artFrame(ASSETS.stage3Story, 'ისტორიული ტელეგრაფის აპარატი');
    },

    telephoneStory: function () {
      return artFrame(ASSETS.stage4Story, 'ძველი ოქროსფერი სადენიანი ტელეფონი');
    },

    computerStory: function () {
      return (
        '<div class="dual-3d-preview">' +
          '<div class="dual-3d-item">' +
            '<img src="' + ASSETS.stage5Old + '" alt="პირველი დიდი კომპიუტერების ოთახი" />' +
            '<span class="dual-3d-tag">1946 წელი</span>' +
          '</div>' +
          '<div class="dual-3d-arrow">➔</div>' +
          '<div class="dual-3d-item">' +
            '<img src="' + ASSETS.stage5Modern + '" alt="თანამედროვე კომპიუტერი" />' +
            '<span class="dual-3d-tag modern">დღეს</span>' +
          '</div>' +
        '</div>'
      );
    },

    arpanetStory: function () {
      return artFrame(ASSETS.stage6Arpanet, 'ARPANET — კომპიუტერული ქსელის 3D რუკა');
    },

    internetStory: function () {
      return artFrame(ASSETS.stage7Internet, 'თანამედროვე გლობალური ინტერნეტი');
    },

    trophy: function () {
      return (
        '<div class="trophy-3d-medallion">' +
          '<img src="' + ASSETS.trophy + '" alt="გამარჯვებულის 3D თასი" />' +
        '</div>'
      );
    },

    getMiniIcon: function (id) {
      var srcMap = {
        1: ASSETS.stage1Story,
        2: ASSETS.stage2Story,
        3: ASSETS.stage3Story,
        4: ASSETS.stage4Story,
        5: ASSETS.stage5Old,
        6: ASSETS.stage6Arpanet,
        7: ASSETS.stage7Internet,
        games: ASSETS.hero,
        final: ASSETS.trophy
      };
      var src = srcMap[id] || ASSETS.hero;
      return '<img src="' + src + '" alt="" class="mini-3d-thumb" />';
    }
  };

  global.Illustrations = Art;
})(window);
