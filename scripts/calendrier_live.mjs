// Compétitions du calendrier liveffn (mois en cours), y compris celles absentes de liste_live.php
export function parseCalLive(h) {
  const mo = +(h.match(/id="calendrier_mois" param="(\d+)"/) || [])[1], yr = +(h.match(/id="calendrier_annee" param="(\d+)"/) || [])[1];
  if (!mo || !yr) return {};
  const out = {};
  for (const blk of h.split('<div class="contenu_jour">').slice(1)) {
    const d = +(blk.match(/class="libelle_jour">[^<]*?(\d{1,2})</) || [])[1]; if (!d) continue;
    const date = `${yr}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    for (const m of blk.matchAll(/competition=(\d+)"[\s\S]*?class="libelle_live">([^<]*)</g)) {
      const id = m[1], lab = m[2].replace(/&#039;/g, "'").replace(/&amp;/g, '&').trim();
      const i = lab.lastIndexOf(' - ');
      const o = out[id] || (out[id] = { id, t: i > 0 ? lab.slice(0, i) : lab, l: i > 0 ? lab.slice(i + 3) : '', b: null, d1: date, d2: date });
      if (date < o.d1) o.d1 = date; if (date > o.d2) o.d2 = date;
    }
  }
  return out;
}
