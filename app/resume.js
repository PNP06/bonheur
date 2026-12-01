// Fichier de pause / reprise du test : un texte lisible, avec un bloc technique à la fin.
// Les réponses sont aussi gardées dans ce navigateur (main.js) ; le fichier sert à changer d'appareil
// ou à garder une trace, comme sur Psytest.

import { normalizeState } from './engine.js';

const R_BEGIN = '-----DEBUT BLOC BONHEUR (ne pas modifier)-----';
const R_END = '-----FIN BLOC BONHEUR-----';

/** Empreinte courte des questions, pour savoir si le test a changé depuis la pause. */
export function fingerprint(cfg) {
  let h = 0x811c9dc5;
  const s = cfg.domains.map((d) => `${d.id}|${d.questions.join('|')}`).join('\n');
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}

export const answerLabel = (cfg, v) => (Number.isInteger(v) ? `${v} · ${cfg.scale[v].label}` : '(pas encore répondu)');

/**
 * Contenu du fichier .txt. state = { answers, skipped }, screen = partie en cours,
 * parcours = où l'on en est dans les racines (app/parcours.js, parcoursCode : un chiffre par chapitre, « q » si test fini).
 */
export function serialize(cfg, state, screen = 0, now = new Date(), parcours = '', progression = null) {
  const lines = [
    'GUIDE OPÉRATIONNEL DU BONHEUR - Fichier de reprise du test',
    '',
    `Enregistré le : ${now.toLocaleString('fr-FR')}`,
    `Version du test : ${cfg.version}`,
    '',
    'Pour reprendre : ouvre bonheur.ddlab.fr, page « Le test », puis « Reprendre grâce à mon fichier ».',
    '',
  ];
  if (parcours) {
    const [ch, dip] = parcours.split(':'), bits = ch.replace('q', '');
    const faits = [...bits].filter((x) => x === '1').length;
    lines.push(`Les racines : ${faits} chapitre${faits > 1 ? 's' : ''} terminé${faits > 1 ? 's' : ''} sur ${bits.length}${ch.endsWith('q') ? ', test final terminé' : ''}${dip ? ', diplôme obtenu' : ''}`, '');
  }
  let answered = 0;
  for (const d of cfg.domains) {
    lines.push(`== ${d.title}${state.skipped[d.id] ? ' (ignoré)' : ''} ==`);
    d.questions.forEach((q, i) => {
      const v = state.answers[d.id]?.[i];
      if (Number.isInteger(v)) answered++;
      lines.push(`${i + 1}. ${q}`, `   Réponse : ${answerLabel(cfg, v)}`);
    });
    lines.push('');
  }
  lines.splice(4, 0, `Réponses données : ${answered} sur ${cfg.domains.reduce((n, d) => n + d.questions.length, 0)}`);
  // v2 : chaque réponse est identifiée par un ID stable, pas par son rang dans le test.
  // Les anciennes sauvegardes v1 restent lisibles si la correspondance est certaine.
  const snapshot = {
    domains: cfg.domains.map((d) => ({
      id: d.id,
      skipped: Boolean(state.skipped[d.id]),
      questions: d.questions.map((q, i) => ({
        id: d.questionIds[i], text: q, value: state.answers[d.id]?.[i] ?? null,
      })),
    })),
    screenId: cfg.domains[screen]?.id ?? null,
    progression,
  };
  lines.push(R_BEGIN,
    'v=2;cfg=' + cfg.version + ';fp=' + fingerprint(cfg) + ';ecran=' + screen + (parcours ? ';c=' + parcours : ''),
    'r2=' + encodeURIComponent(JSON.stringify(snapshot)),
    R_END, '');
  return lines.join('\r\n');
}

/** Retrouve l'ancien format v1 par son texte lisible, sans supposer un ordre inchangé. */
function legacyByText(cfg, printable) {
  const values = {};
  const skipped = {};
  let current = null, question = null, matched = 0;
  for (const line of printable.split(/\r?\n/)) {
    const section = /^== (.+?)( \(ignoré\))? ==$/.exec(line);
    if (section) {
      current = cfg.domains.find((d) => d.title === section[1]) || null;
      question = null;
      if (current && section[2]) skipped[current.id] = true;
      continue;
    }
    const q = /^\d+\. (.+)$/.exec(line);
    if (q) { question = current?.questions.indexOf(q[1]) ?? -1; continue; }
    const a = /^\s+Réponse : ([0-4]) · /.exec(line);
    if (a && current && question >= 0) {
      values[current.id] ||= Array(current.questions.length).fill(null);
      values[current.id][question] = Number(a[1]);
      matched++;
    }
  }
  return { values, skipped, matched };
}

/** Relit un fichier v1/v2 : correspondance par ID ou texte, sans permutation silencieuse. */
export function parse(cfg, text) {
  if (typeof text !== 'string' || text.length > 2000000) throw new Error('Le fichier de reprise est trop volumineux.');
  const start = text.indexOf(R_BEGIN), end = text.indexOf(R_END);
  if (start < 0 || end < start) throw new Error('Ce fichier ne ressemble pas à un fichier de reprise du test (bloc technique introuvable).');
  const block = text.slice(start + R_BEGIN.length, end).trim().split(/\r?\n/).map((l) => l.trim());
  const meta = Object.fromEntries((block.find((l) => l.startsWith('v=')) ?? '').split(';').map((kv) => kv.split('=')));
  if (!['1', '2'].includes(meta.v)) throw new Error('Format de fichier de reprise inconnu.');
  const warnings = [], raw = { answers: {}, skipped: {} };
  const expected = fingerprint(cfg);
  let snapshot = null, screen = 0;
  if (meta.v === '2') {
    try {
      // Une messagerie ou un courriel coupe souvent une ligne aussi longue : on recolle tout ce qui suit « r2= »
      // (le contenu encodé ne contient ni espace ni retour à la ligne).
      const at = block.findIndex((l) => l.startsWith('r2='));
      const encoded = at < 0 ? '' : block.slice(at).join('').replace(/\s+/g, '').slice(3);
      if (!encoded || encoded.length > 800000) throw Error('payload manquant');
      snapshot = JSON.parse(decodeURIComponent(encoded));
      if (!snapshot || !Array.isArray(snapshot.domains) || snapshot.domains.length > 100) throw Error('structure invalide');
      const dSeen = new Set();
      for (const saved of snapshot.domains) {
        if (!saved || typeof saved.id !== 'string' || dSeen.has(saved.id) || !Array.isArray(saved.questions) || saved.questions.length > 100) throw Error('domaines invalides');
        dSeen.add(saved.id);
        const d = cfg.domains.find((x) => x.id === saved.id);
        if (!d) { warnings.push('Un ancien domaine n’existe plus dans ce questionnaire.'); continue; }
        raw.skipped[d.id] = saved.skipped === true;
        const qSeen = new Set(), byId = new Map();
        for (const q of saved.questions) {
          if (!q || typeof q.id !== 'string' || qSeen.has(q.id)) throw Error('questions invalides');
          qSeen.add(q.id); byId.set(q.id, q);
        }
        raw.answers[d.id] = d.questionIds.map((id, i) => {
          const savedQ = byId.get(id);
          if (!savedQ) return null;
          if (savedQ.text !== d.questions[i]) warnings.push('Une question a été reformulée : vérifie sa réponse dans le test.');
          return savedQ.value;
        });
      }
      screen = cfg.domains.findIndex((d) => d.id === snapshot.screenId);
      if (screen < 0) screen = Math.min(Math.max(0, parseInt(meta.ecran, 10) || 0), cfg.domains.length - 1);
    } catch {
      // Bloc technique abîmé : les réponses restent lisibles plus haut dans le fichier, on les reprend par leur texte.
      const readable = legacyByText(cfg, text.slice(0, start));
      if (!readable.matched) throw new Error('Le bloc technique v2 est abîmé ou invalide. Aucune réponse n’a été importée.');
      raw.answers = readable.values; raw.skipped = readable.skipped; snapshot = null;
      screen = Math.min(Math.max(0, parseInt(meta.ecran, 10) || 0), cfg.domains.length - 1);
      warnings.push('Le bloc technique du fichier était abîmé : tes réponses ont été reprises d’après le texte lisible. Vérifie-les.');
    }
    if (meta.fp !== expected || meta.cfg !== cfg.version) warnings.push('Le questionnaire a changé depuis ta sauvegarde : vérifie les réponses reprises par identifiant.');
  } else {
    const r = block.find((l) => l.startsWith('r='))?.slice(2) ?? '';
    if (!/^[x0-4.-]*$/.test(r)) throw new Error('Le bloc de réponses a été modifié ou abîmé.');
    const parts = r.split('-');
    if (meta.fp === expected && parts.length === cfg.domains.length) {
      cfg.domains.forEach((d, i) => {
        const p = parts[i] ?? '';
        raw.skipped[d.id] = p.startsWith('x');
        raw.answers[d.id] = [...p.replace(/^x/, '')].map((c) => (c === '.' ? null : Number(c)));
      });
    } else {
      const readable = legacyByText(cfg, text.slice(0, start));
      raw.answers = readable.values; raw.skipped = readable.skipped;
      const formerlyAnswered = (r.match(/[0-4]/g) || []).length;
      if (formerlyAnswered && !readable.matched) throw new Error('Ancien fichier incompatible : impossible d’associer les réponses aux questions sans risque de les déplacer.');
      warnings.push('Ancien fichier : seules les réponses dont la question et le domaine correspondent exactement ont été reprises. Vérifie les questions non reprises.');
    }
    screen = Math.min(Math.max(0, parseInt(meta.ecran, 10) || 0), cfg.domains.length - 1);
  }
  const parcours = /^[01]*q?(:\d{4}-\d{2}-\d{2}\.\d{0,2}\.[0-9A-Z]{4})?$/.test(meta.c || '') ? (meta.c || '') : '';
  return { state: normalizeState(cfg, raw), screen, warnings: [...new Set(warnings)], parcours,
    progression: meta.v === '2' && snapshot?.progression && typeof snapshot.progression === 'object' ? snapshot.progression : null };
}
