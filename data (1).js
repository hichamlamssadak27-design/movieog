/* ============================================================
   Movieog — shared data & rendering helpers
   Loaded by index.html, watch.html and channel.html
   ============================================================ */

// Converts "MM:SS" into "H:MM:SS" when minutes exceed 59 (fixes unrealistic durations like "171:46")
function formatDuration(durStr) {
    if (!durStr || durStr.indexOf(':') === -1) return durStr;
    const parts = durStr.split(':').map(Number);
    if (parts.length !== 2 || isNaN(parts[0]) || isNaN(parts[1])) return durStr;
    const totalMinutes = parts[0], seconds = parts[1];
    if (totalMinutes < 60) return durStr;
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    return h + ':' + String(m).padStart(2,'0') + ':' + String(seconds).padStart(2,'0');
}

// ===== MOVIES =====
// Add a movie by copying one line below and changing the fields:
//   title      movie name (shown on the watch page)
//   category   "english" or "classic"  (decides which menu page it appears on)
//   img        poster image URL (2:3 portrait)
//   views      text like "186,897 Total views" (used for the Most Watched ranking)
//   episodes   one entry: date ("YYYY-MM-DD"), duration ("1:42:10"), thumbnail URL (16:9)
// New movies go at the END of the list: the "New Added" section shows the last 10.
const games = [
  { title:"Sample Movie 1", epCount:1, category:"english", img:"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22450%22 viewBox=%220 0 300 450%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%231A1A24%22/%3E%3Cstop offset=%221%22 stop-color=%22%233A0F1C%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url%28%23g%29%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23FF2D55%22 font-family=%22Arial,sans-serif%22 font-size=%2228%22 font-weight=%22700%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ESample Movie 1%3C/text%3E%3C/svg%3E", views:"236,684 Total views", episodes:[{title:"Video",date:"2024-03-15",duration:"1:42:10",thumbnail:"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22480%22 height=%22270%22 viewBox=%220 0 480 270%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%231A1A24%22/%3E%3Cstop offset=%221%22 stop-color=%22%233A0F1C%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url%28%23g%29%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23FF2D55%22 font-family=%22Arial,sans-serif%22 font-size=%2222%22 font-weight=%22700%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ESample Movie 1%3C/text%3E%3C/svg%3E"}] },
  { title:"Sample Movie 2", epCount:1, category:"english", img:"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22450%22 viewBox=%220 0 300 450%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%231A1A24%22/%3E%3Cstop offset=%221%22 stop-color=%22%233A0F1C%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url%28%23g%29%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23FF2D55%22 font-family=%22Arial,sans-serif%22 font-size=%2228%22 font-weight=%22700%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ESample Movie 2%3C/text%3E%3C/svg%3E", views:"198,420 Total views", episodes:[{title:"Video",date:"2023-11-02",duration:"1:55:30",thumbnail:"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22480%22 height=%22270%22 viewBox=%220 0 480 270%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%231A1A24%22/%3E%3Cstop offset=%221%22 stop-color=%22%233A0F1C%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url%28%23g%29%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23FF2D55%22 font-family=%22Arial,sans-serif%22 font-size=%2222%22 font-weight=%22700%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ESample Movie 2%3C/text%3E%3C/svg%3E"}] },
  { title:"Sample Movie 3", epCount:1, category:"classic", img:"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22450%22 viewBox=%220 0 300 450%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%231A1A24%22/%3E%3Cstop offset=%221%22 stop-color=%22%233A0F1C%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url%28%23g%29%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23FF2D55%22 font-family=%22Arial,sans-serif%22 font-size=%2228%22 font-weight=%22700%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ESample Movie 3%3C/text%3E%3C/svg%3E", views:"175,310 Total views", episodes:[{title:"Video",date:"1975-06-20",duration:"2:05:45",thumbnail:"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22480%22 height=%22270%22 viewBox=%220 0 480 270%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%231A1A24%22/%3E%3Cstop offset=%221%22 stop-color=%22%233A0F1C%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url%28%23g%29%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23FF2D55%22 font-family=%22Arial,sans-serif%22 font-size=%2222%22 font-weight=%22700%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ESample Movie 3%3C/text%3E%3C/svg%3E"}] },
  { title:"Sample Movie 4", epCount:1, category:"classic", img:"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22450%22 viewBox=%220 0 300 450%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%231A1A24%22/%3E%3Cstop offset=%221%22 stop-color=%22%233A0F1C%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url%28%23g%29%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23FF2D55%22 font-family=%22Arial,sans-serif%22 font-size=%2228%22 font-weight=%22700%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ESample Movie 4%3C/text%3E%3C/svg%3E", views:"142,905 Total views", episodes:[{title:"Video",date:"1962-09-14",duration:"1:38:20",thumbnail:"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22480%22 height=%22270%22 viewBox=%220 0 480 270%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%231A1A24%22/%3E%3Cstop offset=%221%22 stop-color=%22%233A0F1C%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url%28%23g%29%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23FF2D55%22 font-family=%22Arial,sans-serif%22 font-size=%2222%22 font-weight=%22700%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ESample Movie 4%3C/text%3E%3C/svg%3E"}] },
];

// Uses each episode's own real data (thumbnail/date/duration) directly when the
// stored `episodes` array already has one entry per episode. Only falls back to
// synthetic generation (reusing a single template) for legacy entries that still
// have just one stored episode object despite epCount being higher.
function generateEpisodes(game) {
    if (game._episodesCache) return game._episodesCache;
    const count = Math.max(1, game.epCount || (game.episodes ? game.episodes.length : 1));

    if (game.episodes && game.episodes.length >= count) {
        game._episodesCache = game.episodes.slice(0, count).map(function(ep, i) {
            return {
                title: ep.title || ('Episode ' + (i + 1)),
                date: ep.date || '',
                duration: formatDuration(ep.duration || ''),
                thumbnail: ep.thumbnail || game.img
            };
        });
        return game._episodesCache;
    }

    const template = (game.episodes && game.episodes[0]) ? game.episodes[0] : {};
    const parsedDate = template.date ? new Date(template.date) : null;
    const hasValidDate = parsedDate && !isNaN(parsedDate.getTime());
    const list = [];
    for (let i = 0; i < count; i++) {
        const epNum = i + 1;
        let dateLabel = template.date || '';
        if (hasValidDate) {
            const d = new Date(parsedDate);
            d.setDate(d.getDate() - (count - epNum) * 7);
            dateLabel = d.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });
        }
        list.push({
            title: 'Episode ' + epNum,
            date: dateLabel,
            duration: formatDuration(template.duration || ''),
            thumbnail: template.thumbnail || game.img
        });
    }
    game._episodesCache = list;
    return list;
}

// Formats an episode date for the card badge ("2020-01-06" -> "Jan 6, 2020").
// Dates already written as text (e.g. "June 22, 2026") are shown as they are.
function formatCardDate(dateStr) {
    if (!dateStr) return '';
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
    if (!m) return dateStr;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric', timeZone:'UTC' });
}

// Builds one movie poster card. Clicking it navigates to watch.html for that movie.
function createMovieCard(game, index, targetContainer) {
    const card = document.createElement('div');
    card.className = 'app-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', 'Open movie');
    card.onclick = function(){ window.location.href = 'watch.html?id=' + index; };
    card.onkeydown = function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.location.href = 'watch.html?id=' + index; } };
    const duration = game.episodes[0] ? formatDuration(game.episodes[0].duration || '') : '';
    const views = game.views ? game.views.replace(' Total views', '') : '';
    const imgWrap = document.createElement('div');
    imgWrap.style.cssText = 'position:relative;width:100%;';
    const img = document.createElement('img');
    img.src = game.img;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.draggable = false;
    img.oncontextmenu = function(){ return false; };
    img.alt = (game.title || 'Movie') + ' poster';
    img.onerror = function(){ this.onerror = null; this.src = 'https://placehold.co/300x450/1A1A24/FF2D55?text=Movieog'; };
    imgWrap.appendChild(img);
    const hdBadge = document.createElement('span');
    hdBadge.className = 'hd-badge';
    hdBadge.textContent = 'HD';
    imgWrap.appendChild(hdBadge);
    const cardDate = game.episodes[0] ? formatCardDate(game.episodes[0].date) : '';
    if (cardDate) {
        const dateBadge = document.createElement('span');
        dateBadge.className = 'ep-badge';
        dateBadge.textContent = cardDate;
        imgWrap.appendChild(dateBadge);
    }
    if (views) {
        const vBadge = document.createElement('span');
        vBadge.textContent = '👁 ' + views;
        vBadge.style.cssText = 'position:absolute;bottom:7px;left:7px;background:rgba(0,0,0,0.82);color:#fff;font-size:11px;font-weight:600;padding:2px 7px;border-radius:4px;pointer-events:none;';
        imgWrap.appendChild(vBadge);
    }
    if (duration) {
        const dBadge = document.createElement('span');
        dBadge.textContent = duration;
        dBadge.style.cssText = 'position:absolute;bottom:7px;right:7px;background:rgba(0,0,0,0.82);color:#fff;font-size:11px;font-weight:600;padding:2px 7px;border-radius:4px;pointer-events:none;';
        imgWrap.appendChild(dBadge);
    }
    card.appendChild(imgWrap);
    targetContainer.appendChild(card);
}

// Shared side-menu open/close (used on every page that includes the menu markup)
function openSideMenu() {
    const m = document.getElementById('sideMenu');
    const o = document.getElementById('sideMenuOverlay');
    if (m) m.classList.add('open');
    if (o) o.classList.add('open');
}
function closeSideMenu() {
    const m = document.getElementById('sideMenu');
    const o = document.getElementById('sideMenuOverlay');
    if (m) m.classList.remove('open');
    if (o) o.classList.remove('open');
}
