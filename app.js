/* 우리집꾸미기 앱 (1단계: 처음 화면, 연결 설정, 프로필 고르기, 체크리스트, 홈)
 * - 데이터는 구글 시트(앱스 스크립트 서버)에 저장됩니다.
 * - 서버 주소와 인증 번호는 이 폰의 브라우저에만 저장되고, 코드에는 들어 있지 않습니다. */
(function () {
  'use strict';
  // 서버 주소는 비밀이 아니라서 미리 넣어 둡니다. 인증 번호는 넣지 않습니다.
  var DEFAULT_URL = 'https://script.google.com/macros/s/AKfycby8zzaon944N2UXg3j8NrDyvGPtThakUkq68Ngjem04Myj2MqSJ7higVC8kO-KDkBXrmA/exec';

  /* ---------- 폰에 저장하는 작은 메모 ---------- */
  // 연습 모드(주소 끝에 ?demo=1)에서는 진짜 설정(서버 주소·인증 번호·프로필)을 읽지도 쓰지도 않습니다.
  var DEMO_MODE = /[?&]demo=1/.test(window.location.search);
  // 이중 저장: 기본 메모(localStorage) + 예비 저장소(IndexedDB). 한쪽이 지워져도 다른 쪽에서 되살립니다.
  var IDB = {
    open: function () {
      return new Promise(function (ok, no) {
        try { var r = indexedDB.open('wj_store', 1); r.onupgradeneeded = function () { r.result.createObjectStore('kv'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; } catch (e) { no(e); }
      });
    },
    run: function (mode, fn) {
      return IDB.open().then(function (db) { return new Promise(function (ok, no) { var tx = db.transaction('kv', mode), st = tx.objectStore('kv'), q = fn(st); tx.oncomplete = function () { ok(q && q.result); }; tx.onerror = function () { no(tx.error); }; }); });
    },
    get: function (k) { return IDB.run('readonly', function (st) { return st.get(k); }); },
    set: function (k, v) { return IDB.run('readwrite', function (st) { st.put(v, k); }); },
    del: function (k) { return IDB.run('readwrite', function (st) { st.delete(k); }); }
  };
  var LS = {
    get: function (k) { if (DEMO_MODE) return null; try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { if (DEMO_MODE) return; try { window.localStorage.setItem(k, v); } catch (e) {} IDB.set(k, v).catch(function () {}); },
    del: function (k) { if (DEMO_MODE) return; try { window.localStorage.removeItem(k); } catch (e) {} IDB.del(k).catch(function () {}); }
  };

  // 초대 링크로 들어온 경우: 주소 뒤 #join=… 안에 서버 주소와 인증 번호가 들어 있어요. 저장하고 주소창에서는 지웁니다.
  function b64enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function b64dec(t) { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; return JSON.parse(decodeURIComponent(escape(atob(t)))); }
  var JOINED = false;
  if (!DEMO_MODE) {
    var jm = /[#&]join=([A-Za-z0-9_\-]+)/.exec(window.location.hash || '');
    if (jm) {
      try {
        var jd = b64dec(jm[1]);
        if (jd && typeof jd.u === 'string' && jd.u.indexOf('https://script.google.com/') === 0 && typeof jd.t === 'string' && jd.t) {
          LS.set('wj_url', jd.u); LS.set('wj_token', jd.t); LS.set('wj_mode', 'together'); LS.del('wj_user'); JOINED = true;
        }
      } catch (e) {}
      try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {}
    }
  }
  window.addEventListener('hashchange', function () { if (/join=/.test(window.location.hash)) window.location.reload(); });
  // 사용 방식: 'solo'(혼자하기, 이 폰 안에만 저장) / 'together'(친구랑 함께, 구글 시트). 처음 쓰는 사람은 고르게 합니다.
  var MODE = DEMO_MODE ? 'demo' : (LS.get('wj_mode') || (LS.get('wj_token') ? 'together' : ''));
  var SOLO = MODE === 'solo';
  // 할 일 개수 제한: 혼자하기 5~10개, 함께하기 두 사람 합쳐서 10~20개
  function lim() { return SOLO ? { min: 5, max: 10 } : { min: 10, max: 20 }; }
  var TOGETHER_NOTE = '함께하기 안내\n\n• 가격은 두 사람 할 일 개수(합계)에 따라 달라지고, 개수가 늘면 올라가요. 한번 오른 가격은 내려가지 않아요.\n• 함께하기의 골드와 집은 혼자하기 기록과 따로예요. (혼자하기 기록은 이 폰에 그대로 남아요)';

  var S = {
    cfg: { url: LS.get('wj_url') || DEFAULT_URL, token: LS.get('wj_token') || '', user: LS.get('wj_user') || '' },
    state: null,        // 서버에서 받은 전체 상태
    date: '',           // 보고 있는 날짜 (비어 있으면 오늘)
    loginDay: '',       // 접속 보너스를 확인한 날짜
    screen: 'splash',   // splash | loading | setup | pick | main | settings
    tab: 'check',       // check | home | yard | shop
    editing: false,
    sheet: '',          // 열려 있는 물건 창 (자리 이름)
    adding: false,
    pending: 0,         // 서버에 보내는 중인 체크 개수
    busy: false,
    setupMsg: '',
    q: Promise.resolve()
  };

  /* ---------- 화면 그리기 도우미 ---------- */
  function append(el, kid) {
    if (kid === null || kid === undefined || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { append(el, k); }); return; }
    el.appendChild(typeof kid === 'object' ? kid : document.createTextNode(String(kid)));
  }
  function h(tag, props) {
    var el = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.indexOf('on') === 0) el.addEventListener(k.slice(2), v);
      else if (v !== false && v !== null && v !== undefined) el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.className = 'show';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.className = ''; }, 2600);
  }

  /* ---------- 서버와 이야기하기 ---------- */
  function api(action, payload) {
    var body = { token: S.cfg.token, action: action };
    Object.keys(payload || {}).forEach(function (k) { body[k] = payload[k]; });
    if (S.date) body.date = S.date;   // 보고 있는 날짜(비어 있으면 서버가 오늘로 처리)
    if (DEMO_MODE || SOLO) return window.DEMO.call(action, body);   // 연습 모드: 가짜 서버
    return fetch(S.cfg.url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },   // 사전 확인 요청 없이 보내려고 글자 형식으로 보냄
      body: JSON.stringify(body),
      redirect: 'follow'
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) {
        var e = new Error((j && j.message) || '서버가 알 수 없는 답을 보냈어요.');
        e.code = j && j.error;
        throw e;
      }
      return j.data;
    }, function () {
      var e = new Error('인터넷 연결을 확인해 주세요.');
      e.code = 'NETWORK';
      throw e;
    });
  }
  // 서버가 한 번에 한 가지씩만 저장하므로 요청을 줄 세워서 보냅니다.
  function enqueue(fn) {
    var p = S.q.then(fn);
    S.q = p.catch(function () {});
    return p;
  }
  function loadState() {
    return enqueue(function () { return api('getState'); }).then(function (st) { S.state = st; return claimLogin(st); });
  }
  // 접속 보너스: 사람마다 하루 1번. 서버가 이미 줬으면 bonus가 0으로 와요. (옛 서버라서 실패하면 조용히 넘어감)
  function claimLogin(st) {
    var key = S.cfg.user + '|' + st.today;
    if (!S.cfg.user || !userById(S.cfg.user) || S.loginDay === key) return Promise.resolve(st);
    S.loginDay = key;
    return enqueue(function () { return api('login', { userId: S.cfg.user }); }).then(function (st2) {
      S.state = st2;
      if (st2.bonus) { toast('접속 보너스 +1골드!'); if (window.WJSND) window.WJSND.bonus(); }
      return st2;
    }).catch(function () { return st; });
  }
  function handleErr(e) {
    if (e && e.code === 'BAD_TOKEN') {
      S.setupMsg = '인증 번호가 맞지 않아요. 다시 붙여 넣어 주세요.';
      go('setup');
      return;
    }
    toast((e && e.message) || '문제가 생겼어요.');
  }

  /* ---------- 자료 찾기 도우미 ---------- */
  function userById(id) {
    var us = (S.state && S.state.users) || [];
    for (var i = 0; i < us.length; i++) if (us[i].id === id) return us[i];
    return null;
  }
  function itemsOf(uid) {
    return ((S.state && S.state.items) || []).filter(function (it) { return it.userId === uid; });
  }
  function doneCount(list) { return list.filter(function (it) { return it.checked; }).length; }
  function allItems() { return (S.state && S.state.items) || []; }

  /* ---------- 화면 이동 ---------- */
  function go(screen) {
    S.screen = screen;
    if (screen !== 'main') { S.editing = false; S.adding = false; }
    render();
    window.scrollTo(0, 0);
  }
  function render() {
    var app = document.getElementById('app');
    app.innerHTML = '';
    var fn = { splash: splashView, mode: modeView, loading: loadingView, setup: setupView, pick: pickView, main: mainView, settings: settingsView }[S.screen];
    app.appendChild(fn());
    var ni = document.getElementById('ni');
    if (ni) ni.focus();
  }

  /* ---------- 처음 화면 ---------- */
  var DEMO_MAX = 20;   // 연습하기로 들어갈 수 있는 횟수 (이 폰 안에서 셉니다)
  function demoRuns() { try { return Number(window.localStorage.getItem('wj_demo_runs')) || 0; } catch (e) { return 0; } }
  function splashView() {
    var used = demoRuns(), left = Math.max(0, DEMO_MAX - used), out = left <= 0;
    return h('div', { class: 'scr splash' },
      h('div', { class: 'art', html: ART.splash() }),
      h('div', { class: 'go' },
        DEMO_MODE
          ? h('button', { class: 'wood wide', onclick: start }, '연습 시작하기')
          : h('button', { class: 'wood wide', onclick: start }, '시작하기'),
        DEMO_MODE ? null : h('button', { class: 'wood wide ghost' + (out ? ' off' : ''), style: 'margin-top:10px' + (out ? ';opacity:.45' : ''), disabled: out ? 'disabled' : null, onclick: function () {
          if (demoRuns() >= DEMO_MAX) { toast('연습하기는 ' + DEMO_MAX + '번까지만 쓸 수 있어요.'); return; }
          try { window.localStorage.setItem('wj_demo_runs', String(demoRuns() + 1)); } catch (e) {}
          window.location.href = window.location.pathname + '?demo=1';
        } }, out ? '베타 버전 연습하기 (' + DEMO_MAX + '번을 모두 썼어요)' : '베타 버전 연습하기 (남은 횟수 ' + left + '번)')));
  }
  function initSolo() {   // 혼자하기: 이 폰 안의 기록을 열고, 예비 저장소(IndexedDB)에도 복사해 둡니다
    window.DEMO.setSolo(true, function (k, v) { IDB.set(k, v).catch(function () {}); });
    var has = null; try { has = window.localStorage.getItem('wj_solo'); } catch (e) {}
    if (has) { IDB.set('wj_solo', has).catch(function () {}); return Promise.resolve(); }
    return IDB.get('wj_solo').then(function (v) { if (v) { try { window.localStorage.setItem('wj_solo', v); } catch (e) {} } }).catch(function () {});
  }
  function pickMode(m) {
    if (m === 'together' && !DEMO_MODE) {
      var hadSolo = false; try { hadSolo = !!window.localStorage.getItem('wj_solo'); } catch (e) {}
      if (hadSolo && !window.confirm(TOGETHER_NOTE + '\n\n함께하기로 바꿀까요?')) return;
    }
    MODE = m; SOLO = m === 'solo'; LS.set('wj_mode', m); S.state = null; S.loginDay = '';
    if (!SOLO) S.cfg.user = LS.get('wj_user') || '';
    start();
  }
  function modeView() {
    return h('div', { class: 'scr' },
      h('div', { class: 'card', style: 'margin-top:16px;text-align:center' },
        h('h2', null, '어떻게 할까요?'),
        h('p', { class: 'small' }, '나중에 설정에서 바꿀 수 있어요.'),
        h('div', { class: 'fld' }, h('button', { class: 'wood wide on', onclick: function () { pickMode('solo'); } }, '혼자하기')),
        h('p', { class: 'small' }, '나 혼자 체크리스트를 하고 골드로 집을 꾸며요. 기록은 이 폰 안에만 저장돼요.'),
        h('div', { class: 'fld' }, h('button', { class: 'wood wide', onclick: function () { pickMode('together'); } }, '친구랑 함께하기')),
        h('p', { class: 'small' }, '두 사람이 구글 시트로 연결돼서 골드와 집을 같이 써요.')));
  }
  function start() {
    if (!DEMO_MODE && !MODE) { go('mode'); return; }
    if (SOLO) {
      go('loading');
      initSolo().then(function () { S.cfg.user = 'A'; return loadState(); }).then(function () { go('main'); }).catch(function (e) { S.setupMsg = (e && e.message) || '문제가 생겼어요.'; go('mode'); });
      return;
    }
    if (!DEMO_MODE && (!S.cfg.url || !S.cfg.token)) { go('setup'); return; }
    go('loading');
    loadState().then(function () {
      if (!userById(S.cfg.user)) { S.cfg.user = ''; LS.del('wj_user'); go('pick'); } else { go('main'); }
    }).catch(function (e) {
      if (e && e.code === 'BAD_TOKEN') { handleErr(e); return; }
      S.setupMsg = (e && e.message) || '연결하지 못했어요.';
      go('setup');
    });
  }
  function loadingView() {
    return h('div', { class: 'scr' }, h('div', { class: 'card', style: 'margin-top:40px;text-align:center' }, h('h2', null, '불러오는 중이에요…'), h('div', { html: ART.avatar('dog', 'av') + ' ' + ART.avatar('cat', 'av') })));
  }

  /* ---------- 연결 설정 (처음 한 번) ---------- */
  function setupView() {
    var url = h('input', { type: 'url', placeholder: 'https://script.google.com/macros/s/…/exec', value: S.cfg.url, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
    var tok = h('input', { type: 'password', placeholder: '앱 인증 번호 (긴 글자)', value: S.cfg.token, autocomplete: 'off' });
    var msg = h('p', { class: 'err' }, S.setupMsg);
    var btn = h('button', { class: 'wood wide', onclick: function () {
      var u = url.value.trim(), t = tok.value.trim();
      // 친구가 보낸 초대 링크(…#join=…)를 주소 칸이나 번호 칸에 그대로 붙여 넣어도 됩니다
      var jm2 = /[#&]join=([A-Za-z0-9_\-]+)/.exec(u) || /[#&]join=([A-Za-z0-9_\-]+)/.exec(t);
      if (jm2) { try { var jd2 = b64dec(jm2[1]); if (jd2 && typeof jd2.u === 'string' && typeof jd2.t === 'string') { u = jd2.u; t = jd2.t; } } catch (e) {} }
      if (u.indexOf('https://script.google.com/') !== 0) { msg.textContent = '주소가 https://script.google.com/ 으로 시작해야 해요.'; return; }
      if (!t) { msg.textContent = '인증 번호를 붙여 넣어 주세요.'; return; }
      btn.disabled = true; msg.textContent = '';
      S.cfg.url = u; S.cfg.token = t;
      loadState().then(function () {
        LS.set('wj_url', u); LS.set('wj_token', t);
        S.setupMsg = '';
        go(userById(S.cfg.user) ? 'main' : 'pick');
      }).catch(function (e) {
        btn.disabled = false;
        msg.textContent = e.code === 'BAD_TOKEN' ? '인증 번호가 맞지 않아요.' : (e.message || '연결하지 못했어요.');
      });
    } }, '연결 확인');
    var back = h('button', { class: 'wood wide', style: 'margin-top:10px', onclick: function () { MODE = ''; SOLO = false; LS.del('wj_mode'); S.setupMsg = ''; go('mode'); } }, '← 뒤로 (처음 화면으로)');
    return h('div', { class: 'scr' },
      h('div', { class: 'card' },
        h('h2', null, '처음 한 번만 연결해요'),
        h('p', { class: 'small' }, '구글 시트와 이어 주는 서버 주소와 인증 번호를 붙여 넣어 주세요. 이 폰에만 저장돼요. 친구가 보낸 초대 링크가 있으면 아래 "웹 앱 주소" 칸에 링크를 그대로 붙여 넣고 연결 확인을 누르세요.'),
        h('div', { class: 'fld' }, h('label', null, '웹 앱 주소'), url),
        h('div', { class: 'fld' }, h('label', null, '앱 인증 번호'), tok),
        msg, btn, back));
  }

  /* ---------- 프로필 고르기 ---------- */
  function pickView() {
    var users = (S.state && S.state.users) || [];
    return h('div', { class: 'scr' },
      h('div', { class: 'card', style: 'margin-top:20px' },
        h('h2', null, '누구세요?'),
        h('p', { class: 'small' }, '이 폰에서 쓸 프로필을 골라 주세요. 내 프로필의 체크리스트만 고칠 수 있어요.'),
        h('div', { class: 'row', style: 'margin-top:12px' }, users.map(function (u) {
          return h('button', { class: 'pf', onclick: function () {
            S.cfg.user = u.id; LS.set('wj_user', u.id); S.tab = 'check'; claimLogin(S.state).then(function () { go('main'); });
          } }, h('span', { html: ART.avatar(u.pet) }), u.name);
        })),
        DEMO_MODE ? null : h('button', { class: 'wood wide', style: 'margin-top:14px', onclick: function () { MODE = ''; SOLO = false; LS.del('wj_mode'); go('mode'); } }, '← 뒤로 (처음 화면으로)')));
  }


  function soundBtn(label, key) {
    var on = window.WJSND && window.WJSND.get()[key];
    return h('div', { class: 'fld' }, h('button', { class: 'wood wide' + (on ? ' on' : ''), onclick: function () {
      if (!window.WJSND) return;
      if (key === 'sfx') window.WJSND.setSfx(!on); else window.WJSND.setBgm(!on);
      render();
    } }, label + ': ' + (on ? '켜짐' : '꺼짐')));
  }

  /* ---------- 설정 ---------- */
  function settingsView() {
    var u = userById(S.cfg.user);
    return h('div', { class: 'scr' },
      h('div', { class: 'card', style: 'margin-top:12px' },
        h('h2', null, '설정'),
        (S.state && S.state.config) ? h('p', { class: 'small' }, '지금 가격 배율 ×' + Number(S.state.config.multiplier).toFixed(2) + ' (할 일 개수에 따라 올라가고, 내려가지는 않아요)') : null,
        h('p', null, '지금 프로필: ', u ? u.name : '(없음)', DEMO_MODE ? '' : (SOLO ? ' · 혼자하기' : ' · 친구랑 함께')),
        soundBtn('효과음', 'sfx'), soundBtn('배경음악', 'bgm'),
        h('div', { class: 'fld' }, h('button', { class: 'wood wide', onclick: function () {
          var nm = window.prompt('이름을 적어 주세요 (1~8글자)', u ? u.name : '');
          if (nm === null) return; nm = nm.trim();
          if (!nm || Array.from(nm).length > 8 || /^[=+\-@]/.test(nm)) { toast('이름은 1~8글자로, = + - @ 로 시작하지 않게 적어 주세요.'); return; }
          mutate('rename', { name: nm }, '이름을 바꿨어요.');
        } }, '내 이름 바꾸기')),
        SOLO ? null : h('div', { class: 'fld' }, h('button', { class: 'wood wide', onclick: function () { S.cfg.user = ''; LS.del('wj_user'); go('pick'); } }, '프로필 바꾸기')),
        DEMO_MODE ? demoTools() : (SOLO ? null : h('div', { class: 'fld' }, h('button', { class: 'wood wide', onclick: function () { S.setupMsg = ''; go('setup'); } }, '연결 다시 설정'))),
        (!DEMO_MODE && !SOLO && S.cfg.url && S.cfg.token) ? h('div', { class: 'fld' }, h('button', { class: 'wood wide', onclick: inviteFriend }, '친구 초대 링크 보내기')) : null,
        SOLO ? h('p', { class: 'small' }, '친구가 보낸 초대 링크를 열면 자동으로 함께하기로 바뀌어요. 혼자하기 기록은 이 폰에 그대로 남아요.') : null,
        DEMO_MODE ? null : h('div', { class: 'fld' }, h('button', { class: 'wood wide', onclick: function () {
          if (!window.confirm((SOLO ? '혼자하기 기록은 이 폰에 그대로 남아 있어요. ' : '함께하기 기록은 구글 시트에 그대로 남아 있어요. ') + '사용 방식을 다시 고를까요?')) return;
          LS.del('wj_mode'); MODE = ''; SOLO = false; S.state = null; S.loginDay = ''; go('mode');
        } }, '사용 방식 바꾸기')),
        h('div', { class: 'fld' }, h('button', { class: 'wood wide on', onclick: function () { go('main'); } }, '닫기'))));
  }


  /* ---------- 친구 초대 링크 ---------- */
  function inviteFriend() {
    if (!window.confirm('이 링크를 여는 사람은 우리 시트의 기록을 보고 고칠 수 있어요. 믿는 친구에게만, 1:1 대화로 보내 주세요. 링크를 만들까요?')) return;
    var link = window.location.origin + window.location.pathname + '#join=' + b64enc({ u: S.cfg.url, t: S.cfg.token });
    var text = '우리집꾸미기 같이 해요! 이 링크를 폰에서 열고 "시작하기"를 누르세요.';
    if (navigator.share) { navigator.share({ title: '우리집꾸미기 초대', text: text, url: link }).catch(function () {}); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text + '\n' + link).then(function () { toast('초대 링크를 복사했어요. 친구에게 붙여 넣어 보내세요.'); }).catch(function () { window.prompt('아래 글을 복사해서 친구에게 보내세요', text + '\n' + link); }); return; }
    window.prompt('아래 글을 복사해서 친구에게 보내세요', text + '\n' + link);
  }

  /* ---------- 연습 모드 도구 ---------- */
  function demoTools() {
    function run(action, payload, msg, after) {
      enqueue(function () { return api(action, payload || {}); }).then(function (st) {
        S.state = st; if (after) after();
        return claimLogin(st).then(function (st2) { if (!st2.bonus) toast(msg); render(); });
      }).catch(handleErr);
    }
    return h('div', null,
      h('p', { class: 'small' }, '연습 모드예요. 여기서 한 일은 이 브라우저에만 저장되고 진짜 시트에는 들어가지 않아요.'),
      h('div', { class: 'fld' }, h('button', { class: 'wood wide', onclick: function () { run('_nextDay', {}, '하루가 지났어요.', function () { S.date = ''; }); } }, '하루 지나기')),
      h('div', { class: 'fld' }, h('button', { class: 'wood wide', onclick: function () { run('_giveGold', { amount: 100 }, '100골드를 받았어요.'); } }, '골드 +100')),
      h('div', { class: 'fld' }, h('button', { class: 'wood wide', onclick: function () { if (window.confirm('연습 자료를 모두 지우고 처음부터 할까요?')) run('_reset', {}, '처음부터 다시 시작했어요.', function () { S.date = ''; }); } }, '연습 처음부터')),
      h('div', { class: 'fld' }, h('button', { class: 'wood wide', onclick: function () { window.location.href = window.location.pathname; } }, '연습 끝내기')));
  }

  /* ---------- 메인(위·가운데·아래) ---------- */
  function mainView() {
    var items = allItems();
    var top = h('div', { class: 'tp' },
      h('span', { class: 'pill' }, (isToday() ? '오늘' : dateLabel(viewDate()).replace(/ \(.\)/, '')) + ' ' + doneCount(items) + '/' + items.length),
      DEMO_MODE ? h('span', { class: 'pill dm' }, '연습') : null,
      h('span', { class: 'pill c' }, ((S.state && S.state.points) || 0).toLocaleString('ko-KR') + '골드'),
      h('button', { class: 'gear', 'aria-label': '설정', html: ART.GEAR, onclick: function () { go('settings'); } }));
    var body = S.tab === 'check' ? checkView() : S.tab === 'home' ? homeView() : S.tab === 'yard' ? yardView() : shopView();
    return h('div', { class: 'scr', style: 'padding-bottom:0' }, top, body, navView(), S.sheet ? sheetView() : null);
  }
  function navView() {
    var names = ['체크', '홈', '꾸미기', '상점'], keys = ['check', 'home', 'yard', 'shop'];
    return h('div', { class: 'nv' }, names.map(function (n, i) {
      return h('button', { class: 'wood' + (S.tab === keys[i] ? ' on' : ''), onclick: function () {
        S.tab = keys[i]; S.editing = false; S.adding = false; render();
      }, html: ART.icon(n) + '<span>' + n + '</span>' });
    }));
  }


  /* ---------- 날짜 이동 ---------- */
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  function shiftDate(ymd, n) {
    var t = new Date(ymd + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n);
    return t.toISOString().slice(0, 10);
  }
  function viewDate() { return (S.state && (S.state.date || S.state.today)) || ''; }
  function isToday() { return !S.state || viewDate() === S.state.today; }
  function dateLabel(ymd) {
    var t = new Date(ymd + 'T00:00:00Z');
    return (t.getUTCMonth() + 1) + '월 ' + t.getUTCDate() + '일 (' + WD[t.getUTCDay()] + ')';
  }
  function gotoDate(ymd) {
    if (!S.state || !ymd) return;
    if (ymd > S.state.today) { toast('앞으로 올 날짜는 볼 수 없어요.'); return; }
    S.date = ymd === S.state.today ? '' : ymd;
    S.editing = false; S.adding = false;
    loadState().then(function () {
      if (S.date && S.state.date !== S.date) {   // 서버가 옛 버전이면 날짜를 모르고 오늘 것만 보냄 → 잘못 저장되지 않게 되돌림
        S.date = '';
        toast('서버를 새 버전으로 바꿔야 날짜 이동이 돼요.');
        return loadState();
      }
    }).then(render).catch(handleErr);
  }
  function dateBar() {
    var d = viewDate(), today = S.state.today, tdy = d === today;
    var pick = h('input', { type: 'date', class: 'dp', max: today, min: '2020-01-01', value: d, 'aria-label': '날짜 고르기',
      onchange: function () { if (pick.value) gotoDate(pick.value); } });
    return h('div', { class: 'db' },
      h('button', { class: 'wood sm', 'aria-label': '전날', onclick: function () { gotoDate(shiftDate(d, -1)); } }, '‹'),
      h('div', { class: 'dl' }, h('span', null, dateLabel(d)), tdy ? h('b', { class: 'td' }, '오늘') : h('button', { class: 'back', onclick: function () { gotoDate(today); } }, '오늘로'), pick),
      h('button', { class: 'wood sm', 'aria-label': '다음날', disabled: tdy ? 'disabled' : null, onclick: function () { gotoDate(shiftDate(d, 1)); } }, '›'));
  }

  /* ---------- 체크 화면 ---------- */
  function checkView() {
    var me = userById(S.cfg.user);
    var wrap = h('div', null);
    if (!me) return wrap;
    wrap.appendChild(dateBar());
    var L = lim(), tot = allItems().length;
    wrap.appendChild(h('p', { class: 'small', style: 'text-align:center;margin:2px 0 6px' }, '할 일 ' + (SOLO ? '' : '두 사람 합쳐서 ') + tot + '개 (최소 ' + L.min + ' · 최대 ' + L.max + ')'));
    wrap.appendChild(panel(me, true));
    (S.state.users || []).forEach(function (u) { if (u.id !== me.id) wrap.appendChild(panel(u, false)); });
    return wrap;
  }
  function panel(u, mine) {
    var list = itemsOf(u.id), d = doneCount(list), n = list.length;
    var head = h('div', { class: 'ph' },
      h('span', { html: ART.avatar(u.pet, 'av') }),
      h('div', { class: 'nm' }, u.name, mine ? h('span', { class: 'bd' }, '나') : null),
      h('div', null, d + '/' + n),
      mine ? h('button', { class: 'wood sm' + (S.editing ? ' on' : ''), onclick: function () { S.editing = !S.editing; S.adding = false; render(); } }, S.editing ? '완료' : '고치기')
           : h('span', { class: 'lk', html: ART.LOCK + '보기만' }));
    var bar = h('div', { class: 'bar' }, h('i', { style: 'width:' + (n ? Math.round(100 * d / n) : 0) + '%' }));
    var rows = list.map(function (it) { return row(it, mine); });
    if (!n) rows = [h('div', { class: 'empty' }, mine ? '아직 할 일이 없어요. 아래에서 추가해 보세요!' : '아직 할 일이 없어요.')];
    var box = h('div', { class: 'pn ' + (mine ? 'mine' : 'other') }, head, bar, h('div', { class: 'ls' }, rows));
    if (mine) box.appendChild(addRow());
    return box;
  }
  function row(it, mine) {
    var cb = h('button', { class: 'cb' + (it.checked ? ' on' : ''), 'aria-label': '체크', html: ART.CHECK, onclick: function () { toggle(it); } });
    if (mine && S.editing) {
      var inp = h('input', { value: it.text, maxlength: '30', onchange: function () { rename(it, inp.value); } });
      return h('div', { class: 'rw' }, cb, inp, h('button', { class: 'tr', 'aria-label': '지우기', html: ART.TRASH, onclick: function () { remove(it); } }));
    }
    return h('div', { class: 'rw' }, cb, h('span', { class: 'tx' + (it.checked ? ' dn' : '') }, it.text));
  }
  function addRow() {
    if (allItems().length >= lim().max) return h('div', { class: 'ad' }, h('span', { class: 'small' }, '할 일이 가득 찼어요 (최대 ' + lim().max + '개)'));
    if (!S.adding) return h('div', { class: 'ad' }, h('button', { class: 'addb', onclick: function () { S.adding = true; S.editing = false; render(); } }, '+ 할 일 추가'));
    var inp = h('input', { id: 'ni', placeholder: '새 할 일', maxlength: '30', onkeydown: function (e) { if (e.key === 'Enter') doAdd(inp.value); } });
    return h('div', { class: 'ad' }, inp,
      h('button', { class: 'wood sm on', onclick: function () { doAdd(inp.value); } }, '추가'),
      h('button', { class: 'wood sm', onclick: function () { S.adding = false; render(); } }, '취소'));
  }

  /* ---------- 체크·추가·고치기·지우기 ---------- */
  function toggle(it) {
    var owner = userById(it.userId);
    if (it.userId !== S.cfg.user) { toast((owner ? owner.name : '상대') + '님의 목록은 볼 수만 있어요.'); return; }
    var want = !it.checked;
    if (!want && ((S.state && S.state.points) || 0) < 1) { toast('이미 골드를 써서 체크를 되돌릴 수 없어요. 산 물건을 팔면 되돌릴 수 있어요.'); return; }
    it.checked = want;
    S.state.points += want ? 1 : -1;
    S.pending++;
    render();
    enqueue(function () { return api('setCheck', { userId: S.cfg.user, itemId: it.id, checked: want }); }).then(function (st) {
      S.pending--;
      if (S.pending === 0) { S.state = st; render(); }
    }).catch(function (e) {
      S.pending--;
      handleErr(e);
      loadState().then(render).catch(function () {});   // 실패하면 서버 기준으로 되돌림
    });
  }
  function mutate(action, payload, okMsg) {
    if (S.busy) return;
    S.busy = true;
    enqueue(function () { return api(action, Object.assign({ userId: S.cfg.user }, payload)); }).then(function (st) {
      S.state = st; S.busy = false;
      if (okMsg) toast(okMsg);
      render();
    }).catch(function (e) {
      S.busy = false; handleErr(e);
      loadState().then(render).catch(function () {});
    });
  }
  function doAdd(text) {
    text = (text || '').trim();
    if (!text) { toast('내용을 적어 주세요.'); return; }
    S.adding = false;
    mutate('addItem', { text: text }, '추가했어요!');
  }
  function rename(it, text) {
    text = (text || '').trim();
    if (!text) { toast('내용을 비워 둘 수 없어요.'); render(); return; }
    mutate('renameItem', { itemId: it.id, text: text }, '바꿨어요.');
  }
  function remove(it) {
    if (allItems().length <= lim().min) { toast('할 일은 ' + (SOLO ? '' : '두 사람 합쳐서 ') + '최소 ' + lim().min + '개가 있어야 해요.'); return; }
    if (!window.confirm('"' + it.text + '" 항목을 지울까요?')) return;
    mutate('deleteItem', { itemId: it.id }, '지웠어요.');
  }

  /* ---------- 홈 ---------- */
  function homeView() {
    var items = allItems(), d = doneCount(items), n = items.length;
    return h('div', null,
      (function () {
        var map = {}, ob = ownedBySlot();
        Object.keys(ob).forEach(function (k) { map[k] = ob[k].tier; });
        var hasAny = Object.keys(map).length > 0;
        if (!hasAny) return h('div', { class: 'yard', html: ART.yard(d === n && n > 0 ? '모두 해냈어요!' : '오늘도 화이팅!') });
        var b = h('div', { class: 'yardbox', html: CAT.yardSvg(map) });
        applyOff(b, map);
        b.addEventListener('click', function () { S.tab = 'yard'; render(); });
        return b;
      })(),
      h('div', { class: 'card' },
        h('h2', null, '오늘 체크 ' + d + '/' + n),
        h('div', { class: 'prog' }, h('i', { style: 'width:' + (n ? Math.round(100 * d / n) : 0) + '%' })),
        h('button', { class: 'wood wide', onclick: function () { S.tab = 'check'; render(); } }, '체크하러 가기')),
      pctCard());
  }

  /* ---------- 꾸미기: 마당·상점·설치율 ---------- */
  function priceIdx() {
    var m = {};
    ((S.state && S.state.prices) || []).forEach(function (p) { m[p.code] = p; });
    return m;
  }
  function slotOfCode(code) { var a = code.split('.'); var t = +a.pop(); return { slot: a.join('.'), tier: t }; }
  function ownedBySlot() {   // 자리 → { tier, purchase }
    var m = {};
    ((S.state && S.state.purchases) || []).forEach(function (p) { var x = slotOfCode(p.code); m[x.slot] = { tier: x.tier, purchase: p }; });
    return m;
  }
  function placePct(place) {   // 설치율 = 가진 물건의 기본가 합 ÷ 최고가 합
    var idx = priceIdx(), total = 0, own = 0;
    if (!place.ready) return { pct: 0, own: 0, total: place.budget };
    Object.keys(idx).forEach(function (c) {
      var p = idx[c];
      if (place.cats.indexOf(p.category) < 0) return;
      if (/\.3$/.test(c)) total += p.base;
    });
    ((S.state && S.state.purchases) || []).forEach(function (pu) {
      var p = idx[pu.code];
      if (p && place.cats.indexOf(p.category) >= 0) own += p.base;
    });
    return { pct: total ? Math.min(100, Math.round(100 * own / total)) : 0, own: own, total: total };
  }
  function allPct() {
    var own = 0, total = 0;
    CAT.PLACES.forEach(function (pl) { var r = placePct(pl); own += r.own; total += r.total; });
    return total ? Math.round(100 * own / total) : 0;
  }
  function pctBar(label, r, ready) {
    return h('div', { class: 'pr' },
      h('div', { class: 'pt' }, h('span', null, label), h('b', null, ready === false ? '준비 중' : r.pct + '%')),
      h('div', { class: 'prog' }, h('i', { style: 'width:' + (ready === false ? 0 : r.pct) + '%' })));
  }
  function pctCard() {
    var kids = [h('h2', null, '우리집 설치율 ' + allPct() + '%')];
    CAT.PLACES.forEach(function (pl) { kids.push(pctBar(pl.name, placePct(pl), pl.ready !== false)); });
    return h('div', { class: 'card' }, kids);
  }
  /* ---------- 위치 조정 (물건을 끌어서 옮기기, 이 폰에 저장) ---------- */
  var OFFL = {};   // 이 폰에만 저장한 위치 (서버가 위치 저장을 못 하는 옛 버전일 때 대신 씁니다)
  try { OFFL = JSON.parse(LS.get('wj_off') || '{}') || {}; } catch (e) { OFFL = {}; }
  function offs() { return (S.state && S.state.positions) || OFFL; }   // 서버가 주는 위치가 있으면 두 사람이 같이 봅니다
  function setOff(slot, v) {
    OFFL[slot] = v; LS.set('wj_off', JSON.stringify(OFFL));
    if (S.state && S.state.positions) S.state.positions[slot] = v;
    if (!SOLO && !DEMO_MODE && !(S.state && S.state.positions)) return;
    enqueue(function () { return api('setPos', { userId: S.cfg.user, slot: slot, dx: v[0], dy: v[1] }); }).then(function (st) { if (st && st.positions && S.state) S.state.positions = st.positions; }).catch(function () {});
  }
  function clearOff(test) {
    var ks = Object.keys(offs()).filter(test);
    ks.forEach(function (k) { delete OFFL[k]; if (S.state && S.state.positions) delete S.state.positions[k]; });
    LS.set('wj_off', JSON.stringify(OFFL));
    if (ks.length && (SOLO || DEMO_MODE || (S.state && S.state.positions))) enqueue(function () { return api('resetPos', { userId: S.cfg.user, slots: ks }); }).catch(function () {});
  }
  function movable(slot) { return !/^(fence\.|walls\.)/.test(slot) && slot !== 'yard.gate' && slot !== 'yard.path'; }
  function applyOff(box, map) {
    var els = box.querySelectorAll('[data-slot]');
    for (var i = 0; i < els.length; i++) {
      var sl = els[i].getAttribute('data-slot'), o = offs()[sl];
      if (o && Math.abs(o[0]) < 700 && Math.abs(o[1]) < 700 && map[sl] && movable(sl)) els[i].setAttribute('transform', 'translate(' + o[0] + ',' + o[1] + ')');
    }
  }
  function enableDrag(box, map) {
    var svg = box.querySelector('svg'), els = box.querySelectorAll('[data-slot]');
    box.style.touchAction = 'none'; svg.style.touchAction = 'none';   // 옮기는 동안 화면이 같이 밀리지 않게
    function mark(slot) {
      for (var i = 0; i < els.length; i++) {
        var sl = els[i].getAttribute('data-slot');
        els[i].style.outline = '';
        els[i].style.filter = (slot && sl === slot) ? 'drop-shadow(0 0 3px #E85D75) drop-shadow(0 0 6px #F2B84B)' : '';
      }
    }
    for (var i = 0; i < els.length; i++) {
      var sl = els[i].getAttribute('data-slot');
      if (map[sl] && movable(sl)) { els[i].style.touchAction = 'none'; els[i].style.cursor = 'grab'; els[i].classList.add('movable'); }
    }
    mark(S.selSlot);
    function elOf(slot) { return box.querySelector('[data-slot="' + slot + '"]'); }
    function k() { var vb = svg.viewBox.baseVal; return vb.width / svg.getBoundingClientRect().width; }
    function fit(el, o) {   // 방·마당 밖으로 나가지 않게, 가장자리까지는 끝까지 갑니다
      var sb = svg.getBoundingClientRect(), kk = k();
      el.setAttribute('transform', 'translate(' + o[0] + ',' + o[1] + ')');
      var r = el.getBoundingClientRect();
      var ex = Math.max(0, sb.left - r.left) - Math.max(0, r.right - sb.right), ey = Math.max(0, sb.top - r.top) - Math.max(0, r.bottom - sb.bottom);
      if (ex || ey) { o = [Math.round(o[0] + ex * kk), Math.round(o[1] + ey * kk)]; el.setAttribute('transform', 'translate(' + o[0] + ',' + o[1] + ')'); }
      return o;
    }
    box.addEventListener('pointerdown', function (e) {
      var el = e.target.closest ? e.target.closest('[data-slot]') : null;
      var slot = el ? el.getAttribute('data-slot') : '';
      var onItem = !!(el && map[slot] && movable(slot));
      var inv = svg.getScreenCTM().inverse();
      function pt(ev) { var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform(inv); }
      if (!onItem) {   // 빈 곳을 누르면: 골라 둔 물건이 그 자리로 한 번에 옮겨져요
        if (!S.selSlot || !elOf(S.selSlot)) return;
        e.preventDefault();
        var sel = elOf(S.selSlot), cur = (offs()[S.selSlot] || [0, 0]), bb = sel.getBBox(), p = pt(e);
        var o = fit(sel, [Math.round(p.x - (bb.x + bb.width / 2)), Math.round(p.y - (bb.y + bb.height / 2))]);
        setOff(S.selSlot, o);
        return;
      }
      e.preventDefault();
      var p0 = pt(e), base = (offs()[slot] || [0, 0]).slice(), last = base.slice(), moved = false;
      try { el.setPointerCapture(e.pointerId); } catch (x) {}
      el.style.opacity = '.85';
      function move(ev) {
        var p = pt(ev), dx = p.x - p0.x, dy = p.y - p0.y;
        if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
        moved = true;
        last = fit(el, [Math.round(base[0] + dx), Math.round(base[1] + dy)]);
      }
      function up() {
        el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
        el.style.opacity = '';
        if (moved) setOff(slot, last);
        S.selSlot = slot; mark(slot);   // 눌러서 골라 둔 물건
      }
      el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
  }
  function editBar(prefixTest) {
    return h('div', { class: 'card', style: 'padding:8px 12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between' },
      h('button', { class: 'chip' + (S.move ? ' on' : ''), onclick: function () { S.move = !S.move; S.selSlot = ''; render(); } }, S.move ? '위치 조정 끄기' : '위치 조정'),
      S.move ? h('button', { class: 'chip', onclick: function () {
        clearOff(prefixTest); render();
      } }, '원래대로') : h('span', { class: 'small' }, '산 물건을 끌어서 옮길 수 있어요'),
      S.move ? h('span', { class: 'small', style: 'flex-basis:100%;margin-top:4px' }, '끌어서 끝까지 옮기거나, 물건을 한 번 누른 뒤 옮길 곳을 누르면 바로 이동해요.') : null);
  }
  function wireBox(box, map, prefixTest) {
    applyOff(box, map);
    if (S.move) enableDrag(box, map);
    box.addEventListener('click', function (e) {
      if (S.move) return;
      var el = e.target.closest ? e.target.closest('[data-slot]') : null;
      if (el) { S.sheet = el.getAttribute('data-slot'); render(); }
    });
  }

  function placeChips() {   // 마당·방 고르는 줄 (옆으로 밀 수 있음)
    var ids = ['yard'].concat(CAT.ROOM_ORDER), kids = ids.map(function (id) {
      var nm = id === 'yard' ? '마당' : CAT.ROOMS[id].name;
      return h('button', { class: 'chip' + ((S.place || 'yard') === id ? ' on' : ''), onclick: function () { S.place = id; S.sheet = ''; S.selSlot = ''; render(); } }, nm);
    });
    return h('div', { class: 'chips' }, kids);
  }
  function placeById(id) { return CAT.PLACES.filter(function (p) { return p.id === id; })[0]; }
  function roomView(rid) {
    var map = {}, ob = ownedBySlot();
    Object.keys(ob).forEach(function (k) { map[k] = ob[k].tier; });
    var box = h('div', { class: 'roombox', html: CAT.roomSvg(rid, map) });
    wireBox(box, map);
    return h('div', null,
      placeChips(),
      editBar(function (k) { return k.indexOf(rid + '.') === 0 || k === 'pets.' + rid; }),
      h('div', { class: 'card', style: 'padding:8px 12px' }, pctBar(CAT.ROOMS[rid].name + ' 설치율', placePct(placeById(rid)))),
      box,
      h('p', { class: 'small', style: 'text-align:center' }, '점선 자리나 물건을 누르면 사고 팔 수 있어요. 벽지·바닥·펫도 눌러 보세요.'));
  }
  function yardView() {
    if (S.place && S.place !== 'yard') return roomView(S.place);
    var map = {}, ob = ownedBySlot();
    Object.keys(ob).forEach(function (k) { map[k] = ob[k].tier; });
    var box = h('div', { class: 'yardbox', html: CAT.yardSvg(map) });
    wireBox(box, map);
    var yp = placePct(CAT.PLACES[0]);
    return h('div', null,
      placeChips(),
      editBar(function (k) { return k.indexOf('yard.') === 0; }),
      h('div', { class: 'card', style: 'padding:8px 12px' }, pctBar('우리 마당 설치율', yp)),
      box,
      h('p', { class: 'small', style: 'text-align:center' }, '점선 자리나 물건을 누르면 사고 팔 수 있어요.'));
  }
  function shopView() {
    var ob = ownedBySlot(), idx = priceIdx(), rows = [], pid = S.place || 'yard', pl = placeById(pid);
    function row(slot, name, tiers) {
      var cur = ob[slot], first = idx[slot + '.1'];
      return h('button', { class: 'srow', onclick: function () { S.sheet = slot; render(); } },
        h('span', { class: 'sn' }, name),
        h('span', { class: 'ss' }, cur ? (tiers[cur.tier - 1] + ' (' + cur.tier + '/3)') : '비어 있음'),
        h('b', null, first ? first.price + '골드~' : ''));
    }
    var title, note = '';
    if (pid === 'yard') {
      CAT.YARD.forEach(function (sl) { rows.push(row('yard.' + sl.id, sl.name, sl.t)); });
      var fo = 0; for (var i = 1; i <= CAT.FENCE_N; i++) if (ob['fence.' + (i < 10 ? '0' + i : i)]) fo++;
      title = '마당 상점'; note = '울타리 ' + fo + '/' + CAT.FENCE_N + '칸 · 울타리는 꾸미기 탭의 마당에서 칸을 눌러 사요.';
    } else {
      CAT.roomSlots(pid).forEach(function (r) { rows.push(row(r.slot, r.name, r.tiers)); });
      title = CAT.ROOMS[pid].name + ' 상점'; note = '물건을 누르면 등급을 고르고 사고 팔 수 있어요.';
    }
    return h('div', null,
      placeChips(),
      h('div', { class: 'card' }, h('h2', null, title), h('p', { class: 'small' }, note), rows),
      h('div', { class: 'card', style: 'padding:8px 12px' }, pctBar(pl.name + ' 설치율', placePct(pl))));
  }
  function sheetView() {
    var slot = S.sheet, info = CAT.slotInfo(slot);
    if (!info) { S.sheet = ''; return null; }
    var idx = priceIdx(), cur = ownedBySlot()[slot], pts = (S.state && S.state.points) || 0;
    function close() { S.sheet = ''; render(); }
    var cards = [1, 2, 3].map(function (t) {
      var code = slot + '.' + t, pr = idx[code], isCur = cur && cur.tier === t;
      if (!pr) return null;
      var refund = cur ? Math.floor(cur.purchase.paid / 2) : 0, need = pr.price - refund;
      var label = isCur ? '사용 중' : cur ? '바꾸기 (' + (need >= 0 ? '+' + need : need) + ')' : '사기';
      return h('div', { class: 'tc' + (isCur ? ' cur' : '') },
        h('div', { html: CAT.preview(slot, t) }),
        h('div', { class: 'tn' }, info.tiers[t - 1]),
        h('div', { class: 'tp2' }, pr.price + '골드'),
        h('button', { class: 'wood sm2' + (isCur ? '' : ' on'), disabled: isCur ? 'disabled' : null, onclick: function () {
          if (isCur) return;
          if (pts < need) { toast((need - pts) + '골드가 더 필요해요.'); return; }
          S.sheet = '';
          mutate('buy', { code: code, replace: !!cur }, cur ? '바꿨어요!' : '샀어요!');
        } }, label));
    });
    var sell = cur ? h('button', { class: 'wood wide', style: 'margin-top:10px', onclick: function () {
      if (!window.confirm('팔면 ' + Math.floor(cur.purchase.paid / 2) + '골드를 돌려받아요 (산 가격의 절반). 팔까요?')) return;
      S.sheet = '';
      mutate('sell', { purchaseId: cur.purchase.id }, Math.floor(cur.purchase.paid / 2) + '골드를 받았어요.');
    } }, '팔기 (+' + Math.floor(cur.purchase.paid / 2) + '골드)') : null;
    return h('div', { class: 'sheetbg', onclick: function (e) { if (e.target === e.currentTarget) close(); } },
      h('div', { class: 'sheet' },
        h('div', { class: 'sh' }, h('h2', null, info.name), h('button', { class: 'x', 'aria-label': '닫기', onclick: close }, '✕')),
        h('p', { class: 'small' }, '내 골드 ' + pts.toLocaleString('ko-KR') + ' · 바꾸면 기존 것은 산 가격의 절반을 돌려받아요.'),
        h('div', { class: 'tcs' }, cards), sell));
  }

  function soonView(name) {
    return h('div', { class: 'card', style: 'text-align:center;margin-top:20px' },
      h('h2', null, name + '은(는) 곧 열려요!'),
      h('p', null, '지금은 체크리스트를 먼저 쓰고, 골드를 모아 두세요.'),
      h('div', { html: ART.avatar('dog', 'av') + ' ' + ART.avatar('cat', 'av') }));
  }

  /* ---------- 새로 받아오기 (상대 체크가 보이게) ---------- */
  function typing() {
    var a = document.activeElement;
    return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA');
  }
  function refresh() {
    if (S.screen !== 'main' || S.move || S.adding || S.editing || S.busy || S.pending > 0 || typing()) return;
    loadState().then(function () { if (S.screen === 'main' && !typing()) render(); }).catch(function () {});
  }
  setInterval(refresh, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(); });

  /* ---------- 시작 ---------- */
  render();
  if (JOINED) setTimeout(function () { window.alert(TOGETHER_NOTE); }, 400);
  if (!DEMO_MODE) {
    if (MODE) IDB.set('wj_mode', MODE).catch(function () {});
    // 브라우저가 저장 내용을 함부로 지우지 못하게 요청
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}
    // 기본 메모가 비었으면 예비 저장소에서 되살리고, 있으면 예비 저장소에도 복사
    ['wj_url', 'wj_token', 'wj_user', 'wj_mode'].forEach(function (k) {
      var cur = LS.get(k);
      if (cur) { IDB.set(k, cur).catch(function () {}); return; }
      IDB.get(k).then(function (v) {
        if (!v) return;
        try { window.localStorage.setItem(k, v); } catch (e) {}
        if (k === 'wj_url') S.cfg.url = v; else if (k === 'wj_token') S.cfg.token = v; else if (k === 'wj_user') S.cfg.user = v; else if (k === 'wj_mode' && !MODE) { MODE = v; SOLO = v === 'solo'; }
      }).catch(function () {});
    });
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
