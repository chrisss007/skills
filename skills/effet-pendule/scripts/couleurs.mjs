#!/usr/bin/env node
// Calcule toutes les couleurs de reglages.js à partir de trois couleurs, et vérifie qu'elles se lisent.
// Usage : node couleurs.mjs <fond> <texte des questions> <texte des réponses>
// Exemple : node couleurs.mjs "#2146FF" "#0B0B0F" "#FFFFFF"
// Seuil : contraste 3:1 au moins (gros texte), sur le fond et sur son centre éclairci, là où est le texte.
// Une couleur de texte trop faible est foncée (ou éclaircie) pas à pas jusqu'au seuil : le script le dit.

const [fondIn, t1In, t2In] = process.argv.slice(2);
if (!t2In) { console.error('Usage : node couleurs.mjs <fond> <texte questions> <texte réponses>   (codes hex)'); process.exit(1); }

const hex = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const enHex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const melange = (a, b, p) => a.map((v, i) => v + (b[i] - v) * p);
const lum = (c) => { const l = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

const fond = hex(fondIn);
const fondClair = melange(fond, [255, 255, 255], 0.2);
const fondSombre = melange(fond, [0, 0, 0], lum(fond) > 0.5 ? 0.12 : 0.3);   // un fond clair reste clair sur les bords

const notes = [];
function lisible(nom, c) {
  const pire = () => Math.min(contraste(c, fond), contraste(c, fondClair));   // le texte est au centre : fond et centre éclairci
  const versNoir = lum(c) < lum(fond);
  let pas = 0;
  while (pire() < 3 && pas < 20) { c = melange(c, versNoir ? [0, 0, 0] : [255, 255, 255], 0.1); pas++; }
  if (pas) notes.push(`${nom} : trop proche du fond, ${versNoir ? 'foncée' : 'éclaircie'} en ${enHex(c)} pour atteindre 3:1.`);
  if (pire() < 3) notes.push(`${nom} : reste illisible sur ce fond (${pire().toFixed(1)}:1). Choisis une autre couleur.`);
  return c;
}
const texte1 = lisible('Texte des questions', hex(t1In));
const texte2 = lisible('Texte des réponses', hex(t2In));
// Le fil et le badge prennent la couleur des questions (comme la vidéo), le nom et le bas celle qui ressort le plus,
// la lettre du badge celle qui se lit le mieux sur le badge.
const fort = contraste(texte1, fond) >= contraste(texte2, fond) ? texte1 : texte2;
const badge = texte1, fil = texte1, details = fort;
const lettreBadge = [fond, texte2].sort((a, b) => contraste(b, badge) - contraste(a, badge))[0];

const r = { fond, fondClair, fondSombre, texte1, texte2, fil, badge, lettreBadge, details };
console.log('  couleurs: {');
for (const [k, v] of Object.entries(r)) console.log(`    ${k}: '${enHex(v)}',`);
console.log('  },');
console.log('\nContrastes (3:1 au moins) :');
console.log(`  questions sur le fond : ${contraste(texte1, fond).toFixed(1)}:1, au centre : ${contraste(texte1, fondClair).toFixed(1)}:1`);
console.log(`  réponses sur le fond : ${contraste(texte2, fond).toFixed(1)}:1, au centre : ${contraste(texte2, fondClair).toFixed(1)}:1`);
console.log(`  lettre sur le badge : ${contraste(lettreBadge, badge).toFixed(1)}:1`);
if (notes.length) console.log('\nÀ dire à la personne :\n  ' + notes.join('\n  '));
