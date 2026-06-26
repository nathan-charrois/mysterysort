export type PuzzleKind
  = | 'chronology'
    | 'spatial'
    | 'title_word'
    | 'object_history'
    | 'pop_culture_metadata'
    | 'science_world'
    | 'fictional_world_properties'

export type CulturalAxisFamily
  = | 'cultural_artifact_metadata'
    | 'fictional_world_properties'
    | 'cultural_geography'
    | 'cultural_objects'
    | 'food_culture'
    | 'science_world'

export type SortDirection = 'asc' | 'desc'

export type AxisValueKind
  = | 'number'
    | 'year'
    | 'date'
    | 'longitude'
    | 'latitude'
    | 'duration'
    | 'score'
    | 'count'
    | 'ordinal'

export type AxisDefinition = {
  kind: PuzzleKind
  family: CulturalAxisFamily
  label: string
  answerLabel: string
  sortDirection: SortDirection
  valueKind: AxisValueKind
  unit?: string
  defaultPrompt: string
}

export const AXIS_DEFINITIONS = {
  opening_year: {
    kind: 'object_history',
    family: 'cultural_objects',
    label: 'Opening or completion year',
    answerLabel: 'Oldest opening to newest opening',
    sortDirection: 'asc',
    valueKind: 'year',
    defaultPrompt: 'Sort from earliest to latest.',
  },

  duration: {
    kind: 'science_world',
    family: 'food_culture',
    label: 'Approximate duration',
    answerLabel: 'Shortest duration to longest duration',
    sortDirection: 'asc',
    valueKind: 'duration',
    defaultPrompt: 'Sort from shortest to longest.',
  },

  tv_episode_count: {
    kind: 'pop_culture_metadata',
    family: 'cultural_artifact_metadata',
    label: 'Total episode count',
    answerLabel: 'Fewest episodes to most episodes',
    sortDirection: 'asc',
    valueKind: 'count',
    unit: 'episodes',
    defaultPrompt: 'Sort from fewest to most.',
  },

  pokedex_number: {
    kind: 'fictional_world_properties',
    family: 'fictional_world_properties',
    label: 'Pokédex number',
    answerLabel: 'Lowest Pokédex number to highest Pokédex number',
    sortDirection: 'asc',
    valueKind: 'ordinal',
    defaultPrompt: 'Sort from lowest to highest.',
  },

  calendar_day_of_year: {
    kind: 'chronology',
    family: 'cultural_objects',
    label: 'Calendar day of the year',
    answerLabel: 'Earliest in the year to latest in the year',
    sortDirection: 'asc',
    valueKind: 'ordinal',
    unit: 'day of year',
    defaultPrompt: 'Sort from earliest to latest in the year.',
  },
  title_word_count: {
    kind: 'title_word',
    family: 'cultural_artifact_metadata',
    label: 'Number of words in the title',
    answerLabel: 'Fewest title words to most title words',
    sortDirection: 'asc',
    valueKind: 'count',
    unit: 'words',
    defaultPrompt: 'Sort from fewest to most.',
  },

  title_character_count: {
    kind: 'title_word',
    family: 'cultural_artifact_metadata',
    label: 'Number of characters in the title',
    answerLabel: 'Shortest title to longest title',
    sortDirection: 'asc',
    valueKind: 'count',
    unit: 'characters',
    defaultPrompt: 'Sort from shortest to longest.',
  },

  original_release_year: {
    kind: 'chronology',
    family: 'cultural_artifact_metadata',
    label: 'Original release year',
    answerLabel: 'Earliest release to latest release',
    sortDirection: 'asc',
    valueKind: 'year',
    defaultPrompt: 'Sort from earliest to latest.',
  },

  character_debut_year: {
    kind: 'object_history',
    family: 'fictional_world_properties',
    label: 'Character debut year',
    answerLabel: 'Earliest debut to latest debut',
    sortDirection: 'asc',
    valueKind: 'year',
    defaultPrompt: 'Sort from earliest to latest.',
  },

  landmark_longitude: {
    kind: 'spatial',
    family: 'cultural_geography',
    label: 'West to east by location',
    answerLabel: 'Westernmost to easternmost',
    sortDirection: 'asc',
    valueKind: 'longitude',
    unit: 'longitude',
    defaultPrompt: 'Sort from west to east.',
  },

  landmark_latitude: {
    kind: 'spatial',
    family: 'cultural_geography',
    label: 'South to north by location',
    answerLabel: 'Southernmost to northernmost',
    sortDirection: 'asc',
    valueKind: 'latitude',
    unit: 'latitude',
    defaultPrompt: 'Sort from south to north.',
  },

  movie_runtime_minutes: {
    kind: 'pop_culture_metadata',
    family: 'cultural_artifact_metadata',
    label: 'Movie runtime',
    answerLabel: 'Shortest runtime to longest runtime',
    sortDirection: 'asc',
    valueKind: 'duration',
    unit: 'minutes',
    defaultPrompt: 'Sort from shortest to longest.',
  },

  album_runtime_minutes: {
    kind: 'pop_culture_metadata',
    family: 'cultural_artifact_metadata',
    label: 'Album runtime',
    answerLabel: 'Shortest album to longest album',
    sortDirection: 'asc',
    valueKind: 'duration',
    unit: 'minutes',
    defaultPrompt: 'Sort from shortest to longest.',
  },

  snack_introduction_year: {
    kind: 'object_history',
    family: 'food_culture',
    label: 'Product introduction year',
    answerLabel: 'Oldest product to newest product',
    sortDirection: 'asc',
    valueKind: 'year',
    defaultPrompt: 'Sort from earliest to latest.',
  },

  scrabble_title_score: {
    kind: 'title_word',
    family: 'cultural_artifact_metadata',
    label: 'Scrabble score of the title',
    answerLabel: 'Lowest title score to highest title score',
    sortDirection: 'asc',
    valueKind: 'score',
    unit: 'points',
    defaultPrompt: 'Sort from lowest to highest.',
  },

  approximate_density: {
    kind: 'science_world',
    family: 'science_world',
    label: 'Approximate density',
    answerLabel: 'Least dense to most dense',
    sortDirection: 'asc',
    valueKind: 'number',
    unit: 'g/cm³',
    defaultPrompt: 'Sort from lowest to highest.',
  },

  typical_lifespan: {
    kind: 'science_world',
    family: 'science_world',
    label: 'Typical lifespan',
    answerLabel: 'Shortest typical lifespan to longest',
    sortDirection: 'asc',
    valueKind: 'duration',
    defaultPrompt: 'Sort from shortest to longest.',
  },

  approximate_ph: {
    kind: 'science_world',
    family: 'science_world',
    label: 'Approximate pH',
    answerLabel: 'Most acidic to most basic',
    sortDirection: 'asc',
    valueKind: 'number',
    unit: 'pH',
    defaultPrompt: 'Sort from lowest to highest.',
  },

  scrabble_word_score: {
    kind: 'title_word',
    family: 'cultural_objects',
    label: 'Scrabble word score',
    answerLabel: 'Lowest word score to highest',
    sortDirection: 'asc',
    valueKind: 'score',
    unit: 'points',
    defaultPrompt: 'Sort from lowest to highest.',
  },

  approximate_top_speed: {
    kind: 'science_world',
    family: 'science_world',
    label: 'Approximate top speed',
    answerLabel: 'Slowest to fastest',
    sortDirection: 'asc',
    valueKind: 'number',
    unit: 'km/h',
    defaultPrompt: 'Sort from slowest to fastest.',
  },

  approximate_melting_point: {
    kind: 'science_world',
    family: 'science_world',
    label: 'Approximate melting point',
    answerLabel: 'Lowest melting point to highest',
    sortDirection: 'asc',
    valueKind: 'number',
    unit: 'C',
    defaultPrompt: 'Sort from lowest to highest.',
  },

  typical_gestation_period: {
    kind: 'science_world',
    family: 'science_world',
    label: 'Typical gestation period',
    answerLabel: 'Shortest pregnancy to longest',
    sortDirection: 'asc',
    valueKind: 'duration',
    unit: 'days',
    defaultPrompt: 'Sort from shortest to longest.',
  },
} as const satisfies Record<string, AxisDefinition>

export type AxisKey = keyof typeof AXIS_DEFINITIONS

export function getAxisDefinition(axis: AxisKey) {
  return AXIS_DEFINITIONS[axis]
}

export function getPuzzleAxisDefinition(puzzle: { axis: AxisKey }) {
  return getAxisDefinition(puzzle.axis)
}
