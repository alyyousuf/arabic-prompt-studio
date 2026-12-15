export type SongState = {
  lyrics: string
  chorus: string
  chorusPlacement: 'end' | 'eachVerse' | 'none'
  promptLanguage: 'ar' | 'en'
  genre: string
  mood: string
  dialect: string
  maqam: string
  rhythm: string
  tempo: string
  bpm: string
  vocal: string
  delivery: string
  structure: string
  production: string
  instruments: string[]
  exclusions: string
  customDirections: string
}

type Option = [string, string, string]

export const songOptions: Record<string, Option[]> = {
  genre: [
    ['arabicPop', 'بوب عربي معاصر', 'modern Arabic pop'],
    ['tarab', 'طرب عربي', 'Arabic tarab'],
    ['khaleeji', 'خليجي', 'Khaleeji music'],
    ['arabicFolk', 'فلكلور عربي', 'Arabic folk'],
    ['arabicRock', 'روك عربي', 'Arabic rock'],
    ['arabicHipHop', 'هيب هوب عربي', 'Arabic hip-hop'],
    ['arabicRnb', 'آر أند بي عربي', 'Arabic R&B'],
    ['arabicEdm', 'إلكتروني عربي', 'Arabic electronic'],
    ['westernPop', 'بوب غربي', 'Western pop'],
    ['westernRock', 'روك غربي', 'Western rock'],
    ['jazz', 'جاز', 'jazz'],
    ['cinematic', 'سينمائي أوركسترالي', 'cinematic orchestral'],
    ['fusion', 'مزيج عربي وغربي', 'Arabic and Western fusion'],
  ],
  mood: [
    ['romantic', 'رومانسي', 'romantic'],
    ['joyful', 'مبهج', 'joyful'],
    ['melancholic', 'شجي وحزين', 'melancholic'],
    ['hopeful', 'متفائل', 'hopeful'],
    ['energetic', 'حماسي', 'energetic'],
    ['nostalgic', 'حنين وذكريات', 'nostalgic'],
    ['dramatic', 'درامي', 'dramatic'],
    ['calm', 'هادئ وحميم', 'calm and intimate'],
  ],
  dialect: [
    ['msa', 'العربية الفصحى', 'Modern Standard Arabic'],
    ['egyptian', 'المصرية', 'Egyptian Arabic'],
    ['levantine', 'الشامية', 'Levantine Arabic'],
    ['gulf', 'الخليجية', 'Gulf Arabic'],
    ['iraqi', 'العراقية', 'Iraqi Arabic'],
    ['maghrebi', 'المغاربية', 'Maghrebi Arabic'],
  ],
  maqam: [
    ['auto', 'تلقائي / غير محدد', 'natural melodic mode, no fixed maqam'],
    ['bayati', 'بياتي', 'Maqam Bayati'],
    ['hijaz', 'حجاز', 'Maqam Hijaz'],
    ['rast', 'راست', 'Maqam Rast'],
    ['kurd', 'كرد', 'Maqam Kurd'],
    ['saba', 'صبا', 'Maqam Saba'],
    ['nahawand', 'نهاوند', 'Maqam Nahawand'],
    ['ajam', 'عجم', 'Maqam Ajam'],
  ],
  rhythm: [
    ['auto', 'تلقائي / غير محدد', 'natural rhythm, no fixed iqa'],
    ['free', 'حر بلا إيقاع ثابت', 'free rhythm, no fixed meter'],
    ['maqsum', 'مقسوم', 'Maqsum iqa'],
    ['malfuf', 'ملفوف', 'Malfuf iqa'],
    ['saidi', 'صعيدي', 'Saidi iqa'],
    ['wahda', 'وحدة كبيرة', 'Wahda kabira iqa'],
    ['samai', 'سماعي ثقيل', 'Samai thaqil iqa'],
    ['fourFour', 'غربي 4/4', 'Western 4/4 time'],
    ['sixEight', 'غربي 6/8', 'Western 6/8 time'],
  ],
  tempo: [
    ['slow', 'بطيئة', 'slow'],
    ['moderate', 'متوسطة', 'moderate'],
    ['upbeat', 'نشيطة', 'upbeat'],
    ['fast', 'سريعة', 'fast'],
    ['free', 'حرة', 'free'],
  ],
  vocal: [
    ['maleSolo', 'صوت رجالي منفرد', 'male solo vocal'],
    ['femaleSolo', 'صوت نسائي منفرد', 'female solo vocal'],
    ['duet', 'ثنائي غنائي', 'vocal duet'],
    ['group', 'مجموعة غنائية', 'vocal ensemble'],
    ['instrumental', 'آلات فقط دون غناء', 'instrumental, no vocals'],
  ],
  delivery: [
    ['expressive', 'غناء عربي تعبيري', 'expressive Arabic singing'],
    ['tarab', 'أداء طربي مع زخارف صوتية', 'tarab-style vocal ornamentation and melisma'],
    ['intimate', 'أداء حميم وهادئ', 'intimate, restrained vocal delivery'],
    ['powerful', 'أداء قوي وممتلئ', 'powerful, full vocal delivery'],
    ['airy', 'أداء رقيق وهوائي', 'soft, airy vocal delivery'],
    ['rap', 'راب أو غناء إيقاعي', 'Arabic rap or rhythmic vocal delivery'],
  ],
  structure: [
    ['verseChorus', 'مقدمة، مقاطع، لازمة، جسر، خاتمة', 'intro, verses, chorus, bridge, outro'],
    ['verseChorusRepeat', 'مقاطع ولازمة متكررة', 'verses with a repeating chorus'],
    ['tarab', 'مقدمة لحنية ومقاطع طربية', 'melodic intro and expansive tarab sections'],
    ['short', 'بنية قصيرة ومباشرة', 'short, direct song structure'],
    ['custom', 'اترك البنية للكلمات', 'structure guided by the lyrics'],
  ],
  production: [
    ['balanced', 'توزيع متوازن وواضح', 'balanced, clear production'],
    ['acoustic', 'توزيع حي وآلات صوتية', 'organic live arrangement with acoustic instruments'],
    ['classic', 'طابع كلاسيكي دافئ', 'warm, classic production'],
    ['modern', 'إنتاج حديث مصقول', 'polished modern production'],
    ['cinematic', 'إنتاج واسع وسينمائي', 'wide, cinematic production'],
    ['minimal', 'توزيع بسيط ومساحة للصوت', 'minimal arrangement with space for the vocals'],
  ],
}

export const arabicInstruments: Option[] = [
  ['oud', 'عود', 'oud'],
  ['qanun', 'قانون', 'qanun'],
  ['ney', 'ناي', 'ney flute'],
  ['buzuq', 'بزق', 'buzuq'],
  ['arabicViolin', 'كمان شرقي', 'Arabic violin'],
  ['riqq', 'رق', 'riqq'],
  ['darbuka', 'دربكة', 'darbuka'],
  ['duff', 'دف', 'duff frame drum'],
  ['mizmar', 'مزمار', 'mizmar'],
]

export const westernInstruments: Option[] = [
  ['piano', 'بيانو', 'piano'],
  ['acousticGuitar', 'غيتار صوتي', 'acoustic guitar'],
  ['electricGuitar', 'غيتار كهربائي', 'electric guitar'],
  ['bass', 'غيتار باس', 'bass guitar'],
  ['drumKit', 'طقم طبول', 'drum kit'],
  ['strings', 'وتريات أوركسترالية', 'orchestral strings'],
  ['cello', 'تشيلّو', 'cello'],
  ['saxophone', 'ساكسفون', 'saxophone'],
  ['synth', 'سينثسيزر', 'synthesizer'],
]

export const defaultSong: SongState = {
  lyrics: '',
  chorus: '',
  chorusPlacement: 'end',
  promptLanguage: 'ar',
  genre: 'arabicPop',
  mood: 'romantic',
  dialect: 'msa',
  maqam: 'auto',
  rhythm: 'auto',
  tempo: 'moderate',
  bpm: '',
  vocal: 'maleSolo',
  delivery: 'expressive',
  structure: 'verseChorus',
  production: 'balanced',
  instruments: ['oud', 'piano'],
  exclusions: '',
  customDirections: '',
}

function description(group: string, value: string, language: 'ar' | 'en') {
  const option = songOptions[group]?.find(([id]) => id === value)
  return option ? option[language === 'en' ? 2 : 1] : value
}

function instrumentNames(ids: string[], language: 'ar' | 'en') {
  return ids.map(id => [...arabicInstruments, ...westernInstruments]
    .find(([value]) => value === id)?.[language === 'en' ? 2 : 1] ?? id)
}

function applyChorus(s: SongState) {
  const lyrics = s.lyrics.trim()
  const chorus = s.chorus.trim()
  if (!lyrics || !chorus || s.chorusPlacement === 'none') return lyrics
  if (s.chorusPlacement === 'end') return `${lyrics}\n\n[Chorus]\n${chorus}`
  return lyrics.split(/\n\s*\n/).map(verse => `${verse}\n\n[Chorus]\n${chorus}`).join('\n\n')
}

export function generateSong(s: SongState) {
  const lang = s.promptLanguage
  const instrumentalOnly = s.vocal === 'instrumental'
  const instruments = instrumentNames(s.instruments, lang)
  const styles = lang === 'ar'
    ? [
      `أغنية من نوع ${description('genre', s.genre, lang)}، بمزاج ${description('mood', s.mood, lang)}.`,
      instrumentalOnly ? '' : `الكلمات باللهجة ${description('dialect', s.dialect, lang)}.`,
      s.maqam !== 'auto' ? `المقام اللحني: ${description('maqam', s.maqam, lang)}.` : '',
      s.rhythm !== 'auto' ? `الإيقاع: ${description('rhythm', s.rhythm, lang)}.` : '',
      `السرعة: ${s.tempo === 'free' ? 'حرة' : description('tempo', s.tempo, lang)}${s.bpm.trim() ? `، قرابة ${s.bpm.trim()} نبضة في الدقيقة` : ''}.`,
      `الصوت: ${description('vocal', s.vocal, lang)}؛ ${description('delivery', s.delivery, lang)}.`,
      `البنية: ${description('structure', s.structure, lang)}.`,
      `الآلات: ${instruments.length ? instruments.join('، ') : 'اختر توزيعًا مناسبًا دون فرض آلة محددة'}.`,
      `الإنتاج: ${description('production', s.production, lang)}.`,
      s.customDirections.trim() ? `توجيهات إضافية: ${s.customDirections.trim()}` : '',
    ].filter(Boolean).join('\n')
    : [
      `${description('genre', s.genre, lang)} song with a ${description('mood', s.mood, lang)} mood.`,
      instrumentalOnly ? '' : `Lyrics in ${description('dialect', s.dialect, lang)}.`,
      s.maqam !== 'auto' ? `Melodic mode: ${description('maqam', s.maqam, lang)}.` : '',
      s.rhythm !== 'auto' ? `Rhythm: ${description('rhythm', s.rhythm, lang)}.` : '',
      `Tempo: ${s.tempo === 'free' ? 'free' : description('tempo', s.tempo, lang)}${s.bpm.trim() ? `, around ${s.bpm.trim()} BPM` : ''}.`,
      `Vocals: ${description('vocal', s.vocal, lang)}, ${description('delivery', s.delivery, lang)}.`,
      `Structure: ${description('structure', s.structure, lang)}.`,
      `Instruments: ${instruments.length ? instruments.join(', ') : 'choose a fitting arrangement without forcing a specific instrument'}.`,
      `Production: ${description('production', s.production, lang)}.`,
      s.customDirections.trim() ? `Additional direction: ${s.customDirections.trim()}` : '',
    ].filter(Boolean).join('\n')

  const lyrics = applyChorus(s)
  return {
    styles,
    exclusions: s.exclusions.trim() || (lang === 'ar' ? 'لا توجد موانع محددة.' : 'No specific exclusions.'),
    lyrics: instrumentalOnly ? '[Instrumental]' : lyrics || (lang === 'ar' ? 'أدخل كلمات الأغنية أولًا.' : 'Enter the song lyrics first.'),
  }
}
