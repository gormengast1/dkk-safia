"""Генератор статических страниц справочника ДКК."""
import json, html, datetime, os
from data import PEOPLE, BY, TEAMS, TEAM, ROUTE, LINKS, FACTORY, SANITARY_DUTIES, TRAINEES, CHECKLIST, ASK, GLOSSARY

OUT = '/home/claude/build/out/'
from PIL import Image as _PI
def wh(src):
    try:
        w, h = _PI.open(OUT + src).size; return f'width="{w}" height="{h}"'
    except Exception: return ''
TODAY = datetime.date(2026, 11, 29)
V = '4'
e = lambda s: html.escape(s or '', quote=True)
MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
SIGNS = [(119, 'capricorn', 'Козерог'), (218, 'aquarius', 'Водолей'), (320, 'pisces', 'Рыбы'), (419, 'aries', 'Овен'),
         (520, 'taurus', 'Телец'), (620, 'gemini', 'Близнецы'), (722, 'cancer', 'Рак'), (822, 'leo', 'Лев'),
         (922, 'virgo', 'Дева'), (1022, 'libra', 'Весы'), (1121, 'scorpio', 'Скорпион'), (1221, 'sagittarius', 'Стрелец'),
         (1231, 'capricorn', 'Козерог')]

def plural(n, f):
    if 11 <= n % 100 <= 14: return f[2]
    return f[0] if n % 10 == 1 else f[1] if 2 <= n % 10 <= 4 else f[2]

def bday_text(md):
    m, d = map(int, md.split('-')); return f'{d} {MONTHS[m-1]}'

def sign(md):
    m, d = map(int, md.split('-'))
    return next((i, n) for end, i, n in SIGNS if m * 100 + d <= end)

def tenure(hire):
    if not hire: return None
    y, m, d = map(int, hire.split('-'))
    total = max(0, (TODAY.year - y) * 12 + TODAY.month - m - (1 if d > 1 else 0))
    a, b = divmod(total, 12)
    return f'{a} {plural(a, ["год","года","лет"])} {b} {plural(b, ["месяц","месяца","месяцев"])}'

def days_until(md):
    m, d = map(int, md.split('-'))
    b = datetime.date(TODAY.year, m, d)
    if b < TODAY: b = datetime.date(TODAY.year + 1, m, d)
    return (b - TODAY).days

def countdown(md):
    n = days_until(md)
    return 'Сегодня день рождения' if n == 0 else f'через {n} {plural(n, ["день","дня","дней"])}'

NAV = [('index.html', 'Главная'), ('novichku.html', 'Новичку'), ('structure.html', 'Руководство'), ('teams.html', 'Команды'), ('basic-rules.html', 'Правила'),
       ('useful-information.html', 'Обучение'), ('work-groups.html', 'Чаты'), ('world-around-us.html', 'Фабрика'), ('important-links.html', 'Ссылки')]

def team_of(p):
    return TEAM.get(p.get('team'))

def layout(file, title, body, desc='Справочник нового сотрудника Департамента контроля качества Safia', home=False, extra_js=''):
    cur = 'teams.html' if file.startswith('dkk-') else file
    nav = ''.join(f'<a href="{h}"{" aria-current=page" if h == cur else ""}>{t}</a>' for h, t in NAV)
    return f'''<!doctype html>
<html lang="ru" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)} · ДКК Safia</title>
<meta name="description" content="{e(desc)}">
<meta name="theme-color" content="#1f5f38">
<link rel="stylesheet" href="assets/site.css?v={V}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='18' fill='%231f5f38'/%3E%3Ctext x='32' y='41' font-family='Arial' font-weight='900' font-size='22' fill='white' text-anchor='middle'%3EДКК%3C/text%3E%3C/svg%3E">
<script>document.documentElement.classList.remove('no-js');</script>
</head>
<body class="{'home' if home else 'page'}">
<a class="skip" href="#main">К содержанию</a>
<header class="bar{'' if home else ' solid'}" id="bar"><div class="wrap">
<a class="brand" href="index.html" aria-label="ДКК Safia — на главную"><span class="brand-mark">ДКК</span><span><b>Safia</b><small>контроль качества</small></span></a>
<nav class="nav" id="nav" aria-label="Разделы">{nav}</nav>
<button class="icon-btn search-btn" type="button" data-search-open aria-label="Поиск по справочнику"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Поиск</span><kbd>/</kbd></button>
<button class="icon-btn menu-btn" type="button" aria-controls="nav" aria-expanded="false" data-menu aria-label="Меню"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</div></header>
<main id="main">
{body}
</main>
<footer class="foot"><div class="wrap">
<div><b>Качество — это результат совместной работы каждого из нас.</b>Справочник нового сотрудника · Департамент контроля качества Safia<br>Тексты, фото и данные — из <a href="https://quality-department-guide.kolmykovae2411.chatgpt.site/" target="_blank" rel="noopener">оригинального справочника ДКК</a>. Это экспериментальная 3D-версия.</div>
<div class="visits"><span class="visit-wrap" hidden>Посещений: <strong data-visit-total>—</strong> · </span><a href="https://t.me/Safiabakery" target="_blank" rel="noopener">Telegram Safia</a></div>
</div></footer>
<div class="search" id="search" role="dialog" aria-modal="true" aria-label="Поиск"><div class="search-box">
<input type="search" id="search-input" placeholder="Имя, команда, СанПиН, правило…" autocomplete="off" aria-controls="search-list">
<ul class="search-list" id="search-list" role="listbox"></ul></div></div>
<div class="drawer" id="drawer" aria-hidden="true"><div class="scrim" data-close></div>
<aside class="sheet" role="dialog" aria-modal="true" aria-labelledby="drawer-name" tabindex="-1"><button class="icon-btn x" type="button" data-close aria-label="Закрыть">✕</button><div id="drawer-body"></div></aside></div>
<script src="assets/data.js?v={V}"></script>
<script src="assets/site.js?v={V}" defer></script>
{extra_js}
</body></html>'''

def chip_team(tid, small=False):
    t = TEAM[tid]
    return f'<a class="chip t" style="background:{t["color"]}" href="{tid}.html">ДКК-{t["num"]}{"" if small else " · " + e(t["short"])}</a>'

def face(pid):
    p = BY[pid]
    return f'<button class="face" type="button" data-person="{pid}"><img src="{p["photo"]}" alt="" loading="lazy" width="28" height="28">{e(p["name"].split()[0] + " " + p["name"].split()[1][0] + ".")}</button>'

def person_card(pid, anchor=None, team_ctx=None):
    p = BY[pid]
    tags = []
    if p.get('lead'): tags.append('<span class="chip lead">Лидер команды</span>')
    if p.get('deputy'): tags.append('<span class="chip">Заместитель</span>')
    if p.get('sublead'): tags.append('<span class="chip lead">Лидер подгруппы</span>')
    if p.get('trainee'): tags.append('<span class="chip trainee">Стажёр</span>')
    for a in p.get('also', []):
        if a != team_ctx: tags.append(f'<span class="chip link">Также ДКК-{TEAM[a]["num"]}</span>')
    if team_ctx and p.get('team') != team_ctx and p.get('team') in TEAM:
        tags.append(f'<span class="chip link">Основная команда ДКК-{TEAM[p["team"]]["num"]}</span>')
    n_links = sum(1 for l in LINKS if pid in l[:2])
    ten = tenure(p.get('hire'))
    s = sign(p['bday']) if p.get('bday') else None
    return f'''<a class="person{' bday-today' if p.get('bday') and days_until(p['bday'])==0 else ''}" href="#{anchor or pid}" id="{anchor or pid}" data-person="{pid}">
<span class="badge chip cake" hidden>День рождения сегодня</span>
<span class="ph"><img src="{p['photo']}" alt="{e(p['name'])}" loading="lazy" decoding="async" width="720" height="900"></span>
<span class="bd"><span class="h3">{e(p['name'])}</span><span class="role">{e(p['role'])}</span>{f'<span class="role"><b>{e(p["area"])}</b></span>' if p.get('area') and p['area'] != p['role'] else ''}
<span class="tags">{''.join(tags)}</span>
<span class="pfoot"><span{f' data-hire-date="{p["hire"]}"' if p.get('hire') else ''}>{('Стаж: <strong>' + ten + '</strong>') if ten else 'Стаж уточняется'}</span><span data-birthday="{p['bday']}" title="{s[1] if s else ''}">ДР {bday_text(p['bday'])} · <span class="cd">{countdown(p['bday'])}</span></span></span>
{f'<span class="pfoot"><span>Связей в департаменте: <strong>{n_links}</strong></span><span>Профиль →</span></span>' if n_links else ''}
</span></a>'''

# ---------------- Главная ----------------
def home():
    steps = []
    for st in ROUTE:
        t = TEAM[st['team']]
        chips = chip_team(st['team']) + ''.join(chip_team(a, True) for a in st.get('also', []))
        steps.append(f'''<article class="step" data-station="{st['id']}" id="step-{st['id']}"><div class="wrap"><div class="card reveal-card">
<div class="num"><span class="chip t" style="background:{t['color']}">{st['n']:02d} / {len(ROUTE):02d}</span> Маршрут качества</div>
<h2>{e(st['title'])}</h2><p>{e(st['text'])}</p><div class="chips">{chips}</div>
<div class="faces">{''.join(face(x) for x in st['people'])}</div></div></div></article>''')
    team_cards = []
    for t in TEAMS:
        L = BY[t['lead']]
        team_cards.append(f'''<a class="team-card reveal" href="{t['id']}.html" style="--tc:{t['color']}">
<span class="big">{t['num']}</span><h3>{e(t['name'])}</h3><p>{e(t['motto'])}</p>
<span class="meta"><span class="lead-p"><img src="{L['photo']}" alt="" loading="lazy" width="40" height="40"><span><small>Лидер</small>{e(L['name'])}</span></span><span class="chip">{t['size']} чел.</span></span></a>''')
    photos = ''.join(f'<figure><img src="images/dkk-carousel-{i}.webp" alt="{a}" loading="lazy"></figure>' for i, a in enumerate(
        ['Команда департамента приветствует новых коллег', 'Коллаж с сотрудниками департамента', 'Общее фото сотрудников департамента', 'Сотрудники департамента на встрече в Safia', 'Команда департамента на празднике'], 1))
    starts = [
        ('novichku.html', 'Открой раздел «Новичку»', 'Чеклист первой недели, к кому идти с вопросом, словарь и игра «Узнай коллег».'),
        ('basic-rules.html', 'Прочитай правила', 'Приход за 15 минут, что нельзя проносить, и игра «Найди нарушение» в цехе.'),
        ('teams.html', 'Найди свою команду', 'Пять команд, кто лидер и кто чем занят. Нажми на человека — увидишь его связи.'),
        ('work-groups.html', 'Вступи в чаты', 'Общий чат ДКК, отметки прихода и ухода, графики и больничные.'),
    ]
    start = ''.join(f'<a class="start reveal" href="{h}"><span class="n">Шаг {i}</span><h3>{t}</h3><p>{d}</p></a>' for i, (h, t, d) in enumerate(starts, 1))
    teams_n = len([p for p in PEOPLE])
    body = f'''
<section class="tour" id="tour" aria-label="Интерактивная 3D-фабрика: маршрут качества">
<div class="stage" id="stage"><div class="stage-fallback" aria-hidden="true"></div><canvas id="factory" aria-label="3D-макет фабрики Safia с зонами команд ДКК" role="img"></canvas><div class="labels" id="labels"></div>
<nav class="progress" id="progress" aria-label="Шаги маршрута"><button type="button" aria-label="Начало"></button>{''.join(f'<button type="button" aria-label="Шаг {r["n"]}: {e(r["title"])}" title="{r["n"]}. {e(r["title"])}"></button>' for r in ROUTE)}</nav>
<div class="hud"><a class="skip-tour" href="#teams">Пропустить тур ↓</a><div class="daynight" role="group" aria-label="Смена"><button type="button" data-shift="day" aria-pressed="true">Дневная смена</button><button type="button" data-shift="night" aria-pressed="false">Ночная смена</button></div></div></div>
<div class="steps" id="steps">
<article class="step hero-step" data-station="overview"><div class="wrap"><div class="card">
<span class="eyebrow">Safia · Департамент контроля качества</span>
<h1>Качество — это маршрут, а&nbsp;не&nbsp;отдел</h1>
<p class="lead">Продукт проходит путь от поставщика до гостя — и на каждом шаге стоит команда ДКК. Прокрути вниз и пройди его вместе с нами, или нажми на любую зону фабрики.</p>
<div class="hero-actions"><a class="btn" href="#step-supplier">Пройти маршрут ↓</a><a class="btn ghost" href="#teams">Сразу к командам</a></div>
<span class="scroll-hint"><i></i>Листай — камера полетит по фабрике</span>
</div></div></article>
{''.join(steps)}
</div></section>

<section class="section" id="teams"><div class="wrap">
<div class="section-head"><div><span class="eyebrow">Структура</span><h2>Пять команд, одна система</h2></div><p>2 заместителя директора, 5 лидеров и более 60 сотрудников. Каждая команда — свой участок маршрута, но работают они вместе.</p></div>
<div class="teams-grid">{''.join(team_cards)}</div></div></section>

<section class="section web" id="links"><div class="wrap">
<div class="section-head"><div><span class="eyebrow">Связи</span><h2>Кто с кем работает</h2></div><p>{len(LINKS)} рабочих связей между людьми ДКК: замещения, наставничество, передача смены, общие процессы. Нажми на человека — увидишь, с кем он связан и почему. Пунктир — общая тема работы.</p></div>
<div class="graph-box" id="graph"><svg id="graph-svg" role="img" aria-label="Граф рабочих связей сотрудников ДКК"></svg>
<div class="graph-panel empty" id="graph-panel"><h3>Выбери человека</h3><p>Крупные узлы — лидеры. Цвет — команда. Подсказка: начни с Садыковой Наргизы — у неё больше всего связей.</p></div>
<div class="graph-legend">{''.join(f'<span class="chip"><i style="background:{t["color"]}"></i>ДКК-{t["num"]}</span>' for t in TEAMS)}<span class="chip"><i style="background:#e8f1ea"></i>Директор</span></div></div>
<noscript><p>Для графа связей нужен JavaScript. Связи также показаны в профиле каждого сотрудника.</p></noscript>
</div></section>

<section class="section" id="history"><div class="wrap">
<div class="section-head"><div><span class="eyebrow">Наша история</span><h2>Из трёх человек — в департамент</h2></div><p>По мере роста компании рос и контроль качества: больше людей, шире зоны ответственности, новые направления.</p></div>
<div class="timeline">
<div class="year reveal"><span class="y">2019</span><h3>Начало пути</h3><p>В мае создан отдел контроля качества. Работа начиналась на производственной площадке «Лакокраска».</p>
<div class="stats"><div><b data-count="3">3</b><small>сотрудника в отделе</small></div><div><b data-count="30" data-suffix="+">30+</b><small>торговых точек</small></div><div><b data-count="300" data-prefix="~">~300</b><small>человек на фабрике</small></div></div></div>
<div class="year reveal"><span class="y">2022</span><h3>Новый этап</h3><p>Производство переехало на новую, более крупную фабрику. Отдел стал Департаментом контроля качества: отдельные команды и новые направления контроля.</p>
<div class="stats"><div><b>ДКК</b><small>отдел стал департаментом</small></div></div></div>
<div class="year reveal"><span class="y">Сегодня</span><h3>Департамент</h3><p>Готовая продукция и полуфабрикаты, лаборатории, санитарный контроль, расследования, возвраты, работа с производством.</p>
<div class="stats"><div><b data-count="2">2</b><small>заместителя директора</small></div><div><b data-count="5">5</b><small>команд</small></div><div><b data-count="60" data-suffix="+">60+</b><small>сотрудников</small></div></div></div>
</div>
<div class="photos" tabindex="0" aria-label="Фотографии команды">{photos}</div>
</div></section>

<section class="section" id="start" style="padding-top:0"><div class="wrap">
<div class="section-head"><div><span class="eyebrow">Первая неделя</span><h2>С чего начать</h2></div><p>Подробнее об истории компании и её правилах — в книге «Путеводитель нового сотрудника». Попроси её у своего лидера.</p></div>
<div class="start-grid">{start}</div>
<div class="home-bdays"><h3>Ближайшие дни рождения</h3><ul class="bdays" data-bdays="4"></ul></div></div></section>
'''
    js = f'<script defer src="assets/factory.js?v={V}"></script>'
    return layout('index.html', 'Добро пожаловать', body, home=True, extra_js=js)

# ---------------- Команды ----------------
def tabs(cur):
    return '<nav class="tabs" aria-label="Команды">' + ''.join(
        f'<a href="{t["id"]}.html"{" aria-current=page" if t["id"]==cur else ""}>ДКК-{t["num"]} · {e(t["short"])}</a>' for t in TEAMS) + '</nav>'

def team_page(t):
    L = BY[t['lead']]
    groups = []
    anchors = {('dkk-3', 'gogilidze'): 'gogilidze-dkk3', ('dkk-5', 'sadikova'): 'sadikova-dkk5'}
    for title, desc, ids in t['sections']:
        cards = ''.join(person_card(i, anchors.get((t['id'], i)), t['id']) for i in ids)
        gid = {'Подгруппа приёмки возвратов и списаний': 'returns', 'Микробиологическая лаборатория': 'microbiology'}.get(title, '')
        groups.append(f'<section class="group"{f' id="{gid}"' if gid else ''}><div class="group-head"><h2>{e(title)}</h2><span class="chip">{len(ids)} чел.</span>{f"<p>{e(desc)}</p>" if desc else ""}</div><div class="people">{cards}</div></section>')
    extra = ''
    if t['id'] == 'dkk-5':
        duties = ''.join(f'<li data-n="{i}">{e(d)}</li>' for i, d in enumerate(SANITARY_DUTIES, 1))
        extra = f'''<section class="group"><div class="group-head"><h2>18 сотрудников санитарного контроля</h2><p>Выполняют единые обязанности и являются первым контрольным барьером перед входом в производственную зону. Контроль на входе снижает риск загрязнения среды и продукции.</p></div><ul class="duties">{duties}</ul></section>
<section class="group" id="dkk5-night"><div class="group-head"><h2>Ночью</h2></div><div class="note"><b>Эрниязов Улугбек</b>, лидер ДКК-4, в ночную смену координирует санитарный контроль: присутствие на участках, порядок, взаимодействие с производством и урегулирование спорных ситуаций. <a href="dkk-4.html#erniyazov">Профиль →</a></div></section>'''
    # потоки этой команды
    flows = [st for st in ROUTE if st['team'] == t['id'] or t['id'] in st.get('also', [])]
    flow_html = ''.join(f'<div class="flow"><b>{st["n"]:02d}. {e(st["title"])}</b>{e(st["text"])}<div class="who">{"".join(face(x) for x in st["people"] if BY[x].get("team")==t["id"] or t["id"] in BY[x].get("also",[]))}</div></div>' for st in flows)
    cross = [l for l in LINKS if (BY[l[0]].get('team') == t['id']) != (BY[l[1]].get('team') == t['id']) and (BY[l[0]].get('team') == t['id'] or BY[l[1]].get('team') == t['id']) and 'lead' not in (BY[l[0]].get('team'), BY[l[1]].get('team'))]
    cross_html = ''.join(f'<div class="flow"><b>{e(BY[a]["name"].split()[0])} ↔ {e(BY[b]["name"].split()[0])}</b>{e(lbl)}<div class="who">{face(a)}{face(b)}</div></div>' for a, b, lbl, *k in cross)
    body = f'''<section class="page-hero team-hero" style="--tc:{t['color']}"><div class="wrap"><div>
<div class="crumbs"><a href="teams.html">Команды</a> / <span>ДКК-{t['num']}</span></div>
<h1>{e(t['name'])}</h1><p class="lead">{e(t['motto'])}</p>
<div class="team-stats"><span class="chip">{t['size']} {plural(t['size'], ['сотрудник','сотрудника','сотрудников'])}{' санитарного контроля' if t['id']=='dkk-5' else ''}</span><span class="chip">Лидер: {e(L['name'])}</span>{'<span class="chip">Дневная смена</span>' if t['id']=='dkk-3' else ''}{'<span class="chip">Ночная смена</span>' if t['id']=='dkk-4' else ''}</div></div>
<span class="big" aria-hidden="true">{t['num']}</span></div></section>
<div class="wrap" style="--tc:{t['color']}">{tabs(t['id'])}
{''.join(groups)}{extra}
<section class="group"><div class="group-head"><h2>Где команда на маршруте качества</h2><p>Участки маршрута от поставщика до гостя, за которые отвечает ДКК-{t['num']}. <a href="index.html#step-{flows[0]['id'] if flows else 'supplier'}">Посмотреть на 3D-фабрике →</a></p></div><div class="flows">{flow_html}</div></section>
{f'<section class="group"><div class="group-head"><h2>Связи с другими командами</h2><p>С кем из соседних команд люди ДКК-{t["num"]} работают напрямую.</p></div><div class="flows">{cross_html}</div></section>' if cross_html else ''}
</div>'''
    return layout(t['id'] + '.html', f'ДКК-{t["num"]} · {t["short"]}', body, desc=t['motto'])

def teams_page():
    cards = []
    for t in TEAMS:
        L = BY[t['lead']]
        cards.append(f'''<a class="team-card reveal" href="{t['id']}.html" style="--tc:{t['color']}">
<span class="big">{t['num']}</span><h3>{e(t['name'])}</h3><p>{e(t['motto'])}</p>
<span class="meta"><span class="lead-p"><img src="{L['photo']}" alt="" loading="lazy" width="40" height="40"><span><small>Лидер</small>{e(L['name'])}</span></span><span class="chip">{t['size']} чел.</span></span></a>''')
    body = f'''<section class="page-hero"><div class="wrap"><div><span class="eyebrow">Структура департамента</span><h1>Команды ДКК</h1><p class="lead">Выбери команду, чтобы познакомиться с людьми и их зонами ответственности. Нажми на сотрудника — откроется профиль со связями.</p></div>
<img class="art" src="images/dkk-team-illustration.webp" alt="Иллюстрация сотрудников ДКК в форме Safia" {wh("images/dkk-team-illustration.webp")}></div></section>
<div class="wrap" style="padding-bottom:80px"><div class="teams-grid">{''.join(cards)}</div></div>'''
    return layout('teams.html', 'Команды', body)

def structure_page():
    tsoi = BY['tsoi']
    row1 = person_card('tsoi')
    row2 = person_card('kolmykova', 'kolmykova-management') + person_card('gogilidze', 'gogilidze-management')
    body = f'''<section class="page-hero"><div class="wrap"><div><span class="eyebrow">Департамент по контролю качества</span><h1>Руководство департамента</h1><p class="lead">Директор и два заместителя. Каждый заместитель одновременно ведёт свою команду: Екатерина — ДКК-1, Оксана — ДКК-3.</p></div>
<img class="art" src="images/dkk-leadership-illustration.webp" alt="Иллюстрация руководителей департамента в форме Safia" {wh("images/dkk-leadership-illustration.webp")}></div></section>
<div class="wrap" style="padding-bottom:80px"><div class="org"><div class="people" style="grid-template-columns:repeat(auto-fill,minmax(280px,340px))">{row1}</div><div class="people" style="grid-template-columns:repeat(auto-fill,minmax(280px,340px))">{row2}</div></div>
<section class="group"><div class="group-head"><h2>Лидеры команд</h2></div><div class="flows">{''.join(f'<a class="flow" style="text-decoration:none;color:inherit" href="{t["id"]}.html"><b>ДКК-{t["num"]} · {e(t["short"])}</b>{e(BY[t["lead"]]["name"])}<div class="who"><span class="chip t" style="background:{t["color"]}">{t["size"]} чел.</span></div></a>' for t in TEAMS)}</div></section></div>'''
    return layout('structure.html', 'Руководство', body)

def rules_page():
    R = [
        ('rule-1', 'Правило 01', 'Своевременный приход на работу', '<p>Приходи <b>не позднее чем за 15 минут до начала смены</b>: переодеться в униформу, пройти турникет с <b>Face ID</b> и вовремя оказаться на рабочем месте. К началу смены ты полностью готов к работе.</p>'),
        ('rule-2', 'Правило 02', 'Что нельзя проносить в производство', '<p>Личные вещи оставляют сотрудникам Службы безопасности на КПП. Нельзя проносить:</p><ul><li>личные телефоны;</li><li>фотоаппараты и устройства для съёмки;</li><li>лекарства;</li><li>сигареты и зажигалки.</li></ul><p>Перед цехом снимают часы, кольца, серьги, цепочки и другие украшения — чтобы посторонний предмет не попал в продукцию.</p>'),
        ('rule-3', 'Правило 03', 'Запрещено на всей территории фабрики', '<p>Не только в цехах, но и на всей территории, включая улицу: <b>жевательная резинка, насвай, алкоголь</b>. Это грубое нарушение — вплоть до прекращения трудовых отношений.</p>'),
        ('rule-4', 'Правило 04', 'Внешний вид и личная гигиена', '<p>Нельзя работать с наращенными или накладными ресницами без дополнительной защиты, с длинными ногтями и с лаком или декоративным покрытием. В исключительном случае — <b>защитные очки и перчатки</b>.</p>'),
        ('rule-5', 'Правило 05', 'Телефон и перекур — по графику', '<p>Выход только в установленное время по графику на КПП. Перед курилкой — <b>полностью снять униформу</b>, выходить в личной одежде. После — снова пройти санитарные процедуры.</p>'),
    ]
    cards = ''.join(f'<article class="rule reveal" id="{i}"><img src="images/rules/{i}.webp" alt="" loading="lazy" {wh(f"images/rules/{i}.webp")}><div><span class="k">{k}</span><h3>{h}</h3>{b}</div></article>' for i, k, h, b in R)
    body = f'''<section class="page-hero"><div class="wrap"><div><span class="eyebrow">Дисциплина и безопасность</span><h1>Основные правила</h1><p class="lead">Перед самостоятельной работой каждый стажёр знакомится с правилами внутреннего трудового распорядка. Они нужны прежде всего для безопасности продукции и защиты гостей.</p></div>
<img class="art" src="images/quality-controller.webp" alt="Контролёр качества в форме Safia" {wh("images/quality-controller.webp")}></div></section>
<div class="wrap" style="padding-bottom:40px"><div class="rules">{cards}</div></div>
<section class="section" id="rule-6" style="padding-top:40px"><div class="wrap">
<div class="section-head"><div><span class="eyebrow">Контроль производства · тренажёр</span><h2>Найди нарушение в цехе</h2></div><p>На столе спрятаны предметы, которых не должно быть в производстве. Задача сотрудника ДКК — увидеть риск до того, как он станет несоответствием продукции. Покрути стол и нажимай на подозрительное.</p></div>
<div class="game" id="game"><canvas id="game-canvas" aria-label="3D-стол цеха с предметами — найди запрещённые"></canvas>
<div class="game-ui"><div class="game-score"><b id="g-count">0 / 7</b><small id="g-time">найдено нарушений</small></div><div class="found" id="g-found"></div></div>
<div class="game-toast hide" id="g-toast" role="status" aria-live="polite"></div>
<div class="game-start" id="g-start"><div><h3>Цех, 06:00. Обход перед сменой</h3><p>Найди все 7 запрещённых предметов. Ошибки тоже считаются — не всё на столе нарушение.</p><button class="btn" type="button" id="g-go">Начать обход</button></div></div></div>
<div class="note" style="margin-top:18px"><b>В цехе недопустимы:</b> деревянные поддоны, степлеры и скобы, деревянные шпажки, скотч, стрейч-плёнка, одноразовые целлофановые перчатки, стеклянная посуда и предметы. Смотри не только на использование, но и на хранение — на столах, оборудовании, стеллажах и рядом с открытой продукцией. Нашёл — зафиксируй, сообщи ответственным и проконтролируй устранение.</div>
</div></section>'''
    return layout('basic-rules.html', 'Основные правила', body, extra_js=f'<script defer src="assets/game.js?v={V}"></script>')

MATERIALS = [
    ('Санитарные правила и нормативы', [
        ('СанПиН № 0054-23', 'Сроки годности пищевых продуктов, гигиенические требования к их хранению и транспортировке', 'https://drive.google.com/file/d/1PNStN0emJ6Id8gQbuYQRrOtw0f2BI7qp3BQI7ZXX4Xg'),
        ('СанПиН № 0079-24', 'Общие санитарные правила и гигиенические нормативы безопасности пищевой продукции', 'https://drive.google.com/file/d/10Md0Odl2LgC4RrpMc9ReU4AvAYZjlw58Fbg0-fkD83k'),
        ('СанПиН № 0050-23', 'Санитарно-гигиенические требования при производстве, хранении, перевозке и реализации хлебобулочных и кондитерских изделий', 'https://drive.google.com/file/d/1bqKeO0RmjvbrQR3EfwTY6Xw9-ZF3pBlVlgnmnGZQU5k')]),
    ('Системы менеджмента и аудит', [
        ('ISO 22000', 'Google Презентация', 'https://docs.google.com/presentation/d/1kv0__wJFmBvirNhsyL027xhYxkoBJLjpClYjh-NlKm8/edit#slide=id.p'),
        ('ISO 9001:2015', 'Системы менеджмента качества. Требования', 'https://drive.google.com/file/d/12OrjSRVCSZvfZmWOlureAS5faQxMtKTE82Om36hQGx4'),
        ('ISO 19011:2018', 'Руководящие указания по проведению аудита систем менеджмента', 'https://drive.google.com/file/d/1bQnh3Z5vGjHRXe-AP98zz5FEMTMxPBwYIfAVCkWjOq8'),
        ('ISO 22002-100:2025', 'Требования к цепочке поставок продуктов питания, кормов и упаковки', 'https://drive.google.com/file/d/1GHAOGlcob5vnScCeQthRsjZq4hjr6F-xsaErLJtMfDg'),
        ('ISO ТС 22002-1:2025', 'Программы предварительных условий. Часть 1. Производство пищевых продуктов', 'https://drive.google.com/file/d/1zniLozo8fLXqwZAgXSwm_KogKmOrrprKbSj6m-jtXzo')]),
    ('Практические тренинги', [
        ('5S', 'Система организации и рационализации рабочего места', 'https://drive.google.com/file/d/1POiaGXRJFE_IPGheWza0FW6c9oi0SC5NqfoJ2hclgaE'),
        ('Качество и пищевая безопасность', 'Презентация (часть 1)', 'https://drive.google.com/file/d/1ihRTjguWNwiQUnqLA6rUzNfW4Q354H35'),
        ('Контроль качества продукции', 'Презентация', 'https://drive.google.com/file/d/1eqqe_XEuDKCcieG5rctnnvGc2kMEXF8SXTLt7XzJwx0'),
        ('НАССР', 'На русском и узбекском', 'https://drive.google.com/file/d/1UUc9qoyxiH2iewQ9jFeNR32p4KJJHMBr'),
        ('Пищевая безопасность', 'Тренинг на русском и узбекском', 'https://drive.google.com/file/d/1mxf7BUre4sW58feXBCoreQ6K68SIAHzPyoTMYavg2AA'),
        ('GMP', 'Good Manufacturing Practice — надлежащая производственная практика', 'https://drive.google.com/file/d/1wzfne0mLef6BklyyI8uz3uuN_9X22su5FV7v0d4sPtE')]),
]

def tiles(items, kind):
    return '<div class="list-grid">' + ''.join(f'<a class="tile reveal" href="{u}" target="_blank" rel="noopener"><span class="k">{kind}</span><h3>{e(a)}</h3><p>{e(b)}</p><span class="go">Открыть ↗</span></a>' for a, b, u in items) + '</div>'

def useful_page():
    g = ''.join(f'<section class="group"><div class="group-head"><h2>{e(h)}</h2><span class="chip">{len(it)}</span></div>{tiles(it, "Презентация")}</section>' for h, it in MATERIALS)
    body = f'''<section class="page-hero"><div class="wrap"><div><span class="eyebrow">Обучение и развитие</span><h1>Полезная информация</h1><p class="lead">Учебные материалы по качеству, пищевой безопасности, санитарным требованиям и организации работы. Открываются в Google Drive.</p></div></div></section>
<div class="wrap" style="padding-bottom:80px">{g}</div>'''
    return layout('useful-information.html', 'Полезная информация', body)

def links_page():
    items = [('Аттестация контролеров качества', 'Форма аттестации для контролеров качества.', 'https://docs.google.com/forms/d/e/1FAIpQLSeS3TqOQ9jTYSYfIw_rrjfbFeNxBybW2_2j4fVg90XzDzV6yA/viewform'),
             ('Аттестация в зоне приёмки возвратов', 'Форма аттестации для контролеров качества в зоне приёмки возвратов.', 'https://docs.google.com/forms/d/e/1FAIpQLSdnfv8nLJNhcWf7tSNKhdYHHv5QOH2B1n6YROQYcBqur7PTSA/viewform'),
             ('Официальный сайт Safia', 'Каталог продукции — полезно знать, что мы проверяем.', 'https://safiabakery.uz/ru/catalog'),
             ('Официальный канал Safia', 'Telegram-канал компании.', 'https://t.me/Safiabakery')]
    body = f'''<section class="page-hero"><div class="wrap"><div><span class="eyebrow">Рабочие инструменты</span><h1>Важные ссылки</h1><p class="lead">Формы аттестации и рабочие материалы. Всё откроется в новой вкладке.</p></div></div></section>
<div class="wrap" style="padding-bottom:80px">{tiles(items, "Ссылка")}</div>'''
    return layout('important-links.html', 'Важные ссылки', body)

def groups_page():
    items = [('Чат (инфо ДКК)', 'Общая информация и рабочее общение департамента.', 'https://t.me/+x7E6u5x9ViQ0NDky'),
             ('Уход/приход воркли ДКК', 'Вопросы отметок прихода и ухода сотрудников.', 'https://t.me/+lye7ZZgiAK1iOWMy'),
             ('График, выходные, больничные', 'Информация о рабочих графиках, выходных и больничных.', 'https://t.me/+dqP4WZfAezI0MWYy'),
             ('Наш инстаграм', '@addams_familiy_dkk', 'https://www.instagram.com/addams_familiy_dkk/')]
    body = f'''<section class="page-hero"><div class="wrap"><div><span class="eyebrow">Связь с командой</span><h1>Рабочие группы</h1><p class="lead">Вступи в чаты в первый же день. Вопросы по отметкам прихода и ухода курирует <button class="face" type="button" data-person="sadikova" style="display:inline-flex;vertical-align:middle"><img src="{BY['sadikova']['photo']}" alt="" width="28" height="28">Садыкова Н.</button></p></div></div></section>
<div class="wrap" style="padding-bottom:80px">{tiles(items, "Telegram / Instagram")}</div>'''
    return layout('work-groups.html', 'Рабочие группы', body)

def world_page():
    cards = ''.join(f'''<article class="leader-card reveal" id="factory-leader-{i}"><div class="ph"><img src="{f['photo']}" alt="{e(f['name'])}" loading="lazy" width="720" height="900"></div><div class="bd"><h3>{e(f['name'])}</h3><p>{e(f['role'])}</p><p data-birthday="{f['bday']}">День рождения {bday_text(f['bday'])} · <span class="cd">{countdown(f['bday'])}</span></p>{f'<span class="touch">Где пересекаемся: {e(f["touch"])}</span>' if f.get('touch') else ''}</div></article>''' for i, f in enumerate(FACTORY, 1))
    body = f'''<section class="page-hero"><div class="wrap"><div><span class="eyebrow">Знакомство с фабрикой</span><h1>Мир вокруг нас</h1><p class="lead">Ключевые руководители фабрики Safia и направления, за которые они отвечают. Там, где наша работа пересекается напрямую, — подсказка.</p></div>
<img class="art" src="images/new-employee-guide-transparent.webp" alt="Книга «Путеводитель нового сотрудника»" {wh("images/new-employee-guide-transparent.webp")}></div></section>
<div class="wrap" style="padding-bottom:40px"><div class="leaders">{cards}</div>
<div class="note" style="margin:30px 0 60px"><b>Путеводитель нового сотрудника.</b> История компании, правила, новости — попроси книгу у своего лидера.</div></div>'''
    return layout('world-around-us.html', 'Мир вокруг нас', body)

def newbie_page():
    cl = ''.join(f'''<li><label class="check"><input type="checkbox" data-check="{k}"><span class="box" aria-hidden="true"></span><span><b>{e(t)}</b><small>{e(d)}{f' <a href="{u}">Открыть →</a>' if u else ''}</small></span></label></li>''' for k, t, d, u in CHECKLIST)
    asks = ''.join(f'''<li class="ask" data-q="{e((q + ' ' + d + ' ' + ' '.join(BY[x]['name'] for x in ppl)).lower())}"><h3>{e(q)}</h3><p>{e(d)}{f' <a href="{u}">Подробнее →</a>' if u else ''}</p><div class="faces">{''.join(face(x) for x in ppl)}</div></li>''' for q, ppl, d, u in ASK)
    AL = {'НАССР (ХАССП)': 'haccp хассп нассп', 'GMP': 'гмп', 'ISO 22000': 'исо', 'ISO 9001': 'исо', 'HALAL': 'халяль халал', 'SAP': 'сап', '5S': '5с', 'Face ID': 'фейс айди турникет'}
    gl = ''.join(f'<div class="term" data-q="{e((t + " " + d + " " + AL.get(t, "")).lower())}"><dt>{e(t)}</dt><dd>{e(d)}</dd></div>' for t, d in GLOSSARY)
    opts = ''.join(f'<option value="{t["id"]}">ДКК-{t["num"]} · {e(t["short"])}</option>' for t in TEAMS)
    body = f'''<section class="page-hero"><div class="wrap"><div><span class="eyebrow">Первая неделя в ДКК</span><h1>Новичку</h1><p class="lead">Всё, что нужно в первые дни: что сделать, к кому идти с вопросом, что значат слова, которые ты будешь слышать каждый день, и кто все эти люди.</p>
<nav class="jump" aria-label="Разделы страницы"><a href="#checklist">Чеклист</a><a href="#ask">К кому идти</a><a href="#faces">Узнай коллег</a><a href="#words">Словарь</a><a href="#bdays">Дни рождения</a></nav></div>
<img class="art" src="images/new-employee-guide-transparent.webp" alt="Книга «Путеводитель нового сотрудника»" {wh("images/new-employee-guide-transparent.webp")}></div></section>
<div class="wrap newbie">
<section class="group" id="checklist"><div class="group-head"><h2>Чеклист первой недели</h2><span class="chip" id="check-count">0 из {len(CHECKLIST)}</span><p>Отметки сохраняются в этом браузере.</p></div>
<div class="meter" aria-hidden="true"><i id="check-bar"></i></div><ol class="checklist">{cl}</ol></section>
<section class="group" id="ask"><div class="group-head"><h2>К кому идти, если…</h2><p>Найди свою ситуацию и нажми на человека — откроется профиль с телефоном, если он есть на сайте.</p></div>
<input class="filter" type="search" id="ask-filter" placeholder="Например: жалоба, SAP, больничный, смыв" aria-label="Найти ситуацию"><ul class="asks" id="ask-list">{asks}</ul><p class="empty" id="ask-empty" hidden>Такой ситуации нет в списке. Спроси своего лидера или напиши в общий чат ДКК.</p></section>
<section class="group" id="faces"><div class="group-head"><h2>Узнай коллег</h2><p>Покажем фото — выбери имя. Так быстрее запомнишь, кто есть кто.</p></div>
<div class="quiz" id="quiz"><div class="quiz-photo"><img id="quiz-img" alt="Фото сотрудника" width="720" height="900"></div>
<div class="quiz-side"><label class="quiz-team">Команда <select id="quiz-team"><option value="">Все команды</option>{opts}</select></label>
<p class="quiz-q">Кто это?</p><div class="quiz-opts" id="quiz-opts"></div><p class="quiz-res" id="quiz-res" role="status" aria-live="polite"></p>
<div class="quiz-stats"><span>Правильно: <b id="quiz-ok">0</b></span><span>Подряд: <b id="quiz-streak">0</b></span><button class="btn ghost" type="button" id="quiz-next">Следующий</button></div></div></div></section>
<section class="group" id="words"><div class="group-head"><h2>Словарь ДКК</h2><p>Слова, которые ты будешь слышать каждый день.</p></div>
<input class="filter" type="search" id="word-filter" placeholder="Найти слово" aria-label="Найти слово в словаре"><dl class="terms" id="terms">{gl}</dl></section>
<section class="group" id="bdays"><div class="group-head"><h2>Ближайшие дни рождения</h2><p>Коллеги, у которых день рождения в ближайшие 30 дней.</p></div><ul class="bdays" id="bday-list"></ul></section>
</div>'''
    return layout('novichku.html', 'Новичку', body, desc='Первая неделя в ДКК: чеклист, к кому идти с вопросом, словарь и игра «Узнай коллег»')

# ---------------- Данные для JS и поиск ----------------
def js_data():
    people = {}
    for p in PEOPLE:
        people[p['id']] = dict(n=p['name'], r=p['role'], a=p.get('area'), t=p.get('team'), al=p.get('also', []), h=p.get('hire'),
                               b=p.get('bday'), ph=p.get('photo'), tel=p.get('phone'), resp=p.get('resp', []),
                               tr=bool(p.get('trainee')), ld=bool(p.get('lead')), dp=bool(p.get('deputy') or p.get('sublead')))
    teams = {t['id']: dict(num=t['num'], name=t['name'], short=t['short'], color=t['color'], lead=t['lead']) for t in TEAMS}
    route = [dict(id=r['id'], n=r['n'], title=r['title'], team=r['team'], also=r.get('also', [])) for r in ROUTE]
    links = [dict(a=l[0], b=l[1], l=l[2], k=l[3] if len(l) > 3 else 'direct') for l in LINKS]
    pages = {p['id']: (p['team'] + '.html#' + p['id']) if p.get('team') in TEAM else 'structure.html#' + p['id'] for p in PEOPLE}
    pages.update({'gogilidze': 'dkk-3.html#gogilidze-dkk3', 'tsoi': 'structure.html#tsoi'})
    d = dict(people=people, teams=teams, route=route, links=links, pages=pages)
    return 'window.DKK=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';'

def search_index():
    idx = [dict(t=t, k='Раздел', u=h) for h, t in [('index.html', 'Главная · Маршрут качества'), ('novichku.html', 'Новичку · чеклист первой недели'), ('novichku.html#ask', 'К кому идти с вопросом'), ('novichku.html#faces', 'Игра «Узнай коллег»'), ('novichku.html#words', 'Словарь ДКК'), ('structure.html', 'Руководство департамента'), ('teams.html', 'Команды ДКК'), ('basic-rules.html', 'Основные правила'), ('basic-rules.html#rule-6', 'Игра «Найди нарушение»'), ('useful-information.html', 'Полезная информация · обучение'), ('work-groups.html', 'Рабочие группы · чаты'), ('world-around-us.html', 'Мир вокруг нас · руководители фабрики'), ('important-links.html', 'Важные ссылки · аттестация'), ('index.html#links', 'Связи · кто с кем работает'), ('index.html#history', 'История ДКК')]]
    for t in TEAMS: idx.append(dict(t=f'ДКК-{t["num"]} · {t["name"]}', k='Команда', u=t['id'] + '.html', i=t['num']))
    for st in ROUTE: idx.append(dict(t=st['title'], k=f'Маршрут качества · шаг {st["n"]}', u=f'index.html#step-{st["id"]}', s=st['text']))
    for p in PEOPLE:
        idx.append(dict(t=p['name'], k=p['role'] + (f' · ДКК-{TEAM[p["team"]]["num"]}' if p.get('team') in TEAM else ''), u=None, p=p['id'], img=p['photo'], s=' '.join(p.get('resp', [])) + ' ' + (p.get('area') or '')))
    for h, items in MATERIALS:
        for a, b, u in items: idx.append(dict(t=f'{a} — {b}', k=h, u=u, x=1))
    for f in FACTORY: idx.append(dict(t=f['name'], k=f['role'], u='world-around-us.html', img=f['photo']))
    for i, n in enumerate(['Приход за 15 минут', 'Что нельзя проносить в производство', 'Запрещено на территории: жвачка, насвай, алкоголь', 'Ресницы, ногти, внешний вид', 'Телефон и перекур по графику'], 1):
        idx.append(dict(t=n, k='Правило', u=f'basic-rules.html#rule-{i}'))
    for t, d in GLOSSARY: idx.append(dict(t=t, k='Словарь', u='novichku.html#words', s=d))
    for q, ppl, d, u in ASK: idx.append(dict(t=q, k='К кому идти', u='novichku.html#ask', s=d))
    return idx

def main():
    os.makedirs(OUT + 'assets', exist_ok=True)
    pages = {'index.html': home(), 'teams.html': teams_page(), 'structure.html': structure_page(), 'basic-rules.html': rules_page(),
             'useful-information.html': useful_page(), 'important-links.html': links_page(), 'work-groups.html': groups_page(),
             'world-around-us.html': world_page()}
    for t in TEAMS: pages[t['id'] + '.html'] = team_page(t)
    pages['novichku.html'] = newbie_page()
    for f, h in pages.items(): open(OUT + f, 'w').write(h)
    open(OUT + 'assets/data.js', 'w').write(js_data() + '\nwindow.DKK_SEARCH=' + json.dumps(search_index(), ensure_ascii=False, separators=(',', ':')) + ';')
    print('pages', len(pages))

if __name__ == '__main__':
    main()
