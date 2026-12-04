export const NAV_LINKS = [
  { href: "/", label: "Overture", num: "01" },
  { href: "/story", label: "The Story", num: "02" },
  { href: "/characters", label: "Ensemble", num: "03" },
  { href: "/music", label: "Resonance", num: "04" },
  { href: "/letter", label: "The Letter", num: "05" },
];

export const GALLERY_STILLS = [
  {
    id: "hero-sunset",
    src: "/images/hero-sunset.png",
    title: "Twilight Glass Hall",
    subtitle: "Overture · Sunset Duet",
    caption:
      "A violinist and pianist silhouetted before a golden April horizon and twilight stars.",
    tag: "SCENE 01 · 16:9",
  },
  {
    id: "monochrome-tree",
    src: "/images/monochrome-tree.png",
    title: "Echoes on Dark Water",
    subtitle: "Movement I · Monochrome Silence",
    caption:
      "Ink reflections of the piano and cherry blossom tree in Kousei's frozen silence.",
    tag: "SCENE 02 · INK",
  },
  {
    id: "sakura-poster",
    src: "/images/sakura-poster.png",
    title: "Twenty-Four Colors",
    subtitle: "Movement II · April Sky",
    caption:
      "Translucent musical staves carried aloft by drifting cherry blossoms and spring sunlight.",
    tag: "SCENE 03 · SPRING",
  },
  {
    id: "concert-stars",
    src: "/images/concert-stars.png",
    title: "Towa Hall Nocturne",
    subtitle: "Movement IV · Concert Obsidian",
    caption:
      "Stardust and sakura petals illuminating a lone concert grand piano in the night.",
    tag: "SCENE 04 · STAGE",
  },
  {
    id: "memories-collage",
    src: "/images/memories-collage.png",
    title: "Afternoon Practice",
    subtitle: "Movement III · Golden Hour",
    caption:
      "Violin resting over handwritten measures beside ivory piano keys in warm window light.",
    tag: "SCENE 05 · MEMORY",
  },
  {
    id: "petal-hug",
    src: "/images/petal-hug.png",
    title: "Spring Without You",
    subtitle: "Movement V · Postscript",
    caption:
      "Warm ivory watercolor farewell surrounded by dissolving cherry blossoms.",
    tag: "SCENE 06 · FINALE",
  },
];

export const QUOTES = [
  {
    text: "Spring will be here soon. Spring, the season I met you, is coming. A spring without you... is coming.",
    author: "Kousei Arima",
    tag: "OP. 22 — FINALE",
  },
  {
    text: "Music speaks louder than words.",
    author: "Kaori Miyazono",
    tag: "ALLEGRO CON FUOCO",
  },
  {
    text: "Maybe there's only a dark road up ahead. But you still have to believe and keep going.",
    author: "Kaori Miyazono",
    tag: "NOCTURNE IN SPRING",
  },
  {
    text: "When you play the piano, you're not just playing notes. You're sharing a piece of your soul.",
    author: "Hiroko Seto",
    tag: "CONSERVATORY NOTES",
  },
  {
    text: "Was I able to live inside someone's heart?",
    author: "Kaori Miyazono",
    tag: "POSTSCRIPT — APRIL",
  },
];

export const STORY_CHAPTERS = [
  {
    id: "metronome",
    index: "MOVEMENT I",
    episode: "EPISODES 01 – 02",
    title: "The Human Metronome",
    subtitle: "A world stripped of hue and resonance",
    tempo: "Largo · 54 BPM · C Minor",
    summary:
      "After his mother's passing, Kousei Arima's world collapses into stark monochrome. The piano keys turn to silent ivory teeth; the moment he begins to play, the notes vanish beneath an imagined ocean of grief.",
    quote: "At eleven years old, my spring froze over. Every score became a cage.",
    image: "/images/monochrome-tree.png",
    palette: {
      bg: "#111317",
      text: "#E6E8EC",
      accent: "#8E94A0",
      badge: "MONOCHROME SILENCE",
    },
    motif: "metronome",
  },
  {
    id: "playground",
    index: "MOVEMENT II",
    episode: "EPISODES 03 – 07",
    title: "The Violinist on the Playground",
    subtitle: "First fracture of cherry-blossom light",
    tempo: "Allegro Vivace · 132 BPM · A Major",
    summary:
      "Under full-bloom sakura trees, a girl in tears plays a melodica surrounded by stray cats. Kaori Miyazono refuses to obey the score—she bends tempo, leaps off the page, and drags Kousei back into the sunlight as her accompanist.",
    quote: "You're just like a wind-up toy. Let's play music that makes people remember us!",
    image: "/images/sakura-poster.png",
    palette: {
      bg: "#261B23",
      text: "#FAF7F2",
      accent: "#F4A7B9",
      badge: "SAKURA AWAKENING",
    },
    motif: "violin",
  },
  {
    id: "gala",
    index: "MOVEMENT III",
    episode: "EPISODES 08 – 15",
    title: "The Gala & The Falling Rain",
    subtitle: "Between April sky and trembling hands",
    tempo: "Appassionato · 116 BPM · E Minor",
    summary:
      "On stage for Kreisler's Liebesleid, Kousei stops hearing the keys once again—until he stops fighting the silence and plays for the person waiting in the hospital corridor. Color bleeds back into the keys like morning sky after rain.",
    quote: "I couldn't hear the notes. So instead, I listened to the memories you gave me.",
    image: "/images/memories-collage.png",
    palette: {
      bg: "#1A2433",
      text: "#FAF7F2",
      accent: "#7FA6D6",
      badge: "APRIL SKY",
    },
    motif: "rain",
  },
  {
    id: "duet",
    index: "MOVEMENT IV",
    episode: "EPISODES 16 – 22",
    title: "The Final Duet",
    subtitle: "Golden hour across infinite snow and petals",
    tempo: "Ballade · Rubato · G Minor",
    summary:
      "At the Eastern Japan Piano Competition, Chopin's Ballade No. 1 becomes an unseen duet. As golden light meets swirling cherry blossoms, Kaori's spirit plays beside him one last time—turning a goodbye into eternal spring.",
    quote: "Thank you for reaching me. Now play on—in full, unafraid color.",
    image: "/images/hero-sunset.png",
    palette: {
      bg: "#FAF7F2",
      text: "#0E1117",
      accent: "#E86F8C",
      badge: "FULL COLOR SPRING",
    },
    motif: "sakura",
  },
];

export const CHARACTERS = [
  {
    id: "kousei",
    name: "Kousei Arima",
    japanese: "有馬 公生",
    role: "The Pianist",
    instrument: "Concert Grand Piano",
    auraName: "April Sky & Obsidian",
    auraHex: "#7FA6D6",
    secondaryHex: "#0E1117",
    motif: "piano",
    image: "/images/monochrome-tree.png",
    quote: "She made me look up at a sky I thought had lost all its color.",
    bio: "Once a prodigy mocked as the 'Human Metronome' for his mechanical precision, Kousei lost the ability to hear his own piano notes after his mother's death. Through Kaori, he learns that music isn't perfection—it's every clumsy, heartfelt moment of being alive.",
    arc: [
      "Trapped in black-and-white silence at the bottom of an emotional sea",
      "Dragged back to the stage as Kaori's reluctant accompanist",
      "Discovers his own voice through Chopin's Ballade No. 1",
    ],
    stats: {
      opus: "OP. 23",
      motifKey: "G Minor → Major",
      season: "Early April Rain",
    },
  },
  {
    id: "kaori",
    name: "Kaori Miyazono",
    japanese: "宮園 かをり",
    role: "The Violinist",
    instrument: "Violin & Melodica",
    auraName: "Sakura Blush & Gold",
    auraHex: "#E86F8C",
    secondaryHex: "#F2C98A",
    motif: "violin",
    image: "/images/sakura-poster.png",
    quote: "Was I able to live inside someone's heart?",
    bio: "Fierce, luminous, and fiercely unorthodox, Kaori plays the violin with wild emotional truth rather than strict obedience to the score. Knowing her time is borrowed, she tells one gentle April lie to step beside the boy she admired since childhood.",
    arc: [
      "Inspires a standing ovation by breaking every conservatory rule",
      "Confronts a quiet illness with stubborn laughter and canelés",
      "Leaves behind a letter that turns Kousei's grief into lifelong spring",
    ],
    stats: {
      opus: "OP. 28",
      motifKey: "A Minor / Rubato",
      season: "Full-Bloom Sakura",
    },
  },
  {
    id: "tsubaki",
    name: "Tsubaki Sawabe",
    japanese: "澤部 椿",
    role: "The Childhood Anchor",
    instrument: "Softball Bat & Footsteps",
    auraName: "Golden Hour Amber",
    auraHex: "#F2C98A",
    secondaryHex: "#E86F8C",
    motif: "baseball",
    image: "/images/memories-collage.png",
    quote: "Music always takes you far away. That's why I hated it... and loved watching you.",
    bio: "Kousei's next-door neighbor and fiercest protector, Tsubaki watches him drift toward the horizon of music and realizes her lifelong affection is something deeper than sibling loyalty. She refuses to let him walk into his future alone.",
    arc: [
      "Tries to guard Kousei from the piano that once broke him",
      "Confronts the ache of watching Kaori reawaken Kousei's smile",
      "Vows to stand beside Kousei forever—even if it hurts",
    ],
    stats: {
      opus: "INNING 09",
      motifKey: "C Major / Warmth",
      season: "Late Afternoon Sun",
    },
  },
  {
    id: "watari",
    name: "Ryota Watari",
    japanese: "渡 亮太",
    role: "The Forward",
    instrument: "Soccer Pitch & Starlight",
    auraName: "Twilight Indigo",
    auraHex: "#7FA6D6",
    secondaryHex: "#F2C98A",
    motif: "soccer",
    image: "/images/concert-stars.png",
    quote: "Stars shine brightest in the dark—just don't forget to look right in front of you.",
    bio: "Captain of the soccer team and effortless charmer, Watari carries a quiet perceptiveness behind his carefree grin. Though he's the pretext for Kaori's April lie, he recognizes the unspoken gravity between Kousei and Kaori and nudges them forward.",
    arc: [
      "Welcomes Kaori's whirlwind entrance with effortless warmth",
      "Balances ambition and heartbreak beneath stadium floodlights",
      "Pushes Kousei toward Kaori when words fail",
    ],
    stats: {
      opus: "NO. 10",
      motifKey: "D Major / Twilight",
      season: "Summer Floodlights",
    },
  },
];

export const REPERTOIRE = [
  {
    id: "chopin-ballade",
    composer: "Frédéric Chopin",
    title: "Ballade No. 1 in G Minor",
    opus: "Op. 23",
    keySignature: "G Minor",
    tempo: "Largo — Moderato — Presto con fuoco",
    duration: "09:18",
    performer: "Kousei Arima (with Kaori's memory)",
    sceneTag: "Episode 22 · Eastern Japan Finals",
    accent: "#F4A7B9",
    storySignificance:
      "The emotional summit of the series. Kousei begins in trembling solitude before Kaori's imagined violin rises beside his hands, transforming the tragic coda into a luminous farewell.",
    notes: [196.0, 293.66, 349.23, 392.0, 466.16, 440.0, 392.0, 349.23, 311.13, 293.66],
    bpm: 78,
  },
  {
    id: "saint-saens",
    composer: "Camille Saint-Saëns",
    title: "Introduction and Rondo Capriccioso",
    opus: "Op. 28",
    keySignature: "A Minor",
    tempo: "Andante malinconico — Allegro ma non troppo",
    duration: "09:04",
    performer: "Kaori Miyazono & Kousei Arima",
    sceneTag: "Episode 04 · Towa Hall Preliminary",
    accent: "#F2C98A",
    storySignificance:
      "Their first and only real stage together. Even when Kousei stops hearing his own piano midway through, Kaori pauses, whispers 'Again!', and proves that a bruised performance can still set a hall ablaze.",
    notes: [440.0, 523.25, 659.25, 622.25, 659.25, 587.33, 523.25, 493.88, 440.0, 659.25],
    bpm: 112,
  },
  {
    id: "liebesleid",
    composer: "Fritz Kreisler (arr. Rachmaninoff)",
    title: "Liebesleid (Love's Sorrow)",
    opus: "Alt-Wiener Tanzweisen No. 2",
    keySignature: "A Minor",
    tempo: "Tempo di Ländler",
    duration: "04:12",
    performer: "Kousei Arima",
    sceneTag: "Episode 12–13 · The Gala Concert",
    accent: "#7FA6D6",
    storySignificance:
      "His mother's favorite piece—once an emblem of regret, reborn on the Gala stage when Kousei finally plays it with tenderness instead of fear, accepting both sorrow and love.",
    notes: [329.63, 440.0, 523.25, 493.88, 440.0, 392.0, 440.0, 523.25, 587.33, 523.25],
    bpm: 92,
  },
  {
    id: "moonlight",
    composer: "Ludwig van Beethoven",
    title: "Piano Sonata No. 14 'Moonlight', 3rd Mvt.",
    opus: "Op. 27, No. 2",
    keySignature: "C# Minor",
    tempo: "Presto agitato",
    duration: "07:15",
    performer: "Kousei Arima (Young Prodigy)",
    sceneTag: "Episode 01 · Towa Hall",
    accent: "#E86F8C",
    storySignificance:
      "A tempest of relentless sixteenth-note arpeggios representing Kousei's suffocating perfectionism and the storm inside a child who played solely to keep his mother alive.",
    notes: [277.18, 329.63, 415.3, 554.37, 415.3, 329.63, 277.18, 369.99, 440.0, 554.37],
    bpm: 138,
  },
];

export const LETTER_PARAGRAPHS = [
  {
    salutation: "Dear Kousei Arima,",
    text: "It feels weird writing a letter to someone you were just with. You're awful, you know that? Sluggish, thick-headed, and clumsy. The first time I ever saw you perform, I was five years old at a recital for the piano school I attended.",
  },
  {
    text: "The kid who awkwardly stepped onto the stage ended up slamming into the piano stool. It was so funny I couldn't help but laugh. Yet the moment you sat before the grand piano and played that very first note, my world exploded into a twenty-four-color palette.",
  },
  {
    text: "That clumsy boy became someone I chased from afar. When I learned we were in the same middle school, I didn't dare speak to you—you were always surrounded by Tsubaki and Watari. So I told one tiny, selfish lie.",
  },
  {
    text: "That Kaori Miyazono liked Ryota Watari. That one little lie brought you right in front of me. Please tell Watari I'm sorry. Though honestly, I bet he'll forget all about me soon enough. But you... you won't forget, will you?",
  },
  {
    text: "Every moment we shared—the canelés, the bicycle ride down the hill, the bridge over the river, the rain on the stage—still glows behind my eyes. Was I able to live inside your heart? Even just a little bit?",
  },
  {
    closing: "Spring will be here soon. Look up when you walk—the petals are falling just for you.",
    signature: "I love you. I love you. I love you. — Kaori Miyazono",
  },
];

export const INITIAL_SPRING_NOTES = [
  {
    id: "note-1",
    author: "Kousei",
    message: "Even when the music stops, the spring we shared stays in every measure.",
    date: "April 01",
    color: "#F4A7B9",
  },
  {
    id: "note-2",
    author: "Viewer in Tokyo",
    message: "Every April when cherry blossoms fall, I replay Ballade No. 1 and look at the sky.",
    date: "April 09",
    color: "#7FA6D6",
  },
  {
    id: "note-3",
    author: "Violinist",
    message: "You taught me that an imperfect performance with heart outlives flawless silence.",
    date: "April 14",
    color: "#F2C98A",
  },
];

