export type DeviceType =
  | 'alliteration'
  | 'metaphor'
  | 'simile'
  | 'personification'
  | 'rhetorical-question'
  | 'anaphora'
  | 'assonance'
  | 'repetition'
  | 'hyperbole'
  | 'volta'
  | 'enjambment'
  | 'sibilance'
  | 'apostrophe'
  | 'imagery'
  | 'juxtaposition'
  | 'euphemism'
  | 'internal-rhyme'
  | 'allusion'
  | 'timeskip'
  | 'music-motif'

export interface Annotation {
  device: DeviceType
  note: string
}

export interface TextSegment {
  text: string
  annotation?: Annotation
}

export interface PoemLine {
  id: string
  segments: TextSegment[]
  marginNote?: string
  isBlank?: boolean
}

export interface PoemStanza {
  id: string
  number: number
  title?: string
  lines: PoemLine[]
  stanzaNote?: string
}

export interface StudyNote {
  id: string
  title: string
  content: string
  importance: 'high' | 'medium' | 'low'
}

export interface Poem {
  id: string
  slug: string
  title: string
  author: string
  year?: number
  genre: string
  theme: string
  message: string
  accentColor: string
  overview: string
  stanzas: PoemStanza[]
  studyNotes: StudyNote[]
  keyDevices: DeviceType[]
}
