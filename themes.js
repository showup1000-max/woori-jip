/* 우리집꾸미기: 방마다 다른 벽지·바닥 그림 (거실·부엌·안방·욕실·서재·현관)
 * wall(t, rid)  = 벽 400×330 그림, floor(t, rid) = 바닥 400×190 그림 (y 0부터, 쓰는 쪽에서 아래로 옮겨 그림)
 * t = 0(처음 기본), 1~3(산 등급). 서재·현관은 기본(0)만 있어요. */
window.WJTHEME = (function () {
  var K = '#4a3426';
  function R(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"/>'; }
  function RN(x, y, w, h, f, op) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (op ? ' fill-opacity="' + op + '"' : '') + ' stroke="none"/>'; }
  function C(x, y, r, f, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (sw !== undefined ? ' stroke-width="' + sw + '"' : '') + '/>'; }
  function CN(x, y, r, f, op) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (op ? ' fill-opacity="' + op + '"' : '') + ' stroke="none"/>'; }
  function E(x, y, rx, ry, f, sw) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (sw !== undefined ? ' stroke-width="' + sw + '"' : '') + '/>'; }
  function PW(pts, f, sw) { return '<polygon points="' + pts + '" fill="' + f + '" stroke-width="' + (sw || 1.4) + '"/>'; }
  function lines(d, c, w) { return '<path d="' + d + '" stroke="' + c + '" stroke-width="' + (w || 1.5) + '" fill="none"/>'; }
  function grid(x0, y0, x1, y1, dx, dy, c, w) {
    var d = '', i;
    for (i = x0; i <= x1; i += dx) d += 'M' + i + ' ' + y0 + 'V' + y1;
    for (i = y0; i <= y1; i += dy) d += 'M' + x0 + ' ' + i + 'H' + x1;
    return lines(d, c, w);
  }
  function star(x, y, r, f) {
    var p = [], k, a, q;
    for (k = 0; k < 10; k++) { a = (-90 + 36 * k) * Math.PI / 180; q = k % 2 ? r * .45 : r; p.push((x + Math.cos(a) * q).toFixed(1) + ',' + (y + Math.sin(a) * q).toFixed(1)); }
    return PW(p.join(' '), f, 1.2);
  }
  function heart(x, y, s, f) { return '<path transform="translate(' + x + ',' + y + ') scale(' + s + ')" d="M0 6C-10 -2 -8 -10 -3 -9C-1 -9 0 -7 0 -6C0 -7 1 -9 3 -9C8 -10 10 -2 0 6Z" fill="' + f + '" stroke-width="1.3"/>'; }
  function cloud(x, y, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + E(0, 0, 30, 10, '#fff', 2) + E(-10, -8, 12, 10, '#fff', 2) + E(10, -9, 15, 12, '#fff', 2) + E(0, 2, 28, 8, '#fff', 0) + '</g>'; }
  function wave(y, c) { var d = 'M-10 ' + y, i; for (i = 0; i < 9; i++) d += 'q25 -14 50 0'; return lines(d, c, 3); }
  function rail(y, c) { return R(0, y, 400, 8, c || '#fff'); }

  /* ---------- 벽 ---------- */
  function wall(t, rid) {
    var o = '', i, j, d;
    if (rid === 'living') {
      // 따뜻한 거실: 아래쪽 판넬(웨인스코팅) + 윗벽
      var top = ['#F2E2C2', '#FBF0D5', '#CFE5C9', '#FADADD'][t], low = ['#E4CB9C', '#F0DDB5', '#B9D6B1', '#fff'][t], ln = ['#C9AE7C', '#D8C08E', '#9CC194', '#F3B7C2'][t];
      o += R(0, 0, 400, 330, top);
      if (t === 1) o += rail(36);
      if (t === 2) for (j = 28; j < 220; j += 46) for (i = (j / 46) % 2 ? 22 : 0; i < 420; i += 44) o += PW((i) + ',' + (j - 12) + ' ' + (i + 12) + ',' + j + ' ' + i + ',' + (j + 12) + ' ' + (i - 12) + ',' + j, '#fff', 1.2);
      if (t === 3) for (j = 24; j < 230; j += 52) for (i = (j / 52) % 2 ? 34 : 8; i < 400; i += 52) o += C(i + 10, j, 4, '#fff');
      o += R(0, 236, 400, 94, low) + rail(230, '#fff');
      for (i = 24; i < 400; i += 88) o += lines('M' + i + ' 252h64v62h-64z', ln, 2);
      return o;
    }
    if (rid === 'kitchen') {
      var kw = ['#FFF3D6', '#FFE59A', '#BFE6D6', '#FFD0CC'][t], kt = ['#fff', '#FFFDF2', '#EAF8F2', '#fff'][t], kl = ['#D9CFB8', '#E9D27C', '#A7D3C1', '#F0B3B0'][t];
      o += R(0, 0, 400, 330, kw);
      if (t === 3) for (j = 0; j < 190; j += 38) for (i = 0; i < 400; i += 38) if (((i + j) / 38) % 2 === 0) o += RN(i, j, 38, 38, '#fff', .6);
      if (t === 2) for (i = 20; i < 400; i += 60) o += CN(i, 60, 5, '#fff', .8) + CN(i + 30, 120, 5, '#fff', .8);
      o += R(0, 196, 400, 126, kt) + grid(0, 196, 400, 322, 40, 21, kl, 1.5) + R(0, 188, 400, 9, ['#E8D6A8', '#F4B93E', '#8FD0C6', '#E85D75'][t]);
      return o;
    }
    if (rid === 'room') {
      var rw = ['#E7DDF3', '#CFE6F7', '#FBD6E0', '#3A4A8A'][t];
      o += R(0, 0, 400, 330, rw);
      if (t === 0) for (i = 0; i < 400; i += 40) o += RN(i, 0, 20, 330, '#DCCFEE');
      if (t === 1) o += cloud(70, 70, 1) + cloud(250, 120, 1.2) + cloud(340, 50, .8) + cloud(120, 220, 1) + cloud(310, 240, .9);
      if (t === 2) for (j = 30; j < 320; j += 50) for (i = (j / 50) % 2 ? 40 : 14; i < 400; i += 52) o += heart(i + 10, j, .8, '#fff');
      if (t === 3) {
        o += C(330, 64, 26, '#FFF3B0', 1.5) + C(342, 56, 22, rw, 0);
        [[40, 40], [100, 100], [170, 50], [230, 120], [60, 180], [140, 230], [250, 210], [320, 160], [370, 250], [200, 290], [90, 290], [290, 30]].forEach(function (s, k) { o += star(s[0], s[1], k % 3 ? 7 : 10, '#FFD84D'); });
      }
      return o;
    }
    if (rid === 'bath') {
      var bw = ['#DDF1F6', '#FFFFFF', '#B7E0F0', '#CBEFEA'][t];
      o += R(0, 0, 400, 330, bw);
      if (t === 0) o += grid(0, 0, 400, 330, 40, 40, '#B7DCE6', 1.5);
      if (t === 1) o += grid(0, 0, 400, 330, 40, 40, '#C9D6DA', 1.5) + R(0, 124, 400, 16, '#8FC9E8');
      if (t === 2) for (j = 40; j < 320; j += 48) o += wave(j, '#fff');
      if (t === 3) [[40, 40, 14], [90, 120, 9], [170, 70, 18], [250, 140, 11], [330, 50, 13], [60, 220, 16], [210, 230, 10], [300, 260, 15], [370, 180, 8], [140, 290, 12]].forEach(function (b) { o += C(b[0], b[1], b[2], '#fff', 1.6).replace('fill="#fff"', 'fill="#fff" fill-opacity=".6"') + CN(b[0] - b[2] * .35, b[1] - b[2] * .35, b[2] * .22, '#fff'); });
      return o;
    }
    if (rid === 'study') {
      // 서재: 초록 벽 + 나무 판넬 + 책 읽기 좋은 느낌
      o += R(0, 0, 400, 330, '#D3E6CF');
      for (i = 0; i < 400; i += 24) o += RN(i, 0, 3, 230, '#C2D9BE');
      o += R(0, 236, 400, 94, '#B98B5A') + rail(230, '#8E6840');
      for (i = 0; i < 400; i += 40) o += lines('M' + i + ' 244V322', '#8E6840', 2);
      return o;
    }
    if (rid === 'entrance') {
      // 현관: 밝은 벽 + 아래 벽돌
      o += R(0, 0, 400, 330, '#F3E7D1');
      o += R(0, 250, 400, 80, '#C98B6B') + rail(244, '#E8D6B8');
      d = '';
      for (j = 250; j <= 330; j += 20) d += 'M0 ' + j + 'H400';
      for (j = 250, i = 0; j < 330; j += 20, i++) for (var x = (i % 2) ? 20 : 0; x < 400; x += 40) d += 'M' + x + ' ' + j + 'v20';
      return o + lines(d, '#A66D4F', 1.5);
    }
    return R(0, 0, 400, 330, '#EFE6D6');
  }

  /* ---------- 바닥 (400×190) ---------- */
  function planks(base, ln) {
    var o = R(0, 0, 400, 190, base), j, i, d = '';
    for (j = 30; j < 190; j += 30) d += 'M0 ' + j + 'H400';
    for (j = 0, i = 0; j < 190; j += 30, i++) for (var x = (i % 2 ? 100 : 50); x < 400; x += 100) d += 'M' + x + ' ' + j + 'v30';
    return o + lines(d, ln, 1.5);
  }
  function checker(a, b, cw, ch) {
    var o = R(0, 0, 400, 190, a), i, j;
    for (j = 0; j * ch < 190; j++) for (i = 0; i * cw < 400; i++) if ((i + j) % 2) o += RN(i * cw, j * ch, cw, Math.min(ch, 190 - j * ch), b);
    return o;
  }
  function floor(t, rid) {
    var o = '', i, j;
    if (rid === 'living') {
      if (t === 0) return planks('#D6A96F', '#B88A54');
      if (t === 1) return planks('#A8764A', '#8C5E38');
      if (t === 2) return checker('#E6C28F', '#D2A56E', 50, 38) + grid(0, 0, 400, 190, 50, 38, '#B88A54', 1);
      o = R(0, 0, 400, 190, '#FFF1D6');
      for (j = 14; j < 190; j += 28) for (i = (j / 28) % 2 ? 30 : 10; i < 400; i += 40) o += CN(i, j, 4, '#F2D79E');
      return o;
    }
    if (rid === 'kitchen') {
      if (t === 0) return checker('#F6E9CF', '#fff', 40, 38);
      if (t === 1) return R(0, 0, 400, 190, '#D98A5E') + grid(0, 0, 400, 190, 50, 38, '#B96B43', 2);
      if (t === 2) return checker('#fff', '#3b3b3b', 40, 38);
      return checker('#BFE3D0', '#FFD6E3', 40, 38);
    }
    if (rid === 'room') {
      if (t === 0) { o = R(0, 0, 400, 190, '#E6D3B8'); for (j = 12; j < 190; j += 24) for (i = (j / 24) % 2 ? 24 : 6; i < 400; i += 36) o += CN(i, j, 3, '#D3BC9A'); return o; }
      if (t === 1) return planks('#D6A96F', '#B88A54');
      if (t === 2) { o = R(0, 0, 400, 190, '#D9CEEC'); for (j = 12; j < 190; j += 24) for (i = (j / 24) % 2 ? 24 : 6; i < 400; i += 36) o += CN(i, j, 3, '#C2B3E0'); return o; }
      o = R(0, 0, 400, 190, '#FFD3E0');
      [[40, 30], [120, 70], [210, 28], [300, 80], [370, 36], [70, 130], [170, 150], [260, 140], [350, 160], [20, 175]].forEach(function (p) { o += CN(p[0], p[1], 14, '#fff', .55); });
      return o;
    }
    if (rid === 'bath') {
      if (t === 0) return R(0, 0, 400, 190, '#FFFFFF') + grid(0, 0, 400, 190, 40, 38, '#CFE1E6', 1.5);
      if (t === 1) return R(0, 0, 400, 190, '#BFE3F2') + grid(0, 0, 400, 190, 20, 19, '#9DCBE0', 1);
      if (t === 2) {
        o = R(0, 0, 400, 190, '#CFC8BD');
        for (j = 14; j < 190; j += 26) for (i = (j / 26) % 2 ? 36 : 12; i < 420; i += 48) o += E(i, j, 20, 11, '#E3DDD2', 1.2);
        return o;
      }
      return checker('#BFE3D0', '#E4F5EC', 40, 28.5);
    }
    if (rid === 'study') return planks('#A06E42', '#7A5230');
    if (rid === 'entrance') return checker('#CFC9BC', '#C0B9AA', 50, 47.5) + grid(0, 0, 400, 190, 50, 47.5, '#A8A194', 2);
    return planks('#D9C6A5', '#b88a54');
  }


  /* ---------- 방의 붙박이 (물건을 안 사도 보이는 방의 생김새) ---------- */
  var BK = ['#B5654A', '#6A8CAF', '#7BA05B', '#D9A441', '#8E6BA8', '#C0504D', '#4F7C82', '#E8B4A0'];
  function books(y, h) {   // 한 칸짜리 책 줄 (왼쪽부터 오른쪽 끝까지)
    var o = '', x = 4, k = 0, w, hh;
    while (x < 392) { w = 9 + (k * 7) % 8; hh = h - 6 - (k * 5) % 12; if (k % 11 === 5) { x += 14; k++; continue; } o += '<rect x="' + x + '" y="' + (y + h - hh) + '" width="' + w + '" height="' + hh + '" fill="' + BK[k % BK.length] + '" stroke-width="1.6"/>'; x += w + 1; k++; }
    return o;
  }
  function deco(rid) {
    var o = '', i;
    if (rid === 'living') {
      o += R(0, 0, 400, 14, '#fff') + lines('M0 14H400', '#E6D3B0', 2);                       // 천장 몰딩
      o += '<polygon points="262,335 338,335 396,500 214,500" fill="#FFF3B0" fill-opacity=".28" stroke="none"/>';   // 창으로 들어오는 햇빛
      return o;
    }
    if (rid === 'kitchen') {
      o += R(16, 62, 216, 76, '#E5C48A', 5);                                                    // 윗 찬장
      for (i = 1; i < 4; i++) o += lines('M' + (16 + i * 54) + ' 62V138', '#B58F55', 2);
      for (i = 0; i < 4; i++) o += C(16 + i * 54 + (i % 2 ? 10 : 44), 122, 2.5, '#8E6840', 1);
      o += R(296, 66, 82, 14, '#E85D75', 3);                                                     // 창 위 커튼 장식
      for (i = 0; i < 5; i++) o += CN(310 + i * 15, 73, 3, '#fff', .8);
      o += R(0, 256, 400, 10, '#C98B4F');                                                        // 조리대 상판
      o += R(0, 266, 400, 56, '#E5C48A') + grid(0, 266, 400, 322, 50, 56, '#B58F55', 2);         // 아래 찬장
      return o;
    }
    if (rid === 'room') {
      o += R(56, 170, 196, 160, '#CDBFE6', 12) + lines('M70 190h168M70 230h168', '#B6A5D6', 2);    // 침대 머리맡 벽판
      o += R(0, 0, 400, 14, '#fff') + lines('M0 14H400', '#CBBDE3', 2);                          // 천장 몰딩
      o += '<polygon points="130,335 270,335 330,500 70,500" fill="#E9DDFB" fill-opacity=".35" stroke="none"/>';   // 포근한 불빛
      return o;
    }
    if (rid === 'bath') {
      o += R(8, 70, 150, 4, '#9FB4BB') + lines('M8 72H158', '#7E959D', 3);                         // 샤워 커튼 봉
      o += R(12, 74, 142, 236, '#BFE3F2', 6) + '<path d="M12 300q18 14 36 0t36 0t36 0t34 0" fill="#BFE3F2" stroke-width="2.5"/>';   // 샤워 커튼
      for (i = 0; i < 6; i++) o += lines('M' + (28 + i * 24) + ' 90V290', '#9DCBE0', 2) + C(24 + i * 25, 73, 4, '#fff', 1.5);
      o += R(300, 66, 64, 22, '#fff', 3) + lines('M308 73H356M308 78H356M308 83H356', '#9FB4BB', 2);   // 환풍구
      o += C(250, 470, 12, '#9FB4BB', 2) + lines('M240 470h20M250 460v20M243 463l14 14M257 463l-14 14', '#6B7F86', 1.5);   // 배수구
      return o;
    }
    if (rid === 'study') {
      o += R(0, 48, 400, 88, '#8E6840') + R(0, 52, 400, 40, '#6F4A2A') + R(0, 96, 400, 36, '#6F4A2A');   // 천장까지 닿는 책장 벽
      o += books(52, 40) + books(96, 36);
      o += R(0, 92, 400, 5, '#8E6840') + R(0, 132, 400, 6, '#8E6840');
      o += R(66, 356, 268, 124, '#A8473B', 12) + R(78, 368, 244, 100, '#A8473B', 8) + lines('M78 368h244v100h-244z', '#E9C46A', 2.5);   // 짙은 붉은 양탄자
      return o;
    }
    if (rid === 'entrance') {
      o += R(0, 0, 400, 14, '#fff') + lines('M0 14H400', '#E6D3B0', 2);
      o += R(150, 68, 100, 36, '#C98B4F', 6) + '<text x="200" y="93" font-size="20" text-anchor="middle" fill="#FFF8E7" stroke="none" font-weight="700">WELCOME</text>';   // 환영 간판
      o += '<polygon points="300,335 352,335 330,500 170,500" fill="#FFF3B0" fill-opacity=".32" stroke="none"/>';   // 문으로 들어오는 햇빛
      return o;
    }
    return o;
  }

  /* ---------- 벽지·바닥 이름 (방마다 다름) ---------- */
  var T = function (a, b, c) { return [a, b, c]; };
  var NAMES = {
    living: { wall: T('크림 몰딩 벽지', '연두 마름모 벽지', '분홍 물방울 벽지'), floor: T('짙은 나무 바닥', '투톤 체크 바닥', '폭신한 크림 카펫') },
    kitchen: { wall: T('노랑 타일 벽', '민트 타일 벽', '분홍 체크 벽'), floor: T('붉은 타일 바닥', '흑백 체크 바닥', '민트·분홍 체크 바닥') },
    room: { wall: T('하늘 구름 벽지', '분홍 하트 벽지', '밤하늘 별 벽지'), floor: T('나무 바닥', '보라 카펫', '분홍 폭신 카펫') },
    bath: { wall: T('하얀 타일 벽', '파도 벽', '비누방울 벽'), floor: T('파란 모자이크 바닥', '조약돌 바닥', '민트 체크 바닥') }
  };
  return { wall: wall, floor: floor, deco: deco, NAMES: NAMES };
})();
