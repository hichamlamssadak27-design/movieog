/* ============================================================
   Movieog — movie categories
   Loaded after data.js by index.html, watch.html and channel.html.

   In data.js, give each movie one or more categories:
       categories:["french","classic"]     -> shows in French Movies AND Classic Movies
       categories:["french"]               -> shows only in French Movies
   The old single form still works:  category:"classic"

   Available keys:
       english  classic  japanese  italian  russian  spanish  french
   ============================================================ */

const CATEGORIES = {
    english:  { name: 'English Movies',  title: '🎬 English Movies'  },
    classic:  { name: 'Classic Movies',  title: '🎞️ Classic Movies'  },
    japanese: { name: 'Japanese Movies', title: '🎬 Japanese Movies' },
    italian:  { name: 'Italian Movies',  title: '🎬 Italian Movies'  },
    russian:  { name: 'Russian Movies',  title: '🎬 Russian Movies'  },
    spanish:  { name: 'Spanish Movies',  title: '🎬 Spanish Movies'  },
    french:   { name: 'French Movies',   title: '🎬 French Movies'   }
};

// Returns a movie's categories as an array (supports `categories` and the old `category`).
function movieCategories(game) {
    if (Array.isArray(game.categories)) return game.categories;
    if (game.category) return [game.category];
    return [];
}

function hasCategory(game, key) {
    return movieCategories(game).indexOf(key) !== -1;
}

// "French, Classic" — short names for the watch page and search
function categoryNames(game) {
    return movieCategories(game).map(function(key) {
        const c = CATEGORIES[key];
        return c ? c.name.replace(' Movies', '') : key;
    });
}
