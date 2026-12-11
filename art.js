/* 우리집꾸미기 그림 모음 (모두 코드로 그린 그림이라 따로 그림 파일이 없어요) */
var ART = (function () {
  var K = '#4a3426';
  var S = 'stroke="' + K + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';

  /* ---------- 동물 (발바닥 가운데 아래가 기준점) ---------- */
  function wag(cx, cy, from, to, dur) {   // 꼬리·머리가 살짝 움직이는 애니메이션
    return '<animateTransform attributeName="transform" type="rotate" values="' + from + ' ' + cx + ' ' + cy + ';' + to + ' ' + cx + ' ' + cy + ';' + from + ' ' + cx + ' ' + cy + '" dur="' + dur + 's" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>';
  }
  function dogBody() {
    return '<g>' + wag(-22, -22, -10, 14, 0.7) + '<path d="M-22 -22Q-36 -30 -27 -42" fill="none" stroke-width="9"/><path d="M-22 -22Q-36 -30 -27 -42" fill="none" stroke="#E0963F" stroke-width="5"/></g>' +
      '<rect x="-16" y="-10" width="9" height="10" rx="3" fill="#E0963F"/><rect x="6" y="-10" width="9" height="10" rx="3" fill="#E0963F"/>' +
      '<ellipse cx="-2" cy="-17" rx="22" ry="13" fill="#E0963F"/>' +
      '<g>' + wag(8, -24, -3, 4, 2.4) + '<circle cx="18" cy="-32" r="13" fill="#E0963F"/>' +
      '<polygon points="9,-40 11,-56 21,-43" fill="#C9782A"/><polygon points="20,-43 28,-55 30,-39" fill="#C9782A"/>' +
      '<ellipse cx="28" cy="-28" rx="8" ry="6" fill="#FFF0D6"/><circle cx="34" cy="-30" r="2.5" fill="' + K + '"/><circle cx="21" cy="-35" r="2" fill="' + K + '" stroke="none"/></g>';
  }
  function catBody() {
    return '<g>' + wag(-16, -14, -9, 12, 1.1) + '<path d="M-16 -14Q-36 -18 -29 -42" fill="none" stroke-width="9"/><path d="M-16 -14Q-36 -18 -29 -42" fill="none" stroke="#F2A650" stroke-width="5"/></g>' +
      '<rect x="-12" y="-10" width="8" height="10" rx="3" fill="#F2A650"/><rect x="6" y="-10" width="8" height="10" rx="3" fill="#F2A650"/>' +
      '<ellipse cx="0" cy="-14" rx="17" ry="13" fill="#F2A650"/><path d="M-6 -26V-20M2 -27V-20M10 -25V-19" stroke="#D9822B" stroke-width="2.5" fill="none"/>' +
      '<g>' + wag(10, -22, 3, -4, 2.8) + '<polygon points="5,-38 8,-54 17,-40" fill="#F2A650"/><polygon points="16,-40 25,-54 27,-36" fill="#F2A650"/><circle cx="15" cy="-30" r="12" fill="#F2A650"/>' +
      '<circle cx="19" cy="-32" r="2" fill="' + K + '" stroke="none"/><circle cx="10" cy="-32" r="2" fill="' + K + '" stroke="none"/>' +
      '<polygon points="15,-27 18,-27 16.5,-25" fill="#E4577A" stroke="none"/><path d="M22 -26H30M22 -24L30 -22" stroke-width="1.3" fill="none"/></g>';
  }
  function pet(kind, x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')" ' + S.replace('stroke-width="2.5"', 'stroke-width="2.2"') + '>' + (kind === 'cat' ? catBody() : dogBody()) + '</g>';
  }

  /* 동그란 얼굴 그림 (프로필용) */
  function avatar(kind, cls) {
    var c = cls ? ' class="' + cls + '"' : '';
    var head = (kind === 'cat')
      ? '<circle cx="20" cy="20" r="18" fill="#FFE9F0"/><polygon points="9,17 10,6 18,12" fill="#F2A650"/><polygon points="31,17 30,6 22,12" fill="#F2A650"/><circle cx="20" cy="22" r="11" fill="#F2A650"/><path d="M15 12V15M20 11V14M25 12V15" stroke="#D9822B" stroke-width="2"/><circle cx="15.5" cy="21" r="1.7" fill="' + K + '" stroke="none"/><circle cx="24.5" cy="21" r="1.7" fill="' + K + '" stroke="none"/><polygon points="18.5,25 21.5,25 20,27" fill="#E4577A" stroke="none"/><path d="M26 25H33M26 27L33 29M14 25H7M14 27L7 29" stroke-width="1.2"/>'
      : '<circle cx="20" cy="20" r="18" fill="#FFF1C9"/><ellipse cx="9" cy="17" rx="5" ry="9" fill="#C9782A"/><ellipse cx="31" cy="17" rx="5" ry="9" fill="#C9782A"/><circle cx="20" cy="22" r="11" fill="#E0963F"/><ellipse cx="20" cy="27" rx="6" ry="4.5" fill="#FFF0D6"/><circle cx="20" cy="25" r="2" fill="' + K + '"/><circle cx="15" cy="19" r="1.6" fill="' + K + '" stroke="none"/><circle cx="25" cy="19" r="1.6" fill="' + K + '" stroke="none"/>';
    return '<svg' + c + ' viewBox="0 0 40 40" fill="none" stroke="' + K + '" stroke-width="2.2" stroke-linejoin="round">' + head + '</svg>';
  }

  /* ---------- 작은 아이콘 ---------- */
  var ICON = {
    '체크': '<rect x="3" y="3" width="20" height="20" rx="5" fill="#fff"/><path d="M8 13L12 17L19 8" stroke="#3FA76A" stroke-width="3"/>',
    '홈': '<path d="M3 13L13 4L23 13V23H3Z" fill="#fff"/><rect x="10" y="15" width="6" height="8" fill="#E4577A"/>',
    '마당': '<circle cx="13" cy="9" r="6" fill="#7FB86A"/><rect x="11" y="13" width="4" height="9" fill="#A87B4B"/><path d="M3 23H23"/>',
    '상점': '<path d="M3 10L5 4H21L23 10Z" fill="#E4577A"/><rect x="5" y="10" width="16" height="12" fill="#fff"/><rect x="11" y="14" width="5" height="8" fill="#FFD84D"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 26 26" fill="none" stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + (ICON[name] || '') + '</svg>';
  }
  var CHECK = '<svg viewBox="0 0 16 16"><path d="M3 8.5L6.5 12L13 4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var TRASH = '<svg viewBox="0 0 24 24" fill="none" stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 8H18L17 20H7Z" fill="#fff"/><path d="M4 8H20M9 8V5H15V8M10 12V17M14 12V17"/></svg>';
  var LOCK = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#5b6b78" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="7" width="10" height="7" rx="2" fill="#fff"/><path d="M5 7V5Q5 2 8 2T11 5V7"/></svg>';
  var GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="' + K + '" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="3.5" fill="#FFE08A"/><path d="M12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M19 5L17 7M7 17L5 19"/></svg>';

  /* ---------- 마당 풍경 ---------- */
  var TREE = '<rect x="-6" y="-40" width="12" height="40" fill="#A87B4B"/><circle cx="0" cy="-60" r="24" fill="#7FB86A"/><circle cx="18" cy="-48" r="16" fill="#7FB86A"/><circle cx="-18" cy="-48" r="16" fill="#7FB86A"/>';
  function yard(bubble) {
    var s = '<svg viewBox="0 0 300 280" xmlns="http://www.w3.org/2000/svg"><g ' + S + '><rect width="300" height="280" fill="#BFE6F7" stroke="none"/><circle cx="256" cy="38" r="16" fill="#FFD84D"/><ellipse cx="60" cy="34" rx="28" ry="10" fill="#fff" stroke="none"/><ellipse cx="150" cy="24" rx="22" ry="8" fill="#fff" stroke="none"/>';
    s += '<rect x="0" y="150" width="300" height="130" fill="#A8DC7C"/>';
    s += '<rect x="168" y="46" width="16" height="30" fill="#C98B54"/><rect x="70" y="82" width="130" height="90" fill="#FFF1C9"/><polygon points="58,84 135,34 212,84" fill="#E4577A"/><rect x="88" y="100" width="28" height="24" fill="#BFE6F7"/><rect x="154" y="100" width="28" height="24" fill="#BFE6F7"/><rect x="121" y="130" width="28" height="42" fill="#B9763F"/><circle cx="143" cy="152" r="2.5" fill="#FFD84D"/>';
    s += '<g transform="translate(28,164)">' + TREE + '</g>';
    s += '<rect x="0" y="188" width="300" height="6" fill="#fff"/><rect x="0" y="202" width="300" height="6" fill="#fff"/>';
    for (var i = 0; i < 15; i++) { var x = 6 + i * 20; s += '<path d="M' + x + ' 214V182L' + (x + 7) + ' 174L' + (x + 14) + ' 182V214Z" fill="#fff"/>'; }
    var fc = ['#F59BB5', '#FFE066', '#E4577A', '#fff'];
    for (var j = 0; j < 9; j++) s += '<circle cx="' + (24 + j * 32) + '" cy="' + (236 + (j % 2) * 14) + '" r="5" fill="' + fc[j % 4] + '" stroke-width="2"/>';
    s += '</g>' + pet('dog', 238, 262, .95) + pet('cat', 64, 268, .9);
    if (bubble) s += '<g ' + S.replace('stroke-width="2.5"', 'stroke-width="2.2"') + '><rect x="100" y="222" width="104" height="28" rx="14" fill="#fff"/><polygon points="203,232 216,238 203,244" fill="#fff"/></g><text x="152" y="241" font-size="13" text-anchor="middle" fill="' + K + '">' + bubble + '</text>';
    return s + '</svg>';
  }

  /* ---------- 처음 화면 ---------- */
  function ch(c, x, y, s, r, f) {
    return '<g transform="translate(' + x + ',' + y + ') rotate(' + r + ')"><text font-size="' + s + '" text-anchor="middle" fill="none" stroke="' + K + '" stroke-width="' + (s * .2) + '" stroke-linejoin="round">' + c + '</text><text font-size="' + s + '" text-anchor="middle" fill="' + f + '">' + c + '</text></g>';
  }
  function sh(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="5" fill="' + K + '" fill-opacity=".14" stroke="none"/>'; }
  function G(x, y, s, body) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')">' + body + '</g>'; }
  var F = {
    sofa: '<rect x="0" y="-34" width="80" height="34" rx="10" fill="#E4577A"/><rect x="8" y="-54" width="64" height="26" rx="10" fill="#F0708F"/><rect x="-7" y="-32" width="16" height="32" rx="7" fill="#F0708F"/><rect x="71" y="-32" width="16" height="32" rx="7" fill="#F0708F"/>',
    tv: '<rect x="0" y="-48" width="56" height="40" rx="6" fill="#3a3a42"/><rect x="5" y="-43" width="46" height="30" rx="3" fill="#7FB8D8"/><path d="M20 -8L16 0H40L36 -8Z" fill="#A87B4B"/>',
    fridge: '<rect x="0" y="-84" width="38" height="84" rx="7" fill="#fff"/><path d="M0 -50H38M7 -72V-58M7 -44V-30"/>',
    shelf: '<rect x="0" y="-78" width="46" height="78" fill="#A87B4B"/><path d="M0 -52H46M0 -26H46"/><rect x="5" y="-72" width="7" height="18" fill="#E4577A"/><rect x="14" y="-70" width="7" height="16" fill="#5E9FB0"/><rect x="23" y="-74" width="8" height="20" fill="#FFD84D"/><rect x="33" y="-70" width="7" height="16" fill="#7FB86A"/><rect x="6" y="-46" width="9" height="18" fill="#7FB86A"/><rect x="18" y="-44" width="8" height="16" fill="#E4577A"/><rect x="29" y="-48" width="10" height="20" fill="#5E9FB0"/><rect x="8" y="-22" width="28" height="20" rx="3" fill="#FFD84D"/>',
    plant: '<path d="M-13 -24H13L10 0H-10Z" fill="#D98868"/><circle cx="-9" cy="-34" r="11" fill="#7FB86A"/><circle cx="8" cy="-38" r="13" fill="#7FB86A"/><circle cx="0" cy="-48" r="9" fill="#7FB86A"/>',
    bed: '<rect x="0" y="-48" width="10" height="48" fill="#A87B4B"/><rect x="0" y="-26" width="92" height="26" rx="6" fill="#F59BB5"/><rect x="14" y="-36" width="30" height="14" rx="6" fill="#fff"/><rect x="2" y="0" width="8" height="6" fill="#A87B4B"/><rect x="82" y="0" width="8" height="6" fill="#A87B4B"/>',
    lamp: '<path d="M0 -62V-8" fill="none" stroke-width="3.5"/><path d="M-16 -62L-9 -84H9L16 -62Z" fill="#FFE066"/><ellipse cx="0" cy="-6" rx="14" ry="6" fill="#A87B4B"/>',
    clock: '<circle cx="0" cy="0" r="15" fill="#fff"/><path d="M0 -9V0L7 4" fill="none"/>',
    frame: '<rect x="0" y="0" width="38" height="30" fill="#FFE08A"/><rect x="5" y="5" width="28" height="20" fill="#BFE6F7"/><circle cx="25" cy="12" r="4" fill="#FFD84D" stroke-width="1.5"/><path d="M5 25L14 15L21 22L26 18L33 25Z" fill="#7FB86A" stroke-width="1.5"/>',
    house: '<rect x="-62" y="-84" width="124" height="84" fill="#FFF1C9"/><rect x="26" y="-128" width="16" height="30" fill="#C98B54"/><polygon points="-76,-82 0,-136 76,-82" fill="#E4577A"/><rect x="-46" y="-64" width="28" height="24" fill="#BFE6F7"/><rect x="18" y="-64" width="28" height="24" fill="#BFE6F7"/><path d="M-32 -64V-40M-46 -52H-18M32 -64V-40M18 -52H46" fill="none" stroke-width="2"/><rect x="-14" y="-46" width="28" height="46" fill="#B9763F"/><circle cx="8" cy="-22" r="2.6" fill="#FFD84D"/>'
  };
  function star(x, y, s, f) { return '<polygon transform="translate(' + x + ',' + y + ') scale(' + s + ')" points="0,-10 3,-3 10,-3 4.5,2 6.5,9 0,5 -6.5,9 -4.5,2 -10,-3 -3,-3" fill="' + f + '" stroke-width="2"/>'; }
  function heart(x, y, s, f) { return '<path transform="translate(' + x + ',' + y + ') scale(' + s + ')" d="M0 8C-12 0 -8 -9 -4 -9C-1 -9 0 -7 0 -6C0 -7 1 -9 4 -9C8 -9 12 0 0 8Z" fill="' + f + '" stroke-width="2"/>'; }
  function flower(x, y, c) {
    return '<g transform="translate(' + x + ',' + y + ')"><path d="M0 0V14" fill="none"/><circle cx="0" cy="-6" r="4" fill="' + c + '" stroke-width="2"/><circle cx="-6" cy="0" r="4" fill="' + c + '" stroke-width="2"/><circle cx="6" cy="0" r="4" fill="' + c + '" stroke-width="2"/><circle cx="0" cy="5" r="4" fill="' + c + '" stroke-width="2"/><circle cx="0" cy="0" r="3.5" fill="#FFD84D" stroke-width="2"/></g>';
  }

  function splash() {
    var s = '<svg viewBox="0 0 300 500" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="3.2" fill="#fff" fill-opacity=".6"/><circle cx="23" cy="23" r="2.2" fill="#fff" fill-opacity=".5"/></pattern></defs><rect width="300" height="500" fill="url(#dots)"/><g ' + S + '>';
    s += '<circle cx="258" cy="36" r="18" fill="#FFD84D"/><path d="M258 6V12M258 60V66M228 36H234M282 36H288" stroke-width="3"/><ellipse cx="56" cy="30" rx="30" ry="11" fill="#fff"/><ellipse cx="82" cy="22" rx="20" ry="9" fill="#fff"/><ellipse cx="190" cy="52" rx="24" ry="8" fill="#fff"/>';
    s += sh(150, 158, 86) + G(150, 156, 1, F.house) + G(40, 158, .95, TREE) + G(262, 158, .75, TREE) + flower(92, 150, '#F59BB5') + flower(208, 150, '#FFE066') + flower(110, 148, '#fff') + flower(190, 148, '#F59BB5');
    s += '<path d="M10 160H290" stroke-width="3"/>' + G(22, 186, 1, F.clock) + G(246, 172, 1, F.frame);
    s += '<rect x="16" y="198" width="268" height="150" rx="52" fill="#fff" fill-opacity=".78" stroke-dasharray="10 7"/>' + star(30, 214, .9, '#FFD84D') + star(272, 332, 1, '#FFD84D') + heart(270, 214, .9, '#F59BB5') + heart(30, 330, .9, '#F59BB5') + '</g>';
    var c1 = ['체', '크', '리', '스', '트', '로'], col1 = ['#E4577A', '#F59E0B', '#3FA76A', '#3D8BD9', '#9B59D0', '#E4577A'], w1 = [0, -5, 3, -4, 4, -2], r1 = [-8, 5, -4, 7, -6, 4];
    for (var i = 0; i < 6; i++) s += ch(c1[i], 150 + (i - 2.5) * 30, 236 + w1[i], 28, r1[i], col1[i]);
    var c2 = ['집', '꾸', '미', '기'], x2 = [56, 128, 186, 244], col2 = ['#E4577A', '#3D8BD9', '#F59E0B', '#3FA76A'], w2 = [0, -8, 4, -6], r2 = [-7, 6, -5, 8], z2 = [68, 72, 66, 74];
    for (var j = 0; j < 4; j++) s += ch(c2[j], x2[j], 308 + w2[j], z2[j], r2[j], col2[j]);
    s += '<path d="M50 326Q80 316 110 326T170 326T230 326" fill="none" stroke="' + K + '" stroke-width="6" stroke-linecap="round"/><path d="M50 326Q80 316 110 326T170 326T230 326" fill="none" stroke="#FFD84D" stroke-width="3" stroke-linecap="round"/>';
    s += '<g ' + S + '>' + sh(30, 414, 26) + G(8, 414, 1, F.shelf) + sh(100, 414, 46) + G(58, 414, 1, F.sofa) + sh(180, 414, 32) + G(152, 414, 1, F.tv) + sh(222, 414, 22) + G(204, 414, 1, F.fridge) + sh(268, 414, 18) + G(266, 414, 1, F.plant);
    s += sh(56, 472, 54) + G(10, 472, 1, F.bed) + sh(130, 472, 28) + pet('cat', 134, 472, 1.1) + sh(194, 472, 32) + pet('dog', 190, 472, 1.15) + sh(246, 472, 16) + G(244, 472, 1, F.lamp) + sh(278, 472, 14) + G(278, 472, .7, F.plant);
    s += star(112, 358, .8, '#FFD84D') + heart(140, 374, .9, '#F59BB5') + star(236, 372, .7, '#fff') + heart(24, 380, .7, '#fff') + flower(142, 436, '#F59BB5') + flower(168, 442, '#fff') + heart(100, 444, .8, '#E4577A') + star(228, 444, .8, '#7FD6C4') + '</g></svg>';
    return s;
  }

  return { avatar: avatar, icon: icon, yard: yard, splash: splash, pet: pet, CHECK: CHECK, TRASH: TRASH, LOCK: LOCK, GEAR: GEAR };
})();
