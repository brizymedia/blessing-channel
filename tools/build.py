# -*- coding: utf-8 -*-
"""축복의 통로 페이지 만들기 — src/*.html(본문)에 공통 머리 · 메뉴 · 바닥을 씌워 루트에 쓴다.
   python tools/build.py
"""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://brizymedia.github.io/blessing-channel'
NAME = '교회행사 전문 축복의 통로'
TEL = '010-3057-4863'
KAKAO = 'https://open.kakao.com/o/sGSpGuUg'
BLOG = 'https://blog.naver.com/seoulite712'
MAIL = 'sh712@daum.net'
ROBOTS = 'noindex,nofollow'          # 시안 — 고객 확정 · 도메인 연결 뒤 index,follow 로

PAGES = {   # 파일: (제목, 설명, 메뉴 이름)
    'index.html':     ('교회행사 전문 축복의 통로 | 전교인 체육대회 · 교회 레크리에이션 · 성탄 송년의 밤 · 수련회',
                       '크리스천 행사 전문가가 예배하는 마음으로 기획 · 진행하는 교회행사 전문 축복의 통로. 전교인 체육대회 · 명랑운동회 · 교제 프로그램 · 성탄 송년의 밤 · 수련회 레크리에이션 · 실버 레크리에이션 · 음향 렌탈. 전국 교회행사 300회 이상. ' + TEL, None),
    'about.html':     ('축복의 통로 소개 | 크리스천 행사 전문 공동체', '교제 프로그램과 교회행사만을 전문으로 하는 크리스천 공동체 축복의 통로를 소개합니다.', '소개'),
    'programs.html':  ('교회행사 프로그램 | 교제 프로그램 BEST10 · 체육대회 · 러브페스티벌', '교제 프로그램 BEST10 · Special BEST7, 전교인 체육대회 · 명랑운동회, 러브페스티벌 · 성탄 · 송년의 밤, 수련회 프로그램 안내.', '프로그램'),
    'portfolio.html': ('현장 사진 | 교회 체육대회 · 송년의 밤 · 실버 레크리에이션', '축복의 통로가 진행한 교회행사 현장 사진입니다.', '현장 사진'),
    'contact.html':   ('예약 · 문의 | 교회행사 전문 축복의 통로', '교회 이름 · 날짜 · 장소 · 인원을 남겨 주시면 진행안과 견적을 보내 드립니다. ' + TEL, '예약 · 문의'),
}
MENU = [('about.html', '소개'), ('programs.html', '프로그램'), ('portfolio.html', '현장 사진'), ('index.html#stories', '행사 이야기'), ('contact.html', '예약 · 문의')]

I_TEL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>'
I_KAKAO = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5c-5 0-9 3.2-9 7.1 0 2.5 1.6 4.7 4.1 5.9l-.9 3.3c-.1.3.3.6.6.4l3.9-2.6c.4 0 .9.1 1.3.1 5 0 9-3.2 9-7.1S17 3.5 12 3.5z"/></svg>'
I_BLOG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9v6M8 9l4 6V9M16 9v6"/></svg>'
I_FORM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M9 3.5h6v3H9zM8.5 11.5l2 2 4-4M8.5 17h7"/></svg>'
I_PIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10.5" r="1.8"/><path d="M21 16l-5-5-8 8"/></svg>'
I_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'

LOGO_SVG = open(ROOT / 'assets/img/favicon.svg', encoding='utf-8').read().replace('<svg ', '<svg aria-hidden="true" ', 1).replace('id="g"', 'id="lg"').replace('url(#g)', 'url(#lg)')

LD = ('{"@context":"https://schema.org","@type":"LocalBusiness","@id":"%s/#business","name":"%s","alternateName":"축복의통로팀",'
      '"url":"%s/","image":"%s/assets/img/og.jpg","logo":"%s/assets/img/favicon.svg",'
      '"description":"교제 프로그램과 교회행사만을 전문으로 하는 크리스천 행사 공동체. 전교인 체육대회 · 명랑운동회 · 교회 레크리에이션 · 성탄 송년의 밤 · 수련회 · 실버 레크리에이션 · 음향 렌탈.",'
      '"telephone":"+82-10-3057-4863","email":"%s","areaServed":"KR","parentOrganization":{"@type":"Organization","name":"에이블커뮤니케이션"},'
      '"sameAs":["%s"],"knowsAbout":["교회행사","전교인 체육대회","교회 레크리에이션","명랑운동회","성탄 송년의 밤","교회 수련회","실버 레크리에이션","러브페스티벌","교제 프로그램"]}'
      ) % (SITE, NAME, SITE, SITE, SITE, MAIL, BLOG)


def head(fn, title, desc):
    url = SITE + '/' + ('' if fn == 'index.html' else fn)
    ld = '<script type="application/ld+json">' + LD + '</script>\n' if fn == 'index.html' else ''
    return f'''<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="{ROBOTS}">
<meta name="theme-color" content="#16233A">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{NAME}">
<meta property="og:locale" content="ko_KR">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
{ld}<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.min.css">
<link rel="stylesheet" href="assets/style.css?v=1">
</head>
<body>
'''


def header():
    menu = '\n      '.join(f'<a href="{h}">{t}</a>' for h, t in MENU)
    sheet = '\n  '.join(f'<a class="m" href="{h}">{t}</a>' for h, t in [('index.html', '처음으로')] + MENU)
    return f'''<header class="hd">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="{NAME} 처음으로">{LOGO_SVG}<span><b>축복의 통로</b><small>교회행사 전문 · 에이블커뮤니케이션</small></span></a>
    <nav class="menu" aria-label="주 메뉴">
      {menu}
    </nav>
    <a class="tel" href="tel:{TEL}" aria-label="전화 {TEL}">{I_TEL}<span>{TEL}</span></a>
    <button class="burger" id="burger" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="sheet"><i></i></button>
  </div>
</header>
<nav class="sheet" id="sheet" aria-label="휴대폰 메뉴">
  {sheet}
  <div class="row"><a class="btn btn-navy" href="tel:{TEL}">{I_TEL}전화 상담</a><a class="btn btn-line" href="{KAKAO}" target="_blank" rel="noopener">{I_KAKAO}카톡 상담</a></div>
</nav>
'''


def footer():
    nav = ''.join(f'<a href="{h}">{t}</a>' for h, t in MENU)
    return f'''
<footer class="ft">
  <div class="wrap">
    <div class="top">
      <a class="logo" href="index.html">{LOGO_SVG}<span><b>축복의 통로</b><small>교회행사 전문 · 에이블커뮤니케이션</small></span></a>
      <nav aria-label="바닥 메뉴">{nav}<a href="{BLOG}" target="_blank" rel="noopener">네이버 블로그</a></nav>
    </div>
    <p class="biz"><span>에이블커뮤니케이션 교회행사 전문팀 「축복의 통로」</span><span>전화 <a href="tel:{TEL}">{TEL}</a></span><span>메일 <a href="mailto:{MAIL}">{MAIL}</a></span><span>상담 매일 08:00 ~ 22:00</span></p>
    <p class="copy">© <span id="yr">2026</span> 축복의 통로. 사진은 축복의 통로가 진행한 행사 현장이며, 얼굴이 드러난 사진은 가려서 싣습니다.</p>
  </div>
</footer>
<nav class="dock" aria-label="빠른 연락">
  <a href="tel:{TEL}">{I_TEL}전화</a>
  <a href="{KAKAO}" target="_blank" rel="noopener">{I_KAKAO}카톡</a>
  <a href="portfolio.html">{I_PIC}현장 사진</a>
  <a class="ask" href="contact.html#askForm">{I_FORM}행사 문의</a>
</nav>
<button class="totop" id="totop" type="button" aria-label="맨 위로">{I_UP}</button>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="사진 크게 보기"><button class="x" type="button" aria-label="닫기">×</button><button class="pv" type="button" aria-label="이전 사진">‹</button><img id="lbImg" alt=""><div class="t"><b id="lbT"></b><small id="lbM"></small></div><button class="nx" type="button" aria-label="다음 사진">›</button></div>
<script src="assets/app.js?v=1"></script>
</body>
</html>
'''


def fill(s):
    for k, v in {'TEL': TEL, 'KAKAO': KAKAO, 'BLOG': BLOG, 'MAIL': MAIL,
                 'I_TEL': I_TEL, 'I_KAKAO': I_KAKAO, 'I_BLOG': I_BLOG, 'I_FORM': I_FORM, 'I_PIC': I_PIC, 'LOGO': LOGO_SVG}.items():
        s = s.replace('{{' + k + '}}', v)
    return s


for fn, (title, desc, _) in PAGES.items():
    body = fill((ROOT / 'src' / fn).read_text(encoding='utf-8'))
    out = head(fn, title, desc) + header() + '<main id="top">\n' + body + '\n</main>' + footer()
    (ROOT / fn).write_text(out, encoding='utf-8', newline='\n')
    print('wrote', fn)

(ROOT / 'robots.txt').write_text('# 시안 — 검색 공개 전까지 막아 둔다\nUser-agent: *\nDisallow: /\n', encoding='utf-8', newline='\n')
