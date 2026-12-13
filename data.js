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
{ title:"Post 1", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/Lan21M7Aad.jpg", views:"5,474 Total views", episodes:[{title:"Video",date:"2010",duration:"3:03:00",thumbnail:"https://imglink.cc/cdn/AvBnOimtpz.jpg"}] },
{ title:"Post 2", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/OiuGnJ7t73.jpg", views:"4,753 Total views", episodes:[{title:"Video",date:"2026",duration:"2:58:00",thumbnail:"https://imglink.cc/cdn/edbL9dLYIw.jpg"}] },
{ title:"Post 3", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/YJ5ppBhr7G.jpg", views:"5,376 Total views", episodes:[{title:"Video",date:"2013",duration:"2:36:00",thumbnail:"https://imglink.cc/cdn/DsEDsK1Cfv.jpg"}] },
{ title:"Post 4", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/3ffpoRjb31.jpg", views:"2,373 Total views", episodes:[{title:"Video",date:"2013",duration:"1:49:00",thumbnail:"https://imglink.cc/cdn/ng0eJJUwqY.jpg"}] },
{ title:"Post 5", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/So9fNgtWM3.jpg", views:"1,728 Total views", episodes:[{title:"Video",date:"2026",duration:"4:22:00",thumbnail:"https://imglink.cc/cdn/S6riqFZjjJ.jpg"}] },
{ title:"Post 6", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/FhG6LsqT23.jpg", views:"3,646 Total views", episodes:[{title:"Video",date:"2022",duration:"1:50:00",thumbnail:"https://imglink.cc/cdn/Hy1v_2Z-V_.jpg"}] },
{ title:"Post 7", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/APg1d8PMAX.jpg", views:"2,752 Total views", episodes:[{title:"Video",date:"2025",duration:"2:13:00",thumbnail:"https://imglink.cc/cdn/m97B6XJ6fJ.jpg"}] },
{ title:"Post 8", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/u149BiEtqI.jpg", views:"4,853 Total views", episodes:[{title:"Video",date:"2026",duration:"2:22:00",thumbnail:"https://imglink.cc/cdn/4YD5dd-EbG.jpg"}] },
{ title:"Post 9", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/5r1WRHGd4Y.jpg", views:"2,642 Total views", episodes:[{title:"Video",date:"2026",duration:"1:31:00",thumbnail:"https://imglink.cc/cdn/m6oKnlzmAF.jpg"}] },
{ title:"Post 10", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/4gGg_pG1wZ.jpg", views:"3,854 Total views", episodes:[{title:"Video",date:"2004",duration:"1:20:00",thumbnail:"https://imglink.cc/cdn/Xc8XDs0_Y_.jpg"}] },
{ title:"Post ", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/J3yvjuoqx9.jpg", views:"5,295 Total views", episodes:[{title:"Video",date:"2022",duration:"1:57:00",thumbnail:"https://imglink.cc/cdn/8scv_A9iqo.jpg"}] },
{ title:"Post ", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/GJNeHcbkvx.jpg", views:"3,275 Total views", episodes:[{title:"Video",date:"2010",duration:"2:07:00",thumbnail:"https://imglink.cc/cdn/TFjmC_15oA.jpg"}] },
{ title:"Post ", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/UF0Vk3YotI.jpg", views:"3,135 Total views", episodes:[{title:"Video",date:"2016",duration:"2:18:00",thumbnail:"https://imglink.cc/cdn/-gLFqqJbqY.jpg"}] },
{ title:"Post ", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/e6gY1K2Qn1.jpg", views:"4,632 Total views", episodes:[{title:"Video",date:"2026",duration:"1:21:00",thumbnail:"https://imglink.cc/cdn/S3IHiaTo7s.jpg"}] },
{ title:"Post ", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/EOfSOsiMsn.jpg", views:"3,742 Total views", episodes:[{title:"Video",date:"2004",duration:"1:40:00",thumbnail:"https://imglink.cc/cdn/SDKfTCdHam.jpg"}] },
{ title:"Post ", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/JOw36uWqa8.jpg", views:"6,647 Total views", episodes:[{title:"Video",date:"2015",duration:"2:33:00",thumbnail:"https://imglink.cc/cdn/6UZcu-2aGc.jpg"}] },
{ title:"Post ", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/ygLUwvT69B.jpg", views:"3,852 Total views", episodes:[{title:"Video",date:"2015",duration:"2:13:00",thumbnail:"https://imglink.cc/cdn/j5LrG1Eyvy.jpg"}] },
{ title:"Post ", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/TA7vo-ZTax.jpg", views:"5,632 Total views", episodes:[{title:"Video",date:"2014",duration:"2:26:00",thumbnail:"https://imglink.cc/cdn/yHMrAsp1Ac.jpg"}] },
{ title:"Post ", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/2wUyQARHir.jpg", views:"3,481 Total views", episodes:[{title:"Video",date:"2019",duration:"2:13:00",thumbnail:"https://imglink.cc/cdn/Cg0sDXoy7b.jpg"}] },
{ title:"Post ", epCount:1, categories:["english"], img:"https://imglink.cc/cdn/vw2Tzcyygf.jpg", views:"3,631 Total views", episodes:[{title:"Video",date:"2008",duration:"2:48:00",thumbnail:"https://imglink.cc/cdn/y4cdusQb9_.jpg"}] },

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
    hdBadge.textContent = 'FHD';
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
