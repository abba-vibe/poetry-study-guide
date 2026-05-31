import type { DeviceType } from './types'

export interface DeviceColor {
  bg: string
  border: string
  text: string
  label: string
  definition: string
}

export const DEVICE_COLORS: Record<DeviceType, DeviceColor> = {
  alliteration: {
    bg: 'rgba(251,191,36,0.18)',
    border: '#fbbf24',
    text: '#fcd34d',
    label: 'Alliteration',
    definition: 'Repetition of consonant sounds at the start of nearby words',
  },
  metaphor: {
    bg: 'rgba(167,139,250,0.18)',
    border: '#a78bfa',
    text: '#c4b5fd',
    label: 'Metaphor',
    definition: 'Direct comparison between two unlike things without using "like" or "as"',
  },
  simile: {
    bg: 'rgba(52,211,153,0.18)',
    border: '#34d399',
    text: '#6ee7b7',
    label: 'Simile',
    definition: 'Comparison using "like" or "as"',
  },
  personification: {
    bg: 'rgba(251,113,133,0.18)',
    border: '#fb7185',
    text: '#fda4af',
    label: 'Personification',
    definition: 'Giving human qualities to non-human things',
  },
  'rhetorical-question': {
    bg: 'rgba(250,204,21,0.15)',
    border: '#facc15',
    text: '#fde047',
    label: 'Rhetorical Question',
    definition: 'A question asked for effect, not expecting an answer',
  },
  anaphora: {
    bg: 'rgba(244,114,182,0.18)',
    border: '#f472b6',
    text: '#f9a8d4',
    label: 'Anaphora',
    definition: 'Repetition of the same word/phrase at the beginning of successive lines',
  },
  assonance: {
    bg: 'rgba(45,212,191,0.18)',
    border: '#2dd4bf',
    text: '#5eead4',
    label: 'Assonance',
    definition: 'Repetition of vowel sounds in nearby words',
  },
  repetition: {
    bg: 'rgba(248,113,113,0.18)',
    border: '#f87171',
    text: '#fca5a5',
    label: 'Repetition',
    definition: 'Deliberate repetition of words/phrases for emphasis',
  },
  hyperbole: {
    bg: 'rgba(163,230,53,0.18)',
    border: '#a3e635',
    text: '#bef264',
    label: 'Hyperbole',
    definition: 'Deliberate exaggeration for dramatic effect',
  },
  volta: {
    bg: 'rgba(251,146,60,0.18)',
    border: '#fb923c',
    text: '#fdba74',
    label: 'Volta',
    definition: 'A turn or shift in tone, argument, or perspective',
  },
  enjambment: {
    bg: 'rgba(253,224,71,0.15)',
    border: '#fde047',
    text: '#fef08a',
    label: 'Enjambment',
    definition: 'A sentence running over from one line to the next without pause',
  },
  sibilance: {
    bg: 'rgba(125,211,252,0.18)',
    border: '#7dd3fc',
    text: '#bae6fd',
    label: 'Sibilance',
    definition: 'Repetition of "s", "sh", or "z" sounds for a hissing effect',
  },
  apostrophe: {
    bg: 'rgba(196,181,253,0.18)',
    border: '#c4b5fd',
    text: '#ddd6fe',
    label: 'Apostrophe',
    definition: 'Directly addressing an absent person, abstract idea, or object',
  },
  imagery: {
    bg: 'rgba(110,231,183,0.18)',
    border: '#6ee7b7',
    text: '#a7f3d0',
    label: 'Imagery',
    definition: 'Vivid descriptive language that appeals to the senses',
  },
  juxtaposition: {
    bg: 'rgba(129,140,248,0.18)',
    border: '#818cf8',
    text: '#a5b4fc',
    label: 'Juxtaposition',
    definition: 'Placing two contrasting ideas/images side by side',
  },
  euphemism: {
    bg: 'rgba(249,168,212,0.18)',
    border: '#f9a8d4',
    text: '#fbcfe8',
    label: 'Euphemism',
    definition: 'A mild or indirect expression used in place of a harsher one',
  },
  'internal-rhyme': {
    bg: 'rgba(103,232,249,0.18)',
    border: '#67e8f9',
    text: '#a5f3fc',
    label: 'Internal Rhyme',
    definition: 'Rhyme occurring within a single line of poetry',
  },
  allusion: {
    bg: 'rgba(253,186,116,0.18)',
    border: '#fdba74',
    text: '#fed7aa',
    label: 'Allusion',
    definition: 'An indirect reference to another work, person, or event',
  },
  timeskip: {
    bg: 'rgba(148,163,184,0.18)',
    border: '#94a3b8',
    text: '#cbd5e1',
    label: 'Time Skip',
    definition: 'A jump forward in time within the narrative',
  },
  'music-motif': {
    bg: 'rgba(236,72,153,0.18)',
    border: '#ec4899',
    text: '#f472b6',
    label: 'Music Motif',
    definition: 'Recurring references to sound and music as a thematic symbol',
  },
}
