// Shared links. claude.ai passes on only letters, digits and hyphens after the #, so the settings are written that way:
// "t3-3?p=0.5&run=1" becomes "t3-3-q-p-e0-d5-nrun-e1". Links in the old form, with "?", still open.
const Link = {
  C: { '=': 'e', '&': 'n', '.': 'd', ',': 'c', '-': 'm', '%': 'p', '+': 's', '_': 'u' },
  pack: (name, q) => name + '-q-' + q.replace(/[^A-Za-z0-9]/g, c => '-' + (Link.C[c] || 'x' + c.charCodeAt(0).toString(16).padStart(2, '0'))),
  unpack(h) {                                                          // -> [name, query]
    const a = h.indexOf('?'), b = h.indexOf('-q-'); if (a >= 0) return [h.slice(0, a), h.slice(a + 1)]; if (b < 0) return [h, undefined];
    return [h.slice(0, b), h.slice(b + 3).replace(/-(x[0-9a-f]{2}|[a-z])/g, (m, k) => k[1] ? String.fromCharCode(parseInt(k.slice(1), 16)) : Object.keys(Link.C).find(c => Link.C[c] === k) || '')];
  },
  url: h => (window.ATLAS_LINK || location.href.split('#')[0]) + '#' + h      // ATLAS_LINK: the public address, set by source/artifact.mjs, because a page inside claude.ai sees only the address of its frame
};
if (typeof module !== 'undefined') module.exports = Link;
