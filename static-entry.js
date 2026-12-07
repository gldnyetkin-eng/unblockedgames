(function () {
  if (window.__BREAKROOM_MOUNTED__) return;
  window.__BREAKROOM_MOUNTED__ = true;

  var root = document.getElementById('root');
  if (!root) return;

  var style = document.createElement('style');
  style.textContent =
    '*{box-sizing:border-box;margin:0;padding:0}' +
    'body{background:#0B1120;color:#F1F5F9;font-family:"Plus Jakarta Sans",system-ui,sans-serif;line-height:1.5}' +
    '.ba-banner{border-bottom:1px solid rgba(16,185,129,.25);background:#0F1B2E;padding:8px 16px;text-align:center;font-size:12px;font-weight:500;color:#6EE7B7}' +
    '.ba-header{position:sticky;top:0;z-index:30;border-bottom:1px solid #1E293B;background:rgba(11,17,32,.95);backdrop-filter:blur(8px)}' +
    '.ba-header-in{max-width:1152px;margin:0 auto;padding:16px 24px;display:flex;align-items:center;justify-content:space-between;gap:24px}' +
    '.ba-brand{font-family:"Outfit",system-ui,sans-serif;font-size:18px;font-weight:700;color:#F8FAFC;text-decoration:none;white-space:nowrap}' +
    '.ba-nav{display:flex;gap:20px;font-size:14px;color:#94A3B8}' +
    '.ba-nav button{background:none;border:none;color:inherit;font:inherit;cursor:pointer}' +
    '.ba-nav button:hover{color:#F8FAFC;text-decoration:underline;text-underline-offset:4px}' +
    '.ba-btn-primary{background:#10B981;color:#022C22;border:none;border-radius:8px;padding:8px 16px;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap}' +
    '.ba-btn-primary:hover{background:#34D399}' +
    '.ba-stage-wrap{border-bottom:1px solid #1E293B;background:#0D1526;padding:32px 24px}' +
    '.ba-stage{max-width:1024px;margin:0 auto;border:1px solid #1E293B;border-radius:12px;overflow:hidden;background:#080E1A;box-shadow:0 24px 48px rgba(0,0,0,.45)}' +
    '.ba-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;background:#111827;border-bottom:1px solid #1E293B}' +
    '.ba-toolbar h2{font-family:"Outfit",system-ui,sans-serif;font-size:18px;font-weight:600;color:#F8FAFC}' +
    '.ba-meta{font-size:12px;color:#94A3B8;margin-top:2px}' +
    '.ba-actions{display:flex;gap:8px;flex-wrap:wrap}' +
    '.ba-btn-sm{background:#1E293B;color:#E2E8F0;border:1px solid #334155;border-radius:8px;padding:7px 12px;font-size:12px;font-weight:500;cursor:pointer}' +
    '.ba-btn-sm:hover{background:#334155}' +
    '.ba-frame-box{width:100%;height:66vh;min-height:480px;max-height:680px;background:#060B17;display:flex;align-items:center;justify-content:center}' +
    '.ba-frame-box iframe{width:100%;height:100%;border:0}' +
    '.ba-catalog{max-width:1152px;margin:0 auto;padding:48px 24px}' +
    '.ba-cat-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding-bottom:24px;border-bottom:1px solid #1E293B}' +
    '.ba-cat-head h2{font-family:"Outfit",system-ui,sans-serif;font-size:24px;font-weight:700}' +
    '.ba-search{background:#111827;border:1px solid #1E293B;border-radius:8px;padding:8px 12px;color:#F8FAFC;font-size:14px;width:260px}' +
    '.ba-grid{margin-top:24px;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:24px}' +
    '.ba-card{background:#111827;border:1px solid #1E293B;border-radius:12px;overflow:hidden;display:flex;flex-direction:column}' +
    '.ba-card.active{border-color:#10B981}' +
    '.ba-cover{aspect-ratio:4/3;background:#0F172A;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer;border:none;width:100%;padding:0}' +
    '.ba-cover img{width:100%;height:100%;object-fit:cover}' +
    '.ba-card-body{padding:16px;display:flex;flex-direction:column;flex:1;gap:8px}' +
    '.ba-card-body h3{font-family:"Outfit",system-ui,sans-serif;font-size:16px;font-weight:600;color:#F8FAFC}' +
    '.ba-card-desc{font-size:12px;color:#94A3B8;flex:1}' +
    '.ba-footer{border-top:1px solid #1E293B;padding:24px;text-align:center;font-size:12px;color:#94A3B8}';
  document.head.appendChild(style);

  var games = [];
  var activeId = null;
  var query = '';
  var publicPrefix = '';

  function resolveUrl(url) {
    if (!url) return '';
    if (/^https?:\/\//i.test(url)) return url;
    if (publicPrefix && url.indexOf('./games/') === 0) {
      return './public/' + url.slice(2);
    }
    return url;
  }

  function render() {
    var active = games.find(function (g) { return g.id === activeId; }) || games[0] || null;
    var filtered = games.filter(function (g) {
      if (!query) return true;
      var q = query.toLowerCase();
      return g.title.toLowerCase().indexOf(q) !== -1 || g.category.toLowerCase().indexOf(q) !== -1;
    });

    root.innerHTML = '';

    var banner = document.createElement('div');
    banner.className = 'ba-banner';
    banner.textContent = 'This website was made by yagz23454';
    root.appendChild(banner);

    var header = document.createElement('header');
    header.className = 'ba-header';
    header.innerHTML =
      '<div class="ba-header-in">' +
      '<a class="ba-brand" href="#top">Breakroom Arcade</a>' +
      '<div class="ba-nav"><button type="button" id="baAllBtn">All Games</button></div>' +
      '<span style="font-size:12px;color:#94A3B8">' + games.length + ' Games</span>' +
      '</div>';
    root.appendChild(header);

    if (active) {
      var stageWrap = document.createElement('section');
      stageWrap.className = 'ba-stage-wrap';
      var stage = document.createElement('div');
      stage.className = 'ba-stage';

      var toolbar = document.createElement('div');
      toolbar.className = 'ba-toolbar';
      toolbar.innerHTML =
        '<div><h2>' + active.title + '</h2><div class="ba-meta">' + active.category + ' · ' + active.controls + '</div></div>' +
        '<div class="ba-actions"><button type="button" class="ba-btn-sm" id="baReload">Reload</button><button type="button" class="ba-btn-sm" id="baFull">Fullscreen</button></div>';
      stage.appendChild(toolbar);

      var frameBox = document.createElement('div');
      frameBox.className = 'ba-frame-box';
      var iframe = document.createElement('iframe');
      iframe.src = resolveUrl(active.iframe.src);
      iframe.title = active.iframe.title || active.title;
      if (active.iframe.allow) iframe.setAttribute('allow', active.iframe.allow);
      if (active.iframe.sandbox) iframe.setAttribute('sandbox', active.iframe.sandbox);
      frameBox.appendChild(iframe);
      stage.appendChild(frameBox);
      stageWrap.appendChild(stage);
      root.appendChild(stageWrap);

      toolbar.querySelector('#baReload').onclick = function () {
        iframe.src = resolveUrl(active.iframe.src);
      };
      toolbar.querySelector('#baFull').onclick = function () {
        if (stage.requestFullscreen) stage.requestFullscreen();
      };
    }

    var catalog = document.createElement('section');
    catalog.className = 'ba-catalog';
    catalog.innerHTML =
      '<div class="ba-cat-head"><div><h2>Game Library</h2></div><input class="ba-search" id="baSearch" type="search" placeholder="Search games..." /></div>' +
      '<div class="ba-grid" id="baGrid"></div>';
    root.appendChild(catalog);

    var searchEl = catalog.querySelector('#baSearch');
    searchEl.value = query;
    searchEl.oninput = function (e) {
      query = e.target.value;
      render();
      var nextInput = document.getElementById('baSearch');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(query.length, query.length);
      }
    };

    var grid = catalog.querySelector('#baGrid');
    filtered.forEach(function (g) {
      var card = document.createElement('article');
      card.className = 'ba-card' + (active && active.id === g.id ? ' active' : '');

      var cover = document.createElement('button');
      cover.type = 'button';
      cover.className = 'ba-cover';
      if (g.coverImage) {
        var img = document.createElement('img');
        img.src = g.coverImage;
        img.alt = g.title;
        cover.appendChild(img);
      } else {
        cover.innerHTML = '<span style="font-family:Outfit,sans-serif;font-weight:700;color:' + (g.accent || '#38bdf8') + '">' + g.title + '</span>';
      }
      cover.onclick = function () {
        activeId = g.id;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
      card.appendChild(cover);

      var body = document.createElement('div');
      body.className = 'ba-card-body';
      body.innerHTML =
        '<h3>' + g.title + '</h3>' +
        '<div class="ba-meta">' + g.category + ' · ' + g.controls + '</div>' +
        '<p class="ba-card-desc">' + g.description + '</p>';
      var playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'ba-btn-primary';
      playBtn.textContent = active && active.id === g.id ? 'Playing' : 'Play';
      playBtn.onclick = cover.onclick;
      body.appendChild(playBtn);
      card.appendChild(body);
      grid.appendChild(card);
    });

    var footer = document.createElement('footer');
    footer.className = 'ba-footer';
    footer.textContent = 'Breakroom Arcade · Pure HTML, CSS & JavaScript Iframe Portal';
    root.appendChild(footer);
  }

  fetch('./games.json')
    .then(function (r) {
      if (!r.ok) throw new Error('not in root');
      return r.json();
    })
    .catch(function () {
      publicPrefix = './public/';
      return fetch('./public/games.json').then(function (r) { return r.json(); });
    })
    .then(function (data) {
      games = Array.isArray(data.games) ? data.games : [];
      if (games.length > 0) activeId = games[0].id;
      render();
    })
    .catch(function () {
      root.innerHTML = '<div style="padding:40px;text-align:center;color:#fca5a5">Unable to load games.json</div>';
    });
})();
