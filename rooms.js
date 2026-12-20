/* 우리집꾸미기: 집 안 구역(거실·부엌·안방·욕실·서재·현관·베란다·다락방·옥상정원) + 벽지·바닥 + 방별 펫
 * 모두 코드로 그린 그림. 코드 모양: '구역.자리.등급'  예) living.sofa.3, walls.living_wall.2, pets.kitchen.1
 * 등급 가격 = 최고가의 20% / 50% / 100% (CAT.tiers 와 같은 규칙) */
(function () {
  var K = '#4a3426';
  var S = 'stroke="' + K + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  function R(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"/>'; }
  function C(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>'; }
  function E(x, y, rx, ry, f) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"/>'; }
  function P(pts, f) { return '<polygon points="' + pts + '" fill="' + f + '"/>'; }
  function L(x1, y1, x2, y2, w) { return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" fill="none" stroke-width="' + (w || 2) + '"/>'; }
  function flower(x, y, c, r) {
    r = r || 5; var s = '';
    for (var i = 0; i < 5; i++) { var a = i * 72 * Math.PI / 180; s += C(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .75, c); }
    return '<g stroke-width="1.6">' + s + C(x, y, r * .6, '#FFD84D') + '</g>';
  }
  function heart(x, y, s, f) { return '<path transform="translate(' + x + ',' + y + ') scale(' + s + ')" d="M0 6C-10 -2 -8 -10 -3 -9C-1 -9 0 -7 0 -6C0 -7 1 -9 3 -9C8 -10 10 -2 0 6Z" fill="' + f + '" stroke-width="1.6"/>'; }
  function g(x, y, s, inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" ' + S + '>' + inner + '</g>'; }
  function pk(t, a, b, c) { return t === 1 ? a : t === 2 ? b : c; }
  var WOOD = '#C98B4F', WOOD2 = '#E0B07A';

  /* ---------- 물건 그림: 발 밑 가운데가 (0,0), t = 등급(1~3) ---------- */
  var A = {
    sofa: function (t) {
      var c = pk(t, '#B9C3CF', '#8FD0C6', '#F4A7B9'), o = R(-62, -78, 124, 48, c, 12) + R(-62, -36, 124, 36, c, 10) + R(-74, -54, 22, 54, c, 9) + R(52, -54, 22, 54, c, 9);
      if (t >= 2) o += R(-46, -62, 28, 26, '#fff', 7) + R(18, -62, 28, 26, pk(t, '#fff', '#FFE79A', '#FFE79A'), 7);
      if (t === 3) o += heart(32, -49, 1.1, '#E85D75') + flower(-32, -49, '#F59BB5', 5);
      return o;
    },
    tv: function (t) {
      var o = R(-54, -26, 108, 26, WOOD, 4) + R(-44, -26, 6, 26, '#9B6A3F') + R(38, -26, 6, 26, '#9B6A3F');
      if (t === 1) return o + R(-32, -70, 64, 44, '#333', 5) + R(-27, -65, 54, 34, '#9FD3E6', 2);
      if (t === 2) return o + R(-42, -82, 84, 56, '#333', 5) + R(-37, -77, 74, 46, '#7EC8E3', 2) + C(-14, -62, 8, '#FFD84D') + P('-30,-36 -6,-52 20,-36', '#6DBB6A');
      return o + R(-62, -62, 10, 36, '#7a5a40', 3) + R(52, -62, 10, 36, '#7a5a40', 3) + R(-46, -90, 92, 64, '#333', 5) + R(-41, -85, 82, 54, '#FFB6C8', 2) + R(-41, -64, 82, 33, '#7EC8E3', 2) + heart(0, -66, 1.8, '#fff');
    },
    rug: function (t) {
      var o = E(0, -8, 80, 16, pk(t, '#E9C9A0', '#F2A2B5', '#A7D9F2'));
      o += '<ellipse cx="0" cy="-8" rx="58" ry="10" fill="none" stroke-width="1.5"/>';
      if (t === 3) o += '<ellipse cx="0" cy="-8" rx="34" ry="5" fill="none" stroke-width="1.5"/>' + flower(0, -8, '#fff', 3);
      return o;
    },
    bookshelf: function (t) {
      var o = R(-30, -112, 60, 112, WOOD, 3) + R(-26, -108, 52, 34, '#EBD2A8') + R(-26, -70, 52, 34, '#EBD2A8') + R(-26, -32, 52, 28, '#EBD2A8');
      var bc = ['#D9534F', '#4F9DDE', '#6DBB6A', '#F2B84B', '#B39DDB'], i;
      var n = pk(t, 3, 5, 5);
      for (i = 0; i < n; i++) o += R(-22 + i * 9, -102, 7, 26, bc[i % 5], 1);
      if (t >= 2) for (i = 0; i < 5; i++) o += R(-22 + i * 9, -64, 7, 26, bc[(i + 2) % 5], 1);
      if (t === 3) o += R(-22, -28, 14, 20, '#fff', 2) + flower(-15, -33, '#F59BB5', 4) + C(14, -18, 9, '#6DBB6A');
      return o;
    },
    floorlamp: function (t) {
      var sh = pk(t, '#F6E3A1', '#F6B7C8', '#FFD84D'), o = '';
      if (t === 3) o += '<circle cx="0" cy="-108" r="30" fill="#FFF3B0" fill-opacity=".55" stroke="none"/>';
      return o + R(-2, -96, 4, 96, '#6b5a4a') + E(0, -2, 15, 5, '#6b5a4a') + P('-18,-96 18,-96 11,-126 -11,-126', sh);
    },
    plant: function (t) {
      var o = P('-12,-24 12,-24 9,0 -9,0', '#C9684A');
      if (t === 1) return o + E(0, -36, 10, 14, '#6DBB6A');
      if (t === 2) return o + E(-9, -34, 8, 14, '#6DBB6A') + E(9, -34, 8, 14, '#5AAE5A') + E(0, -42, 9, 18, '#6DBB6A');
      return o + E(-12, -36, 9, 16, '#6DBB6A') + E(12, -36, 9, 16, '#5AAE5A') + E(0, -48, 10, 22, '#6DBB6A') + flower(0, -66, '#F59BB5', 5);
    },
    coffeetable: function (t) {
      var o = R(-34, -30, 68, 9, pk(t, WOOD, WOOD2, '#fff'), 3) + R(-28, -21, 6, 21, '#9B6A3F') + R(22, -21, 6, 21, '#9B6A3F');
      if (t >= 2) o += R(-14, -42, 11, 12, '#fff', 3);
      if (t === 3) o += R(12, -48, 11, 18, '#8FD0C6', 3) + flower(17, -54, '#F59BB5', 4);
      return o;
    },
    wallart: function (t) {
      var o = R(-26, -34, 52, 38, pk(t, WOOD, '#F4E1B5', '#FFD84D'), 3) + R(-20, -28, 40, 26, '#CDE7F5');
      if (t === 1) o += P('-20,-2 -8,-18 2,-8 8,-14 20,-2', '#6DBB6A');
      else o += C(8, -20, 5, '#FFD84D') + P('-20,-2 -6,-20 6,-2', '#6DBB6A');
      if (t === 3) o += C(46, -16, 14, '#fff') + L(46, -16, 46, -25, 2) + L(46, -16, 54, -16, 2);
      return o;
    },
    curtain: function (t) {
      var c = pk(t, '#F4E1B5', '#F4A7B9', '#B39DDB'), o = R(-46, -108, 92, 6, '#8a5a30', 3) + R(-40, -102, 22, 100, c, 4) + R(18, -102, 22, 100, c, 4);
      if (t >= 2) o += L(-29, -80, -29, -4, 1.5) + L(29, -80, 29, -4, 1.5);
      if (t === 3) o += R(-42, -118, 84, 16, c, 7) + heart(0, -110, 1, '#E85D75');
      return o;
    },
    /* 부엌 */
    fridge: function (t) {
      var c = pk(t, '#E8EEF2', '#BFE3F0', '#F4B6C2');
      var o = R(-32, -112, 64, 112, c, 7) + R(-32, -74, 64, 2, K) + R(20, -102, 5, 22, '#999', 2) + R(20, -64, 5, 28, '#999', 2);
      if (t === 3) o += heart(-12, -96, .9, '#E85D75') + R(-20, -60, 14, 12, '#FFE79A', 1);
      if (t === 2) o += R(-22, -100, 12, 10, '#fff', 1);
      return o;
    },
    sink: function (t) {
      var o = R(-54, -50, 108, 50, pk(t, WOOD, WOOD2, '#fff'), 3) + R(-58, -60, 116, 11, '#D9D9D9', 3) + R(-32, -66, 38, 8, '#9FD3E6', 2) + R(-8, -88, 4, 22, '#999') + R(-8, -88, 14, 4, '#999', 2);
      o += R(-44, -44, 44, 2, K) + R(-44, -44, 2, 40, K);
      if (t >= 2) o += C(30, -34, 4, '#aaa') + C(42, -34, 4, '#aaa');
      if (t === 3) o += R(30, -80, 16, 20, '#8FD0C6', 3) + flower(38, -86, '#F59BB5', 4);
      return o;
    },
    stove: function (t) {
      var o = R(-36, -54, 72, 54, pk(t, '#E8EEF2', '#CFE8F5', '#F7C6D0'), 5) + R(-26, -42, 52, 28, '#333', 3) + E(-16, -58, 11, 3, '#555') + E(16, -58, 11, 3, '#555');
      o += C(-18, -48, 2, '#aaa') + C(18, -48, 2, '#aaa');
      if (t >= 2) o += R(-28, -78, 24, 18, '#D9534F', 4) + L(-22, -84, -22, -92, 2) + L(-14, -84, -14, -94, 2);
      if (t === 3) o += P('-34,-112 34,-112 22,-86 -22,-86', '#C9C9C9');
      return o;
    },
    diningtable: function (t) {
      var o = R(-72, -34, 18, 34, '#9B6A3F', 3) + R(54, -34, 18, 34, '#9B6A3F', 3) + R(-76, -50, 18, 20, WOOD2, 4) + R(58, -50, 18, 20, WOOD2, 4);
      o += R(-48, -46, 96, 9, pk(t, WOOD, WOOD2, '#fff'), 3) + R(-40, -37, 7, 37, '#9B6A3F') + R(33, -37, 7, 37, '#9B6A3F');
      if (t >= 2) o += E(-22, -49, 10, 3, '#fff') + E(22, -49, 10, 3, '#fff');
      if (t === 3) o += R(-6, -62, 12, 16, '#8FD0C6', 3) + flower(0, -68, '#F59BB5', 5);
      return o;
    },
    shelf: function (t) {
      var o = R(-36, -4, 72, 8, WOOD, 2) + R(-30, 4, 6, 10, '#9B6A3F') + R(24, 4, 6, 10, '#9B6A3F');
      o += R(-26, -26, 12, 22, '#fff', 3) + R(-8, -22, 12, 18, '#F6B7C8', 3);
      if (t >= 2) o += R(10, -18, 12, 14, '#8FD0C6', 3);
      if (t === 3) o += C(30, -12, 7, '#6DBB6A') + flower(30, -22, '#F59BB5', 4);
      return o;
    },
    pendant: function (t) {
      var c = pk(t, '#F6E3A1', '#F6B7C8', '#FFD84D'), o = L(0, -215, 0, -24, 2);
      if (t === 3) o += '<circle cx="0" cy="-12" r="26" fill="#FFF3B0" fill-opacity=".5" stroke="none"/>';
      return o + P('-18,-22 18,-22 9,0 -9,0', c) + C(0, -24, 3, K);
    },
    cart: function (t) {
      var o = R(-22, -46, 44, 5, WOOD, 2) + R(-20, -22, 40, 4, WOOD, 2) + R(-20, -41, 4, 41, '#9B6A3F') + R(16, -41, 4, 41, '#9B6A3F');
      o += E(0, -52, 16, 6, '#fff');
      if (t === 1) return o + C(-6, -60, 6, '#D9534F') + C(7, -60, 6, '#F2B84B');
      o += C(-8, -61, 6, '#D9534F') + C(6, -62, 6, '#F2B84B') + C(0, -68, 6, '#6DBB6A');
      if (t === 3) o += R(-14, -34, 12, 12, '#fff', 3) + flower(10, -28, '#F59BB5', 4);
      return o;
    },
    /* 안방 */
    bed: function (t) {
      var c = pk(t, '#9CC9E8', '#F4A7B9', '#C5B3F0');
      var o = R(-60, -76, 12, 76, WOOD, 4) + R(-56, -30, 114, 30, WOOD2, 4) + R(-52, -50, 106, 24, c, 8) + R(-46, -62, 32, 16, '#fff', 7);
      if (t >= 2) o += L(-8, -48, -8, -28, 1.5) + L(12, -48, 12, -28, 1.5);
      if (t === 3) o += heart(30, -38, 1, '#fff') + R(-44, -76, 18, 14, '#FFE79A', 5);
      return o;
    },
    wardrobe: function (t) {
      var c = pk(t, WOOD, '#EBD9B8', '#fff');
      var o = R(-38, -114, 76, 114, c, 5) + R(-1, -114, 2, 114, K) + R(-12, -64, 5, 16, '#999', 2) + R(7, -64, 5, 16, '#999', 2);
      if (t === 3) o += R(-32, -106, 26, 70, '#CDE7F5', 3) + heart(19, -96, 1, '#F59BB5');
      return o;
    },
    dresser: function (t) {
      var o = R(-36, -58, 72, 58, pk(t, WOOD, '#EBD9B8', '#fff'), 4) + R(-30, -52, 60, 22, 'none', 2) + L(-36, -29, 36, -29, 2) + C(0, -41, 3, '#999') + C(0, -15, 3, '#999');
      if (t >= 2) o += R(-18, -104, 36, 44, '#CDE7F5', 6);
      if (t === 3) o += R(-30, -72, 12, 14, '#F4A7B9', 3) + flower(24, -66, '#F59BB5', 5);
      return o;
    },
    nightstand: function (t) {
      return R(-20, -38, 40, 38, pk(t, WOOD, '#EBD9B8', '#fff'), 3) + L(-20, -20, 20, -20, 2) + C(0, -29, 2.5, '#999') + C(0, -10, 2.5, '#999');
    },
    tablelamp: function (t) {
      var o = E(0, -3, 9, 3, '#6b5a4a') + R(-2, -22, 4, 20, '#6b5a4a') + P('-14,-22 14,-22 8,-44 -8,-44', pk(t, '#F6E3A1', '#F6B7C8', '#FFD84D'));
      if (t === 3) o = '<circle cx="0" cy="-32" r="22" fill="#FFF3B0" fill-opacity=".55" stroke="none"/>' + o;
      return o;
    },
    /* 욕실 */
    bathtub: function (t) {
      var o = R(-52, -36, 104, 36, pk(t, '#fff', '#CDE7F5', '#F7C6D0'), 14) + R(-44, -42, 88, 14, '#9FD3E6', 6) + R(-46, -4, 10, 8, '#999', 2) + R(36, -4, 10, 8, '#999', 2);
      if (t >= 2) o += C(-20, -48, 5, '#fff') + C(-8, -54, 4, '#fff') + C(8, -50, 6, '#fff');
      if (t === 3) o += C(26, -50, 8, '#FFD84D') + P('32,-50 40,-48 32,-46', '#F2994A');
      return o;
    },
    toilet: function (t) {
      var c = pk(t, '#fff', '#CDE7F5', '#F7C6D0');
      var o = R(-16, -58, 32, 28, c, 5) + E(0, -16, 22, 15, c) + E(0, -24, 18, 7, '#e9f4fa') + R(-8, -2, 16, 4, '#aaa', 2) + R(-6, -64, 12, 6, '#aaa', 3);
      if (t === 3) o += heart(0, -44, 1, '#E85D75');
      return o;
    },
    pedestal: function (t) {
      var c = pk(t, '#fff', '#CDE7F5', '#F7C6D0');
      var o = R(-10, -42, 20, 42, c, 3) + R(-28, -56, 56, 16, c, 8) + R(-3, -76, 6, 18, '#999') + R(-3, -76, 14, 4, '#999', 2);
      if (t >= 2) o += R(14, -68, 10, 12, '#F6B7C8', 3);
      if (t === 3) o += R(-26, -70, 10, 14, '#8FD0C6', 3) + flower(-21, -76, '#F59BB5', 4);
      return o;
    },
    mirror: function (t) {
      var o = R(-26, -62, 52, 62, pk(t, WOOD, '#fff', '#FFD84D'), 10) + R(-20, -56, 40, 50, '#E3F2FA', 6) + L(-10, -46, -2, -56, 2);
      if (t === 3) for (var i = -3; i <= 3; i++) o += C(i * 8, -69, 3, '#FFF3B0');
      return o;
    },
    washer: function (t) {
      var o = R(-30, -62, 60, 62, pk(t, '#fff', '#CDE7F5', '#F7C6D0'), 6) + C(0, -28, 19, '#9FD3E6') + C(0, -28, 11, '#e9f4fa') + C(-18, -54, 3, '#aaa') + C(-8, -54, 3, '#aaa');
      if (t === 3) o += R(-20, -84, 40, 22, WOOD2, 5) + R(-14, -92, 12, 10, '#F4A7B9', 4) + R(2, -90, 12, 8, '#9CC9E8', 4);
      return o;
    },
    bathmat: function (t) {
      var o = R(-36, -10, 72, 12, pk(t, '#9CC9E8', '#F4A7B9', '#C5B3F0'), 6);
      if (t >= 2) o += R(40, -26, 22, 26, '#fff', 4) + R(40, -18, 22, 3, '#F6B7C8') + R(40, -10, 22, 3, '#F6B7C8');
      if (t === 3) o += heart(0, -4, .8, '#fff');
      return o;
    },
    /* 서재 */
    desk: function (t) {
      var o = R(-54, -46, 108, 9, pk(t, WOOD, WOOD2, '#fff'), 3) + R(-50, -37, 7, 37, '#9B6A3F') + R(43, -37, 7, 37, '#9B6A3F') + R(14, -37, 29, 26, WOOD2, 3) + C(28, -24, 2.5, '#999');
      if (t >= 2) o += R(-44, -62, 12, 16, '#F4A7B9', 3);
      if (t === 3) o += R(-30, -58, 18, 12, '#D9534F', 1) + R(-30, -66, 18, 8, '#4F9DDE', 1);
      return o;
    },
    chair: function (t) {
      var c = pk(t, WOOD, '#7FB3E0', '#F4A7B9');
      var o = R(-16, -66, 32, 34, c, 6) + R(-20, -32, 40, 9, c, 4) + R(-16, -23, 5, 23, '#6b5a4a') + R(11, -23, 5, 23, '#6b5a4a');
      if (t === 3) o += R(-12, -40, 24, 8, '#fff', 4);
      return o;
    },
    computer: function (t) {
      var o = R(-4, -16, 8, 16, '#777') + R(-14, -4, 28, 4, '#777', 2);
      if (t === 1) return o + R(-26, -56, 52, 40, '#333', 4) + R(-22, -52, 44, 32, '#9FD3E6', 2);
      if (t === 2) return o + R(-34, -62, 68, 46, '#333', 4) + R(-30, -58, 60, 38, '#7EC8E3', 2) + R(-26, -14, 52, 8, '#ddd', 2) + C(40, -8, 5, '#ddd');
      return o + R(-38, -68, 76, 52, '#333', 4) + R(-34, -64, 68, 44, '#B39DDB', 2) + C(-12, -46, 7, '#FFD84D') + P('-30,-24 -6,-40 18,-24', '#6DBB6A') + R(-30, -14, 60, 8, '#ddd', 2) + C(44, -8, 5, '#F4A7B9');
    },
    desklamp: function (t) {
      var o = E(0, -3, 12, 4, '#6b5a4a') + L(0, -3, -6, -34, 3) + L(-6, -34, 10, -44, 3) + P('2,-46 22,-40 14,-30 -2,-38', pk(t, '#F6E3A1', '#F6B7C8', '#FFD84D'));
      if (t === 3) o = '<circle cx="12" cy="-34" r="20" fill="#FFF3B0" fill-opacity=".5" stroke="none"/>' + o;
      return o;
    },
    /* 현관 */
    shoerack: function (t) {
      var o = R(-36, -48, 72, 48, pk(t, WOOD, WOOD2, '#fff'), 4) + R(-32, -24, 64, 3, K) + E(-16, -29, 10, 4, '#D9534F') + E(8, -29, 10, 4, '#4F9DDE') + E(-10, -8, 10, 4, '#F2B84B');
      if (t === 3) o += R(14, -70, 16, 22, '#8FD0C6', 3) + flower(22, -76, '#F59BB5', 4);
      if (t >= 2) o += E(16, -8, 10, 4, '#6DBB6A');
      return o;
    },
    umbrella: function (t) {
      var o = R(-14, -32, 28, 32, pk(t, '#8FB6D9', '#F4A7B9', '#B39DDB'), 5) + L(-4, -32, -4, -70, 3) + L(6, -32, 10, -64, 3) + '<path d="M-4 -70c-12 0 -16 8 -16 8h32c0 0 -4 -8 -16 -8z" fill="#4F9DDE"/>';
      if (t === 3) o += '<path d="M10 -64c-10 0 -14 6 -14 6h28c0 0 -4 -6 -14 -6z" fill="#F4A7B9"/>';
      return o;
    },
    doormirror: function (t) {
      var o = R(-22, -76, 44, 76, pk(t, WOOD, '#fff', '#FFD84D'), 22) + R(-16, -70, 32, 64, '#E3F2FA', 16) + L(-6, -56, 2, -66, 2);
      return o;
    },
    doormat: function (t) {
      var o = R(-40, -10, 80, 12, pk(t, '#C9A06A', '#9CC9E8', '#F4A7B9'), 5);
      if (t === 3) o += C(-10, -4, 3, '#fff') + C(0, -6, 3, '#fff') + C(10, -4, 3, '#fff');
      return o;
    },
    hooks: function (t) {
      var o = R(-44, -10, 88, 12, WOOD, 4) + C(-28, -4, 3, '#999') + C(0, -4, 3, '#999') + C(28, -4, 3, '#999');
      if (t >= 2) o += P('-34,-2 -22,-2 -20,40 -36,40', '#4F9DDE');
      if (t === 3) o += E(0, 6, 12, 5, '#F2B84B') + R(22, 4, 14, 22, '#D9534F', 4);
      return o;
    },
    /* 베란다 */
    pots: function (t) {
      var o = P('-40,-20 -22,-20 -25,0 -37,0', '#C9684A') + E(-31, -28, 10, 12, '#6DBB6A');
      o += P('-14,-26 14,-26 11,0 -11,0', '#E0B07A') + E(0, -38, 12, 14, '#5AAE5A');
      if (t >= 2) o += P('22,-20 40,-20 37,0 25,0', '#C9684A') + flower(31, -30, '#F59BB5', 5);
      if (t === 3) o += flower(0, -48, '#FFD84D', 5) + flower(-31, -38, '#F59BB5', 4);
      return o;
    },
    hanging: function (t) {
      var o = L(0, -215, 0, -38, 2) + P('-14,-38 14,-38 10,-18 -10,-18', pk(t, '#C9684A', '#E0B07A', '#F4A7B9')) + E(0, -42, 14, 8, '#6DBB6A');
      if (t >= 2) o += L(-8, -18, -10, -4, 3) + L(8, -18, 10, 0, 3);
      if (t === 3) o += flower(-8, -48, '#F59BB5', 4) + flower(8, -46, '#FFD84D', 4);
      return o;
    },
    rack: function (t) {
      var o = L(-40, -70, -48, 0, 3) + L(40, -70, 48, 0, 3) + L(-40, -70, 40, -70, 3) + L(-44, -35, 44, -35, 2);
      o += R(-32, -68, 20, 24, pk(t, '#fff', '#9CC9E8', '#F4A7B9'), 2) + R(-6, -68, 18, 34, '#F2B84B', 2);
      if (t >= 2) o += R(16, -68, 18, 28, '#fff', 2);
      if (t === 3) o += heart(25, -56, .8, '#E85D75');
      return o;
    },
    vchair: function (t) {
      var o = R(-16, -62, 32, 32, WOOD2, 5) + R(-20, -30, 40, 8, WOOD2, 4) + R(-16, -22, 5, 22, '#6b5a4a') + R(11, -22, 5, 22, '#6b5a4a');
      if (t >= 2) o += R(-14, -38, 28, 8, pk(t, '#fff', '#F4A7B9', '#9CC9E8'), 4);
      if (t === 3) o += R(-18, -50, 36, 20, '#B39DDB', 5);
      return o;
    },
    vtable: function (t) {
      var o = E(0, -36, 28, 7, pk(t, WOOD, WOOD2, '#fff')) + R(-2, -36, 4, 36, '#6b5a4a') + E(0, -2, 16, 4, '#6b5a4a');
      if (t >= 2) o += R(-8, -52, 10, 14, '#fff', 3);
      if (t === 3) o += R(8, -54, 14, 16, '#F4A7B9', 4) + L(22, -48, 28, -44, 2);
      return o;
    },
    /* 다락방 */
    beanbag: function (t) {
      var o = '<path d="M-44 0C-52 -30 -30 -56 0 -52C30 -56 52 -30 44 0Z" fill="' + pk(t, '#F2A2B5', '#9CC9E8', '#B39DDB') + '"/>';
      if (t >= 2) o += R(-16, -62, 30, 20, '#fff', 8);
      if (t === 3) o += '<path d="M0 -38l4 8 8 1-6 6 2 9-8-4-8 4 2-9-6-6 8-1z" fill="#FFD84D" stroke-width="1.4"/>';
      return o;
    },
    tent: function (t) {
      var c = pk(t, '#F2B84B', '#7FB3E0', '#F4A7B9');
      var o = P('-56,0 0,-80 56,0', c) + P('-16,0 0,-46 16,0', '#6b4a30') + L(0, -80, 0, -96, 2) + P('0,-96 18,-90 0,-84', '#D9534F');
      if (t === 3) o += C(-36, -14, 4, '#FFD84D') + C(36, -14, 4, '#FFD84D') + C(0, -64, 4, '#FFD84D');
      return o;
    },
    stringlights: function (t) {
      var o = '<path d="M-90 -40Q-45 0 0 -40T90 -40" fill="none" stroke-width="2"/>', cols = ['#FFD84D', '#F4A7B9', '#9CC9E8', '#8FD0C6'], i;
      var n = pk(t, 5, 7, 9);
      for (i = 0; i < n; i++) { var x = -80 + i * (160 / (n - 1)), y = -36 + (i % 2 ? 12 : 8) * Math.sin(i); o += (t === 3 ? '<path transform="translate(' + x + ',' + (y + 6) + ')" d="M0 -6l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z" fill="' + cols[i % 4] + '" stroke-width="1.2"/>' : C(x, y + 4, 4, cols[i % 4])); }
      return o;
    },
    telescope: function (t) {
      var o = L(0, -30, -18, 0, 3) + L(0, -30, 18, 0, 3) + L(0, -30, 0, 0, 3) + '<g transform="rotate(-35 0 -34)">' + R(-8, -42, 52, 16, pk(t, '#9aa7b3', '#7FB3E0', '#F4A7B9'), 5) + R(36, -45, 12, 22, '#555', 3) + '</g>';
      if (t === 3) o += '<path transform="translate(-26,-60)" d="M0 -6l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z" fill="#FFD84D" stroke-width="1.2"/>';
      return o;
    },
    /* ---------- 새로 더한 물건 ---------- */
    clock: function (t) {   // 벽시계: 발 밑 = 시계 아래쪽
      var o = '', f = pk(t, '#fff', '#FFF3B0', '#fff');
      if (t === 3) o += R(-14, -60, 28, 12, '#9B6A3F', 3) + L(-6, -10, -6, 0, 2) + C(-6, 4, 4, '#E8C468');
      o += C(0, -22, 18, pk(t, WOOD, '#F4A7B9', '#C9684A')) + C(0, -22, 14, f) + L(0, -22, 0, -32, 2.5) + L(0, -22, 8, -18, 2.5);
      if (t === 2) o += P('-14,-38 -8,-46 -3,-39', '#F4A7B9') + P('14,-38 8,-46 3,-39', '#F4A7B9');
      return o;
    },
    garland: function (t) {
      var o = '<path d="M-48 -30Q0 -6 48 -30" fill="none" stroke-width="2"/>', cols = ['#F4A7B9', '#FFD84D', '#9CC9E8', '#8FD0C6', '#B39DDB'], n = pk(t, 5, 7, 9), i;
      for (i = 0; i < n; i++) { var u = (i + .5) / n, x = -48 + 96 * u, y = -30 + 22 * Math.sin(Math.PI * u); o += P((x - 6) + ',' + (y + 1) + ' ' + (x + 6) + ',' + (y + 1) + ' ' + x + ',' + (y + 15), cols[i % 5]); }
      if (t === 3) o += heart(-48, -30, .9, '#E85D75') + heart(48, -30, .9, '#E85D75');
      return o;
    },
    basket: function (t) {
      var o = '<path d="M-20 -26H20L16 0H-16Z" fill="' + pk(t, '#E0B07A', '#F4D9A8', '#C98B4F') + '"/>' + L(-18, -18, 18, -18, 1.5) + L(-16, -9, 16, -9, 1.5);
      if (t === 1) return o;
      o += R(-16, -34, 32, 12, pk(t, '#fff', '#F4A7B9', '#B39DDB'), 5);
      if (t === 3) o += heart(0, -38, 1, '#E85D75') + E(-10, -42, 7, 5, '#fff');
      return o;
    },
    teddy: function (t) {
      var c = pk(t, '#C98B4F', '#E8B988', '#F4A7B9');
      var o = E(0, -14, 15, 16, c) + C(0, -40, 13, c) + C(-11, -50, 6, c) + C(11, -50, 6, c) + E(0, -8, 8, 7, '#F6E3C8') + C(-4, -42, 1.6, K) + C(4, -42, 1.6, K) + E(0, -37, 4, 3, '#F6E3C8') + C(0, -37, 1.5, K) + E(-15, -18, 5, 7, c) + E(15, -18, 5, 7, c);
      if (t >= 2) o += P('-8,-27 8,-27 0,-22', '#E85D75') + P('-8,-27 -8,-21 0,-24', '#E85D75');
      if (t === 3) o += heart(0, -8, .9, '#E85D75') + C(-8, -62, 0.1, c);
      return o;
    },
    towelrack: function (t) {
      var o = R(-30, -30, 60, 4, '#999', 2) + L(-26, -30, -26, -22, 2) + L(26, -30, 26, -22, 2);
      o += R(-24, -26, 18, 30, pk(t, '#fff', '#9CC9E8', '#F4A7B9'), 2) + R(2, -26, 20, 40, pk(t, '#F6E3A1', '#fff', '#8FD0C6'), 2);
      if (t === 3) o += heart(-15, -8, .9, '#E85D75') + R(-26, -30, 4, 4, '#E8C468');
      return o;
    },
    globe: function (t) {
      var o = R(-12, -6, 24, 6, '#6b5a4a', 2) + R(-2, -16, 4, 12, '#6b5a4a');
      o += C(0, -34, 20, pk(t, '#8FD0EE', '#9CC9E8', '#7FB3E0')) + '<path d="M-10 -42Q-2 -50 4 -42Q2 -34 -6 -34ZM6 -30Q14 -32 14 -24Q8 -20 6 -24Z" fill="#6DBB6A" stroke-width="1.5"/>';
      if (t >= 2) o += '<path d="M-18 -44A22 22 0 0 0 -16 -22" fill="none" stroke-width="2.5"/>';
      if (t === 3) o += C(0, -62, 0.1, '#fff') + P('-4,-54 4,-54 0,-62', '#FFD84D');
      return o;
    },
    cactus: function (t) {
      var o = P('-12,-20 12,-20 9,0 -9,0', pk(t, '#C9684A', '#9CC9E8', '#F4A7B9')) + R(-7, -44, 14, 26, '#5FA85A', 7);
      if (t >= 2) o += R(-17, -36, 8, 14, '#5FA85A', 4) + R(9, -32, 8, 12, '#5FA85A', 4);
      if (t === 3) o += flower(0, -48, '#F59BB5', 4);
      return o;
    },
    birdhouse: function (t) {
      var o = L(0, -62, 0, -40, 2) + R(-14, -40, 28, 26, pk(t, WOOD, '#F4A7B9', '#9CC9E8'), 3) + P('-18,-40 0,-56 18,-40', '#C9684A') + C(0, -28, 5, K);
      if (t >= 2) o += R(-4, -14, 8, 4, '#9B6A3F');
      if (t === 3) o += E(8, -16, 6, 4, '#4C8CC9') + P('12,-17 18,-15 12,-14', '#FF9F43');
      return o;
    },
    trunk: function (t) {
      var o = R(-26, -26, 52, 26, pk(t, '#9B6A3F', '#C9684A', '#B28DFF'), 4) + '<path d="M-26 -26A26 14 0 0 1 26 -26Z" fill="' + pk(t, '#B97A44', '#D98A5B', '#C9AAFF') + '"/>' + R(-26, -14, 52, 4, '#E8C468') + R(-4, -20, 8, 10, '#E8C468', 1);
      if (t === 3) o += P('-10,-44 -4,-34 -16,-34', '#FFD84D') + P('12,-48 18,-38 6,-38', '#FFD84D') + C(0, -40, 4, '#FFF3B0');
      return o;
    },
    pennant: function (t) {
      var o = '<path d="M-50 -30L50 -30" fill="none" stroke-width="2"/>', cols = ['#E8564F', '#FFD84D', '#4C8CC9', '#6DBB6A'], n = pk(t, 5, 6, 7), i;
      for (i = 0; i < n; i++) { var x = -44 + i * (88 / (n - 1)); o += P((x - 8) + ',-30 ' + (x + 8) + ',-30 ' + x + ',-8', cols[i % 4]); }
      if (t === 3) o += C(0, -38, 0.1, '#fff') + P('-5,-34 5,-34 0,-46', '#FFD84D');
      return o;
    },
    /* 옥상정원 */
    planters: function (t) {
      var o = R(-58, -24, 54, 24, WOOD, 3) + R(4, -24, 54, 24, WOOD, 3);
      o += E(-44, -32, 8, 10, '#D9534F') + E(-30, -32, 8, 10, '#6DBB6A') + E(-18, -32, 8, 10, '#D9534F');
      if (t === 1) return o + E(18, -32, 10, 10, '#6DBB6A') + E(40, -32, 10, 10, '#6DBB6A');
      o += flower(16, -32, '#F59BB5', 6) + flower(34, -34, '#FFD84D', 6) + flower(50, -32, '#fff', 6);
      if (t === 3) o += R(-18, -64, 36, 20, '#8FD0C6', 4) + E(0, -70, 20, 8, '#6DBB6A') + flower(0, -76, '#F59BB5', 5);
      return o;
    },
    bbq: function (t) {
      var o = '<path d="M-34 -36A34 22 0 0 0 34 -36Z" fill="' + pk(t, '#555', '#D9534F', '#4F9DDE') + '"/>' + L(-18, -18, -26, 0, 3) + L(18, -18, 26, 0, 3) + L(0, -14, 0, 0, 3) + R(-38, -40, 76, 5, '#999', 2);
      if (t >= 2) o += L(-12, -44, -12, -60, 2) + L(0, -44, 0, -64, 2) + L(12, -44, 12, -58, 2);
      if (t === 3) o += C(-20, -60, 6, '#ddd') + C(-12, -72, 7, '#eee') + C(0, -80, 8, '#eee');
      return o;
    },
    parasol: function (t) {
      var c = pk(t, '#F4A7B9', '#F2B84B', '#7FB3E0');
      var o = E(0, -36, 30, 7, WOOD2) + R(-2, -36, 4, 36, '#6b5a4a') + E(0, -2, 16, 4, '#6b5a4a') + R(-1, -86, 3, 50, '#6b5a4a') + '<path d="M-44 -86c8 -26 80 -26 88 0z" fill="' + c + '"/>';
      if (t >= 2) o += P('-44,-86 -30,-82 -22,-86 -8,-82 0,-86 14,-82 22,-86 36,-82 44,-86 0,-100', 'none');
      if (t === 3) o += R(-16, -52, 12, 14, '#fff', 3) + R(6, -52, 12, 14, '#fff', 3);
      return o;
    },
    rooflights: function (t) {
      var o = L(-100, -80, -100, 0, 3) + L(100, -80, 100, 0, 3) + '<path d="M-100 -80Q0 -40 100 -80" fill="none" stroke-width="2"/>', cols = ['#FFD84D', '#F4A7B9', '#9CC9E8', '#8FD0C6'], i;
      var n = pk(t, 5, 7, 9);
      for (i = 0; i < n; i++) { var u = i / (n - 1), x = -100 + 200 * u, y = -80 + 40 * Math.sin(Math.PI * u); o += C(x, y + 5, 4.5, cols[i % 4]); }
      if (t === 3) o += E(0, 0, 40, 6, 'none');
      return o;
    }
  };

  /* ---------- 방 설계: 놓을 자리 = [id, 이름, 최고가, x, 발밑 y, 크기, 그림, 등급이름 3개, 옵션] ----------
     옵션 z: 그리는 순서(큰 값이 앞), wall: 벽에 걸리는 것(점선 표시를 벽 모양으로)  */
  var T = function (a, b, c) { return [a, b, c]; };
  var ROOMS = {
    living: { name: '거실', cat: '거실', slots: [
      ['wallart', '벽 액자', 40, 110, 200, 1.35, 'wallart', T('나무 액자', '꽃 액자', '액자와 시계'), { wall: 1 }],
      ['curtain', '커튼', 70, 300, 250, 1.35, 'curtain', T('베이지 커튼', '핑크 커튼', '보라 리본 커튼'), { wall: 1 }],
      ['bookshelf', '책장', 70, 48, 400, 1.4, 'bookshelf', T('작은 책장', '책 가득 책장', '화분 책장')],
      ['tv', '텔레비전', 120, 307, 408, 1.4, 'tv', T('작은 TV', '큰 TV', '스피커 TV')],
      ['floorlamp', '스탠드', 40, 172, 412, 1.4, 'floorlamp', T('노란 스탠드', '핑크 스탠드', '빛나는 스탠드')],
      ['sofa', '소파', 140, 150, 446, 1.4, 'sofa', T('회색 소파', '민트 소파', '핑크 하트 소파')],
      ['coffeetable', '탁자', 60, 276, 494, 1.4, 'coffeetable', T('나무 탁자', '컵 탁자', '꽃병 탁자')],
      ['plant', '화분', 30, 365, 494, 1.4, 'plant', T('작은 화분', '풍성한 화분', '꽃 화분')],
      ['rug', '러그', 50, 205, 508, 1.4, 'rug', T('베이지 러그', '핑크 러그', '하늘 러그'), { z: -5 }],
      ['clock', '벽시계', 25, 200, 168, 1.35, 'clock', T('나무 시계', '고양이 시계', '뻐꾸기 시계'), { wall: 1 }],
      ['garland', '가랜드', 20, 110, 150, 1.35, 'garland', T('색깔 가랜드', '긴 가랜드', '하트 가랜드'), { wall: 1 }]
    ] },
    kitchen: { name: '부엌', cat: '부엌', slots: [
      ['fridge', '냉장고', 130, 51, 402, 1.4, 'fridge', T('흰 냉장고', '하늘 냉장고', '핑크 냉장고')],
      ['sink', '싱크대', 110, 183, 402, 1.4, 'sink', T('나무 싱크대', '밝은 싱크대', '흰 싱크대')],
      ['stove', '가스레인지', 100, 320, 402, 1.4, 'stove', T('작은 레인지', '냄비 레인지', '후드 레인지')],
      ['shelf', '벽 선반', 40, 150, 180, 1.35, 'shelf', T('작은 선반', '컵 선반', '화분 선반'), { wall: 1 }],
      ['pendant', '천장 등', 35, 250, 215, 1.35, 'pendant', T('노란 등', '핑크 등', '빛나는 등'), { wall: 1 }],
      ['diningtable', '식탁', 90, 288, 478, 1.4, 'diningtable', T('나무 식탁', '접시 식탁', '꽃 식탁')],
      ['cart', '과일 카트', 30, 60, 496, 1.4, 'cart', T('과일 카트', '과일 가득 카트', '꽃 과일 카트')],
      ['clock', '벽시계', 25, 60, 170, 1.35, 'clock', T('나무 시계', '고양이 시계', '뻐꾸기 시계'), { wall: 1 }],
      ['basket', '바구니', 20, 147, 506, 1.4, 'basket', T('빈 바구니', '빵 바구니', '꽃 바구니')]
    ] },
    room: { name: '안방', cat: '방', slots: [
      ['dresser', '화장대', 60, 56, 404, 1.4, 'dresser', T('나무 서랍장', '거울 화장대', '꽃 화장대')],
      ['wallart', '벽 액자', 40, 105, 212, 1.35, 'wallart', T('나무 액자', '꽃 액자', '액자와 시계'), { wall: 1 }],
      ['bed', '침대', 150, 150, 446, 1.4, 'bed', T('파란 침대', '핑크 침대', '보라 하트 침대')],
      ['nightstand', '협탁', 40, 266, 424, 1.4, 'nightstand', T('나무 협탁', '밝은 협탁', '흰 협탁')],
      ['lamp', '무드등', 30, 266, 371, 1.4, 'tablelamp', T('노란 무드등', '핑크 무드등', '빛나는 무드등'), { z: 600 }],
      ['wardrobe', '옷장', 90, 338, 404, 1.4, 'wardrobe', T('나무 옷장', '크림 옷장', '거울 옷장')],
      ['curtain', '커튼', 60, 215, 250, 1.35, 'curtain', T('베이지 커튼', '핑크 커튼', '보라 리본 커튼'), { wall: 1 }],
      ['rug', '러그', 40, 200, 510, 1.4, 'rug', T('베이지 러그', '핑크 러그', '하늘 러그'), { z: -5 }],
      ['clock', '벽시계', 25, 338, 226, 1.35, 'clock', T('나무 시계', '고양이 시계', '뻐꾸기 시계'), { wall: 1 }],
      ['teddy', '곰인형', 25, 62, 506, 1.4, 'teddy', T('갈색 곰', '크림 곰', '핑크 하트 곰')]
    ] },
    bath: { name: '욕실', cat: '욕실', slots: [
      ['bathtub', '욕조', 100, 112, 424, 1.4, 'bathtub', T('흰 욕조', '거품 욕조', '오리 욕조')],
      ['washer', '세탁기', 40, 200, 404, 1.4, 'washer', T('흰 세탁기', '하늘 세탁기', '빨래 세탁기')],
      ['toilet', '변기', 55, 279, 412, 1.4, 'toilet', T('흰 변기', '하늘 변기', '하트 변기')],
      ['pedestal', '세면대', 60, 355, 412, 1.4, 'pedestal', T('흰 세면대', '비누 세면대', '꽃 세면대')],
      ['mirror', '거울', 40, 330, 262, 1.8, 'mirror', T('나무 거울', '흰 거울', '전구 거울'), { wall: 1 }],
      ['bathmat', '매트·수건', 30, 300, 490, 1.4, 'bathmat', T('하늘 매트', '수건 매트', '하트 매트'), { z: -5 }],
      ['towelrack', '수건걸이', 25, 200, 262, 1.8, 'towelrack', T('흰 수건', '하늘 수건', '하트 수건'), { wall: 1 }],
      ['basket', '빨래 바구니', 20, 62, 500, 1.4, 'basket', T('빈 바구니', '빨래 바구니', '꽃 바구니')]
    ] },
    study: { name: '서재', cat: '서재', slots: [
      ['bookshelf', '책장', 60, 48, 402, 1.4, 'bookshelf', T('작은 책장', '책 가득 책장', '화분 책장')],
      ['desk', '책상', 90, 190, 424, 1.5, 'desk', T('나무 책상', '밝은 책상', '흰 책상')],
      ['computer', '컴퓨터', 50, 160, 355, 1.5, 'computer', T('작은 모니터', '큰 모니터', '화려한 모니터'), { z: 600 }],
      ['lamp', '책상 등', 35, 256, 355, 1.5, 'desklamp', T('노란 등', '핑크 등', '빛나는 등'), { z: 601 }],
      ['chair', '의자', 40, 190, 496, 1.5, 'chair', T('나무 의자', '파란 의자', '쿠션 의자')],
      ['clock', '벽시계', 25, 200, 232, 1.7, 'clock', T('나무 시계', '고양이 시계', '뻐꾸기 시계'), { wall: 1 }],
      ['globe', '지구본', 25, 350, 450, 1.8, 'globe', T('파란 지구본', '하늘 지구본', '별 지구본')]
    ] },
    entrance: { name: '현관', cat: '현관', slots: [
      ['shoerack', '신발장', 40, 70, 412, 1.65, 'shoerack', T('나무 신발장', '밝은 신발장', '화분 신발장')],
      ['umbrella', '우산꽂이', 20, 170, 412, 1.65, 'umbrella', T('파란 우산', '핑크 우산', '우산 두 개')],
      ['mirror', '거울', 25, 265, 270, 1.6, 'doormirror', T('나무 거울', '흰 거울', '금색 거울'), { wall: 1 }],
      ['hooks', '옷걸이', 20, 150, 252, 1.7, 'hooks', T('옷걸이', '코트 걸이', '모자 가방 걸이'), { wall: 1 }],
      ['mat', '현관 매트', 15, 330, 495, 1.5, 'doormat', T('밤색 매트', '하늘 매트', '발바닥 매트'), { z: -5 }],
      ['clock', '벽시계', 25, 60, 232, 1.6, 'clock', T('나무 시계', '고양이 시계', '뻐꾸기 시계'), { wall: 1 }],
      ['plant', '화분', 25, 255, 430, 1.6, 'plant', T('작은 화분', '풍성한 화분', '꽃 화분')]
    ] },
    veranda: { name: '베란다', cat: '베란다', slots: [
      ['pots', '화분들', 40, 70, 420, 1.4, 'pots', T('화분 둘', '화분 셋', '꽃 화분들')],
      ['hanging', '걸이 화분', 30, 85, 255, 1.8, 'hanging', T('걸이 화분', '늘어진 화분', '꽃 걸이 화분'), { wall: 1 }],
      ['rack', '빨래 건조대', 40, 273, 420, 1.4, 'rack', T('흰 빨래', '색깔 빨래', '하트 빨래')],
      ['chair', '의자', 35, 120, 492, 1.4, 'vchair', T('나무 의자', '쿠션 의자', '담요 의자')],
      ['table', '작은 탁자', 35, 210, 496, 1.4, 'vtable', T('나무 탁자', '컵 탁자', '찻주전자 탁자')],
      ['cactus', '선인장', 20, 370, 470, 1.4, 'cactus', T('작은 선인장', '하늘 화분 선인장', '꽃 선인장')],
      ['birdhouse', '새집', 25, 320, 255, 1.8, 'birdhouse', T('나무 새집', '핑크 새집', '새가 온 새집'), { wall: 1 }]
    ] },
    attic: { name: '다락방', cat: '다락방', slots: [
      ['beanbag', '빈백', 40, 72, 456, 1.4, 'beanbag', T('핑크 빈백', '쿠션 빈백', '별 빈백')],
      ['tent', '텐트', 50, 290, 446, 1.4, 'tent', T('노란 텐트', '파란 텐트', '불빛 텐트')],
      ['shelf', '작은 책장', 30, 360, 410, 1.12, 'bookshelf', T('작은 책장', '책 가득 책장', '화분 책장')],
      ['lights', '별 전구', 30, 200, 265, 1.5, 'stringlights', T('전구', '긴 전구', '별 전구'), { wall: 1 }],
      ['telescope', '망원경', 30, 167, 496, 1.4, 'telescope', T('작은 망원경', '파란 망원경', '별 망원경')],
      ['trunk', '보물상자', 30, 274, 505, 1.4, 'trunk', T('나무 상자', '빨간 상자', '반짝 보물상자')],
      ['pennant', '페넌트', 25, 85, 292, 1.5, 'pennant', T('색깔 깃발', '긴 깃발', '별 깃발'), { wall: 1 }]
    ] },
    rooftop: { name: '옥상정원', cat: '옥상정원', slots: [
      ['planters', '화단', 40, 82, 440, 1.3, 'planters', T('채소 화단', '꽃 화단', '꽃 정원')],
      ['bbq', '바비큐', 45, 216, 430, 1.3, 'bbq', T('검은 그릴', '빨간 그릴', '연기 그릴')],
      ['parasol', '파라솔', 40, 328, 450, 1.3, 'parasol', T('핑크 파라솔', '노랑 파라솔', '파랑 파라솔')],
      ['lights', '조명 줄', 30, 200, 312, 1.7, 'rooflights', T('조명 줄', '긴 조명 줄', '화려한 조명'), { wall: 1 }],
      ['chair', '의자', 25, 330, 505, 1.3, 'vchair', T('나무 의자', '쿠션 의자', '담요 의자')],
      ['cactus', '선인장', 20, 40, 500, 1.3, 'cactus', T('작은 선인장', '하늘 화분 선인장', '꽃 선인장')]
    ] }
  };
  var ORDER = ['living', 'kitchen', 'room', 'bath', 'study', 'entrance', 'veranda', 'attic', 'rooftop'];
  var WALLROOMS = ['living', 'kitchen', 'room', 'bath'];
  var WF_T = {
    wall: T('크림 벽지', '줄무늬 벽지', '물방울 벽지'),
    floor: T('나무 바닥', '체크 바닥', '민트 체크 바닥')
  };
  var PET_T = T('강아지', '고양이', '강아지와 고양이');

  /* ---------- 가격표에 넣기 ---------- */
  function tiers(top) { return [Math.max(1, Math.round(top * 0.2)), Math.round(top * 0.5), top]; }
  var PR = (typeof window !== 'undefined' && window.WJ_PRICES) || CAT.PRICES;
  function addPrices(code, cat, label, names, top) {
    var p = tiers(top);
    for (var i = 0; i < 3; i++) PR.push({ code: code + '.' + (i + 1), category: cat, name: label + ' · ' + names[i], base: p[i] });
  }
  ORDER.forEach(function (rid) {
    var rm = ROOMS[rid];
    rm.slots.forEach(function (s) { addPrices(rid + '.' + s[0], rm.cat, rm.name + ' ' + s[1], s[7], s[2]); });
  });
  WALLROOMS.forEach(function (rid) {
    addPrices('walls.' + rid + '_wall', '벽지·바닥', ROOMS[rid].name + ' 벽지', WF_T.wall, 10);
    addPrices('walls.' + rid + '_floor', '벽지·바닥', ROOMS[rid].name + ' 바닥', WF_T.floor, 10);
  });
  ORDER.forEach(function (rid) { addPrices('pets.' + rid, '방별 펫', ROOMS[rid].name + ' 펫', PET_T, 50); });

  /* ---------- 방 그림 ---------- */
  var HB = {};   // 그림 크기 캐시 (누르는 영역·미리보기용)
  var meas = null;
  function bboxOf(key, inner) {
    if (HB[key]) return HB[key];
    if (!meas) { meas = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); meas.setAttribute('width', '0'); meas.setAttribute('height', '0'); meas.style.cssText = 'position:absolute;left:-9999px;top:0'; document.body.appendChild(meas); }
    meas.innerHTML = '<g id="m" ' + S + '>' + inner + '</g>';
    var b = meas.querySelector('#m').getBBox();
    return (HB[key] = { x: b.x, y: b.y, w: b.width, h: b.height });
  }
  function artFor(rid, s, t) { return A[s[6]](t); }
  function wallFill(t, id) {
    var base = t ? pk(t, '#F6E7C8', '#CFE8F5', '#FADADD') : '#EFE6D6', o = R(0, 0, 400, 330, base), i, j;
    if (t === 2) for (i = 0; i < 400; i += 32) o += R(i, 0, 14, 330, '#E3F3FB');
    if (t === 3) for (j = 24; j < 330; j += 56) for (i = (j / 56) % 2 ? 36 : 8; i < 400; i += 56) o += C(i + 10, j, 4, '#fff');
    return o;
  }
  function floorFill(t) {
    var base = t ? pk(t, '#D6A96F', '#EEDDBB', '#BFE3D0') : '#D9C6A5', o = R(0, 330, 400, 190, base), i, j;
    if (t === 1 || !t) for (j = 360; j < 520; j += 30) o += '<path d="M0 ' + j + 'H400" stroke="#b88a54" stroke-width="1.5" fill="none"/>';
    if (t >= 2) for (j = 0; j < 7; j++) for (i = 0; i < 10; i++) if ((i + j) % 2 === 0) o += R(i * 40, 330 + j * 28, 40, 28, t === 2 ? '#fff' : '#E4F5EC');
    return o;
  }
  function bgExtras(rid) {
    var win = function (x, y) { return R(x - 34, y - 96, 68, 90, '#CDE7F5', 3) + '<path d="M' + x + ' ' + (y - 96) + 'V' + (y - 6) + 'M' + (x - 34) + ' ' + (y - 51) + 'H' + (x + 34) + '" fill="none" stroke-width="2"/>'; };
    if (rid === 'living') return win(300, 250);
    if (rid === 'room') return win(215, 250);
    if (rid === 'kitchen') return win(335, 170);
    if (rid === 'study') return win(300, 230) + win(120, 230);
    if (rid === 'bath') return R(30, 112, 100, 78, '#CDE7F5', 4) + '<path d="M80 112V190M30 151H130" fill="none" stroke-width="2"/>';
    if (rid === 'entrance') return R(310, 60, 64, 246, '#C98B4F', 4) + R(318, 70, 48, 106, '#E0B07A', 3) + C(326, 190, 4, '#FFD84D');
    return '';
  }
  function roomBg(rid, owned) {
    var o = '';
    if (rid === 'veranda' || rid === 'rooftop') {
      o += R(0, 0, 400, 330, '#CDE7F5') + E(90, 128, 44, 14, '#fff') + E(300, 150, 52, 15, '#fff') + E(205, 105, 30, 10, '#fff') + C(352, 112, 17, '#FFD84D') + P('0,330 0,250 70,210 140,250 200,230 260,262 330,220 400,260 400,330', '#BCDD8D');
      o += R(0, 330, 400, 190, '#D6A96F');
      for (var j = 360; j < 520; j += 30) o += '<path d="M0 ' + j + 'H400" stroke="#b88a54" stroke-width="1.5" fill="none"/>';
      if (rid === 'veranda') o += R(0, 296, 400, 8, '#fff', 3) + (function () { var s = '', i; for (i = 0; i <= 400; i += 25) s += R(i, 304, 6, 28, '#fff', 2); return s; })();
      return '<g ' + S + '>' + o + '</g>';
    }
    if (rid === 'attic') {
      o += R(0, 0, 400, 330, '#E9D3B0') + P('0,330 0,110 200,10 400,110 400,330', '#D9B98A') + R(125, 105, 150, 125, '#CDE7F5', 4) + '<path d="M200 105V230M125 167H275" fill="none" stroke-width="2"/>';
      for (var k = 60; k < 330; k += 50) o += '<path d="M0 ' + k + 'L200 ' + (k - 100) + 'L400 ' + k + '" stroke="#c4a070" stroke-width="1.5" fill="none"/>';
      o += R(0, 330, 400, 190, '#C9A06A');
      return '<g ' + S + '>' + o + '</g>';
    }
    var wt = (owned['walls.' + rid + '_wall'] || 0), ft = (owned['walls.' + rid + '_floor'] || 0);
    o += wallFill(wt) + floorFill(ft) + R(0, 322, 400, 10, '#fff') + bgExtras(rid);
    return '<g ' + S + '>' + o + '</g>';
  }
  function petSvg(rid, t, x, y) {
    var A2 = window.ART;
    if (t === 1) return A2.pet('dog', x - 8, y, 1.55);
    if (t === 2) return A2.pet('cat', x, y, 1.55);
    return A2.pet('dog', x - 40, y, 1.35) + A2.pet('cat', x + 40, y, 1.35);
  }
  var PETPOS = {living: [108, 508], kitchen: [290, 508], room: [303, 508], bath: [178, 508], study: [80, 508], entrance: [100, 508], veranda: [93, 508], attic: [93, 508], rooftop: [202, 508]};

  function roomSvg(rid, owned, opt) {
    opt = opt || {};
    var rm = ROOMS[rid], s = '<svg viewBox="0 84 400 436" xmlns="http://www.w3.org/2000/svg" fill="none" style="display:block;width:100%;height:auto">';
    s += roomBg(rid, owned);
    // 벽지·바닥 누르는 자리 (가장 뒤)
    if (WALLROOMS.indexOf(rid) >= 0) {
      var wt = owned['walls.' + rid + '_wall'] || 0, ft = owned['walls.' + rid + '_floor'] || 0;
      s += '<g data-slot="walls.' + rid + '_wall" style="cursor:pointer"><rect x="0" y="0" width="400" height="320" fill="#fff" fill-opacity="0"/>' + (wt ? '' : tag(14, 94, '벽지')) + '</g>';
      s += '<g data-slot="walls.' + rid + '_floor" style="cursor:pointer"><rect x="0" y="332" width="400" height="188" fill="#fff" fill-opacity="0"/>' + (ft ? '' : tag(14, 496, '바닥')) + '</g>';
    }
    var list = rm.slots.map(function (sl) { return { sl: sl, z: (sl[8] && sl[8].z !== undefined) ? sl[8].z : sl[4] }; });
    list.push({ pet: true, z: PETPOS[rid][1] });
    list.sort(function (a, b) { return a.z - b.z; }).forEach(function (it) {
      if (it.pet) {
        var pt = owned['pets.' + rid] || 0, px = PETPOS[rid][0], py = PETPOS[rid][1];
        s += '<g data-slot="pets.' + rid + '" style="cursor:pointer">';
        if (pt) s += '<rect x="' + (px - (pt === 3 ? 84 : 52)) + '" y="' + (py - 78) + '" width="' + (pt === 3 ? 168 : 104) + '" height="84" fill="#fff" fill-opacity="0"/>' + petSvg(rid, pt, px, py);
        else s += ghost(px, py, '펫');
        return void (s += '</g>');
      }
      var sl = it.sl, id = rid + '.' + sl[0], tier = owned[id] || 0, x = sl[3], y = sl[4], sc = sl[5];
      s += '<g data-slot="' + id + '" style="cursor:pointer">';
      if (tier) {
        var art = artFor(rid, sl, tier), bb = bboxOf(sl[6] + '#3', A[sl[6]](3));
        s += '<rect x="' + (x + bb.x * sc - 4) + '" y="' + (y + bb.y * sc - 4) + '" width="' + (bb.w * sc + 8) + '" height="' + (bb.h * sc + 8) + '" fill="#fff" fill-opacity="0"/>' + g(x, y, sc, art);
      } else s += (sl[8] && sl[8].wall) ? wallGhost(x, y, sl[1]) : ghost(x, y, sl[1]);
      s += '</g>';
    });
    if (WALLROOMS.indexOf(rid) < 0) { /* 벽지·바닥이 없는 방 */ }
    return s + '</svg>';
  }
  function ghost(x, y, label) {
    return '<g><ellipse cx="' + x + '" cy="' + (y - 8) + '" rx="30" ry="12" fill="#fff" fill-opacity=".55" stroke-dasharray="6 5" stroke-width="2.2" stroke="' + K + '"/><text x="' + x + '" y="' + (y - 4) + '" font-size="11" text-anchor="middle" fill="' + K + '" stroke="none">' + label + '</text></g>';
  }
  function wallGhost(x, y, label) {
    return '<g><rect x="' + (x - 32) + '" y="' + (y - 34) + '" width="64" height="34" rx="8" fill="#fff" fill-opacity=".55" stroke-dasharray="6 5" stroke-width="2.2" stroke="' + K + '"/><text x="' + x + '" y="' + (y - 13) + '" font-size="11" text-anchor="middle" fill="' + K + '" stroke="none">' + label + '</text></g>';
  }
  function tag(x, y, label) {
    return '<g><rect x="' + x + '" y="' + y + '" width="64" height="26" rx="8" fill="#fff" fill-opacity=".7" stroke-dasharray="6 5" stroke-width="2.2" stroke="' + K + '"/><text x="' + (x + 32) + '" y="' + (y + 17) + '" font-size="12" text-anchor="middle" fill="' + K + '" stroke="none">' + label + '</text></g>';
  }

  /* ---------- CAT 에 연결 ---------- */
  var PL = CAT.PLACES;
  PL[0].name = '마당';
  PL.length = 1;
  ORDER.forEach(function (rid) {
    var rm = ROOMS[rid], bud = 0;
    rm.slots.forEach(function (s) { bud += s[2]; });
    PL.push({ id: rid, name: rm.name, cats: [rm.cat], budget: bud, ready: true });
  });
  PL.push({ id: 'walls', name: '벽지·바닥', cats: ['벽지·바닥'], budget: 80, ready: true });
  PL.push({ id: 'pets', name: '방별 펫', cats: ['방별 펫'], budget: 450, ready: true });

  var oldInfo = CAT.slotInfo, oldPrev = CAT.preview;
  CAT.slotInfo = function (slot) {
    var p = slot.split('.');
    if (ROOMS[p[0]]) {
      var rm = ROOMS[p[0]];
      for (var i = 0; i < rm.slots.length; i++) if (rm.slots[i][0] === p[1]) return { name: rm.name + ' ' + rm.slots[i][1], tiers: rm.slots[i][7].slice(), place: rm.name };
    }
    if (p[0] === 'walls') { var m = /^(\w+)_(wall|floor)$/.exec(p[1]); if (m && ROOMS[m[1]]) return { name: ROOMS[m[1]].name + (m[2] === 'wall' ? ' 벽지' : ' 바닥'), tiers: WF_T[m[2]].slice(), place: '벽지·바닥' }; }
    if (p[0] === 'pets' && ROOMS[p[1]]) return { name: ROOMS[p[1]].name + ' 펫', tiers: PET_T.slice(), place: '방별 펫' };
    return oldInfo(slot);
  };
  CAT.preview = function (slot, t) {
    var p = slot.split('.');
    if (ROOMS[p[0]]) {
      var rm = ROOMS[p[0]], sl = rm.slots.filter(function (x) { return x[0] === p[1]; })[0];
      if (sl) {
        var inner = A[sl[6]](t), bb = bboxOf(sl[6] + '#' + t, inner), pad = 8, w = bb.w + pad * 2, h = bb.h + pad * 2, k = Math.min(96 / w, 100 / h);
        return '<svg viewBox="' + (bb.x - pad) + ' ' + (bb.y - pad) + ' ' + w + ' ' + h + '" ' + S + ' fill="none" width="' + Math.round(w * k) + '" height="' + Math.round(h * k) + '">' + inner + '</svg>';
      }
    }
    if (p[0] === 'walls') {
      var isW = /_wall$/.test(p[1]);
      return '<svg viewBox="0 0 100 100" ' + S + ' fill="none" width="84" height="84"><g transform="scale(.25)">' + (isW ? wallFill(t).replace(/height="330"/, 'height="400"') : floorFill(t).replace(/y="330"/g, 'y="0"')) + '</g></svg>';
    }
    if (p[0] === 'pets') return '<svg viewBox="-60 -64 120 70" fill="none" width="108" height="64">' + petSvg(p[1], t, 0, 0) + '</svg>';
    return oldPrev(slot, t);
  };
  CAT.ROOMS = ROOMS; CAT.ROOM_ORDER = ORDER; CAT.roomSvg = roomSvg;
  CAT.roomSlots = function (rid) {   // 상점 목록용: [{slot, name, top, tiers}]
    var out = ROOMS[rid].slots.map(function (s) { return { slot: rid + '.' + s[0], name: s[1], tiers: s[7] }; });
    if (WALLROOMS.indexOf(rid) >= 0) {
      out.push({ slot: 'walls.' + rid + '_wall', name: '벽지', tiers: WF_T.wall });
      out.push({ slot: 'walls.' + rid + '_floor', name: '바닥', tiers: WF_T.floor });
    }
    out.push({ slot: 'pets.' + rid, name: '펫', tiers: PET_T });
    return out;
  };
})();
