/* 우리집꾸미기 물건 목록과 마당 그림 (모두 코드로 그린 그림)
 * 코드 모양: '구역.자리.등급'  예) yard.tree1.3 = 마당 큰나무 3등급, fence.07.2 = 울타리 7번째 칸 2등급
 * 등급 가격: 1등급 = 최고가의 20%, 2등급 = 50%, 3등급 = 최고가 (최고가 합계가 구역 예산)  */
var CAT = (function () {
  var K = '#4a3426';
  var S = 'stroke="' + K + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  function tiers(top) { return [Math.max(1, Math.round(top * 0.2)), Math.round(top * 0.5), top]; }
  function R(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"/>'; }
  function C(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>'; }
  function E(x, y, rx, ry, f) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"/>'; }
  function P(pts, f) { return '<polygon points="' + pts + '" fill="' + f + '"/>'; }
  function flower(x, y, c, r) {
    r = r || 5; var s = '';
    for (var i = 0; i < 5; i++) { var a = i * 72 * Math.PI / 180; s += C(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .75, c); }
    return '<g stroke-width="1.6">' + s + C(x, y, r * .6, '#FFD84D') + '</g>';
  }

  /* ----- 마당 물건 그림: 발 밑 가운데가 (0,0), t = 등급(1~3) ----- */
  var ART = {
    tree1: function (t) {
      var g = t === 1 ? '#7DBB6A' : t === 2 ? '#5FA85A' : '#4E9A4F', s = t === 1 ? .7 : t === 2 ? .9 : 1;
      var out = R(-7 * s, -40 * s, 14 * s, 40 * s, '#9B6A3F', 3) + C(0, -62 * s, 28 * s, g) + C(-22 * s, -46 * s, 18 * s, g) + C(22 * s, -46 * s, 18 * s, g) + C(-8 * s, -72 * s, 8 * s, '#fff').replace('fill="#fff"', 'fill="#fff" fill-opacity=".25" stroke="none"');
      if (t === 3) out += C(-14, -58, 4, '#E8564F') + C(12, -70, 4, '#E8564F') + C(20, -48, 4, '#E8564F') + C(-24, -44, 4, '#E8564F');
      return out;
    },
    tree2: function (t) {
      var g = t === 3 ? '#F5A9C0' : t === 2 ? '#5FA85A' : '#8CC76E';
      return R(-4, -26, 8, 26, '#9B6A3F', 2) + C(0, -38, t === 1 ? 12 : 17, g) + (t > 1 ? C(-12, -30, 11, g) + C(12, -30, 11, g) : '') + (t === 3 ? C(-6, -42, 3, '#fff') + C(8, -34, 3, '#fff') + C(-14, -28, 3, '#fff') : '');
    },
    sunflower: function (t) {
      function one(x, h) { var s = '<path d="M' + x + ' 0V' + (-h) + '" stroke-width="3" fill="none"/>' + E(x - 7, -h * .4, 7, 3.5, '#6DB35F'); for (var i = 0; i < 10; i++) { var a = i * 36 * Math.PI / 180; s += E(x + Math.cos(a) * 11, -h + Math.sin(a) * 11, 6, 3.5, '#FFD84D').replace('/>', ' transform="rotate(' + (i * 36) + ' ' + (x + Math.cos(a) * 11) + ' ' + (-h + Math.sin(a) * 11) + ')"/>'); } return s + C(x, -h, 8, '#8A5A2B'); }
      return t === 1 ? one(0, 44) : t === 2 ? one(-12, 40) + one(12, 52) : one(-18, 38) + one(0, 56) + one(18, 44);
    },
    flowerbed: function (t) {
      var cs = ['#F59BB5', '#fff', '#FF9F43', '#B28DFF', '#FFD84D'], n = t === 1 ? 3 : t === 2 ? 6 : 9, s = E(0, -6, 38, 12, '#8A5A2B');
      if (t === 3) s = R(-42, -12, 84, 12, '#C98B4F', 3) + s;
      for (var i = 0; i < n; i++) s += flower(-30 + (i % 5) * 15 + (i > 4 ? 7 : 0), -14 - (i > 4 ? 0 : 6) - (i % 2) * 5, cs[i % 5]);
      return s;
    },
    doghouse: function (t) {
      var roof = t === 1 ? '#C9684A' : t === 2 ? '#4C8CC9' : '#E4577A', w = t === 3 ? 1.2 : 1;
      var s = '<g transform="scale(' + w + ')">' + R(-24, -30, 48, 30, '#E7B97A', 2) + P('-30,-28 0,-56 30,-28', roof) + '<path d="M-14 0V-14Q0 -26 14 -14V0Z" fill="#5a3a22"/>';
      if (t >= 2) s += E(34, -4, 9, 4, '#E8564F') + E(34, -7, 7, 2.5, '#C79A6B');
      if (t === 3) s += '<path d="M0 -56V-70" stroke-width="2"/>' + P('0,-70 14,-65 0,-60', '#FFD84D');
      return s + '</g>';
    },
    mailbox: function (t) {
      var c = t === 1 ? '#8A5A2B' : t === 2 ? '#E8564F' : '#4C8CC9';
      var s = R(-3, -34, 6, 34, '#9B6A3F') + R(-16, -54, 32, 22, c, 5) + '<path d="M-6 -44H6" stroke-width="2"/>';
      if (t >= 2) s += R(15, -62, 3, 18, '#FFD84D') + R(15, -62, 12, 7, '#E8564F');
      if (t === 3) s += flower(-12, -2, '#F59BB5', 4) + flower(12, -2, '#fff', 4);
      return s;
    },
    path: function (t) {
      var pts = [[0, -8], [-14, -38], [10, -68], [-12, -98], [8, -128], [-8, -156]], s = '';
      var n = t === 1 ? 4 : 6;
      for (var i = 0; i < n; i++) {
        var p = pts[i];
        s += t === 3 ? R(p[0] - 17, p[1] - 11, 34, 20, i % 2 ? '#D98A5B' : '#E6A173', 4) : E(p[0], p[1], t === 2 ? 17 : 14, 8, t === 2 ? '#CFCABD' : '#BDB8AA');
      }
      return s;
    },
    bench: function (t) {
      var w = t === 3 ? '#B97A3F' : '#C98B4F', s = R(-30, -22, 60, 8, w, 2) + R(-26, -14, 6, 14, '#8A5A2B') + R(20, -14, 6, 14, '#8A5A2B');
      if (t >= 2) s += R(-30, -40, 60, 14, w, 2) + '<path d="M-30 -33H30" stroke-width="1.6"/>';
      if (t === 3) s += R(-20, -30, 22, 9, '#E4577A', 4) + E(36, -8, 7, 8, '#C9684A') + C(36, -22, 7, '#5FA85A');
      return s;
    },
    lamp: function (t) {
      var s = R(-3, -64, 6, 64, '#4a4a4a');
      if (t === 1) return s + P('-12,-64 12,-64 7,-80 -7,-80', '#FFE08A');
      if (t === 2) return s + '<path d="M0 -62H-20M0 -62H20" stroke-width="3"/>' + P('-27,-62 -13,-62 -16,-74 -24,-74', '#FFE08A') + P('13,-62 27,-62 24,-74 16,-74', '#FFE08A');
      return s + C(0, -72, 20, '#FFF2B8').replace('/>', ' fill-opacity=".55" stroke="none"/>') + R(-9, -84, 18, 22, '#FFD84D', 5) + P('-12,-84 12,-84 0,-94', '#4a4a4a');
    },
    table: function (t) {
      var s = '';
      if (t >= 2) s += R(-2, -72, 4, 48, '#8A5A2B') + '<path d="M-36 -72Q0 -98 36 -72Z" fill="' + (t === 3 ? '#E4577A' : '#4C8CC9') + '"/>';
      s += R(-26, -26, 52, 7, '#C98B4F', 3) + R(-20, -19, 5, 19, '#8A5A2B') + R(15, -19, 5, 19, '#8A5A2B') + E(-36, -8, 8, 4, '#B97A3F') + E(36, -8, 8, 4, '#B97A3F');
      if (t === 3) s += R(-18, -34, 9, 8, '#fff', 2) + R(2, -34, 9, 8, '#fff', 2) + C(20, -32, 5, '#E8564F');
      return s;
    },
    swing: function (t) {
      var c = t === 1 ? '#9B6A3F' : t === 2 ? '#4C8CC9' : '#E4577A';
      var s = '<path d="M-34 0L-20 -70M34 0L20 -70" stroke-width="5" fill="none"/>' + '<path d="M-22 -70H22" stroke-width="5" fill="none"/>';
      var seat = function (x) { return '<path d="M' + (x - 8) + ' -70V-26M' + (x + 8) + ' -70V-26" stroke-width="1.8" fill="none"/>' + R(x - 12, -26, 24, 6, '#C98B4F', 2); };
      return '<g stroke="' + c + '"></g>' + s + (t === 3 ? seat(-9) + seat(10) : seat(0)) + (t >= 2 ? C(-20, -74, 4, '#FFD84D') + C(20, -74, 4, '#FFD84D') : '');
    },
    pond: function (t) {
      var s = E(0, -10, t === 1 ? 24 : 44, t === 1 ? 10 : 18, '#8FD0EE') + E(-8, -14, t === 1 ? 10 : 18, 4, '#fff').replace('fill="#fff"', 'fill="#fff" fill-opacity=".5" stroke="none"');
      if (t >= 2) s += E(-16, -8, 9, 4, '#6DB35F') + E(14, -14, 8, 3.5, '#6DB35F') + flower(14, -17, '#F59BB5', 3);
      if (t === 3) s += R(-3, -42, 6, 30, '#BDB8AA', 2) + E(0, -42, 12, 4, '#BDB8AA') + '<path d="M0 -46Q-10 -56 -14 -46M0 -46Q10 -56 14 -46" stroke="#5aaee0" stroke-width="2.5" fill="none"/>' + E(26, -6, 6, 3, '#FF9F43');
      return s;
    },
    veg: function (t) {
      var s = R(-38, -14, 76, 14, '#8A5A2B', 3);
      for (var i = 0; i < (t === 1 ? 3 : 5); i++) { var x = -28 + i * (t === 1 ? 28 : 14); s += t === 1 ? '<path d="M' + x + ' -14Q' + (x - 6) + ' -26 ' + (x - 10) + ' -22M' + x + ' -14Q' + (x + 6) + ' -26 ' + (x + 10) + ' -22" stroke="#4E9A4F" fill="none" stroke-width="3"/>' : (i % 2 ? C(x, -20, 8, '#8FD36E') : P((x - 5) + ',-14 ' + (x + 5) + ',-14 ' + x + ',-30', '#FF9F43') + '<path d="M' + x + ' -28L' + (x - 4) + ' -36M' + x + ' -28L' + (x + 4) + ' -36" stroke="#4E9A4F" stroke-width="2.5"/>'); }
      if (t === 3) s += R(-42, -34, 4, 34, '#C98B4F') + R(38, -34, 4, 34, '#C98B4F') + R(48, -52, 3, 52, '#9B6A3F') + '<path d="M40 -42H60" stroke-width="3"/>' + C(49, -58, 7, '#F2D08A') + P('40,-62 58,-62 49,-74', '#C9684A');
      return s;
    },
    bbq: function (t) {
      var s = '<path d="M-22 -26L-14 0M22 -26L14 0" stroke-width="3" fill="none"/>' + '<path d="M-26 -26H26Q22 -6 0 -4Q-22 -6 -26 -26Z" fill="#555"/>' + R(-24, -32, 48, 6, '#888', 2);
      if (t >= 2) s += '<path d="M-8 -38Q-14 -50 -6 -60M6 -38Q0 -50 8 -62" stroke="#BBB" stroke-width="3" fill="none"/>';
      if (t === 3) s += R(-34, -76, 3, 44, '#9B6A3F') + R(31, -76, 3, 44, '#9B6A3F') + P('-40,-76 40,-76 32,-88 -32,-88', '#E8564F');
      return s;
    },
    shed: function (t) {
      var w = t === 1 ? 44 : 56, wall = t === 3 ? '#D98A5B' : '#C98B4F', roof = t === 3 ? '#C9684A' : '#7A5A3A';
      var s = R(-w, -50, w * 2, 50, wall, 2) + P((-w - 6) + ',-48 0,-82 ' + (w + 6) + ',-48', roof) + R(-10, -34, 20, 34, '#7A4A22', 2);
      if (t >= 2) s += R(-w + 6, -40, 14, 14, '#BFE5F5', 2) + R(w - 20, -40, 14, 14, '#BFE5F5', 2);
      if (t === 3) s += '<path d="M' + (w + 10) + ' 0V-40" stroke-width="3"/>' + R(w + 4, -42, 12, 5, '#888') + flower(-w + 6, -4, '#fff', 4);
      return s;
    },
    greenhouse: function (t) {
      var w = t === 1 ? 40 : 54, s = R(-w, -44, w * 2, 44, '#CFEFF8', 3).replace('/>', ' fill-opacity=".7"/>') + '<path d="M' + (-w) + ' -44Q0 -' + (t === 3 ? 96 : 74) + ' ' + w + ' -44Z" fill="#CFEFF8" fill-opacity=".7"/>';
      s += '<path d="M0 -44V0M' + (-w / 2) + ' -44V0M' + (w / 2) + ' -44V0" stroke-width="1.8"/>';
      if (t >= 2) s += E(-w / 2 + 4, -8, 10, 8, '#6DB35F') + E(w / 2 - 4, -8, 10, 8, '#6DB35F') + flower(0, -12, '#F59BB5', 4) + C(-w / 2, -16, 4, '#E8564F');
      if (t === 3) s += R(-5, -60, 10, 8, '#8FD0EE') + flower(-w + 8, -4, '#FFD84D', 4) + flower(w - 8, -4, '#B28DFF', 4);
      return s;
    },
    birdbath: function (t) {
      var s = R(-4, -26, 8, 26, '#BDB8AA') + E(0, -28, 18, 6, '#BDB8AA') + E(0, -29, 14, 3.5, '#8FD0EE');
      if (t >= 2) s += E(4, -36, 7, 6, '#4C8CC9') + P('10,-36 18,-34 10,-32', '#FF9F43') + C(6, -38, 1.2, K);
      if (t === 3) s += flower(-16, -32, '#F59BB5', 4) + flower(16, -4, '#fff', 4) + E(-16, -2, 8, 3, '#6DB35F');
      return s;
    },
    pot: function (t) {
      function one(x, h, c, f) { return P((x - 9) + ',' + (-16) + ' ' + (x + 9) + ',-16 ' + (x + 6) + ',0 ' + (x - 6) + ',0', c) + '<path d="M' + x + ' -16V' + (-16 - h) + '" stroke="#4E9A4F" stroke-width="3" fill="none"/>' + flower(x, -16 - h, f, t === 3 ? 7 : 5); }
      return t === 1 ? one(0, 14, '#C9684A', '#F59BB5') : one(-22, 14, '#C9684A', '#F59BB5') + one(0, 20, '#4C8CC9', '#FFD84D') + one(22, 14, '#E4577A', '#fff');
    },
    gate: function (t) {
      var w = t === 1 ? '#C98B4F' : '#fff';
      var s = R(-34, -50, 8, 50, w, 2) + R(26, -50, 8, 50, w, 2);
      s += t === 1 ? R(-26, -40, 52, 6, w, 1) + R(-26, -20, 52, 6, w, 1) : '<path d="M-30 -50Q0 -82 30 -50" stroke-width="5" fill="none" stroke="' + K + '"/><path d="M-30 -50Q0 -82 30 -50" stroke-width="2.5" fill="none" stroke="#fff"/>';
      if (t === 3) s += flower(-26, -62, '#E4577A', 5) + flower(0, -72, '#E4577A', 5) + flower(26, -62, '#E4577A', 5) + C(-14, -68, 3, '#5FA85A') + C(14, -68, 3, '#5FA85A');
      return s;
    }
  };

  /* ----- 마당 자리: x,y = 그림 위치(발 밑), w,h = 누르는 영역 크기, s = 크기 ----- */
  var YARD = [
    { id: 'tree1', name: '큰나무', top: 90, x: 340, y: 262, w: 90, h: 120, s: 1, t: ['작은 나무', '푸른 나무', '열매 나무'] },
    { id: 'tree2', name: '작은나무', top: 60, x: 52, y: 262, w: 56, h: 74, s: 1, t: ['어린 나무', '둥근 나무', '벚꽃 나무'] },
    { id: 'flowerbed', name: '꽃밭', top: 60, x: 292, y: 312, w: 96, h: 50, s: 1, t: ['작은 꽃밭', '알록달록 꽃밭', '나무틀 꽃밭'] },
    { id: 'mailbox', name: '우체통', top: 40, x: 366, y: 340, w: 44, h: 70, s: .9, t: ['나무 우체통', '빨간 우체통', '파란 꽃 우체통'] },
    { id: 'doghouse', name: '강아지집', top: 90, x: 52, y: 352, w: 80, h: 76, s: 1, t: ['작은 집', '파란 지붕 집', '큰 하트 집'] },
    { id: 'path', name: '징검돌길', top: 45, x: 200, y: 396, w: 70, h: 160, s: 1, t: ['돌길', '둥근 돌길', '벽돌길'] },
    { id: 'bench', name: '벤치', top: 70, x: 124, y: 408, w: 70, h: 56, s: 1, t: ['나무 벤치', '등받이 벤치', '쿠션 벤치'] },
    { id: 'lamp', name: '가로등', top: 55, x: 268, y: 398, w: 50, h: 100, s: 1, t: ['작은 등', '두 갈래 등', '랜턴 가로등'] },
    { id: 'table', name: '야외 테이블', top: 100, x: 320, y: 440, w: 80, h: 90, s: 1, t: ['나무 테이블', '파라솔 테이블', '파티 테이블'] },
    { id: 'swing', name: '그네', top: 120, x: 60, y: 466, w: 84, h: 96, s: 1, t: ['나무 그네', '파란 그네', '쌍둥이 그네'] },
    { id: 'pond', name: '연못', top: 150, x: 150, y: 470, w: 100, h: 50, s: 1, t: ['작은 웅덩이', '수련 연못', '분수 연못'] },
    { id: 'veg', name: '텃밭', top: 70, x: 232, y: 486, w: 92, h: 60, s: .85, t: ['새싹 텃밭', '채소 텃밭', '허수아비 텃밭'] },
    { id: 'gate', name: '대문', top: 70, x: 200, y: 556, w: 78, h: 80, s: 1, t: ['나무 대문', '흰 아치 대문', '장미 아치 대문'] }
  ];
  var FENCE_T = ['나무 말뚝', '흰 울타리', '꽃 울타리'];
  var FENCE_N = 40;

  /* ----- 가격표 만들기 (서버 시트의 '가격표' 탭과 같은 값) ----- */
  var PRICES = [];
  YARD.forEach(function (sl) {
    var p = tiers(sl.top);
    for (var i = 0; i < 3; i++) PRICES.push({ code: 'yard.' + sl.id + '.' + (i + 1), category: '마당', name: sl.name + ' · ' + sl.t[i], base: p[i] });
  });
  for (var n = 1; n <= FENCE_N; n++) {
    var nn = (n < 10 ? '0' : '') + n, fp = [1, 3, 5];
    for (var i = 0; i < 3; i++) PRICES.push({ code: 'fence.' + nn + '.' + (i + 1), category: '울타리', name: '울타리 ' + n + '번 · ' + FENCE_T[i], base: fp[i] });
  }

  /* ----- 구역 ----- (ready=false: 아직 못 만든 구역, budget = 최고가 합계 예산) */
  var PLACES = [
    { id: 'yard', name: '마당', cats: ['마당', '울타리'], budget: 1220, ready: true },
    { id: 'living', name: '거실', budget: 620 }, { id: 'kitchen', name: '부엌', budget: 535 }, { id: 'room', name: '방', budget: 510 },
    { id: 'bath', name: '욕실', budget: 325 }, { id: 'study', name: '서재', budget: 275 }, { id: 'entrance', name: '현관', budget: 120 },
    { id: 'veranda', name: '베란다', budget: 180 }, { id: 'attic', name: '다락방', budget: 180 }, { id: 'rooftop', name: '옥상정원', budget: 155 },
    { id: 'walls', name: '벽지·바닥', budget: 80 }, { id: 'pets', name: '방별 펫', budget: 450 }
  ];

  /* ----- 마당 그림 전체 ----- */
  function g(x, y, s, inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" ' + S + '>' + inner + '</g>'; }
  function fencePiece(x, y, s, t) {
    var f = t === 1 ? '#C98B4F' : '#fff', top = t === 1 ? P('-6,0 -6,-34 0,-40 6,-34 6,0', f) : P('-6,0 -6,-34 0,-42 6,-34 6,0', f);
    return g(x, y, s, top + (t === 3 ? flower(0, -20, '#F59BB5', 3.5) : ''));
  }
  /* ----- 마당 배치 (겹치지 않게 자동으로 자리 잡기) -----
     EXT = 각 물건 그림이 차지하는 최대 범위 [왼쪽, 오른쪽, 위, 아래] (크기 1배 기준) */
  var EXT = { tree1: [-40, 40, -90, 0], tree2: [-23, 23, -55, 0], sunflower: [-35, 35, -73, 0], flowerbed: [-42, 42, -34, 6], mailbox: [-18, 27, -62, 5], doghouse: [-36, 52, -84, 0], path: [-31, 27, -167, 1], bench: [-30, 43, -40, 0], lamp: [-27, 27, -94, 0], table: [-44, 44, -85, 0], swing: [-34, 34, -78, 0], pond: [-44, 44, -51, 8], veg: [-42, 60, -74, 0], bbq: [-40, 40, -88, 0], shed: [-62, 72, -82, 3], greenhouse: [-54, 54, -70, 3], birdbath: [-24, 24, -42, 3], pot: [-33, 34, -48, 0], gate: [-34, 35, -81, 0] };
  var SC = { tree1: 1.1, tree2: 1.1, flowerbed: 1.2, mailbox: 1.15, doghouse: 1.2, path: .85, bench: 1.2, lamp: 1.15, table: 1.15, swing: 1.15, pond: 1.2, veg: 1.2, gate: 1 };   // 크기를 따로 줄이는 물건
  function slotById(id) { return YARD.filter(function (x) { return x.id === id; })[0]; }
  function box(id) {        // 실제 차지 범위 (빈 자리 안내 타원 최소폭 60 포함)
    var e = EXT[id], s = SC[id] || slotById(id).s;
    var l = Math.min(e[0] * s, -30), r = Math.max(e[1] * s, 30);
    return { l: l, r: r, w: r - l, up: -e[2] * s + 4, dn: e[3] * s, s: s };
  }
  function packZone(z, ids, out) {      // 줄을 만들어 위에서 아래로 채우기 (가운데 정렬)
    var rows = [], cur = null, i;
    ids.forEach(function (id) {
      var b = box(id);
      if (!cur || cur.w + z.gap + b.w > z.x1 - z.x0) { cur = { w: -z.gap, items: [] }; rows.push(cur); }
      cur.items.push(id); cur.w += z.gap + b.w;
    });
    var y = z.y0;
    rows.forEach(function (row) {
      var up = 0, dn = 0, bb;
      row.items.forEach(function (id) { bb = box(id); up = Math.max(up, bb.up); dn = Math.max(dn, bb.dn); });
      var feet = y + up, x = z.x0 + ((z.x1 - z.x0) - row.w) / 2;
      row.items.forEach(function (id) { bb = box(id); out[id] = { x: Math.round(x - bb.l), y: Math.round(feet), s: bb.s }; x += bb.w + z.gap; });
      y = feet + dn + z.rowgap;
    });
    return y - z.rowgap;
  }
  function placeLayout(lay) {
    var P = {}, bottom = 0;
    (lay.fixed || []).forEach(function (f) { P[f[0]] = { x: f[1], y: f[2], s: box(f[0]).s }; });
    lay.zones.forEach(function (z) { bottom = Math.max(bottom, packZone(z, z.ids, P)); });
    return { pos: P, bottom: bottom };
  }
  /* 배치 제안 3가지 (A: 사진 같은 큰 집, B: 세 면 울타리, C: 사방 울타리) */
  var LAYOUTS = {
    A: { name: '큰 집 + 가운데 길', fence: 'fb', house: { top: 40, s: 1.25 }, gap: 8,
      fixed: [['tree1', 350, 308], ['tree2', 48, 308], ['path', 200, 470]],
      zones: [{ x0: 12, x1: 170, y0: 330, gap: 10, rowgap: 26, ids: ['doghouse', 'bench', 'swing', 'veg'] },
              { x0: 230, x1: 388, y0: 330, gap: 10, rowgap: 26, ids: ['table', 'flowerbed', 'pond', 'lamp', 'mailbox'] }] }
  };
  var CUR = 'A';
  try { var qm = /[?&]layout=([A])/.exec(location.search); if (qm) CUR = qm[1]; } catch (e) { }

  function fenceSpots(lay, H, gy) {   // 울타리 40칸 위치 [{n,x,y,s}]  (gy = 집 바닥 높이)
    var out = [], n = 0, i, x, y, k;
    function add(x, y, s) { out.push({ n: ++n, x: x, y: y, s: s }); }
    if (lay.fence === 'fb') {                // 앞 20 + 뒤 20
      for (i = 0; i < 20; i++) add(12 + i * 19.5, H - 12, 1);
      for (i = 0; i < 20; i++) add(12 + i * 19.5, gy + 4, .7);
    } else if (lay.fence === 'u') {          // 앞 16 + 왼쪽 12 + 오른쪽 12
      for (i = 0; i < 16; i++) add(14 + i * (372 / 15), H - 12, 1);
      for (k = 0; k < 2; k++) for (i = 0; i < 12; i++) { y = gy + 40 + i * ((H - 12 - gy - 40) / 12) + 22; add(k ? 388 : 12, y, .62 + .38 * i / 11); }
    } else {                                 // 앞 12 + 뒤 12 + 양옆 8씩
      for (i = 0; i < 12; i++) add(14 + i * (372 / 11), H - 12, 1);
      for (i = 0; i < 12; i++) add(14 + i * (372 / 11), gy + 4, .7);
      for (k = 0; k < 2; k++) for (i = 0; i < 8; i++) { y = gy + 30 + i * ((H - 12 - gy - 30) / 8) + 24; add(k ? 388 : 12, y, .65 + .35 * i / 7); }
    }
    return out;
  }
  // owned: { 슬롯 : 등급 }  예) {'yard.tree1': 2, 'fence.03': 1}
  function yardSvg(owned, opt) {
    opt = opt || {};
    var lay = LAYOUTS[opt.layout || CUR], pl = placeLayout(lay), POS = pl.pos;
    var H = Math.round(pl.bottom + 120), hs = lay.house.s, hg = lay.house.top + 192 * hs;   // hg = 집 바닥 높이
    var s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg" ' + S + ' fill="none" style="display:block;width:100%;height:auto">';
    var gtop = Math.round(hg - 60);
    s += R(0, 0, 400, H, '#CDE7F5') + '<ellipse cx="80" cy="' + (lay.house.top - 6) + '" rx="44" ry="14" fill="#fff"/><ellipse cx="320" cy="' + (lay.house.top + 14) + '" rx="54" ry="15" fill="#fff"/><circle cx="356" cy="30" r="20" fill="#FFD84D"/>';
    s += '<path d="M0 ' + (gtop + 20) + 'Q100 ' + (gtop - 20) + ' 200 ' + (gtop + 6) + 'T400 ' + (gtop - 2) + 'V' + H + 'H0Z" fill="#BCDD8D"/><path d="M0 ' + (hg - 4) + 'H400V' + H + 'H0Z" fill="#A9D679"/>';
    var fs = fenceSpots(lay, H, hg), back = fs.filter(function (f) { return f.y < hg + 20 && f.s < 1; }), rest = fs.filter(function (f) { return back.indexOf(f) < 0; });
    function drawFence(f) { var nn = f.n < 10 ? '0' + f.n : '' + f.n, tt = owned['fence.' + nn] || 0; return slotHit('fence.' + nn, f.x, f.y, 16 * f.s + 4, 44 * f.s) + (tt ? fencePiece(f.x, f.y, f.s, tt) : emptyFence(f.x, f.y, f.s)); }
    back.forEach(function (f) { s += drawFence(f); });
    // 집 (크게, 앞쪽)
    s += '<g transform="translate(200,' + hg + ') scale(' + hs + ') translate(-200,-240)">' +
      R(130, 112, 140, 122, '#FAF0D2', 2) + P('112,116 200,48 288,116', '#C9684A') + R(236, 56, 22, 36, '#9B6A3F', 2) + R(184, 168, 32, 66, '#9B6A3F', 3) + C(209, 202, 2.4, K) + R(146, 134, 30, 30, '#BFE5F5', 2) + R(224, 134, 30, 30, '#BFE5F5', 2) + R(130, 232, 140, 8, '#D9CDAA', 1) + '</g>';
    // 옆 울타리·앞 울타리는 물건보다 뒤/앞 순서로
    var sides = rest.filter(function (f) { return f.s < 1 && f.x !== undefined && (f.x < 20 || f.x > 380); });
    sides.forEach(function (f) { s += drawFence(f); });
    var order = YARD.filter(function (x) { return x.id !== 'gate'; }).sort(function (a, b) { return POS[a.id].y - POS[b.id].y; });
    order.forEach(function (sl) {
      var p = POS[sl.id], b = box(sl.id), tier = owned['yard.' + sl.id] || 0;
      s += '<g data-slot="yard.' + sl.id + '" style="cursor:pointer">';
      s += '<rect x="' + (p.x + b.l) + '" y="' + (p.y - b.up) + '" width="' + b.w + '" height="' + (b.up + b.dn) + '" fill="#fff" fill-opacity="0" stroke="none"/>';
      if (tier) s += g(p.x, p.y, p.s, ART[sl.id](tier));
      else s += '<g opacity=".95"><ellipse cx="' + p.x + '" cy="' + (p.y - 6) + '" rx="30" ry="12" fill="#fff" fill-opacity=".45" stroke-dasharray="6 5" stroke-width="2.2"/><text x="' + p.x + '" y="' + (p.y - 2) + '" font-size="11" text-anchor="middle" fill="' + K + '" stroke="none">' + sl.name + '</text></g>';
      s += '</g>';
    });
    rest.filter(function (f) { return sides.indexOf(f) < 0; }).forEach(function (f) { s += drawFence(f); });
    // 대문 (앞 울타리 가운데)
    var gt = owned['yard.gate'] || 0, gy = H - 12;
    s += '<g data-slot="yard.gate" style="cursor:pointer"><rect x="166" y="' + (gy - 85) + '" width="70" height="89" fill="#fff" fill-opacity="0" stroke="none"/>';
    s += gt ? g(200, gy, 1, ART.gate(gt)) : '<g><ellipse cx="200" cy="' + (gy - 8) + '" rx="30" ry="12" fill="#fff" fill-opacity=".6" stroke-dasharray="6 5" stroke-width="2.2"/><text x="200" y="' + (gy - 4) + '" font-size="11" text-anchor="middle" fill="' + K + '" stroke="none">대문</text></g>';
    s += '</g></svg>';
    return s;
  }
  function slotHit(slot, x, y, w, h) { return '<g data-slot="' + slot + '" style="cursor:pointer"><rect x="' + (x - w / 2) + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" fill="#fff" fill-opacity="0" stroke="none"/></g>'; }
  function emptyFence(x, y, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" stroke="' + K + '" stroke-width="1.6" stroke-dasharray="4 3" fill="#fff" fill-opacity=".35"><path d="M-6 0V-34L0 -42L6 -34V0Z"/></g>'; }

  function slotInfo(slot) {   // 'yard.tree1' 또는 'fence.07' → 이름, 등급 이름
    var p = slot.split('.');
    if (p[0] === 'fence') return { name: '울타리 ' + parseInt(p[1], 10) + '번 칸', tiers: FENCE_T.slice(), place: '마당' };
    for (var i = 0; i < YARD.length; i++) if (YARD[i].id === p[1]) return { name: YARD[i].name, tiers: YARD[i].t.slice(), place: '마당' };
    return null;
  }
  function preview(slot, t) {   // 등급 미리보기 그림 (작은 그림)
    var p = slot.split('.'), body, sc = 1;
    if (p[0] === 'fence') return '<svg viewBox="-20 -52 40 60" ' + S + ' fill="none" width="56" height="84">' + (function () { var f = t === 1 ? '#C98B4F' : '#fff'; return P('-6,0 -6,-34 0,-42 6,-34 6,0', f) + (t === 3 ? flower(0, -20, '#F59BB5', 3.5) : ''); })() + '</svg>';
    var sl = YARD.filter(function (x) { return x.id === p[1]; })[0];
    return '<svg viewBox="-62 -130 124 150" ' + S + ' fill="none" width="96" height="116">' + ART[sl.id](t) + '</svg>';
  }
  return { PRICES: PRICES, PLACES: PLACES, YARD: YARD, yardSvg: yardSvg, slotInfo: slotInfo, preview: preview, tiers: tiers };
})();
window.WJ_PRICES = CAT.PRICES;
