import type { Poem } from '@/lib/types'

export const poems: Poem[] = [
  {
    id: 'ode-to-autumn',
    slug: 'ode-to-autumn',
    title: 'Ode To Autumn',
    author: 'John Keats',
    year: 1820,
    genre: 'Romantic Ode',
    theme: 'Nature\'s abundance and the beauty of endings',
    message: 'Autumn has its own unique beauty — every season and phase of life deserves appreciation, not mourning.',
    accentColor: '#c9a84c',
    overview: 'Written in 1820, this is Keats\' final great ode. It moves through three stanzas: the overwhelming abundance of harvest, autumn personified as a drowsy woman reaper, and finally autumn\'s own melancholic music as the year draws to a close. Keats argues that autumn should not mourn the passing of spring — it has its own beauty.',
    keyDevices: ['alliteration', 'personification', 'apostrophe', 'rhetorical-question', 'repetition', 'juxtaposition', 'imagery', 'enjambment', 'music-motif'],
    stanzas: [
      {
        id: 'a-s1',
        number: 1,
        title: 'Season of Abundance',
        stanzaNote: 'Stanza 1 establishes autumn as a time of overwhelming abundance through sensory imagery. Enjambment (yellow) mirrors the overflowing, bending vines — the lines themselves cannot be contained, just like the harvest.',
        lines: [
          {
            id: 'a-l1',
            segments: [
              { text: 'Season of ' },
              { text: 'mists and mellow', annotation: { device: 'alliteration', note: 'M-sounds ("mists", "mellow") create a soft, flowing musical quality. Emphasises autumn\'s gentle, fruitful nature.' } },
              { text: ' fruitfulness,' },
            ],
          },
          {
            id: 'a-l2',
            segments: [
              { text: 'Close bosom-friend of the maturing sun;' },
            ],
            marginNote: 'Apostrophe — Keats addresses Autumn directly as a person, immediately personifying it',
          },
          {
            id: 'a-l3',
            segments: [
              {
                text: 'Conspiring with him how to load and bless',
                annotation: { device: 'personification', note: 'Autumn "conspires" with the Sun like a friend plotting together — gives Autumn human agency and warmth.' },
              },
            ],
            marginNote: 'Autumn conspires with the Sun — shows their partnership in creating abundance',
          },
          {
            id: 'a-l4',
            segments: [
              { text: 'With fruit the vines that round the thatch-' },
              { text: 'eaves run:', annotation: { device: 'enjambment', note: 'Line runs over without pause — the vines literally "run" across the line break, enacting the imagery.' } },
            ],
            marginNote: 'Vines full of life — abundance symbolised by the overflowing harvest',
          },
          {
            id: 'a-l5',
            segments: [
              {
                text: 'To bend with apples',
                annotation: { device: 'enjambment', note: 'Yellow highlight = enjambment. The bending apples \'spill\' over the line, enacting the weight of abundance.' },
              },
              { text: ' the moss\'d cottage-trees,' },
            ],
          },
          {
            id: 'a-l6',
            segments: [
              { text: 'And ' },
              { text: 'fill all fruit', annotation: { device: 'alliteration', note: 'F-alliteration ("fill", "fruit") adds musical rhythm and emphasises total ripeness and abundance.' } },
              { text: ' with ' },
              { text: 'ripeness to the core', annotation: { device: 'imagery', note: 'Sensory imagery — we feel the fullness and completeness of the fruit. Shows abundance to the very core.' } },
              { text: ';' },
            ],
          },
          {
            id: 'a-l7',
            segments: [
              { text: 'To swell the gourd, and ' },
              { text: 'plump', annotation: { device: 'imagery', note: 'Tactile/visual imagery — "plump" suggests roundness and weight, reinforcing the theme of abundance.' } },
              { text: ' the hazel shells' },
            ],
          },
          {
            id: 'a-l8',
            segments: [
              { text: 'With a sweet kernel; to set budding more,' },
            ],
          },
          {
            id: 'a-l9',
            segments: [
              { text: 'And ' },
              { text: 'still more', annotation: { device: 'repetition', note: 'Repetition of "more" emphasises endless abundance — autumn just keeps giving. It never stops producing.' } },
              { text: ', later flowers for the bees,' },
            ],
          },
          {
            id: 'a-l10',
            segments: [
              { text: 'Until they think warm days will never cease,' },
            ],
            marginNote: 'Autumn is so abundant the bees believe summer will never end — shows autumn is IDEAL, not a decline',
          },
          {
            id: 'a-l11',
            segments: [
              { text: 'For Summer has o\'er-brimm\'d their ' },
              { text: 'clammy', annotation: { device: 'juxtaposition', note: '"Clammy" (sticky, unpleasant) contrasts with autumn\'s gentle abundance. Summer is portrayed as too hot and uncomfortable — autumn is ideal by comparison.' } },
              { text: ' cells.' },
            ],
            marginNote: 'Juxtaposition: Autumn (ideal) vs Summer (too sticky/clammy). Autumn wins.',
          },
        ],
      },
      {
        id: 'a-s2',
        number: 2,
        title: 'Autumn Personified',
        stanzaNote: 'Stanza 2 personifies Autumn as a woman — drowsy, patient, steady. She is depicted in various scenes of harvest work. The imagery is warm and languid.',
        lines: [
          {
            id: 'a-l12',
            segments: [
              { text: 'Who hath not seen ' },
              { text: 'thee', annotation: { device: 'apostrophe', note: '"Thee" — Keats continues addressing Autumn directly as a person with a pronoun.' } },
              { text: ' oft amid thy store? ' },
              { text: 'RQ', annotation: { device: 'rhetorical-question', note: 'Rhetorical question — no answer expected. Implies everyone has seen and known Autumn. Portrays autumn as a familiar, beloved woman.' } },
            ],
            marginNote: 'Apostrophe + RQ — portrays autumn as a woman we all know',
          },
          {
            id: 'a-l13',
            segments: [
              { text: 'Sometimes whoever seeks abroad may find' },
            ],
          },
          {
            id: 'a-l14',
            segments: [
              {
                text: 'Thee sitting careless on a granary floor,',
                annotation: { device: 'personification', note: 'Autumn sits "careless" on a granary floor like a relaxed woman — she is unhurried, at ease with her abundance.' },
              },
            ],
            marginNote: 'Personification — Autumn as a woman sitting comfortably in her harvest',
          },
          {
            id: 'a-l15',
            segments: [
              { text: 'Thy hair soft-lifted by the ' },
              { text: 'winnowing wind', annotation: { device: 'alliteration', note: 'W-alliteration ("winnowing", "wind") creates a gentle, whispering sound effect — the soft breeze through autumn hair. Positive connotation.' } },
              { text: ';' },
            ],
            marginNote: 'Alliteration + positive connotation — Autumn as woman with hair blowing in a gentle breeze',
          },
          {
            id: 'a-l16',
            segments: [
              { text: 'Or on a half-reap\'d furrow sound asleep,' },
            ],
            marginNote: '"Sound" boxed — the fume of poppies makes one drowsy; autumn is unhurried and peaceful',
          },
          {
            id: 'a-l17',
            segments: [
              { text: 'Drows\'d with the ' },
              { text: 'fume of poppies', annotation: { device: 'imagery', note: 'Poppy fumes cause drowsiness — autumn is in a pleasant, dreamy stupor. The harvest machine (her hook) is paused.' } },
              { text: ', while thy hook' },
            ],
            marginNote: 'Fume of poppies = drowsy. Machine-crops to barn — even the harvest pauses in autumn\'s peace',
          },
          {
            id: 'a-l18',
            segments: [
              { text: 'Spares the next swath and all its twined flowers;' },
            ],
          },
          {
            id: 'a-l19',
            segments: [
              { text: 'And sometimes like a ' },
              { text: 'gleaner', annotation: { device: 'imagery', note: 'A gleaner collects leftover grain after harvest — steady, patient, consistent. Autumn is portrayed as reliable and methodical.' } },
              { text: ' thou dost keep' },
            ],
            marginNote: 'Autumn is steady and consistent — like a gleaner she works patiently',
          },
          {
            id: 'a-l20',
            segments: [
              { text: 'Steady thy laden head across a brook;' },
            ],
            marginNote: 'Autumn is steady and consistent — she keeps balanced even while heavily laden',
          },
          {
            id: 'a-l21',
            segments: [
              { text: 'Or by a cider-press, with patient look,' },
            ],
          },
          {
            id: 'a-l22',
            segments: [
              { text: 'Thou watchest the last oozings hours by hours.' },
            ],
            marginNote: 'Music of autumn begins here — the slow oozings hint at the melancholy passage of time',
          },
        ],
      },
      {
        id: 'a-s3',
        number: 3,
        title: 'The Music of Autumn',
        stanzaNote: 'Stanza 3 is melancholic — autumn is ending. But Keats argues this is beautiful too. The stanza is full of sound imagery (music motif, pink highlights). A time-skip moves us from morning to dusk to night.',
        lines: [
          {
            id: 'a-l23',
            segments: [
              {
                text: 'Where are the songs of Spring? Ay, where are they?',
                annotation: { device: 'rhetorical-question', note: 'Opens with a RQ about spring\'s songs — but immediately dismisses it. The speaker tells Autumn not to mourn spring. Autumn has its own music.' },
              },
            ],
            marginNote: 'RQ — music of autumn. Speaker says autumn has its own beauty, don\'t compare to spring',
          },
          {
            id: 'a-l24',
            segments: [
              { text: 'Think not of them, thou hast thy ' },
              { text: 'music', annotation: { device: 'music-motif', note: 'Pink highlight = music motif. Autumn\'s "music" is its own beautiful sounds — not spring\'s songs. The whole stanza becomes an orchestra of autumn sounds.' } },
              { text: ' too,—' },
            ],
            marginNote: 'Pink = music of autumn. Keats validates autumn\'s own beauty',
          },
          {
            id: 'a-l25',
            segments: [
              { text: 'While barred clouds bloom the soft-dying day,' },
            ],
            marginNote: 'Melancholic — as autumn ends, so does the day. Beautiful but bittersweet.',
          },
          {
            id: 'a-l26',
            segments: [
              { text: 'And touch the stubble-plains with rosy hue;' },
            ],
          },
          {
            id: 'a-l27',
            segments: [
              { text: 'Then in a ' },
              { text: 'wailful choir', annotation: { device: 'music-motif', note: '"Wailful" = sorrowful, like wailing. Insects become a choir — the music of autumn is melancholic but beautiful. Underlined for emphasis.' } },
              { text: ' the small gnats ' },
              { text: 'mourn', annotation: { device: 'imagery', note: '"Mourn" — the gnats carry the emotional weight of autumn\'s ending. Melancholic imagery.' } },
            ],
          },
          {
            id: 'a-l28',
            segments: [
              { text: 'Among the river sallows, borne aloft' },
            ],
          },
          {
            id: 'a-l29',
            segments: [
              { text: 'Or ' },
              { text: 'sinking', annotation: { device: 'timeskip', note: '"Sinking" and "dies" are boxed — a timeskip. The light wind\'s fading enacts the passage of time and the dying of autumn.' } },
              { text: ' as the light wind lives or ' },
              { text: 'dies', annotation: { device: 'timeskip', note: 'Time skip — "dies" signals the transition, the passage of time through autumn\'s final day.' } },
              { text: ';' },
            ],
            marginNote: 'Timeskip — the wind dying marks time passing',
          },
          {
            id: 'a-l30',
            segments: [
              { text: 'And full-grown lambs ' },
              { text: 'loud bleat', annotation: { device: 'music-motif', note: 'Pink highlight = music of autumn. The lambs\' bleating is another instrument in autumn\'s orchestra.' } },
              { text: ' from hilly bourn;' },
            ],
            marginNote: 'Timeskip — lambs are now full-grown; time has passed since spring',
          },
          {
            id: 'a-l31',
            segments: [
              { text: 'Hedge-crickets ' },
              { text: 'sing', annotation: { device: 'music-motif', note: 'Pink highlight = music of autumn. Crickets add to the autumn orchestra.' } },
              { text: '; and now with ' },
              { text: 'treble', annotation: { device: 'music-motif', note: '"Treble" is a musical term — the high pitch of the robin\'s whistle. Autumn\'s music has range and beauty.' } },
              { text: ' soft;' },
            ],
          },
          {
            id: 'a-l32',
            segments: [
              { text: 'The red-breast whistles from a garden-croft;' },
            ],
          },
          {
            id: 'a-l33',
            segments: [
              { text: 'And gathering swallows twitter in the skies.' },
            ],
            marginNote: 'Pink = music of autumn. The swallows\' twittering closes the poem — autumn\'s own beautiful symphony',
          },
        ],
      },
    ],
    studyNotes: [
      {
        id: 'an1',
        title: 'Three Stanza Structure',
        content: 'The poem\'s three stanzas follow a clear progression: (1) Abundance — what autumn produces, (2) Personification — what autumn looks like as a woman, (3) Music — what autumn sounds like. This structure mirrors the day: morning abundance → afternoon drowsiness → evening music.',
        importance: 'high',
      },
      {
        id: 'an2',
        title: 'Autumn as a Woman',
        content: 'Stanza 2 portrays autumn as a woman with her hair blowing in the wind — this is a deliberate personification strategy. Keats underestimates her at first (like people underestimate sharks), then reveals her beauty. This parallels the poem\'s message: don\'t underestimate what seems ordinary.',
        importance: 'high',
      },
      {
        id: 'an3',
        title: 'Melancholic Tone in Stanza 3',
        content: 'The poem ends with a melancholic but accepting tone. Words like "wailful", "mourn", "sinking", "dies" signal the end of autumn — but Keats frames this as beautiful, not tragic. The "music of autumn" is its own reward.',
        importance: 'high',
      },
      {
        id: 'an4',
        title: 'Enjambment as Technique',
        content: 'Yellow highlights = enjambment throughout. Lines deliberately overflow without pause, mirroring the overflowing abundance of the harvest. The technique enacts the theme — the poem cannot be contained, just like autumn\'s riches.',
        importance: 'medium',
      },
      {
        id: 'an5',
        title: 'Keats\' Romantic Context',
        content: 'Keats wrote this poem in 1820, just months before dying of tuberculosis at age 25. The theme of accepting endings and finding beauty in transience is deeply personal. Autumn is both a season and a metaphor for his own life.',
        importance: 'medium',
      },
    ],
  },

  {
    id: 'ode-to-my-socks',
    slug: 'ode-to-my-socks',
    title: 'Ode to My Socks',
    author: 'Pablo Neruda',
    year: 1954,
    genre: 'Ode / Praise Poem',
    theme: 'Finding extraordinary beauty in ordinary, practical things',
    message: 'Life is better when we appreciate the beauty of practical and handmade things.',
    accentColor: '#6ee7b7',
    overview: 'Neruda\'s playful ode elevates a pair of hand-knitted socks to almost sacred status through an avalanche of metaphors. The poem shifts from describing the socks\' beauty, to the speaker\'s temptation to save them, to a final moral about appreciating practical things. A volta ("Nevertheless") marks a turn in the speaker\'s thinking.',
    keyDevices: ['metaphor', 'simile', 'personification', 'sibilance', 'juxtaposition', 'volta', 'repetition', 'alliteration', 'enjambment'],
    stanzas: [
      {
        id: 'ms-s1',
        number: 1,
        title: 'The Socks Arrive',
        stanzaNote: 'Mara Mori brings hand-knitted socks. Neruda immediately begins an avalanche of metaphors — the socks are compared to rabbits, fish, sharks, blackbirds, cannons. Each metaphor escalates in violence, suggesting the socks\' powerful beauty.',
        lines: [
          {
            id: 'ms-l1',
            segments: [
              { text: 'Mara Mori brought me' },
            ],
            marginNote: 'Mara Mori herds sheep, cows etc — a sheepherder, making the socks by hand from wool she knows',
          },
          {
            id: 'ms-l2',
            segments: [{ text: 'a pair of socks' }],
          },
          {
            id: 'ms-l3',
            segments: [{ text: 'which she knitted herself' }],
          },
          {
            id: 'ms-l4',
            segments: [
              { text: 'with her sheepherder\'s hands,' },
            ],
            marginNote: 'Metaphor — the hands are defined by their work; hands that know wool',
          },
          {
            id: 'ms-l5',
            segments: [
              { text: 'two socks ' },
              { text: 'as soft as rabbits', annotation: { device: 'simile', note: '"As soft as rabbits" — first simile, comparing socks to small, gentle creatures. Establishes tenderness and warmth.' } },
              { text: '.' },
            ],
            marginNote: 'Simile + Sibilance — "socks", "soft" = hissing s-sounds',
          },
          {
            id: 'ms-l6',
            segments: [{ text: 'I slipped my feet into them' }],
          },
          {
            id: 'ms-l7',
            segments: [
              { text: 'as if they were ' },
              { text: 'two cases', annotation: { device: 'simile', note: '"As if" = simile. The socks become cases/containers — precious things are kept in cases.' } },
            ],
          },
          {
            id: 'ms-l8',
            segments: [
              { text: 'knitted with threads of twilight and goatskin,' },
            ],
          },
          {
            id: 'ms-l9',
            segments: [
              {
                text: 'Violent socks,',
                annotation: { device: 'personification', note: '"Violent" — socks are given a powerful, aggressive quality. Personification elevates them to something dramatic and forceful.' },
              },
            ],
            marginNote: 'Personification — violent socks. Comparing socks to violent things (cannons etc) — Metaphor',
          },
          {
            id: 'ms-l10',
            segments: [
              { text: 'my feet were ' },
              { text: 'two fish made of wool', annotation: { device: 'metaphor', note: 'Feet = two fish. The socks transform the speaker\'s feet — they become sleek, marine creatures. Unusual and vivid.' } },
              { text: ',' },
            ],
          },
          {
            id: 'ms-l11',
            segments: [
              { text: 'two long ' },
              { text: 'sharks', annotation: { device: 'metaphor', note: 'Escalation: feet = sharks. The metaphors become increasingly powerful — sharks are predatory, fearsome. The socks give the feet power.' } },
            ],
            marginNote: 'Metaphor escalates — sharks. Portrays people who underestimate beauty (like sharks).',
          },
          {
            id: 'ms-l12',
            segments: [
              { text: 'sea blue, shot ' },
              { text: 'through', annotation: { device: 'metaphor', note: 'Shot through with gold — the thread becomes a golden bullet through the ocean-blue socks.' } },
            ],
          },
          {
            id: 'ms-l13',
            segments: [{ text: 'by one golden thread,' }],
          },
          {
            id: 'ms-l14',
            segments: [
              { text: 'two immense ' },
              { text: 'blackbirds', annotation: { device: 'metaphor', note: 'Feet = blackbirds. Another escalation — from fish to sharks to birds. Each metaphor reveals a new aspect of the socks\' colour and beauty.' } },
              { text: ',' },
            ],
          },
          {
            id: 'ms-l15',
            segments: [
              { text: 'two ' },
              { text: 'cannons', annotation: { device: 'metaphor', note: 'Feet = cannons. The most violent metaphor yet — the socks give the feet military power. Comparing socks to violent things (cannons) shows their overwhelming beauty.' } },
              { text: ',' },
            ],
          },
          {
            id: 'ms-l16',
            segments: [
              { text: 'my feet were ' },
              { text: 'honored', annotation: { device: 'personification', note: '"Honored" — feet cannot be honored in the human sense. Personification elevates feet to the status of dignified recipients of a gift.' } },
              { text: ' in this way' },
            ],
            marginNote: 'Personification — honoured tone. Feet have dignity and worth because of the socks.',
          },
          {
            id: 'ms-l17',
            segments: [{ text: 'by these heavenly socks.' }],
          },
          {
            id: 'ms-l18',
            segments: [
              { text: 'They were ' },
              { text: 'so handsome for the first time', annotation: { device: 'juxtaposition', note: 'The socks were "so handsome" — first time — meaning before, they weren\'t. Juxtaposition between the beautiful socks and the previously unacceptable feet.' } },
            ],
            marginNote: 'Juxtaposition between socks & feet begins here',
          },
          {
            id: 'ms-l19',
            segments: [
              { text: 'my feet seemed to the ' },
              { text: 'unacceptable', annotation: { device: 'juxtaposition', note: '"Unacceptable" — the contrast is stark. The socks are heavenly; the bare feet are unacceptable. The socks transform the ordinary into extraordinary.' } },
            ],
          },
          {
            id: 'ms-l20',
            segments: [
              { text: 'like ' },
              { text: 'two decrepit firemen', annotation: { device: 'simile', note: '"Like two decrepit firemen" — worn-out, past their prime. The simile shows the feet\'s ordinariness against the socks\' beauty.' } },
              { text: ',' },
            ],
          },
          {
            id: 'ms-l21',
            segments: [{ text: 'firemen unworthy of that woven fire,' }],
          },
          {
            id: 'ms-l22',
            segments: [{ text: 'of those glowing socks.' }],
          },
        ],
      },
      {
        id: 'ms-s2',
        number: 2,
        title: 'The Temptation (Volta)',
        stanzaNote: '"Nevertheless" = Volta. The tone shifts from admiration to temptation to moral resolve. The speaker resists the urge to hoard the socks — instead choosing to wear them (use and appreciate them).',
        lines: [
          {
            id: 'ms-l23',
            segments: [
              {
                text: 'Nevertheless,',
                annotation: { device: 'volta', note: '"Nevertheless" = Volta. A sharp turn in tone and argument. The speaker has been admiring — now they must resist a temptation. "Nevertheless indicates it" (teacher\'s note).' },
              },
              { text: ' I resisted the sharp ' },
              { text: 'temptation', annotation: { device: 'imagery', note: '"Sharp temptation" — vivid word choice. The temptation to hoard beautiful things is sharp, cutting.' } },
            ],
            marginNote: 'VOLTA — change of tone. "Nevertheless indicates it"',
          },
          {
            id: 'ms-l24',
            segments: [
              { text: 'to save them somewhere as ' },
              { text: 'schoolboys', annotation: { device: 'simile', note: '"As schoolboys keep fireflies" — simile comparing the speaker\'s urge to a child capturing fireflies to keep their light. Childlike hoarding of beauty.' } },
            ],
          },
          {
            id: 'ms-l25',
            segments: [
              { text: 'keep ' },
              { text: 'fireflies', annotation: { device: 'sibilance', note: '"Keep fireflies" — sibilance with the s-sound in "schoolboys", "keep". The hissing sounds suggest the quiet magic of fireflies.' } },
              { text: ',' },
            ],
          },
          {
            id: 'ms-l26',
            segments: [{ text: 'as learned men collect' }],
          },
          {
            id: 'ms-l27',
            segments: [
              {
                text: 'sacred texts,',
                annotation: { device: 'allusion', note: 'Sacred texts = religious/scholarly reverence. The speaker treats the socks with the same reverence scholars give to holy books. Elevates the ordinary to the sacred.' },
              },
            ],
            marginNote: 'Indicates desire to save them — like sacred objects',
          },
          {
            id: 'ms-l28',
            segments: [{ text: 'I resisted the mad impulse to put them' }],
          },
          {
            id: 'ms-l29',
            segments: [{ text: 'in a golden cage and each day give them' }],
          },
          {
            id: 'ms-l30',
            segments: [
              { text: 'seed and pieces of ' },
              { text: 'pink melon.', annotation: { device: 'imagery', note: '"Pink melon" — vivid, concrete image. The socks would be treated like a precious bird. Absurdly tender.' } },
            ],
          },
          {
            id: 'ms-l31',
            segments: [
              { text: 'like explorers in the ' },
              { text: 'jungle', annotation: { device: 'simile', note: '"Like explorers in the jungle" — enjambment. The feet become adventurers in the jungle of the socks. Playful imagery.' } },
            ],
          },
          {
            id: 'ms-l32',
            segments: [
              { text: 'and over the very rare ' },
              { text: 'green deer', annotation: { device: 'imagery', note: '"Very rare green deer" — bizarre, surreal image. The colour (green) is bizarre for a deer — emphasises the socks\' extraordinary, almost fantastical beauty.' } },
            ],
            marginNote: 'Bizarre repetition — "very rare green deer". Alliteration adds to rhythm.',
          },
          {
            id: 'ms-l33',
            segments: [{ text: 'I spit and eat it with remorse,' }],
          },
          {
            id: 'ms-l34',
            segments: [{ text: 'stretched out my feet and pulled on' }],
          },
          {
            id: 'ms-l35',
            segments: [
              { text: 'magnificent socks and then my ' },
              { text: 'shoes,', annotation: { device: 'sibilance', note: '"Socks" and "shoes" — sibilism. The s-sounds create a swishing, practical sound as he actually puts them on. The speaker makes the right choice: wear them.' } },
              { text: ' — sibilism' },
            ],
            marginNote: 'Sibilism — the socks are worn, not saved. This is the moral in action.',
          },
        ],
      },
      {
        id: 'ms-s3',
        number: 3,
        title: 'The Moral',
        stanzaNote: 'The poem closes with a direct moral statement — rare in Neruda\'s work. Beauty doubles when used. The repetition emphasises this: "beauty is twice beauty, what is good is doubly good."',
        lines: [
          {
            id: 'ms-l36',
            segments: [{ text: 'The moral of my ode is this:' }],
          },
          {
            id: 'ms-l37',
            segments: [
              {
                text: 'beauty is twice beauty',
                annotation: { device: 'repetition', note: 'Repetition of "beauty" emphasises the socks\' beauty. "Twice beauty" = beauty doubled when appreciated and used, not hoarded.' },
              },
            ],
            marginNote: 'Repetition emphasises the socks\' beauty',
          },
          {
            id: 'ms-l38',
            segments: [
              {
                text: 'what is good is doubly good',
                annotation: { device: 'repetition', note: '"Good is doubly good" — repetition. Things are better when you actually use and appreciate them. This is the poem\'s central argument.' },
              },
            ],
          },
          {
            id: 'ms-l39',
            segments: [{ text: 'and it is a matter of two socks' }],
          },
          {
            id: 'ms-l40',
            segments: [{ text: 'made of wool' }],
          },
          {
            id: 'ms-l41',
            segments: [{ text: 'in winter.' }],
          },
        ],
      },
    ],
    studyNotes: [
      {
        id: 'msn1',
        title: 'Message',
        content: 'Life is better when we appreciate the beauty of practical and handmade things. The socks should be worn to show appreciation — not saved and hoarded. Beauty doubles when it is used and valued.',
        importance: 'high',
      },
      {
        id: 'msn2',
        title: 'Metaphor Escalation',
        content: 'Neruda builds an avalanche of metaphors: rabbits → fish → sharks → blackbirds → cannons. Each metaphor escalates in size and violence. This technique shows how the speaker\'s wonder grows — the socks become increasingly powerful and magnificent in his imagination.',
        importance: 'high',
      },
      {
        id: 'msn3',
        title: 'The Volta — "Nevertheless"',
        content: '"Nevertheless" marks the Volta — a sharp turn in tone. Before: admiration and temptation to hoard. After: resolve to wear and appreciate. This single word carries the poem\'s entire moral argument.',
        importance: 'high',
      },
      {
        id: 'msn4',
        title: 'Juxtaposition of Socks vs Feet',
        content: 'The socks are "handsome", "heavenly", "glowing". The feet are "unacceptable", "decrepit firemen". This juxtaposition shows how an ordinary gift can transform and elevate even the most ordinary things — and us.',
        importance: 'medium',
      },
    ],
  },

  {
    id: 'ode-to-a-superhero',
    slug: 'ode-to-a-superhero',
    title: 'Ode to a Superhero',
    author: 'Weird Al Yankovic',
    year: 2003,
    genre: 'Parody / Ode',
    theme: 'Heroism, mockery, and the nature of the superhero genre',
    message: 'Through parody and allusion, the poem both celebrates and gently mocks Spider-Man mythology while exploring how ordinary people become extraordinary.',
    accentColor: '#f87171',
    overview: 'Weird Al\'s 2003 parody ode retells the Spider-Man origin story using the ABAC rhyme scheme. It combines genuine allusion to the Spider-Man films with playful mockery of superhero tropes. The poem uses alliteration, anaphora, internal rhyme, and hyperbole to create rhythm while ridiculing key moments from the film.',
    keyDevices: ['alliteration', 'hyperbole', 'allusion', 'anaphora', 'assonance', 'internal-rhyme', 'repetition', 'volta', 'euphemism', 'imagery'],
    stanzas: [
      {
        id: 'ss-s1',
        number: 1,
        title: 'Peter Parker\'s Origin',
        stanzaNote: 'Stanza 1 establishes Peter Parker as pitiful and overlooked. The ABAC rhyme scheme (line 1 rhymes with line 3) creates a song-like quality that suits the parody. Allusions to specific Spider-Man film details add authenticity.',
        lines: [
          {
            id: 'ss-l1',
            segments: [
              { text: 'Peter Parker was ' },
              { text: 'pitiful', annotation: { device: 'alliteration', note: 'P-alliteration ("Peter Parker", "pitiful") adds rhythm and emphasises his pitifulness. The repeated "p" sounds create a percussive, comic effect.' } },
            ],
            marginNote: 'Alliteration → adds to rhythm and emphasises his pitifulness (pink highlight)',
          },
          {
            id: 'ss-l2',
            segments: [{ text: 'Couldn\'t have been any shyer' }],
          },
          {
            id: 'ss-l3',
            segments: [{ text: 'Mary Jane still wouldn\'t notice him' }],
          },
          {
            id: 'ss-l4',
            segments: [
              { text: 'Even if his hair was ' },
              { text: 'on fire', annotation: { device: 'hyperbole', note: '"Even if his hair was on fire" — hyperbole. Exaggerates Peter\'s invisibility to Mary Jane. If he were literally on fire, she still wouldn\'t notice. Emphasises his pitifulness comically.' } },
            ],
            marginNote: 'Hyperbole — exaggerates his pitifulness',
          },
          {
            id: 'ss-l5',
            segments: [
              { text: 'But then one day he went to ' },
              { text: 'that', annotation: { device: 'allusion', note: '"That" science lab — a specific, pointed reference. Readers who know Spider-Man know exactly which lab. The specificity ("that") adds to the allusion.' } },
              { text: ' science lab' },
            ],
            marginNote: 'Specific detail → adds to allusion. "That" refers to a specific known lab.',
          },
          {
            id: 'ss-l6',
            segments: [{ text: 'That mutated spider came down' }],
          },
          {
            id: 'ss-l7',
            segments: [
              {
                text: 'Oh,',
                annotation: { device: 'imagery', note: '"Oh" = afterthought — as if the transformation is almost casual, thrown in. This creates comic bathos: the most dramatic moment treated as an aside.' },
              },
              { text: ' and now ' },
              {
                text: 'Peter crawls over everyone\'s walls',
                annotation: { device: 'allusion', note: 'Direct allusion to Spider-Man\'s wall-crawling power. Specific detail confirms this is a retelling of the film.' },
              },
            ],
            marginNote: '"Oh" = afterthought + imagery. Transformation treated casually for comic effect.',
          },
          {
            id: 'ss-l8',
            segments: [
              {
                text: 'Oh',
                annotation: { device: 'imagery', note: 'Second "Oh" — repeating the casual afterthought tone. Assonance with "town" creates melody.' },
              },
              { text: ', he\'s swingin\' all over ' },
              {
                text: 'town',
                annotation: { device: 'assonance', note: '"Town" — the "ow" vowel sound echoes "down" (line 6). Assonance adds melody and a song-like quality to the poem.' },
              },
            ],
            marginNote: 'Assonance ("down"/"town") adds to the melody',
          },
        ],
      },
      {
        id: 'ss-s2',
        number: 2,
        title: 'Spider-Man in Action',
        stanzaNote: 'The chorus uses anaphora ("Sling us a web") — the speaker directly addresses Spider-Man, appealing for heroism. The informal register ("we\'re all in the mood") creates a fun, communal tone. Key allusions to the famous upside-down kiss scene and Uncle Ben\'s catchphrase.',
        lines: [
          {
            id: 'ss-l9',
            segments: [
              {
                text: 'Sling us a web, you\'re the Spider-Man',
                annotation: { device: 'anaphora', note: 'ANAPHORA — "Sling us a web" repeated 3 times. Each repetition builds the appeal to Spider-Man, creating an urgent, anthem-like quality. Also talking directly to Spider-Man (apostrophe).' },
              },
            ],
            marginNote: 'Anaphora × 3 — talking to Spider-Man. Informal register.',
          },
          {
            id: 'ss-l10',
            segments: [
              {
                text: 'Sling us a web tonight',
                annotation: { device: 'anaphora', note: 'Second repetition of "Sling us a web" — anaphora builds intensity and creates a chant-like quality.' },
              },
            ],
          },
          {
            id: 'ss-l11',
            segments: [{ text: '\'Cause we\'re all in the mood for a hero now' }],
          },
          {
            id: 'ss-l12',
            segments: [{ text: 'And there\'s evil-doers to fight' }],
          },
          {
            id: 'ss-l13',
            segments: [{ text: 'Now Harry the rich kid\'s a friend of his' }],
          },
          {
            id: 'ss-l14',
            segments: [{ text: 'Who horns in on Mary Jane' }],
          },
          {
            id: 'ss-l15',
            segments: [{ text: 'But to his great surprise it seems she prefers guys' }],
          },
          {
            id: 'ss-l16',
            segments: [
              { text: 'Who can kiss upside down in the rain' },
            ],
            marginNote: 'More allusion — the famous upside-down kiss scene from Spider-Man (2002)',
          },
          {
            id: 'ss-l17',
            segments: [
              { text: '"With great power comes great responsibility"' },
            ],
            marginNote: 'Not the speaker saying it — it\'s a quotation. Title of Ben = capital. Famous catchphrase allusion.',
          },
          {
            id: 'ss-l18',
            segments: [
              {
                text: 'That\'s the catch phrase of old Uncle Ben',
                annotation: { device: 'allusion', note: 'Allusion to Uncle Ben\'s famous line from Spider-Man. "Old Uncle Ben" = familiar, informal reference that assumes audience knowledge.' },
              },
            ],
          },
          {
            id: 'ss-l19',
            segments: [{ text: 'If you missed it, don\'t worry, they\'ll say the line' }],
          },
          {
            id: 'ss-l20',
            segments: [
              {
                text: 'Again and again and again',
                annotation: { device: 'repetition', note: '"Again and again and again" — triple repetition mocks the film\'s overuse of the catchphrase. Mockery of the film\'s reliance on the line.' },
              },
            ],
            marginNote: 'Mockery of the film — repetition mimics how obsessively the film repeats the line',
          },
        ],
      },
      {
        id: 'ss-s3',
        number: 3,
        title: 'Norman Osborn / Green Goblin',
        stanzaNote: 'A Volta ("But") marks a shift to Norman Osborn/Green Goblin. The tone becomes mockery — Weird Al ridicules the villain\'s glider, pumpkin bombs, and mask. Euphemism is used for violence and ugliness.',
        lines: [
          {
            id: 'ss-l21',
            segments: [{ text: 'Now Norman\'s a billionaire scientist' }],
            marginNote: 'Volta — shifts from Spider-Man to Norman/Green Goblin',
          },
          {
            id: 'ss-l22',
            segments: [{ text: 'Who never had time for his son' }],
          },
          {
            id: 'ss-l23',
            segments: [
              {
                text: 'But',
                annotation: { device: 'volta', note: '"But" = Volta. The poem turns to the villain\'s story. The contrast ("never had time for his son" / "went screw") mirrors good vs evil.' },
              },
              { text: ' then something went ' },
              {
                text: 'screw',
                annotation: { device: 'internal-rhyme', note: '"Screw" rhymes with "knew" within the same line — internal rhyme. Creates a rhythmic surprise mid-line.' },
              },
              { text: ' and before you ' },
              {
                text: 'knew',
                annotation: { device: 'internal-rhyme', note: '"Knew" — completes the internal rhyme with "screw". The rhyme makes the villain\'s transformation feel rapid and comic.' },
              },
              { text: ' he' },
            ],
            marginNote: 'Internal rhyme: screw/knew. Volta — shift in the poem.',
          },
          {
            id: 'ss-l24',
            segments: [
              { text: 'Was trying to kill everyone' },
            ],
            marginNote: 'Euphemism implies ugliness — the casual understatement of "trying to kill everyone" is comic',
          },
          {
            id: 'ss-l25',
            segments: [
              { text: 'And he\'s ridin\' around on that ' },
              {
                text: 'glider thing',
                annotation: { device: 'imagery', note: '"That glider thing" — deliberately dismissive language. "Thing" mocks the glider, reducing a dramatic villain prop to something trivial. Mockery of the film.' },
              },
            ],
            marginNote: 'Mockery of the glider — "thing" reduces it to something trivial',
          },
          {
            id: 'ss-l26',
            segments: [
              { text: 'And he\'s throwin\' that weird ' },
              {
                text: 'pumpkin home',
                annotation: { device: 'imagery', note: '"Pumpkin home" instead of "pumpkin bomb" — euphemism or mockery. "Home" makes the bomb sound harmless. Ridiculing Norman by making his weapons sound silly.' },
              },
            ],
            marginNote: 'Ridiculing Norman — pumpkin bombs made to sound silly',
          },
          {
            id: 'ss-l27',
            segments: [
              { text: 'Yes, he\'s wearin\' that dumb ' },
              {
                text: 'Power Rangers mask',
                annotation: { device: 'allusion', note: 'Allusion to Power Rangers — compares the Green Goblin\'s mask to the children\'s TV show. Ridicules and deflates the villain. "Dumb" = overt mockery.' },
              },
            ],
            marginNote: 'Ridiculing Norman — Power Rangers allusion deflates the villain',
          },
          {
            id: 'ss-l28',
            segments: [
              {
                text: 'But he\'s scarier without it on',
                annotation: { device: 'euphemism', note: 'Euphemism — implies Norman is ugly without saying so directly. "Scarier without it on" = his face is more terrifying than his villain mask.' },
              },
            ],
            marginNote: 'Euphemism — implies he is ugly without directly saying so',
          },
        ],
      },
    ],
    studyNotes: [
      {
        id: 'ssn1',
        title: 'Parody vs Allusion',
        content: 'The poem works on two levels: it\'s a parody (using mockery to create comedy) and it\'s full of allusions (references to the Spider-Man film that assume knowledge). The parody uses specific allusions to create jokes — you need to know the source material for the parody to land.',
        importance: 'high',
      },
      {
        id: 'ssn2',
        title: 'ABAC Rhyme Scheme',
        content: 'The poem uses an ABAC rhyme scheme — lines 1 and 3 rhyme, line 4 rhymes with line 2 of the next stanza. This is the structure of "American Pie" by Don McLean, which the song parodies. The rhyme scheme itself is an allusion.',
        importance: 'high',
      },
      {
        id: 'ssn3',
        title: 'Anaphora as Anthem',
        content: '"Sling us a web, you\'re the Spider-Man" repeated three times creates an anthem or chant. Anaphora builds emotion and community — the poem\'s speaker represents all fans calling out to their hero. This is a deliberate use of the chorus structure from pop music.',
        importance: 'high',
      },
      {
        id: 'ssn4',
        title: 'Mockery Through Language',
        content: 'Weird Al uses carefully chosen casual language to mock: "that science lab", "that glider thing", "weird pumpkin home", "dumb Power Rangers mask". The dismissive "that" and "thing" reduce dramatic moments to trivialities, creating comic deflation.',
        importance: 'medium',
      },
    ],
  },
]
