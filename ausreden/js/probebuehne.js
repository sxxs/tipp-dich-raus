/* The staging address. A classic script, the first one in the head of every page: it runs before anything else. On every other host its first line ends it.
   There it opens only for a browser that holds the secret. The link https://staging.tippdichraus.de/#probe=SECRET brings it, on any page; what is behind the # never reaches a server.
   No protection of secrets, the repository is public: it keeps strangers from getting lost in a test version. New secret: werkzeug/server/STAGING.md */
(function () {
  'use strict'; if (location.hostname.replace(/\.$/, '') !== 'staging.tippdichraus.de') return;
  var HASH = '139ed04706ce4c042666936ac66f4c8b73093c2731b6f51dcf242f1d7495fa4d', KEY = 'ausreden:probebuehne', VOR = '#probe=', version = (/v=([\d.]+)/.exec(document.currentScript.src) || [])[1] || '';
  /* SHA-256 for one block (up to 55 plain characters). Not crypto.subtle: that answers later, and until then the page would already be running */
  function sha(text) {
    var H = [], K = [], W = [], p = 2, i, j, prim, frac = function (x) { return (x - Math.floor(x)) * 4294967296 | 0; }, r = function (x, n) { return x >>> n | x << 32 - n; };
    for (; K.length < 64; p++) { prim = true; for (j = 2; j * j <= p; j++) if (p % j === 0) prim = false; if (prim) { if (H.length < 8) H.push(frac(Math.pow(p, 1 / 2))); K.push(frac(Math.pow(p, 1 / 3))); } }
    for (i = 0; i < 16; i++) W[i] = 0; for (i = 0; i <= text.length; i++) W[i >> 2] |= (i < text.length ? text.charCodeAt(i) : 128) << 24 - i % 4 * 8; W[15] = text.length * 8;
    var s = H.slice(), t1, t2; for (i = 0; i < 64; i++) {
      if (i > 15) W[i] = W[i - 16] + (r(W[i - 15], 7) ^ r(W[i - 15], 18) ^ W[i - 15] >>> 3) + W[i - 7] + (r(W[i - 2], 17) ^ r(W[i - 2], 19) ^ W[i - 2] >>> 10) | 0;
      t1 = s[7] + (r(s[4], 6) ^ r(s[4], 11) ^ r(s[4], 25)) + (s[4] & s[5] ^ ~s[4] & s[6]) + K[i] + W[i] | 0; t2 = (r(s[0], 2) ^ r(s[0], 13) ^ r(s[0], 22)) + (s[0] & s[1] ^ s[0] & s[2] ^ s[1] & s[2]) | 0;
      s = [t1 + t2 | 0, s[0], s[1], s[2], s[3] + t1 | 0, s[4], s[5], s[6]];
    }
    return H.map(function (h, n) { return ('0000000' + (h + s[n] >>> 0).toString(16)).slice(-8); }).join('');
  }
  var passt = function (x) { return /^[\w-]{1,55}$/.test(x || '') && sha(x) === HASH; }, offen = false;
  try { offen = passt(localStorage.getItem(KEY)); } catch (e) { }
  if (!offen && window.name.indexOf(KEY + '=') === 0) offen = passt(window.name.slice(KEY.length + 1));
  if (location.hash.indexOf(VOR) === 0) {
    var neu = location.hash.slice(VOR.length); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { }
    if (passt(neu)) { offen = true; try { localStorage.setItem(KEY, neu); } catch (e) { window.name = KEY + '=' + neu; } } // a wrong link never replaces the right secret. No storage: open for this tab only
  }
  addEventListener('hashchange', function () { if (location.hash.indexOf(VOR) === 0) location.reload(); }); // the link put into a tab that shows the page already
  if (!offen) { // <plaintext> turns the rest of the page into text that is not shown: no script of it runs
    document.write('<title>Probe: Tipp dich raus!</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1d5a5c;color:#17161c;font:700 20px/1.45 system-ui,sans-serif}main{max-width:26em;margin:16px;padding:1.4em 1.6em;background:#fff4dc}p{margin:0 0 1em}a{display:inline-block;padding:.6em 1em;background:#ffd23f;color:inherit}</style></head><body><main><p>Hier probieren wir neue Folgen von „Tipp dich raus!“ aus. Das fertige Spiel findest du auf einer anderen Seite.</p><a href="https://tippdichraus.de/">Zum Spiel</a></main><plaintext hidden>'); return;
  }
  /* open: the title of the tab and a small sign with the version, a link to the test menu (?test, every act, episode and scene) and from there back to the play. It is gone while an episode is played */
  addEventListener('DOMContentLoaded', function () {
    document.title = 'Probe: ' + document.title;
    var d = document.createElement('a'), test = /[?&]test\b/.test(location.search), s = document.createElement('style'), kopf = document.querySelector('body > header'), buehne = document.getElementById('buehne'); d.id = 'probebuehne'; d.href = test ? './' : './?test'; d.textContent = 'Probebühne ' + version + (test ? ' · Zum Spiel' : ' · Testmenü');
    s.textContent = '#probebuehne{display:block;width:max-content;padding:.65em .8em;background:#17161c;color:#fff4dc;font:700 14px/1 Atkinson,system-ui,sans-serif;text-decoration:none}#probebuehne:hover,#probebuehne:focus-visible{background:#ffd23f;color:#17161c}' + (kopf ? '#probebuehne{margin-left:auto}@media(max-width:600px){body>header{flex-wrap:wrap}#wink{top:100px}}' : buehne ? '#probebuehne{position:fixed;left:14px;top:9px;z-index:12}body[data-ort=spiel] #probebuehne{display:none}body[data-ort=test] .test>.p>header{margin-top:28px}' : '#probebuehne{margin:0 auto 10px}@media print{#probebuehne{display:none}}');
    document.head.appendChild(s); if (kopf) kopf.appendChild(d); else document.body.insertBefore(d, document.body.firstChild);
  });
})();
