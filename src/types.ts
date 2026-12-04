export type Band = 'L' | 'M' | 'F'
export type Sac = 'léger' | 'moyen' | 'lourd'
export type Anchor = 'bas' | 'milieu' | 'haut'
export type Equip = 'elastique' | 'sac' | 'lit' | 'porte' | 'mur' | 'livres' | 'kettlebell'

export interface Level {
  label: string
  band?: Band
  sac?: Sac
  /** Animation spécifique à ce niveau (ex. fente bulgare). */
  anim?: string
  /** Niveau fait d'un bras / d'une jambe à la fois : les reps s'entendent par côté. */
  uni?: 'bras' | 'jambe'
  /** Matériel de l'exercice dont ce niveau se passe (fente arrière : pas de lit). */
  free?: Equip[]
}

export interface Exercise {
  id: string
  name: string
  muscles: string
  /** Matériel de base (le niveau peut ajouter un élastique ou le sac). */
  equipment: Equip[]
  anchor?: Anchor
  /** Absente pour les variantes montrées uniquement en vidéo. */
  anim?: string
  setup?: string
  execution: string
  errors?: string
  knee?: string
  info?: string
  levels?: Level[]
  /** Exercice fait d'un côté puis de l'autre. */
  perSide?: 'jambe' | 'bras' | 'côté'
}

export interface Item {
  ex: string
  sets: number
  /** Fourchette affichée, ex. "8-12". */
  reps?: string
  /** Exercice en temps : durée cible par défaut, en secondes. */
  duration?: number
  /** Texte de la fourchette de temps, ex. "30-60 s". */
  durationLabel?: string
  tempo?: string
  /** Niveau de départ dans exercise.levels. */
  level?: number
  /** Niveau minimum imposé à partir d'une semaine donnée (fente arrière → bulgare). */
  minLevelFromWeek?: Record<number, number>
  note?: string
}

/** Ce qui empêche de faire un exercice pendant la séance. */
export type Problem = 'elastique' | 'porte' | 'lit' | 'sac' | 'livres' | 'place' | 'bruit'
/** Matériel coché comme indisponible dans les réglages. */
export type Unavailable = 'porte' | 'lit' | 'sac' | 'livres' | `band:${Band}`

/** Remplacement d'un exercice de la séance à partir d'une série donnée. */
export interface Swap {
  ex: string
  level: number
  /** Première série concernée : les séries d'avant gardent leur exercice. */
  fromRound: number
  reps?: string
  duration?: number
  durationLabel?: string
  tempo?: string
  note?: string
  /** Retour à l'exercice d'origine à partir de cette série. */
  orig?: boolean
}

export interface Block {
  id: string
  items: Item[]
  /** Repos après chaque tour du bloc (s). */
  rest: number
  /** Bloc conservé dans la séance express. */
  express?: boolean
  /** Bloc des exos principaux concernés par le rest-pause S10-S12. */
  restPause?: boolean
}

export type SessionId = 'A' | 'B' | 'C' | 'D' | 'E' | 'GENOUX' | 'BONUS' | 'WARMUP' | 'COOLDOWN' | 'COOLDOWN_J' | 'MATIN'

export interface Session {
  id: SessionId
  name: string
  subtitle: string
  kind: 'muscu' | 'routine'
  /** Durée de la séance express, échauffement et retour au calme compris. */
  expressDuration?: string
  warmup: 'general' | 'genoux' | 'none'
  /** Retour au calme en fin de séance : étirements du haut du corps ou des jambes. */
  cooldown: false | 'haut' | 'jambes'
  blocks: Block[]
  duration: string
}

export type DayPlan =
  | { type: 'session'; session: SessionId; moved?: boolean }
  | { type: 'basket'; match?: boolean }
  | { type: 'rest' }

export interface SetRecord {
  ex: string
  done: number
  total: number
  level: number
  flags: ('hard' | 'easy')[]
  /** Exercices en temps : plus longue durée tenue jusqu'au bout (s). */
  best?: number
  /** Reps faites à chaque série validée, dans l'ordre. */
  reps?: number[]
}

export type MeasureKey = 'brasD' | 'brasG' | 'poitrine' | 'taille' | 'cuisseD' | 'cuisseG'
export type Measures = Partial<Record<MeasureKey, number>>

export type TestKey = 'pompes' | 'pike' | 'planche' | 'chaise' | 'bulgareD' | 'bulgareG' | 'tractions'
export type TestId = 'S0' | 'S6' | 'S12'
export interface TestResult {
  date: string
  values: Partial<Record<TestKey, number>>
}

export interface LevelEvent {
  ex: string
  level: number
  date: string
}

export interface FoodLog {
  lait?: boolean
  gouter?: boolean
  sandwich?: boolean
}

export type PhotoPose = 'face' | 'profil' | 'dos'
export interface PhotoMeta {
  id: string
  date: string
  pose: PhotoPose
}

export interface Workout {
  id: string
  date: string
  session: SessionId
  express: boolean
  startedAt: number
  endedAt?: number
  /** clé = blockId:itemIndex */
  sets: Record<string, SetRecord>
  completed: boolean
}

export interface BasketLog {
  done: boolean
  knee?: number
}

export interface Settings {
  sounds: boolean
  voice: boolean
  metronome: boolean
  coach: boolean
  wakeLock: boolean
  view: 'guided' | 'list'
  reminders: boolean
  anim3d: boolean
  /** Démo affichée par défaut : vidéo YouTube (si en ligne) ou animation. */
  demo: 'video' | 'anim'
  /** Expérimental : minuteur sur l'écran verrouillé (lecteur « En cours de lecture »). */
  lockScreen?: boolean
}

export interface ItemEdit {
  sets?: number
  reps?: string
  rest?: number
}

// ───────────── Course ─────────────
/** warm/cool : marche d'échauffement / retour au calme ; work/rest : cardio en chambre ; free : sortie libre. */
export type RunStepKind = 'warm' | 'run' | 'walk' | 'cool' | 'work' | 'rest' | 'free'

export interface RunStep {
  kind: RunStepKind
  /** Durée (s) — ou distance (m) pour une étape « jusqu'à 5 km ». Aucune des deux : étape libre. */
  dur?: number
  dist?: number
  /** Exercice affiché (cardio en chambre). */
  ex?: string
  /** Allure demandée (fractions de course) ou récupération. */
  pace?: RunPace
}

export type RunPace = 'lent' | 'moyen' | 'rapide' | 'accel' | 'recup'

export interface RunSplit {
  kind: RunStepKind
  /** Début de l'étape (s de temps actif depuis le départ). */
  t0: number
  dur: number
  dist: number
  /** Étape menée jusqu'au bout (pas écourtée). */
  full: boolean
}

export interface RunLog {
  id: string
  date: string
  /** Index de la sortie dans le programme (0-19), -1 pour une sortie libre. */
  plan: number
  indoor?: boolean
  startedAt: number
  /** Rattrapage : date de saisie, qui fixe sa place dans la progression. */
  loggedAt?: number
  endedAt: number
  /** Temps actif (s), pauses exclues. */
  dur: number
  /** Distance (m). */
  dist: number
  /** Toutes les fractions de course menées au bout. */
  completed: boolean
  splits: RunSplit[]
  /** Tracé simplifié : [lat × 1e5, lon × 1e5, t (s)]. */
  track?: [number, number, number][]
  knee?: number
  /** Genou le lendemain matin. */
  kneeNext?: number
  edited?: number
}
