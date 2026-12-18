/* 축복의 통로 — 공통 스크립트 (외부 라이브러리 없음) */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* 문의는 큰길브리지 공용 문의 서버로 간다 — 서버가 페이지 주소의 「blessing-channel」을 보고 축복의 통로 메일로 보낸다 */
  var FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwvQ4UJRZklRX7bZB6C0s1yZgSvBAMCVccT580L_1BtiVDyh0DIxShCAvN9McZIB0b7FA/exec';
  var SMS_TO = '010-3057-4863';

  /* 현장 사진 — 고객 구글 드라이브 + 대표 네이버 블로그(축복의통로팀 글) 사진. 출처는 assets/img/SOURCES.md */
  var CATS = { sports: '체육대회 · 운동회', xmas: '성탄 · 송년의 밤', fellowship: '선교회 · 어르신 친교', retreat: '수련회 · 야외', gear: '장비 · 포토존' };
  var PHOTOS = [
    ['b01', 'sports', '전교인 한마음 축제', '여주 실내체육관 · 전교인 체육대회'],
    ['b02', 'sports', '노회 연합 한마음 대행진', '의정부 경민대 실내체육관 · 연합 체육대회'],
    ['b07', 'xmas', '성탄 전교인 송년의 밤', '야광봉과 함께하는 찬양 순서'],
    ['b10', 'fellowship', '어르신 섬김 잔치', '「복음 들고 세상으로」 실버 레크리에이션'],
    ['b03', 'sports', '교회 한마음 체육대회', '실내체육관 · 전교인 체육대회'],
    ['b19', 'retreat', '수련회 캠프파이어', '음성 청소년수련원'],
    ['b04', 'sports', '전교인 미니올림픽', '화성 장안대 실내체육관'],
    ['b09', 'xmas', '교회 대예배실 행사', '예배당 음향 · 발표 순서 진행'],
    ['b13', 'xmas', '남선교회 송년회', '식사 뒤 친교 레크리에이션'],
    ['b05', 'sports', '교회 연합 명랑운동회', '크리스천 전문 MC 진행'],
    ['b08', 'fellowship', '예배당 친교 레크리에이션', '좌석에서 함께하는 순서'],
    ['b18', 'retreat', '야외 전교인 체육대회', '계양 양궁장'],
    ['b11', 'fellowship', '실버 레크리에이션', '교회 친교실 · 어르신 행사'],
    ['b21', 'sports', '전교인 명랑운동회', '에어바운스 · 놀이마당'],
    ['b15', 'xmas', '송년의 밤 무대 순서', '교회 친교실 무대'],
    ['b25', 'retreat', '야외 명랑운동회', '가평 오륜빌리지 · 목회자 리조이스'],
    ['b06', 'sports', '실내체육관 명랑운동회', '교회 연합 체육대회'],
    ['b12', 'fellowship', '어르신과 함께하는 친교', '박수 · 퀴즈 · 건강 레크리에이션'],
    ['b14', 'xmas', '선교회 송년의 밤', '테이블 사이를 함께 움직이는 순서'],
    ['b20', 'sports', '교회 체육대회', '실내체육관 · 전교인 행사'],
    ['b16', 'gear', '명랑운동회 게임 도구', '범퍼볼 · 대형 공 · 음향'],
    ['b17', 'gear', '음향 장비 운영', '디지털 믹서 · 현장 운영'],
    ['b22', 'sports', '대형 체육관 연합 행사', '무대 · 음향 세팅'],
    ['b23', 'gear', '풍선 포토존', '「주안 가족사랑 큰잔치」'],
    ['b24', 'gear', '에어바운스', '찍찍이 벽 · 놀이마당'],
    ['b26', 'sports', '체육대회 응원석', '응원도 함께하는 참여']
  ];

  /* 축복의통로팀 블로그 글 (blog.naver.com/seoulite712 「교회행사(축복의통로팀)」) — 제목 · 날짜 · 주소만 싣는다 */
  var B = 'https://blog.naver.com/seoulite712/';
  var POSTS = [
    ['224471511319', '2026.12.17', '교회 송년회 레크리에이션과 감사 나눔 진행 노하우 — 남선교회 · 여전도회 송년의 밤', 'b13'],
    ['224471509110', '2026.12.14', '교회 성탄 발표회 · 칸타타 준비 노하우 — 리허설과 친교 운영', 'b09'],
    ['224471506709', '2026.12.11', '야외 교회행사 음향 렌탈 — 가평 오륜빌리지 목회자 리조이스 명랑운동회', 'b25'],
    ['224471505440', '2026.12.08', '교회 체육대회 새가족 환영 친교 — 광명 아델포이 장안대 미니올림픽', 'b05'],
    ['224471502092', '2026.12.05', '교회 연합 체육대회 · 송년회 레크리에이션 — 평북노회 경민대 실내체육관', 'b02'],
    ['224471500711', '2026.12.02', '서울 교회 성탄 칸타타 · 크리스마스 발표회 음향과 친교 진행', 'b16'],
    ['224471498287', '2026.11.29', '교회 체육대회 연합행사 진행 후기 — 의정부 경민대 평북노회 명랑운동회', 'b06'],
    ['224471497222', '2026.11.26', '교회 겨울수련회 레크레이션 — 동계 성경학교 공동체 훈련 프로그램', 'b03'],
    ['224471495534', '2026.11.23', '교회 크리스마스 · 송년회 레크리에이션 준비 — 오륜교회 리조이스 후기', 'b17'],
    ['224471493785', '2026.11.20', '남선교회 · 여전도회 송년회 레크레이션 — 친교 설계 노하우', 'b08'],
    ['224471492614', '2026.11.17', '교회 체육대회 실내체육관 대관 · 전체 세팅 노하우', 'b04'],
    ['224471485729', '2026.11.14', '크리스마스 교회 성탄행사 전문 교회MC 진행 노하우', 'b07'],
    ['224457926756', '2026.11.05', '어르신을 위한 실버 레크리에이션 — 건강 · 박수 · 퀴즈 프로그램', 'b10'],
    ['224457902470', '2026.11.04', '크리스마스 성탄절 전교인 송년의 밤 — 칸타타부터 교회 레크리에이션까지', 'b15'],
    ['224457894643', '2026.11.03', '교회 실업인 선교회 · 남선교회 · 여전도회 송년회 레크리에이션', 'b14']
  ];

  /* ===== 머리 · 메뉴 ===== */
  var hd = $('.hd'), totop = $('#totop');
  function onScroll() {
    var y = window.scrollY || 0;
    if (hd) hd.classList.toggle('sc', y > 10);
    if (totop) totop.classList.toggle('on', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (totop) totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  var burger = $('#burger'), sheet = $('#sheet');
  function closeSheet() { if (!sheet) return; sheet.classList.remove('on'); burger.classList.remove('x'); burger.setAttribute('aria-expanded', 'false'); }
  if (burger && sheet) {
    burger.addEventListener('click', function () {
      var on = !sheet.classList.contains('on');
      sheet.classList.toggle('on', on); burger.classList.toggle('x', on); burger.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    $$('a', sheet).forEach(function (a) { a.addEventListener('click', closeSheet); });
  }
  var here = location.pathname.split('/').pop() || 'index.html';
  $$('.menu a').forEach(function (a) { if (a.getAttribute('href') === here) a.classList.add('cur'); });

  /* ===== 히어로 사진 넘기기 ===== */
  var slides = $$('.hero .bg img'), dots = $('.h-dots'), hcap = $('.h-cap'), cur = 0, timer = null;
  if (slides.length) {
    if (dots) dots.innerHTML = slides.map(function (_, k) { return '<button type="button" aria-label="' + (k + 1) + '번째 사진"' + (k ? '' : ' class="on"') + '></button>'; }).join('');
    var show = function (k) {
      slides[cur].classList.remove('on'); cur = (k + slides.length) % slides.length;
      var im = slides[cur]; if (im.getAttribute('data-src')) { im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); }
      im.classList.add('on');
      if (dots) $$('button', dots).forEach(function (b, i) { b.classList.toggle('on', i === cur); });
      if (hcap) hcap.textContent = im.alt;
    };
    if (dots) $$('button', dots).forEach(function (b, k) { b.addEventListener('click', function () { show(k); restart(); }); });
    var restart = function () { clearInterval(timer); if (!reduce) timer = setInterval(function () { show(cur + 1); }, 5200); };
    if (hcap) hcap.textContent = slides[0].alt;
    restart();
  }

  /* ===== 스크롤 등장 ===== */
  var reveals = $$('.reveal');
  function checkReveal() {
    var h = window.innerHeight;
    reveals = reveals.filter(function (el) { if (el.getBoundingClientRect().top < h - 50) { el.classList.add('in'); return false; } return true; });
  }
  if (reduce) reveals.forEach(function (el) { el.classList.add('in'); });
  else { window.addEventListener('scroll', checkReveal, { passive: true }); window.addEventListener('resize', checkReveal); checkReveal(); }

  /* ===== 갤러리 · 라이트박스 ===== */
  var pfx = document.body.getAttribute('data-root') || '';
  function fig(p, k, big) {
    return '<figure' + (big ? ' class="big"' : '') + ' data-k="' + k + '" data-c="' + p[1] + '"><img src="' + pfx + 'assets/img/' + (big ? 'p/' : 't/') + p[0] + '.webp" alt="' + esc(p[2] + ' — ' + p[3]) + '" loading="lazy" decoding="async"><figcaption>' + esc(p[2]) + '<small>' + esc(p[3]) + '</small></figcaption></figure>';
  }
  var lb = $('#lb'), lbI = $('#lbImg'), lbT = $('#lbT'), lbM = $('#lbM'), lbK = 0, box = null;
  function vis() { return $$('figure', box).filter(function (f) { return !f.classList.contains('hide'); }).map(function (f) { return +f.getAttribute('data-k'); }); }
  function openLb(k) { var p = PHOTOS[k]; lbK = k; lbI.src = pfx + 'assets/img/p/' + p[0] + '.webp'; lbI.alt = p[2]; lbT.textContent = p[2]; lbM.textContent = p[3] + ' · ' + CATS[p[1]]; lb.classList.add('on'); document.body.style.overflow = 'hidden'; }
  function closeLb() { lb.classList.remove('on'); document.body.style.overflow = ''; }
  function step(d) { var v = vis(), i = v.indexOf(lbK); if (v.length) openLb(v[(i + d + v.length) % v.length]); }
  function bind(b) { box = b; $$('figure', b).forEach(function (f) { f.addEventListener('click', function () { openLb(+f.getAttribute('data-k')); }); }); }
  if (lb) {
    $('.x', lb).addEventListener('click', closeLb);
    $('.pv', lb).addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
    $('.nx', lb).addEventListener('click', function (e) { e.stopPropagation(); step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
    var sx = 0;
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); });
  }
  var gal = $('#gal');                          // 대문 미리보기 — 앞의 9장
  if (gal) { gal.innerHTML = PHOTOS.slice(0, 9).map(function (p, k) { return fig(p, k, k === 0); }).join(''); bind(gal); }
  var grid = $('#pfGrid');                      // 현장사진 페이지 — 전부 + 분류
  if (grid) {
    grid.innerHTML = PHOTOS.map(function (p, k) { return fig(p, k, false); }).join(''); bind(grid);
    var fl = $('#filters');
    fl.innerHTML = '<button type="button" class="on" data-c="all">전체 ' + PHOTOS.length + '</button>' + Object.keys(CATS).map(function (c) {
      return '<button type="button" data-c="' + c + '">' + CATS[c] + ' ' + PHOTOS.filter(function (p) { return p[1] === c; }).length + '</button>';
    }).join('');
    $$('button', fl).forEach(function (b) {
      b.addEventListener('click', function () {
        var c = b.getAttribute('data-c');
        $$('button', fl).forEach(function (x) { x.classList.toggle('on', x === b); });
        $$('figure', grid).forEach(function (f) { f.classList.toggle('hide', c !== 'all' && f.getAttribute('data-c') !== c); });
      });
    });
  }

  /* ===== 블로그 글 ===== */
  var posts = $('#posts');
  if (posts) {
    var n = +(posts.getAttribute('data-n') || POSTS.length);
    posts.innerHTML = POSTS.slice(0, n).map(function (p) {
      return '<a class="post" href="' + B + p[0] + '" target="_blank" rel="noopener"><div class="ph"><img src="' + pfx + 'assets/img/t/' + p[3] + '.webp" alt="" loading="lazy" decoding="async"></div><div class="bd"><span class="d">' + p[1] + ' · 블로그</span><b>' + esc(p[2]) + '</b></div></a>';
    }).join('');
  }

  /* ===== 문의 보내기 ===== */
  function isMobile() { return /iPhone|iPad|Android/i.test(navigator.userAgent); }
  function send(text, data, done) {
    if (FORM_ENDPOINT) {
      data.at = new Date().toISOString(); data.page = location.href; data.service = '[축복의 통로] 교회행사 문의'; data.message = text;
      // 구글 서버 응답이 몇 초 걸린다 — 기다리다 다시 누르면 메일이 여러 통 가므로, 늦어도 4초 뒤엔 완료로 보여 준다
      var fin = false; var end = function () { if (!fin) { fin = true; done(true); } };
      fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(data) }).catch(function () {}).then(end);
      setTimeout(end, 4000);
      return;
    }
    if (isMobile()) { var ios = /iPhone|iPad/i.test(navigator.userAgent); location.href = 'sms:' + SMS_TO + (ios ? '&' : '?') + 'body=' + encodeURIComponent(text); done(true); return; }
    try { if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {}); } catch (e) {}
    done(false);
  }
  var form = $('#askForm');
  if (form) {
    var btn = $('button[type="submit"]', form), btnHTML = btn.innerHTML, sending = false;
    var pre = (location.hash.match(/type=([^&]+)/) || [])[1];
    if (pre && form.elements.type) form.elements.type.value = decodeURIComponent(pre);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;                                   // 보내는 중에 또 누른 것 — 한 번만 보낸다
      if (form.elements.website && form.elements.website.value) return;   // 스팸 봇 함정
      var d = {}; ['org', 'name', 'tel', 'email', 'type', 'date', 'place', 'people', 'msg'].forEach(function (k) { d[k] = form.elements[k] ? form.elements[k].value.trim() : ''; });
      if (!d.name || !d.tel) { alert('담당자 성함과 연락처는 꼭 적어 주세요.'); (d.name ? form.elements.tel : form.elements.name).focus(); return; }
      if (!$('#fAgree').checked) { alert('개인정보 수집 · 이용에 동의해 주세요.'); return; }
      var text = '[축복의 통로 교회행사 문의]\n교회 · 단체: ' + (d.org || '-') + '\n담당자: ' + d.name + '\n연락처: ' + d.tel + '\n이메일: ' + (d.email || '-') +
        '\n행사 종류: ' + (d.type || '-') + '\n날짜: ' + (d.date || '-') + '\n장소: ' + (d.place || '-') + '\n인원: ' + (d.people || '-') + '\n내용: ' + (d.msg || '-');
      sending = true; btn.disabled = true; btn.textContent = '보내는 중…';
      send(text, { name: d.name + (d.org ? ' (' + d.org + ')' : ''), phone: d.tel, tel: d.tel, email: d.email, type: d.type, date: d.date, place: d.place, people: d.people, title: d.type }, function (ok) {
        form.style.display = 'none';
        var dn = $('#formDone'); dn.classList.add('on');
        if (!ok) $('#doneMsg').innerHTML = '문의 내용을 복사해 두었습니다.<br><b style="font-size:17px">010-3057-4863</b> 으로 문자나 카카오톡에 붙여 넣어 보내 주세요.';
        sending = false; btn.disabled = false; btn.innerHTML = btnHTML;
      });
    });
  }
  var y = $('#yr'); if (y) y.textContent = new Date().getFullYear();
})();
