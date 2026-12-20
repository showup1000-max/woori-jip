/* 연습 모드: 구글 시트 없이 이 폰 안에서만 움직이는 가짜 서버입니다.
 * 진짜 서버(Code.gs)와 같은 요청·답 모양을 쓰므로, 화면이 똑같이 동작합니다.
 * 연습 자료는 이 브라우저의 'wj_demo' 칸에만 저장되고 진짜 데이터와 섞이지 않습니다. */
(function () {
  'use strict';
  var KEY = 'wj_demo', SOLO = false, onSave = null;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function realToday() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function addDays(ymd, n) { var t = new Date(ymd + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
  function err(code, message) { var e = new Error(message); e.code = code; return e; }

  function fresh() {
    var t = realToday();
    return {
      today: t, seq: 20,
      users: SOLO ? [{ id: 'A', name: '나', pet: 'dog' }] : [{ id: 'A', name: '정현', pet: 'dog' }, { id: 'B', name: '희정', pet: 'cat' }],
      positions: {},
      items: SOLO ? [] : [
        { id: 'I1', userId: 'A', order: 1, text: '헬스 운동하기', active: true, created: addDays(t, -3) },
        { id: 'I2', userId: 'A', order: 2, text: '물 2잔 마시기', active: true, created: addDays(t, -3) },
        { id: 'I3', userId: 'A', order: 3, text: '책 10쪽 읽기', active: true, created: addDays(t, -3) },
        { id: 'I4', userId: 'B', order: 1, text: '산책 20분', active: true, created: addDays(t, -3) },
        { id: 'I5', userId: 'B', order: 2, text: '영양제 먹기', active: true, created: addDays(t, -3) },
        { id: 'I6', userId: 'A', order: 4, text: '스트레칭 하기', active: true, created: addDays(t, -3) },
        { id: 'I7', userId: 'A', order: 5, text: '일기 쓰기', active: true, created: addDays(t, -3) },
        { id: 'I8', userId: 'B', order: 3, text: '물 2잔 마시기', active: true, created: addDays(t, -3) },
        { id: 'I9', userId: 'B', order: 4, text: '책 10쪽 읽기', active: true, created: addDays(t, -3) },
        { id: 'I10', userId: 'B', order: 5, text: '스트레칭 하기', active: true, created: addDays(t, -3) }
      ],
      checks: {},        // { '2026-12-10': { I1: true } }
      points: SOLO ? 0 : 5000,   // 연습하기는 5000골드로 시작, 혼자하기는 0골드
      purchases: [],     // { id, userId, code, name, paid, slot, owned }
      prices: (window.WJ_PRICES || [])
    };
  }
  function load() { try { var j = JSON.parse(localStorage.getItem(KEY)); if (j && j.users) { j.prices = (window.WJ_PRICES || []); return j; } } catch (e) {} return fresh(); }
  function save(d) { var j = JSON.stringify(d); try { localStorage.setItem(KEY, j); } catch (e) {} if (onSave) { try { onSave(KEY, j); } catch (e) {} } }
  function slotOf(code) { var p = String(code).split('.'); p.pop(); return p.join('.'); }

  // 할 일 개수 제한: 혼자하기 5~10개, 함께하기(연습 포함) 합쳐서 10~20개
  function lim() { return SOLO ? [5, 10] : [10, 20]; }
  function activeN(d) { return d.items.filter(function (i) { return i.active; }).length; }
  // 가격 배율 = (할 일 합계 + 1) × 0.152 (최소 개수보다 적어도 최소 개수로 셈). 한번 오른 배율은 내려가지 않음
  function bump(d) { var w = Math.round((Math.max(lim()[0], activeN(d)) + 1) * 0.152 * 1000) / 1000; d.mult = Math.max(d.mult || 0, w); return d.mult; }

  function dateArg(d, req) {
    var x = req.date;
    if (!x) return d.today;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(x)) throw err('BAD_REQUEST', '날짜 형식이 올바르지 않아요.');
    if (x > d.today) throw err('BAD_REQUEST', '앞으로 올 날짜는 볼 수 없어요.');
    if (x < '2020-01-01') throw err('BAD_REQUEST', '너무 오래된 날짜예요.');
    return x;
  }
  function state(d, date) {
    var n = d.items.filter(function (i) { return i.active; }).length;
    var chk = d.checks[date] || {};
    return JSON.parse(JSON.stringify({
      today: d.today, date: date, users: d.users,
      items: d.items.filter(function (i) { return i.active && (!i.created || i.created <= date); })
        .sort(function (a, b) { return a.userId === b.userId ? a.order - b.order : (a.userId < b.userId ? -1 : 1); })
        .map(function (i) { return { id: i.id, userId: i.userId, order: i.order, text: i.text, checked: !!chk[i.id] }; }),
      points: d.points,
      purchases: d.purchases.filter(function (p) { return p.owned; }),
      positions: d.positions || {},
      prices: d.prices.map(function (p) { return { code: p.code, category: p.category, name: p.name, base: p.base, price: Math.max(1, Math.round(p.base * (d.mult || bump(d)))) }; }),
      config: { baseCount: 10, monthCount: n, multiplier: (d.mult || bump(d)), priceMonth: d.today.slice(0, 7), minItems: lim()[0], maxItems: lim()[1] }
    }));
  }
  function clean(t) {
    var s = (typeof t === 'string') ? t.trim() : '';
    var n = Array.from(s).length;
    if (n < 1 || n > 30) throw err('BAD_REQUEST', '할 일은 1~30글자로 적어 주세요.');
    if (/^[=+\-@]/.test(s)) throw err('BAD_REQUEST', '할 일 맨 앞에는 = + - @ 를 쓸 수 없어요.');
    return s;
  }
  function own(d, req) {
    var it = d.items.filter(function (i) { return i.id === req.itemId && i.active; })[0];
    if (!it) throw err('NO_ITEM', '없어졌거나 지워진 항목이에요. 화면을 새로고침해 주세요.');
    if (it.userId !== req.userId) throw err('NOT_OWNER', '내 항목만 고칠 수 있어요.');
    return it;
  }

  function run(action, req) {
    var d = load(), date = dateArg(d, req), bonus = 0;
    bump(d);
    if (action === 'getState') { /* 읽기만 */ }
    else if (action === 'setCheck') {
      var it = own(d, req);
      if (typeof req.checked !== 'boolean') throw err('BAD_REQUEST', '체크 값이 올바르지 않아요.');
      if (it.created && it.created > date) throw err('BAD_REQUEST', '이 항목은 그날엔 아직 없었어요.');
      var c = d.checks[date] = d.checks[date] || {};
      if (!!c[it.id] !== req.checked) {
        if (!req.checked && d.points < 1) throw err('NO_POINTS', '이미 골드를 써서 체크를 되돌릴 수 없어요. 산 물건을 팔면 되돌릴 수 있어요.');
        c[it.id] = req.checked; d.points += req.checked ? 1 : -1;
      }
    } else if (action === 'addItem') {
      var text = clean(req.text), mine = d.items.filter(function (i) { return i.active && i.userId === req.userId; });
      if (activeN(d) >= lim()[1]) throw err('FULL', '할 일은 ' + (SOLO ? '' : '두 사람 합쳐서 ') + '최대 ' + lim()[1] + '개까지예요.');
      var o = 0; mine.forEach(function (i) { if (i.order > o) o = i.order; });
      d.items.push({ id: 'I' + (d.seq++), userId: req.userId, order: o + 1, text: text, active: true, created: d.today });
    } else if (action === 'renameItem') { own(d, req).text = clean(req.text); }
    else if (action === 'deleteItem') {
      var di = own(d, req);
      if (activeN(d) <= lim()[0]) throw err('MIN', '할 일은 ' + (SOLO ? '' : '두 사람 합쳐서 ') + '최소 ' + lim()[0] + '개가 있어야 해요.');
      var tc = d.checks[d.today];   // 오늘 이 항목으로 받은 골드는 돌려받음 (추가→체크→삭제 반복 방지)
      if (tc && tc[di.id]) { if (d.points < 1) throw err('NO_POINTS', '오늘 이 항목으로 받은 골드를 이미 써서 지울 수 없어요. 산 물건을 팔면 지울 수 있어요.'); tc[di.id] = false; d.points -= 1; }
      di.active = false;
    }
    else if (action === 'buy') {
      var pr = d.prices.filter(function (p) { return p.code === req.code; })[0];
      if (!pr) throw err('NO_ITEM', '가격표에 없는 아이템이에요.');
      var cost = Math.max(1, Math.round(pr.base * bump(d))), slot = slotOf(req.code);
      var ex = d.purchases.filter(function (p) { return p.owned && p.slot === slot; })[0];
      if (ex && ex.code === req.code) throw err('SAME', '이미 이 아이템을 쓰고 있어요.');
      if (ex && req.replace !== true) throw err('OCCUPIED', '이 자리에는 이미 다른 아이템이 있어요. 바꾸려면 교체를 선택해 주세요.');
      var refund = ex ? Math.floor(ex.paid / 2) : 0;
      if (d.points + refund < cost) throw err('NO_POINTS', (cost - d.points - refund) + '골드가 부족해요.');
      if (ex) { ex.owned = false; d.points += refund; }
      d.points -= cost;
      d.purchases.push({ id: 'P' + (d.seq++), userId: req.userId, code: pr.code, name: pr.name, paid: cost, slot: slot, owned: true });
    } else if (action === 'sell') {
      var t = d.purchases.filter(function (p) { return p.id === req.purchaseId && p.owned; })[0];
      if (!t) throw err('NO_ITEM', '이미 팔았거나 없는 구매 기록이에요.');
      t.owned = false; d.points += Math.floor(t.paid / 2);
    } else if (action === 'setPos') {
      if (!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(String(req.slot)) || /^(fence|walls)\./.test(req.slot) || req.slot === 'yard.gate' || req.slot === 'yard.path') throw err('BAD_REQUEST', '이 자리는 옮길 수 없어요.');
      d.positions = d.positions || {}; d.positions[req.slot] = [Math.round(Number(req.dx)) || 0, Math.round(Number(req.dy)) || 0];
    } else if (action === 'resetPos') {
      d.positions = d.positions || {}; (req.slots || []).forEach(function (k) { delete d.positions[k]; });
    } else if (action === 'rename') {
      var nm = clean(req.name), ru = d.users.filter(function (x) { return x.id === req.userId; })[0] || d.users[0];
      ru.name = nm; if (req.pet === 'dog' || req.pet === 'cat') ru.pet = req.pet;
    } else if (action === 'login') {
      d.logins = d.logins || {};
      var lk = req.userId + '|' + d.today;
      if (!d.logins[lk]) { d.logins[lk] = true; d.points += 1; bonus = 1; }
    } else if (action === '_nextDay') { d.today = addDays(d.today, 1); date = d.today; }
    else if (action === '_reset') { d = fresh(); date = d.today; }
    else if (action === '_giveGold') { d.points += Number(req.amount) || 0; }
    else throw err('BAD_REQUEST', '알 수 없는 요청입니다.');
    bump(d);
    save(d);
    var out = state(d, date); out.bonus = bonus;
    return out;
  }
  window.DEMO = {
    setSolo: function (on, cb) { SOLO = !!on; if (SOLO) KEY = 'wj_solo'; onSave = cb || null; },
    call: function (action, req) {
      return new Promise(function (ok, no) {
        setTimeout(function () { try { ok(run(action, req || {})); } catch (e) { no(e); } }, 60);
      });
    }
  };
})();
