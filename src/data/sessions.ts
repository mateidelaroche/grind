import type { Session, SessionId } from '../types'

const A: Session = {
  id: 'A',
  name: 'Séance A',
  subtitle: 'Haut du corps · Pecs / Épaules',
  kind: 'muscu',
  warmup: 'general',
  cooldown: 'haut',
  duration: '~60 min',
  expressDuration: '~40 min',
  blocks: [
    { id: 'A', rest: 120, express: true, restPause: true, items: [
      { ex: 'pushup', sets: 4, reps: '8-12', tempo: '3-1-1', level: 0 },
      { ex: 'row-seated', sets: 4, reps: '10-15', tempo: '2-0-1', level: 1, note: '+ 1 s serré' },
    ] },
    { id: 'B', rest: 90, express: true, restPause: true, items: [
      { ex: 'pushup-decline', sets: 4, reps: '8-12', tempo: '2-0-1', level: 0 },
      { ex: 'pulldown-kneel', sets: 4, reps: '10-15', tempo: '2-0-1', level: 1 },
    ] },
    { id: 'C', rest: 75, items: [
      { ex: 'lat-raise', sets: 4, reps: '12-20', tempo: '2-1-1', level: 0 },
      { ex: 'face-pull', sets: 4, reps: '15-20', tempo: '2-1-1', level: 0 },
    ] },
    { id: 'D', rest: 60, items: [
      { ex: 'curl', sets: 3, reps: '10-15', tempo: '3-0-1', level: 1 },
      { ex: 'triceps-oh', sets: 3, reps: '10-15', tempo: '2-0-1', level: 1 },
    ] },
    { id: 'E', rest: 45, express: true, items: [
      { ex: 'crunch-band', sets: 4, reps: '12-15', tempo: '2-1-1', level: 1 },
      { ex: 'plank', sets: 4, duration: 30, durationLabel: '30-60 s', level: 0 },
    ] },
  ],
}

const B: Session = {
  id: 'B',
  name: 'Séance B',
  subtitle: 'Haut du corps · Dos / Bras',
  kind: 'muscu',
  warmup: 'general',
  cooldown: 'haut',
  duration: '~70 min',
  expressDuration: '~45 min',
  blocks: [
    { id: 'A', rest: 120, express: true, restPause: true, items: [
      { ex: 'pike', sets: 4, reps: '6-12', tempo: '2-0-1', level: 0 },
      { ex: 'row-backpack', sets: 4, reps: '8-12 / bras', tempo: '2-1-1', level: 1 },
    ] },
    { id: 'B', rest: 90, express: true, restPause: true, items: [
      { ex: 'pushup-diamond', sets: 4, reps: '8-15', tempo: '2-0-1', level: 1 },
      { ex: 'pullover', sets: 4, reps: '12-15', tempo: '2-1-1', level: 1 },
    ] },
    { id: 'C', rest: 75, items: [
      { ex: 'fly-band', sets: 3, reps: '12-15 / bras', tempo: '2-1-1', level: 0 },
      { ex: 'pull-apart', sets: 3, reps: '15-20', tempo: '2-1-1', level: 0 },
    ] },
    { id: 'D', rest: 60, items: [
      { ex: 'hammer', sets: 4, reps: '10-15', tempo: '3-0-1', level: 1 },
      { ex: 'dips-bed', sets: 4, reps: '8-15', tempo: '2-0-1', level: 0 },
    ] },
    { id: 'E', rest: 45, express: true, items: [
      { ex: 'leg-raise', sets: 4, reps: '10-15', tempo: '2-0-1', level: 1 },
      { ex: 'side-plank', sets: 4, duration: 30, durationLabel: '30-45 s / côté', level: 0 },
      { ex: 'bicycle', sets: 3, reps: '12-15 / côté', tempo: '1-1-1' },
    ] },
  ],
}

/** Jambes 1 : détente verticale et appuis d'abord (frais), puis force sur une jambe, plus les abdos. */
const C: Session = {
  id: 'C',
  name: 'Séance C',
  subtitle: 'Jambes · Détente + force',
  kind: 'muscu',
  warmup: 'genoux',
  cooldown: 'jambes',
  duration: '~55 min',
  expressDuration: '~35 min',
  blocks: [
    { id: 'P', rest: 75, express: true, items: [
      { ex: 'squat-jump', sets: 4, reps: '4', note: 'Dehors. Chaque saut à fond, 3-4 s entre deux sauts' },
      { ex: 'split-jump', sets: 3, reps: '4 / jambe' },
      { ex: 'sl-hop', sets: 3, reps: '3 / jambe', note: 'Tiens chaque réception 2 s' },
    ] },
    { id: 'A', rest: 120, express: true, restPause: true, items: [
      { ex: 'lunge', sets: 4, reps: '6-10 / jambe', tempo: '2-0-1', level: 1, note: 'Remonte le plus vite possible. Trop facile ? Ajoute la kettlebell contre la poitrine' },
    ] },
    { id: 'B', rest: 90, items: [
      { ex: 'pistol-box', sets: 3, reps: '5-8 / jambe', tempo: '3-0-1', level: 0 },
      { ex: 'calf', sets: 3, reps: '10-15 / jambe', tempo: '2-0-1', level: 1, note: 'Monte d’un coup, descends lentement' },
    ] },
    { id: 'C', rest: 45, items: [
      { ex: 'tib-raise', sets: 2, reps: '15-20', tempo: '1-1-2' },
    ] },
    { id: 'E', rest: 45, express: true, items: [
      { ex: 'hollow', sets: 3, duration: 20, durationLabel: '20-30 s', level: 0 },
      { ex: 'crunch-sac', sets: 3, reps: '12-15', tempo: '2-1-1', level: 1 },
      { ex: 'dead-bug', sets: 3, reps: '8-10 / côté' },
    ] },
  ],
}

/** Jambes 2 : poussée horizontale et changements de direction (frais), puissance au kettlebell, puis l'arrière des jambes. */
const D: Session = {
  id: 'D',
  name: 'Séance D',
  subtitle: 'Jambes · Puissance + arrière',
  kind: 'muscu',
  warmup: 'genoux',
  cooldown: 'jambes',
  duration: '~55 min',
  expressDuration: '~35 min',
  blocks: [
    { id: 'S', rest: 75, express: true, items: [
      { ex: 'pogo', sets: 2, duration: 20, durationLabel: '20 s' },
      { ex: 'broad-jump', sets: 4, reps: '3', note: 'Dehors. Retour en marchant entre deux sauts' },
      { ex: 'skater', sets: 3, reps: '4 / côté', note: 'Le plus loin possible, réception tenue 1 s' },
    ] },
    { id: 'K', rest: 75, express: true, items: [
      { ex: 'kb-jump', sets: 3, reps: '5' },
      { ex: 'kb-swing', sets: 4, reps: '15', note: 'Le plus vite possible, coup de hanches sec' },
    ] },
    { id: 'A', rest: 120, restPause: true, items: [
      { ex: 'nordic', sets: 3, reps: '3-6', tempo: '4-0-1' },
      { ex: 'rdl', sets: 3, reps: '10-12', tempo: '3-0-1', level: 2 },
    ] },
    { id: 'B', rest: 75, items: [
      { ex: 'hip-thrust', sets: 3, reps: '8-12', tempo: '1-2-2', level: 1, note: 'Monte d’un coup, 2 s serré en haut' },
    ] },
    { id: 'E', rest: 45, express: true, items: [
      { ex: 'leg-raise', sets: 3, reps: '10-15', tempo: '2-0-1', level: 1 },
      { ex: 'plank', sets: 3, duration: 30, durationLabel: '30-60 s', level: 0 },
    ] },
  ],
}

/** Haut du corps complet : 2e passage de la semaine sur chaque muscle du haut, sous d'autres angles. */
const E: Session = {
  id: 'E',
  name: 'Séance E',
  subtitle: 'Haut du corps complet',
  kind: 'muscu',
  warmup: 'general',
  cooldown: 'haut',
  duration: '~55 min',
  expressDuration: '~30 min',
  blocks: [
    { id: 'A', rest: 120, express: true, restPause: true, items: [
      { ex: 'pushup', sets: 4, reps: '6-10', tempo: '2-1-1', level: 0, note: 'Version plus lourde qu’en A si tu peux' },
      { ex: 'row-backpack', sets: 4, reps: '8-12 / bras', tempo: '2-1-1', level: 1 },
    ] },
    { id: 'B', rest: 90, express: true, items: [
      { ex: 'pike', sets: 3, reps: '6-12', tempo: '2-0-1', level: 0 },
      { ex: 'pulldown-kneel', sets: 3, reps: '10-15', tempo: '2-0-1', level: 1 },
    ] },
    { id: 'C', rest: 75, items: [
      { ex: 'lat-raise-sac', sets: 3, reps: '12-15 / bras', tempo: '2-1-1' },
      { ex: 'prone-t', sets: 3, reps: '12-15', tempo: '2-1-1' },
      { ex: 'fly-band', sets: 3, reps: '12-15 / bras', tempo: '2-1-1', level: 0 },
    ] },
    { id: 'D', rest: 60, items: [
      { ex: 'curl', sets: 3, reps: '10-15', tempo: '3-0-1', level: 1 },
      { ex: 'pushup-diamond', sets: 3, reps: '8-15', tempo: '2-0-1', level: 1 },
    ] },
  ],
}

const GENOUX: Session = {
  id: 'GENOUX',
  name: 'Routine genoux',
  subtitle: 'Avant les séances jambes et avant chaque course',
  kind: 'routine',
  warmup: 'none',
  cooldown: false,
  duration: '~7 min',
  blocks: [
    { id: 'G1', rest: 0, items: [{ ex: 'glute-bridge', sets: 1, reps: '15' }] },
    { id: 'G2', rest: 0, items: [{ ex: 'clamshell', sets: 1, reps: '15 / côté' }] },
    { id: 'G3', rest: 0, items: [{ ex: 'tke', sets: 1, reps: '15 / jambe', level: 0 }] },
    { id: 'G4', rest: 0, items: [{ ex: 'tib-raise', sets: 1, reps: '15' }] },
    { id: 'G5', rest: 20, items: [{ ex: 'wall-sit', sets: 2, duration: 30, durationLabel: '30-45 s' }] },
    { id: 'G6', rest: 0, items: [{ ex: 'bw-squat', sets: 1, reps: '10' }] },
  ],
}

const WARMUP: Session = {
  id: 'WARMUP',
  name: 'Échauffement',
  subtitle: 'Avant les séances du haut du corps',
  kind: 'routine',
  warmup: 'none',
  cooldown: false,
  duration: '~5 min',
  blocks: [
    { id: 'W1', rest: 0, items: [{ ex: 'march', sets: 1, duration: 45, durationLabel: '45 s' }] },
    { id: 'W2', rest: 0, items: [{ ex: 'arm-circles', sets: 1, reps: '10 + 10' }] },
    { id: 'W3', rest: 0, items: [{ ex: 'cat-cow', sets: 1, reps: '8' }] },
    { id: 'W4', rest: 0, items: [{ ex: 'pull-apart-warm', sets: 1, reps: '15', level: 0 }] },
    { id: 'W5', rest: 0, items: [{ ex: 'scap-pushup', sets: 1, reps: '10' }] },
    { id: 'W6', rest: 0, items: [{ ex: 'inchworm', sets: 1, reps: '5' }] },
  ],
}

/** Fin des séances du haut du corps : au sol d'abord (sans se relever entre deux), puis debout. */
const COOLDOWN: Session = {
  id: 'COOLDOWN',
  name: 'Retour au calme · haut du corps',
  subtitle: 'Abdos, dos, épaules, puis pecs, triceps, avant-bras · au sol puis debout',
  kind: 'routine',
  warmup: 'none',
  cooldown: false,
  duration: '~5 min',
  blocks: [
    { id: 'S1', rest: 0, items: [{ ex: 'st-cobra', sets: 1, duration: 25, durationLabel: '25 s' }] },
    { id: 'S2', rest: 0, items: [{ ex: 'st-child', sets: 1, duration: 30, durationLabel: '30 s' }] },
    { id: 'S3', rest: 0, items: [{ ex: 'st-thread', sets: 1, duration: 25, durationLabel: '25 s / côté' }] },
    { id: 'S4', rest: 0, items: [{ ex: 'st-pecs', sets: 1, duration: 30, durationLabel: '30 s / côté' }] },
    { id: 'S5', rest: 0, items: [{ ex: 'st-triceps', sets: 1, duration: 25, durationLabel: '25 s / bras' }] },
    { id: 'S6', rest: 0, items: [{ ex: 'st-cross', sets: 1, duration: 20, durationLabel: '20 s / bras' }] },
    { id: 'S7', rest: 0, items: [{ ex: 'st-wrist', sets: 1, duration: 20, durationLabel: '20 s / bras' }] },
  ],
}

/** Fin des séances jambes : allongé, assis, à genou, puis debout. */
const COOLDOWN_J: Session = {
  id: 'COOLDOWN_J',
  name: 'Retour au calme · jambes',
  subtitle: 'Abdos, fessiers, ischios, hanches, puis quadriceps, mollets · au sol puis debout',
  kind: 'routine',
  warmup: 'none',
  cooldown: false,
  duration: '~5 min',
  blocks: [
    { id: 'J1', rest: 0, items: [{ ex: 'st-cobra', sets: 1, duration: 25, durationLabel: '25 s' }] },
    { id: 'J2', rest: 0, items: [{ ex: 'st-fig4', sets: 1, duration: 30, durationLabel: '30 s / jambe' }] },
    { id: 'J3', rest: 0, items: [{ ex: 'st-hams', sets: 1, duration: 35, durationLabel: '35 s' }] },
    { id: 'J4', rest: 0, items: [{ ex: 'st-hip', sets: 1, duration: 30, durationLabel: '30 s / jambe' }] },
    { id: 'J5', rest: 0, items: [{ ex: 'st-quad', sets: 1, duration: 30, durationLabel: '30 s / jambe' }] },
    { id: 'J6', rest: 0, items: [{ ex: 'st-calf', sets: 1, duration: 25, durationLabel: '25 s / jambe' }] },
  ],
}

const BONUS: Session = {
  id: 'BONUS',
  name: 'Bonus avant basket (ancien)',
  subtitle: 'Routine genoux + pump bras léger (RIR 3-4)',
  kind: 'routine',
  warmup: 'genoux',
  cooldown: false,
  duration: '~12 min',
  blocks: [
    { id: 'P', rest: 45, items: [
      { ex: 'curl', sets: 2, reps: '15-20 faciles', level: 0 },
      { ex: 'triceps-oh', sets: 2, reps: '15-20 faciles', level: 0 },
    ] },
  ],
}

/** Étirements du matin : souplesse (ischios, bas du dos, hanches, chevilles, épaules), du sol vers la position debout. */
const MATIN: Session = {
  id: 'MATIN',
  name: 'Étirements du matin',
  subtitle: 'Souplesse : dos, hanches, ischios, mollets, épaules',
  kind: 'routine',
  warmup: 'none',
  cooldown: false,
  duration: '~9 min',
  blocks: [
    { id: 'M1', rest: 0, items: [{ ex: 'cat-cow', sets: 1, duration: 45, durationLabel: '45 s' }] },
    { id: 'M2', rest: 0, items: [{ ex: 'st-child', sets: 1, duration: 40, durationLabel: '40 s' }] },
    { id: 'M3', rest: 0, items: [{ ex: 'st-knees', sets: 1, duration: 40, durationLabel: '40 s' }] },
    { id: 'M4', rest: 0, items: [{ ex: 'st-fig4', sets: 1, duration: 30, durationLabel: '30 s / jambe' }] },
    { id: 'M5', rest: 0, items: [{ ex: 'st-hams', sets: 1, duration: 40, durationLabel: '40 s' }] },
    { id: 'M6', rest: 0, items: [{ ex: 'st-hip', sets: 1, duration: 30, durationLabel: '30 s / jambe' }] },
    { id: 'M7', rest: 0, items: [{ ex: 'st-squat', sets: 1, duration: 40, durationLabel: '40 s' }] },
    { id: 'M8', rest: 0, items: [{ ex: 'st-calf', sets: 1, duration: 30, durationLabel: '30 s / jambe' }] },
    { id: 'M9', rest: 0, items: [{ ex: 'st-fold', sets: 1, duration: 40, durationLabel: '40 s' }] },
    { id: 'M10', rest: 0, items: [{ ex: 'st-side', sets: 1, duration: 20, durationLabel: '20 s / côté' }] },
    { id: 'M11', rest: 0, items: [{ ex: 'st-cross', sets: 1, duration: 20, durationLabel: '20 s / bras' }] },
  ],
}

export const SESSIONS: Record<SessionId, Session> = { A, B, C, D, E, GENOUX, BONUS, WARMUP, COOLDOWN, COOLDOWN_J, MATIN }
export const MAIN_SESSIONS: SessionId[] = ['A', 'B', 'C', 'D', 'E']
/** Séance avec des sauts (remplacés si le genou gêne). */
/** Exercices avec sauts : retirés en semaine allégée ou quand le genou se plaint. */
export const JUMPS = ['squat-jump', 'pogo', 'broad-jump', 'skater', 'split-jump', 'sl-hop', 'kb-jump']
export const JUMPS_IN = (sid: SessionId) => SESSIONS[sid].blocks.some((b) => b.items.some((it) => JUMPS.includes(it.ex)))
/** Séances jambes : jamais deux jours de suite. */
export const LEG_SESSIONS: SessionId[] = ['C', 'D']
