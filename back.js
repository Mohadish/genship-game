try { sessionStorage.setItem('genship-game.back', '1'); sessionStorage.setItem('genship-game.q', location.search); } catch (e) { /* no storage */ }
location.replace('./');
