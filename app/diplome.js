// Le diplôme des racines, sur le modèle du diplôme de la chrysalide de Papillon (PNP06/Psytest, app/diplome.js),
// demandé par David le 1er décembre 2026 : « il faut un diplôme pour accéder au test ».
// À la fin des racines (huit chapitres et test final), la personne télécharge une image PNG : un diplôme à garder, qui
// sert aussi de clé pour ouvrir le test. La clé est rangée dans l'image elle-même (un bloc de texte PNG
// « tEXt », invisible à l'écran) ; le site la relit quand on charge l'image, sur n'importe quel appareil.
// La clé n'est pas une sécurité : n'importe qui d'un peu technique peut fabriquer un diplôme. Le code de contrôle repère
// seulement un fichier abîmé ou modifié par erreur, comme dans Papillon.

import { petalPath } from './fleur.js';
import { CAMILLE } from './exemple.js';

const DIP_MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** Ce que les racines fait apprendre, une ligne par chapitre, après « J’ai compris ce qui compte. Maintenant, je sais : ». */
export const DIPLOME_SAVOIRS = [
  'que le bonheur ne tient pas dans une seule note : plaisir, satisfaction et sens se mesurent à part ;',
  'qu’aucune molécule ne fait le bonheur : vouloir n’est pas aimer ;',
  'ce qui pèse vraiment : sommeil, liens fiables, corps, autonomie, et l’argent jusqu’à la sécurité ;',
  'juger un choix sur une semaine ordinaire, pas sur son meilleur moment ;',
  'ce que les sagesses anciennes avaient vu, et leurs limites ;',
  'piloter mon bien-être comme des risques : corriger le rouge d’abord ;',
  'choisir une à trois actions faciles, et savoir quand les revoir ;',
  'lire ma fleur : ce qui me porte, ce qui pèse, et par où commencer.',
];

/** Date ISO du jour (AAAA-MM-JJ), à l'heure de l'appareil. */
export function dipAujourdhui(d = new Date()) {
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
/** « 1er décembre 2026 » à partir d'une date ISO. */
export function dipDateLongue(iso) {
  const [y, m, j] = String(iso).split('-').map(Number);
  return `${j === 1 ? '1er' : j} ${DIP_MOIS[(m || 1) - 1]} ${y}`;
}

// Code de contrôle : empreinte FNV-1a des données, quatre caractères. Repère une faute de frappe, pas une triche.
function dipEmpreinte(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36).toUpperCase().padStart(4, '0').slice(-4);
}
const dipCodeDe = (date, premier) => dipEmpreinte(`bonheur-comprendre|${date}|${premier ?? ''}`);

/** Nouvelle clé : date ISO, bonnes réponses du premier coup au test final (ou null), code de contrôle. */
export function diplomeCle(date, premier) {
  const p = Number.isInteger(premier) ? premier : null;
  return { date, premier: p, code: dipCodeDe(date, p) };
}
/** Vrai si la clé est bien formée et que son code correspond. */
export function cleValide(k) {
  return !!k && /^\d{4}-\d{2}-\d{2}$/.test(k.date) && (k.premier === null || (Number.isInteger(k.premier) && k.premier >= 0 && k.premier <= 12)) && k.code === dipCodeDe(k.date, k.premier);
}
/** Écriture courte de la clé (stockage et fichier de reprise) : 2026-12-01.11.7C3F (score vide si absent). */
export const cleTexte = (k) => `${k.date}.${k.premier ?? ''}.${k.code}`;
export function cleDepuisTexte(s) {
  const m = /^(\d{4}-\d{2}-\d{2})\.(\d{0,2})\.([0-9A-Z]{4})$/.exec(String(s ?? '').trim());
  return m ? { date: m[1], premier: m[2] === '' ? null : Number(m[2]), code: m[3] } : null;
}

// ---------- Le dessin ----------
// Canevas de 2000 × 1414 pixels (A4 paysage), aux couleurs du site, avec les polices de la page.
const DIP_C = { creme: '#fbf7ef', sapin: '#123a33', anis: '#d8f25c', orange: '#e8794f', encre: '#b4502a', gris: '#4f6560', trait: '#e2d9c8', vert: '#2f6f62', vert2: '#8fc2ad', orange2: '#f0a160', rouge: '#d4432a' };

/** Attend les polices de la page avant de dessiner (sinon le canevas prend une police de secours). */
export async function dipPolicesPretes() {
  try { await Promise.all(['800 40px Poppins', '600 30px Poppins', '400 16px Inter', '600 16px Inter'].map((f) => document.fonts.load(f))); } catch { /* police de secours */ }
}

/** La fleur complète (celle de Camille, couleurs comprises), dessinée au centre du haut du diplôme. */
function dipFleur(ctx, x, y, s) {
  const ids = Object.keys(CAMILLE), n = ids.length, MAX = 118, R0 = 30, W = Math.min(34, 260 / n);
  const col = (v) => (v <= 1.4 ? DIP_C.rouge : v <= 2.4 ? DIP_C.orange2 : v <= 3.4 ? DIP_C.vert2 : DIP_C.vert);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ids.forEach((id, i) => {
    const len = 16 + (CAMILLE[id] / 4) * (MAX - 16);
    ctx.save(); ctx.rotate((i * 2 * Math.PI) / n);
    ctx.fillStyle = 'rgba(18,58,51,.07)'; ctx.fill(new Path2D(petalPath(R0, MAX, W)));
    ctx.fillStyle = col(CAMILLE[id]); ctx.fill(new Path2D(petalPath(R0, len, W * (0.55 + 0.45 * len / MAX))));
    ctx.restore();
  });
  ctx.fillStyle = DIP_C.sapin; ctx.beginPath(); ctx.arc(0, 0, R0 - 2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = DIP_C.anis; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.stroke(new Path2D('M-11 0 l7 7 l15 -16'));
  ctx.restore();
}

/** Dessine le diplôme. opts = { cle, prenom, score, total } ; score : afficher les bonnes réponses du premier coup. */
export function dessinerDiplome(canvas, { cle, prenom = '', score = false, total = 12 }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.width = 2000; canvas.height = 1414;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  const txt = (t, x, y, font, color, align = 'center') => { ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(t, x, y); };
  ctx.fillStyle = DIP_C.creme; ctx.fillRect(0, 0, 1000, 707);
  const cadre = (x, y, w, h, r, color, lw) => {
    ctx.beginPath(); ctx.lineWidth = lw; ctx.strokeStyle = color;
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
    ctx.stroke();
  };
  cadre(22, 22, 956, 663, 22, DIP_C.sapin, 3);
  cadre(36, 36, 928, 635, 16, DIP_C.anis, 6);
  dipFleur(ctx, 500, 108, 0.42);

  const date = dipDateLongue(cle.date);
  const nom = String(prenom || '').trim().slice(0, 30);
  txt('LA MÉTHODE FLEUR · ÉTAPE 1 TERMINÉE', 500, 192, '600 14px Inter, sans-serif', DIP_C.encre);
  txt('Diplôme : les racines du bonheur', 500, 242, '800 42px Poppins, sans-serif', DIP_C.sapin);
  if (nom) {
    txt('décerné à', 500, 274, '400 17px Inter, sans-serif', DIP_C.gris);
    txt(nom, 500, 310, '600 30px Poppins, sans-serif', DIP_C.sapin);
    txt(`qui a traversé les huit chapitres et appris à lire sa fleur le ${date}.`, 500, 342, '400 17px Inter, sans-serif', DIP_C.sapin);
  } else {
    txt(`Le ${date}`, 500, 298, '600 28px Poppins, sans-serif', DIP_C.sapin);
    txt('pour avoir traversé les huit chapitres et appris à lire sa fleur.', 500, 334, '400 17px Inter, sans-serif', DIP_C.sapin);
  }
  txt('J’ai compris ce qui compte. Maintenant, je sais :', 500, 384, '600 18px Poppins, sans-serif', DIP_C.encre);
  ctx.font = '400 15px Inter, sans-serif';
  const larg = Math.max(...DIPLOME_SAVOIRS.map((s) => ctx.measureText(s).width)) + 30;
  const x0 = Math.max(70, (1000 - larg) / 2);
  DIPLOME_SAVOIRS.forEach((s, i) => {
    const y = 412 + i * 22;
    txt(String(i + 1).padStart(2, '0'), x0, y, '600 14.5px Poppins, sans-serif', DIP_C.orange, 'left');
    txt(s, x0 + 30, y, '400 15px Inter, sans-serif', DIP_C.sapin, 'left');
  });
  if (score && cle.premier !== null) txt(`Test final : ${cle.premier} bonne${cle.premier > 1 ? 's' : ''} réponse${cle.premier > 1 ? 's' : ''} sur ${total} du premier coup`, 500, 600, '600 14px Inter, sans-serif', DIP_C.gris);
  ctx.strokeStyle = DIP_C.trait; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(110, 614); ctx.lineTo(890, 614); ctx.stroke();
  txt('bonheur.ddlab.fr · Un projet DD Lab', 110, 638, '400 13.5px Inter, sans-serif', DIP_C.gris, 'left');
  txt(`Clé du test : BNH-${cle.code}`, 890, 638, '600 13.5px Inter, sans-serif', DIP_C.sapin, 'right');
  txt('Ce diplôme atteste un parcours de lecture, pas une compétence médicale. Garde-le : il ouvre le test.', 500, 660, '400 12px Inter, sans-serif', DIP_C.gris);
}

// ---------- La clé dans l'image PNG ----------
const DIP_MOT = 'bonheur-diplome-comprendre';
const DIP_CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function dipCrc32(bytes) { let c = 0xffffffff; for (const b of bytes) c = DIP_CRC[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
const DIP_SIG = [137, 80, 78, 71, 13, 10, 26, 10];
const dipAscii = (s) => Uint8Array.from(s, (ch) => ch.charCodeAt(0) & 0xff);

/** Ajoute la clé (bloc tEXt) à une image PNG, juste avant sa fin. bytes : Uint8Array du PNG. */
export function ajouterCle(bytes, cle) {
  const data = dipAscii(`${DIP_MOT}\0v=1;date=${cle.date};premier=${cle.premier ?? ''};code=${cle.code}`);
  const type = dipAscii('tEXt');
  const chunk = new Uint8Array(12 + data.length);
  const dv = new DataView(chunk.buffer);
  dv.setUint32(0, data.length);
  chunk.set(type, 4); chunk.set(data, 8);
  dv.setUint32(8 + data.length, dipCrc32(new Uint8Array([...type, ...data])));
  const fin = bytes.length - 12; // le bloc IEND fait toujours 12 octets
  const out = new Uint8Array(bytes.length + chunk.length);
  out.set(bytes.subarray(0, fin)); out.set(chunk, fin); out.set(bytes.subarray(fin), fin + chunk.length);
  return out;
}

/** Relit les blocs PNG en contrôlant leurs bornes et le CRC du bloc de diplôme. */
export function lireCle(buffer) {
  const b = new Uint8Array(buffer);
  if (b.length < 8 || DIP_SIG.some((x, i) => b[i] !== x)) return undefined;
  if (b.length > 10 * 1024 * 1024) throw new Error('Image trop volumineuse (maximum 10 Mo).');
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  let iend = false;
  for (let o = 8; o + 12 <= b.length;) {
    const len = dv.getUint32(o);
    if (len > b.length - o - 12) throw new Error('Fichier PNG tronqué ou endommagé.');
    const type = String.fromCharCode(...b.subarray(o + 4, o + 8));
    if (type === 'tEXt') {
      if (len > 1024) throw new Error('Métadonnées PNG trop volumineuses.');
      const bytes = b.subarray(o + 4, o + 8 + len);
      if (dipCrc32(bytes) !== dv.getUint32(o + 8 + len)) throw new Error('Métadonnées PNG corrompues (CRC incorrect).');
      const s = String.fromCharCode(...b.subarray(o + 8, o + 8 + len));
      const z = s.indexOf('\0');
      if (z >= 0 && s.slice(0, z) === DIP_MOT) {
        const kv = Object.fromEntries(s.slice(z + 1).split(';').map((x) => x.split('=')));
        return { date: kv.date ?? '', premier: kv.premier === '' || kv.premier === undefined ? null : Number(kv.premier), code: kv.code ?? '' };
      }
    }
    if (type === 'IEND') {
      if (len !== 0) throw new Error('Fichier PNG endommagé (IEND invalide).');
      iend = true;
      break;
    }
    o += 12 + len;
  }
  if (!iend) throw new Error('Fichier PNG incomplet (bloc de fin introuvable).');
  return null;
}

/** Le PNG du canevas, avec la clé. */
export function diplomePNG(canvas, cle) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) { reject(new Error('Le dessin du diplôme a échoué.')); return; }
      resolve(new Blob([ajouterCle(new Uint8Array(await blob.arrayBuffer()), cle)], { type: 'image/png' }));
    }, 'image/png');
  });
}

export const diplomeNomFichier = (cle) => `diplome-comprendre-bonheur-${cle.date}.png`;
