/* ==========================================================================
   Main JavaScript Interactivity & UX Enhancements
   ========================================================================== */

// Content lives in data/*.js (window.PUBLICATIONS / PROJECTS / NEWS); pages only hold empty containers.
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ko = t => /[가-힣]/.test(t || '') ? ' lang="ko"' : ''; // marks Korean text for screen readers
const boldMe = a => esc(a).replace(/Park SJ/g, '<strong>Park SJ</strong>');
const nowYM = (() => { const d = new Date(); return d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0'); })();
const isOngoing = p => !p.done && p.end >= nowYM; // 'YYYY.MM' strings compare correctly; done: true = finished early
const isPI = p => /책임자/.test(p.role || ''); // 연구책임자 + 위탁연구책임자
const THRUSTS = { structures: 'Structural integrity', acoustics: 'Underwater acoustics and signature control', survivability: 'Underwater acoustics and signature control', 'ai-twin': 'Physics-informed AI and digital twins' };
const thrustParam = (() => { const t = new URLSearchParams(location.search).get('thrust'); return THRUSTS[t] ? (t === 'survivability' ? 'acoustics' : t) : ''; })();
const matchThrust = (itemThrust, key) => (key === 'acoustics' || key === 'survivability') ? (itemThrust === 'acoustics' || itemThrust === 'survivability') : itemThrust === key;

// Search. SYN: terms that mean the same thing (lower case, no hyphens, Korean without spaces)
const SYN = [
  ['urn', 'underwater radiated noise', '수중방사소음'], ['ts', 'target strength', '표적강도'], ['rcs', 'radar cross section', '레이더반사면적'],
  ['pinn', 'physics informed neural network', '물리정보인공신경망', '물리기반신경망'], ['dnn', 'deep neural network'], ['digital twin', '디지털트윈'],
  ['submarine', '잠수함'], ['hydrogen', '수소'], ['propeller', '추진기'], ['fatigue', '피로'], ['fracture', '파단'], ['pipeline', '배관', '파이프라인'], ['unmanned', '무인'],
  ['navy', '해군'], ['hanwha', '한화'], ['hyundai', '현대'], ['kriso', '선박해양플랜트연구소'], ['nrf', '한국연구재단'], ['kimm', '한국기계연구원'], ['kimst', '해양수산과학기술진흥원'], ['nifs', '국립수산과학원'], ['rims', '중소조선연구원'], ['kmst', '해양안전심판원'], ['keit', '한국산업기술평가관리원'],
  ['btp', '부산테크노파크'], ['bistep', '부산산업과학혁신원'], ['fobst', '부산과학기술협의회'], ['bits', '부산공유대학'], ['b.rise', '부산라이즈혁신원'], ['motie', '산업통상자원부'], ['mof', '해양수산부'],
  ['krit', '국방기술진흥연구소', 'korea research institute for defense technology planning and advancement', 'dapa', '방위사업청'], ['snak', '대한조선학회', 'society of naval architects of korea'],
  ['hanwha ocean', '한화오션'], ['hd hyundai heavy industries', 'hyundai heavy industries', 'hd현대중공업'], ['republic of korea navy', 'rok navy', '대한민국해군'],
  ['patent', '특허'], ['technology transfer', '기술이전'], ['conference', '학회'], ['kaboat', '자율운항보트'], ['noise', '소음'], ['vessel', '선박'],
  ['ai', 'aiot', 'artificial intelligence', '인공지능', 'neural network', '신경망', 'machine learning', '머신러닝', '기계학습']
];
// terms of several words stay whole inside a longer query ("submarine target strength")
const PARTS = new RegExp('(?:' + SYN.flat().filter(t => t.includes(' ')).sort((a, b) => b.length - a.length).join('|') + ')s?(?= |$)|\\S+', 'g');
// NFKC turns the one-character Ⅲ into III
const flat = t => t.normalize('NFKC').toLowerCase().replace(/[-\u2010-\u2015\s]+/g, ' ').trim();
const squash = t => flat(t).replace(/([가-힣]) (?=[가-힣])/g, '$1');
const known = w => SYN.find(g => g.includes(w)) || (w.length > 3 && SYN.find(g => g.includes(w.replace(/s$/, '')))); // twins = twin
// a known term stands for its whole group; so does the beginning of one, so that typing "pin" on the way to "pinn" is not a dead end
const variants = w => known(w) || [w, ...(w.length > 2 ? SYN.filter(g => g.some(t => t.startsWith(w))).flat() : [])];
// English terms of up to three letters match only at the start of a word ("urn" is not in "journal"); SCIE is the index, not "science", and AI is not "air"
const hit = (text, w) => /^(scie|ai)$/.test(w) ? new RegExp('\\b' + w + '\\b').test(text) : /^[a-z0-9]{1,3}$/.test(w) ? new RegExp('\\b' + w).test(text) : text.includes(w);
// The phrase as typed first; only if nothing has it, every word on its own
const matcher = (query, texts) => {
  const words = flat(query), phrase = squash(query);
  if (!words) return () => true;
  const whole = known(words) || variants(phrase);
  const terms = texts.some(t => whole.some(w => hit(t, w))) ? [whole] : words.match(PARTS).map(variants);
  return text => terms.every(g => g.some(w => hit(text, w)));
};

function thrustNote(n, what, page, extra = '') {
  const el = document.getElementById('thrust-note');
  if (!el || !thrustParam) return;
  el.hidden = false;
  el.innerHTML = `<strong>${esc(THRUSTS[thrustParam])}</strong>: ${n} ${n === 1 ? what.replace(/s$/, '') : what}. <a href="${page}">Show all</a> · <a href="research.html#${thrustParam}">About this thrust</a>${extra}`;
}

// url: the publisher page while a new DOI is not registered yet; a DOI pasted as a whole address works too
const pubLink = p => {
  const href = p.url || (p.doi ? 'https://doi.org/' + p.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//, '') : '');
  return href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title);
};
function pubItem(p) {
  return `<div class="pub-item searchable-item">
    <div class="pub-title">${pubLink(p)}</div>
    <div class="pub-authors">${boldMe(p.authors)}</div>
    <div class="pub-journal"><span class="badge badge-${esc((p.index || '').toLowerCase())}">${esc(p.index)}</span> <span>${esc(p.venue)}${p.note ? ` (${esc(p.note)})` : ''}, ${p.year}</span></div>
  </div>`;
}

const countTag = items => `<span class="yc">(${items.length})</span>`; // recounted while a filter is on

function textList(title, items, id) {
  if (!items.length) return '';
  return `<div class="year-block" id="${id}"><h3 class="year-heading">${title} ${countTag(items)}</h3>` +
    items.map(x => typeof x === 'string' ? x : x.text).map(t => `<div class="pub-item searchable-item"><div class="pub-authors"${ko(t)}>${boldMe(t)}</div></div>`).join('') + '</div>';
}

function renderData() {
  const P = window.PUBLICATIONS, J = P ? P.journal : [], PR = window.PROJECTS || [];
  const N_DATA = window.NEWS || [];
  const counts = { journal: J.length, projects: PR.length, ongoing: PR.filter(isOngoing).length, completed: PR.filter(p => !isOngoing(p)).length, transfers: P ? P.transfers.length : 0, patents: P ? P.patents.length : 0,
    conferences: P ? P.conference_international.length + P.conference_domestic.length : 0,
    'student-awards': N_DATA.filter(x => x.type === 'Student Award').length, pi: PR.filter(isPI).length,
    scie: J.filter(p => p.index === 'SCIE').length, scopus: J.filter(p => p.index === 'Scopus').length, kci: J.filter(p => p.index === 'KCI').length,
    'news-all': N_DATA.length, 'news-event': N_DATA.filter(x => x.type === 'Event').length,
    'news-faculty': N_DATA.filter(x => x.type === 'Faculty Award').length, 'news-student': N_DATA.filter(x => x.type === 'Student Award').length };
  // a dash, not a wrong 0, when a data file did not load
  const from = k => /^(news|student)/.test(k) ? window.NEWS : /^(projects|ongoing|completed|pi)$/.test(k) ? window.PROJECTS : P;
  document.querySelectorAll('[data-count]').forEach(el => { const k = el.dataset.count; el.textContent = from(k) ? counts[k] ?? '' : '–'; });

  // Topic links above the project and paper lists
  const topicNav = document.getElementById('thrust-nav'), src = document.getElementById('project-list') ? PR : J;
  if (topicNav && src.length) {
    topicNav.innerHTML = [['', 'All topics'], ['structures', 'Structures'], ['acoustics', 'Acoustics'], ['ai-twin', 'AI and digital twins']].map(([key, label]) =>
      `<a href="${location.pathname}${key ? '?thrust=' + key : ''}#thrust-nav" data-thrust="${key}"${key === thrustParam ? ' aria-current="true"' : ''}>${label}${key ? ` <span>${src.filter(x => matchThrust(x.thrust, key)).length}</span>` : ''}</a>`).join('');
  }

  const news = document.getElementById('news-list');
  if (news && window.NEWS) {
    const badge = { 'Faculty Award': 'faculty', 'Student Award': 'student', 'Event': 'event' };
    const isExt = u => /^https?:\/\//i.test(u || '');
    const linkAttrs = u => isExt(u) ? ' target="_blank" rel="noopener"' : '';
    const catKey = x => esc((x.type || '').split(' ')[0].toLowerCase());
    if (news.dataset.limit) {
      const n = +news.dataset.limit;
      news.innerHTML = window.NEWS.slice(0, n).map(x => {
        const label = x.title || x.text || '';
        const textHtml = x.url ? '<a href="' + esc(x.url) + '"' + linkAttrs(x.url) + '>' + esc(label) + '</a>' : esc(label);
        const dateHtml = x.pinned ? '<span class="news-pin">NOW OPEN</span>' : esc(x.date);
        const typeLabel = x.type === 'Event' ? (x.pinned ? 'Recruiting' : 'Highlight') : x.type;
        return '<li class="searchable-item" data-category="' + catKey(x) + '"><span class="news-date">' + dateHtml + '</span> <span class="news-type">' + (x.type ? '<span class="badge badge-' + (badge[x.type] || 'event') + '">' + esc(typeLabel) + '</span>' : '') + '</span><span class="news-text"' + ko(label) + '>' + textHtml + '</span></li>';
      }).join('');
    } else {
      const renderEntry = (x, pinned) => {
        const cat = catKey(x);
        if (x.title || x.summary || x.image) {
          const typeLabel = x.type === 'Event' ? (pinned ? 'Recruiting' : 'Highlight') : x.type;
          const badgeHtml = x.type ? '<span class="badge badge-' + (badge[x.type] || 'event') + '">' + esc(typeLabel) + '</span>' : '';
          const dateHtml = pinned ? '<span class="news-pin">NOW OPEN</span>' : '<time class="news-entry-date">' + esc(x.date) + '</time>';
          const tag = pinned ? 'h2' : 'h3'; // pinned notices sit above the year headings
          const titleText = esc(x.title || x.text || '');
          const titleHtml = x.url ? '<a href="' + esc(x.url) + '"' + linkAttrs(x.url) + '>' + titleText + '</a>' : titleText;
          const thumbHtml = x.image ? '<a class="news-thumb" href="' + esc(x.image) + '" target="_blank" rel="noopener"><img src="' + esc(x.image) + '" alt="' + esc(x.imageAlt || x.title || '') + '" loading="lazy"></a>' : '';
          const sumHtml = x.summary ? '<p class="news-entry-summary"' + ko(x.summary) + '>' + esc(x.summary) + '</p>' : '';
          const ctaHtml = x.url ? '<a class="news-cta" href="' + esc(x.url) + '"' + linkAttrs(x.url) + '>' + esc(x.linkLabel || 'Read more') + ' &rarr;</a>' : '';
          return '<article class="news-entry' + (pinned ? ' news-entry--pinned' : '') + (x.image ? ' has-image' : '') + ' searchable-item" data-category="' + cat + '">' +
            thumbHtml + '<div class="news-body"><div class="news-meta">' + dateHtml + badgeHtml + '</div>' +
            '<' + tag + ' class="news-entry-title"' + ko(x.title || x.text) + '>' + titleHtml + '</' + tag + '>' + sumHtml + ctaHtml + '</div></article>';
        }
        // under a year heading the bare year is not repeated on screen, but it stays searchable
        return '<div class="news-compact-item searchable-item" data-category="' + cat + '">' +
          '<span class="news-type">' + (x.type ? '<span class="badge badge-' + (badge[x.type] || 'event') + '">' + esc(x.type) + '</span>' : '') + '</span>' +
          '<span class="news-text"' + ko(x.text) + '>' + esc(x.text) + '</span>' +
          '<span class="' + (/^\d{4}$/.test(x.date) ? 'sr-only' : 'news-date') + '">' + esc(x.date) + '</span></div>';
      };
      const pinned = window.NEWS.filter(x => x.pinned);
      const rest = window.NEWS.filter(x => !x.pinned);
      const getYear = x => (String(x.date || '').match(/\d{4}/) || ['Other'])[0];
      const years = [...new Set(rest.map(getYear))];
      const pinnedHtml = pinned.map(x => renderEntry(x, true)).join('');
      const yearsHtml = years.map(y => {
        const items = rest.filter(x => getYear(x) === y);
        return '<div class="year-block"><h2 class="year-heading">' + esc(y) + ' ' + countTag(items) + '</h2>' + items.map(x => renderEntry(x, false)).join('') + '</div>';
      }).join('');
      news.innerHTML = pinnedHtml + yearsHtml;
    }
  }

  // Research page: papers and projects per thrust tag
  document.querySelectorAll('[data-thrust-count]').forEach(el => {
    const [kind, key] = el.dataset.thrustCount.split(':');
    const list = kind === 'papers' ? P && J : window.PROJECTS;
    el.textContent = list ? `(${list.filter(x => matchThrust(x.thrust, key)).length})` : '';
  });
  document.querySelectorAll('[data-thrust-papers]').forEach(ol => {
    const list = J.filter(p => matchThrust(p.thrust, ol.dataset.thrustPapers)).sort((a, b) => (a.thrust === 'acoustics' ? 0 : 1) - (b.thrust === 'acoustics' ? 0 : 1)).slice(0, +ol.dataset.limit || 4);
    ol.innerHTML = list.map(p => `<li>${pubLink(p)}
      <span class="meta">${boldMe(p.authors)} · ${esc(p.venue)}, ${p.year}</span></li>`).join('');
  });
  document.querySelectorAll('[data-thrust-projects]').forEach(ul => {
    const all = PR.filter(p => matchThrust(p.thrust, ul.dataset.thrustProjects)).sort((a, b) => (a.thrust === 'acoustics' ? 0 : 1) - (b.thrust === 'acoustics' ? 0 : 1));
    const list = all.filter(isOngoing).concat(all.filter(p => !isOngoing(p))).slice(0, +ul.dataset.limit || 4);
    ul.innerHTML = list.map(p => `<li>${isOngoing(p) ? '<span class="badge badge-ongoing">Ongoing</span>' : ''}<span${ko(p.title)}>${esc(p.title)}</span>
      <span class="meta"><span${ko(p.sponsor)}>${esc(p.sponsor)}</span> · ${esc(p.start)} – ${esc(p.end)}</span></li>`).join('');
  });

  const featured = document.getElementById('featured-pubs');
  if (featured) featured.innerHTML = J.filter(p => p.featured).map(p => `<div class="card card-pad">
      <p class="featured-venue">${esc(p.venue)}, ${p.year}</p>
      <h3 class="featured-title">${pubLink(p)}</h3>
      <p class="card-text">${boldMe(p.authors)}</p></div>`).join('');

  const pubs = document.getElementById('pub-list');
  const yearsOf = list => [...new Set(list.map(p => p.year))].sort((a, b) => b - a);
  const byYear = list => yearsOf(list).map(y => {
    const papers = list.filter(p => p.year === y);
    return `<div class="year-block" id="y${y}"><h3 class="year-heading">${y} ${countTag(papers)}</h3>${papers.map(pubItem).join('')}</div>`;
  }).join('');
  if (pubs && P && thrustParam) {
    const T = J.filter(p => matchThrust(p.thrust, thrustParam));
    thrustNote(T.length, 'journal papers', 'publications.html', '. Journal papers only; conference papers, patents and transfers are on the full list.');
    pubs.innerHTML = byYear(T);
  } else if (pubs && P) {
    const jump = [['journal', 'Journal papers', J], ['patents', 'Patents', P.patents], ['transfers', 'Technology transfers', P.transfers], ['books', 'Books', P.books],
      ['conf-int', 'International conferences', P.conference_international], ['conf-dom', 'Domestic conferences', P.conference_domestic]];
    document.getElementById('pub-jump').innerHTML = jump.map(([id, t, list]) => `<a href="#${id}">${t} <span>${list.length}</span></a>`).join('');
    pubs.innerHTML = '<h2 id="journal">Journal Papers</h2>' +
      '<nav class="jump" aria-label="Journal papers by year">' + yearsOf(J).map(y => `<a href="#y${y}">${y}</a>`).join('') + '</nav>' + byYear(J) +
      '<h2 class="pub-part">Patents, Technology Transfers &amp; Books</h2>' +
      textList('Patent Applications', P.patents, 'patents') +
      textList('Technology Transfers', P.transfers, 'transfers') +
      textList('Books', P.books, 'books') +
      '<h2 class="pub-part">Conference Papers</h2>' +
      textList('International Conferences', P.conference_international, 'conf-int') +
      textList('Domestic Conferences', P.conference_domestic, 'conf-dom');
  }

  const proj = document.getElementById('project-list');
  if (proj) {
    const card = p => `<div class="project-card${isOngoing(p) ? ' project-card--ongoing' : ''} searchable-item" data-category="${isOngoing(p) ? 'ongoing' : 'completed'}${isPI(p) ? ' pi' : ''}">
        <div><h4 class="project-title"${ko(p.title)}>${esc(p.title)}</h4>${p.task ? `<p class="project-task"${ko(p.task)}>${esc(p.task)}</p>` : ''}</div>
        <div class="project-meta"><strong${ko(p.sponsor)}>${esc(p.sponsor)}</strong><span>${esc(p.start)} – ${esc(p.end)}</span></div>
        ${p.role ? `<span class="badge badge-${isPI(p) ? 'pi' : 'copi'}"${ko(p.role)}>${esc(p.role)}</span>` : ''}</div>`;
    const list = thrustParam ? PR.filter(p => matchThrust(p.thrust, thrustParam)) : PR;
    if (thrustParam) {
      const subCounts = { projects: list.length, ongoing: list.filter(isOngoing).length, completed: list.filter(p => !isOngoing(p)).length, pi: list.filter(isPI).length };
      document.querySelectorAll('.filter-bar [data-count]').forEach(el => { if (subCounts[el.dataset.count] !== undefined) el.textContent = subCounts[el.dataset.count]; });
    }
    thrustNote(list.length, 'projects', 'projects.html');
    // ongoing first, then finished projects by the year they ended
    const endYear = p => p.end.slice(0, 4);
    const block = (title, items) => items.length ? `<div class="year-block"><h3 class="year-heading">${title} ${countTag(items)}</h3>${items.map(card).join('')}</div>` : '';
    const done = list.filter(p => !isOngoing(p)).sort((a, b) => (b.end + b.start).localeCompare(a.end + a.start));
    proj.innerHTML = block('Ongoing', list.filter(isOngoing)) + [...new Set(done.map(endYear))].map(y => block(`Completed in ${y}`, done.filter(p => endYear(p) === y))).join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Must run before the filter/search setup below. A broken data entry must not take the menu and theme down with it.
  try { renderData(); } catch (e) { console.error(e); }
  ['pub-list', 'project-list', 'news-list'].forEach(id => {
    const el = document.getElementById(id);
    if (!el || el.children.length) return;
    const tag = el.tagName === 'UL' ? 'li' : 'p';
    el.innerHTML = `<${tag}><span>This list could not be loaded. Please refresh the page or <a href="contact.html">contact us</a>.</span></${tag}>`;
  });
  const target = location.hash && document.getElementById(location.hash.slice(1)); // the lists did not exist yet when the browser looked for #...
  if (target) target.scrollIntoView({ behavior: 'instant' });

  // 1. Highlight active navigation link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.site-nav a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
    }
  });

  // 2. Mobile Nav Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  
  if (navToggle && siteNav) {
    const setNav = open => {
      siteNav.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open);
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      navToggle.innerHTML = open ? '&#10005;' : '&#9776;';
    };
    navToggle.addEventListener('click', () => setNav(!siteNav.classList.contains('open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && siteNav.classList.contains('open')) { setNav(false); navToggle.focus(); } });
    document.addEventListener('pointerdown', e => { if (siteNav.classList.contains('open') && !e.target.closest('.site-head')) setNav(false); });
    siteNav.addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('.site-head')) setNav(false); });

    // 2b. Manual Theme Switcher (System / Light / Dark) + Brand Logo Sync
    const brandLogos = [...document.querySelectorAll('.brand picture')].map(pic => ({
      srcEl: pic.querySelector('source'),
      imgEl: pic.querySelector('img'),
      lightSrc: pic.querySelector('img') ? pic.querySelector('img').getAttribute('src') : '',
      darkSrc: pic.querySelector('source') ? pic.querySelector('source').getAttribute('srcset') : ''
    }));
    const applyTheme = mode => {
      if (mode === 'light' || mode === 'dark') {
        document.documentElement.setAttribute('data-theme', mode);
        try { localStorage.setItem('acps-theme', mode); } catch (e) {}
      } else {
        document.documentElement.removeAttribute('data-theme');
        try { localStorage.removeItem('acps-theme'); } catch (e) {}
      }
      brandLogos.forEach(b => {
        if (!b.srcEl || !b.imgEl) return;
        if (mode === 'dark') {
          b.srcEl.setAttribute('media', 'all');
          b.imgEl.setAttribute('src', b.darkSrc);
        } else if (mode === 'light') {
          b.srcEl.setAttribute('media', 'not all');
          b.imgEl.setAttribute('src', b.lightSrc);
        } else {
          b.srcEl.setAttribute('media', '(prefers-color-scheme: dark)');
          b.imgEl.setAttribute('src', b.lightSrc);
        }
        // Force immediate <picture> image refresh by nudging srcset on light mode or keeping src clean
        if (mode === 'light') {
          b.srcEl.setAttribute('srcset', b.lightSrc);
        } else {
          b.srcEl.setAttribute('srcset', b.darkSrc);
        }
      });
    };
    const themeSel = document.createElement('select');
    themeSel.className = 'theme-select';
    themeSel.setAttribute('aria-label', 'Color theme');
    themeSel.innerHTML = '<option value="system">System theme</option><option value="light">Light theme</option><option value="dark">Dark theme</option>';
    themeSel.autocomplete = 'off'; // or the browser puts an old choice back after Back
    const readTheme = () => {
      let t = null;
      try { t = localStorage.getItem('acps-theme'); } catch (e) {}
      themeSel.value = t === 'light' || t === 'dark' ? t : 'system';
      applyTheme(themeSel.value);
    };
    readTheme();
    window.addEventListener('pageshow', e => { if (e.persisted) readTheme(); }); // a page kept in memory while the theme changed elsewhere
    themeSel.addEventListener('change', () => applyTheme(themeSel.value));
    siteNav.appendChild(themeSel);
  }

  // 3. Floating Back to Top Button
  const backBtn = document.createElement('button');
  backBtn.id = 'backToTop';
  backBtn.setAttribute('aria-label', 'Back to top');
  backBtn.textContent = 'Top';
  document.body.appendChild(backBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backBtn.classList.add('show');
    } else {
      backBtn.classList.remove('show');
    }
  });

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0 }); // css decides whether this is smooth
    document.getElementById('main')?.focus({ preventScroll: true }); // the button is about to disappear
  });

  // 4. One-Click Email Copy with Toast Notification
  const toast = document.createElement('div');
  toast.className = 'copy-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  toast.innerText = 'Copied to clipboard!';
  document.body.appendChild(toast);

  function showToast(msg) {
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  const copyEmailBtns = document.querySelectorAll('.copy-email-btn, [data-copy-email]');
  copyEmailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-copy-email') || 'parksj0314@tu.ac.kr';
      navigator.clipboard.writeText(email).then(() => {
        showToast(`Email address copied: ${email}`);
      }).catch(() => {
        showToast(`Copy failed. Email: ${email}`);
      });
    });
  });

  // 5. Category filter + live search, applied together and kept in the address (?status=&q=)
  const hasCat = (el, c) => (el.getAttribute('data-category') || '').split(' ').includes(c);
  const items = [...document.querySelectorAll('.searchable-item')];
  // an entry is searched together with the heading of its group ("Patent Applications", "Completed in 2026")
  const texts = items.map(el => {
    const h = el.closest('.year-block')?.querySelector('.year-heading');
    return squash(el.textContent + ' ' + (h ? h.firstChild.textContent : ''));
  });
  const filterBtns = [...document.querySelectorAll('.filter-btn')];
  const searchInput = document.querySelector('.search-input');
  const countEl = document.getElementById('result-count'), clearBtn = document.getElementById('result-clear');
  const params = new URLSearchParams(location.search);
  const withParams = p => { const q = p.toString(); return location.pathname + (q ? '?' + q : ''); };
  let activeCat = 'all', timer, hold;
  const inCat = el => activeCat === 'all' || !el.hasAttribute('data-category') || hasCat(el, activeCat);
  const find = q => { // the entries that pass the filter and the search
    const pool = items.map((el, i) => inCat(el) ? texts[i] : null), ok = matcher(q, pool.filter(t => t !== null));
    return pool.map(t => t !== null && ok(t));
  };

  // a filter that would show nothing (e.g. no Events yet) is hidden, unless the address asks for it
  filterBtns.forEach(b => { b.hidden = !['all', params.get('status')].includes(b.dataset.filter) && !items.some(el => hasCat(el, b.dataset.filter)); });
  const setCat = c => {
    activeCat = filterBtns.some(b => b.dataset.filter === c && !b.hidden) ? c : 'all';
    filterBtns.forEach(b => { const on = b.dataset.filter === activeCat; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
  };

  function applyFilters() {
    const q = searchInput ? searchInput.value.trim() : '', filtered = activeCat !== 'all' || q !== '', found = find(q), shown = found.filter(Boolean).length;
    items.forEach((el, i) => { el.style.display = found[i] ? '' : 'none'; });
    // year groups: recount, and hide the empty ones together with section headings that have nothing left
    document.querySelectorAll('.year-block').forEach(block => {
      const n = [...block.querySelectorAll('.searchable-item')].filter(el => el.style.display !== 'none').length, c = block.querySelector('.yc');
      block.style.display = n ? '' : 'none';
      if (c) c.textContent = `(${n})`;
    });
    document.querySelectorAll('#pub-list > h2').forEach(h => {
      let el = h.nextElementSibling, any = false;
      while (el && el.tagName !== 'H2') { if (el.classList.contains('year-block') && el.style.display !== 'none') any = true; el = el.nextElementSibling; }
      h.style.display = any ? '' : 'none';
    });
    document.querySelectorAll('#pub-jump, #pub-list > .jump').forEach(n => { n.hidden = q !== ''; });
    if (clearBtn) clearBtn.hidden = !filtered;
    clearTimeout(hold); clearTimeout(timer);
    timer = setTimeout(() => { // wait for a pause in typing before announcing the count and touching the address
      if (countEl) countEl.textContent = !filtered ? '' : shown ? `Showing ${shown} of ${items.length}` : 'No matches' + (q ? ` for "${q}"` : '') + '.';
      activeCat === 'all' ? params.delete('status') : params.set('status', activeCat);
      q ? params.set('q', q) : params.delete('q');
      history.replaceState(null, '', withParams(params) + (filtered ? '' : location.hash));
      document.querySelectorAll('#thrust-nav a').forEach(a => { // changing the topic keeps the status and the search
        const p = new URLSearchParams(params);
        a.dataset.thrust ? p.set('thrust', a.dataset.thrust) : p.delete('thrust');
        a.href = withParams(p) + '#thrust-nav'; // land on the list, not on the page head
      });
    }, 300);
  }

  if (filterBtns.length || (searchInput && items.length)) {
    filterBtns.forEach(b => b.addEventListener('click', () => { setCat(b.dataset.filter); applyFilters(); }));
    // Half-typed Korean matches nothing for a moment (잠 → 잠ㅅ → 잠수): keep the list as it is until typing pauses
    if (searchInput) searchInput.addEventListener('input', () => {
      clearTimeout(hold);
      if (/[ㄱ-힣]$/.test(searchInput.value) && !find(searchInput.value).includes(true)) hold = setTimeout(applyFilters, 600); else applyFilters();
    });
    if (clearBtn) clearBtn.addEventListener('click', () => {
      const next = searchInput && searchInput.value ? searchInput : filterBtns[0] || searchInput; // no keyboard popping up on a phone when only a filter was on
      setCat('all'); if (searchInput) searchInput.value = '';
      applyFilters(); next.focus();
    });
    const readAddress = () => {
      const p = new URLSearchParams(location.search);
      if (searchInput) searchInput.value = p.get('q') || '';
      setCat(p.get('status') || 'all');
      applyFilters();
    };
    readAddress();
    window.addEventListener('popstate', readAddress); // Back and Forward within the page
  }

  // 6. Lightbox Modal for Research, Trajectory & News Figures
  const figLinks = document.querySelectorAll('.rf figure a, .pc-fig a, .news-thumb');
  if (figLinks.length > 0) {
    const lb = document.createElement('div');
    lb.className = 'lightbox-backdrop';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-hidden', 'true');
    lb.setAttribute('aria-label', 'Figure viewer');
    lb.innerHTML = '<div class="lightbox-dialog">' +
      '<button type="button" class="lightbox-close" aria-label="Close figure viewer">&times;</button>' +
      '<img class="lightbox-img" alt="">' +
      '<div class="lightbox-caption"></div>' +
      '</div>';
    document.body.appendChild(lb);

    const lbImg = lb.querySelector('.lightbox-img');
    const lbCap = lb.querySelector('.lightbox-caption');
    const lbClose = lb.querySelector('.lightbox-close');
    let lastTrigger = null;

    const closeLb = () => {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      lbImg.removeAttribute('src'); // stops an animation
      document.documentElement.style.overflow = '';
      if (lastTrigger) { lastTrigger.focus(); lastTrigger = null; }
    };

    figLinks.forEach(a => {
      a.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        lastTrigger = a;
        const href = a.getAttribute('href');
        const img = a.querySelector('img');
        const fig = a.closest('figure');
        const capEl = fig ? fig.querySelector('figcaption') : null;
        const alt = (img ? img.getAttribute('alt') || '' : '').replace(/^(Enlarge figure|Play animation): /, '').replace(/^./, c => c.toUpperCase());
        lbImg.src = (matchMedia('(prefers-reduced-motion: reduce)').matches && a.dataset.still) || href;
        lbImg.alt = alt;
        lbCap.textContent = capEl ? [...capEl.children].filter(el => !el.classList.contains('rf-hint')).map(el => el.textContent.trim()).join(' · ') : alt;
        lb.classList.add('open');
        lb.setAttribute('aria-hidden', 'false');
        document.documentElement.style.overflow = 'hidden';
        lbClose.focus();
      });
    });

    lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });
    lb.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); lbClose.focus(); } }); // the close button is the only control
  }
});
