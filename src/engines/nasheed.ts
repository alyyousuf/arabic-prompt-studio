export type NasheedState = {
  contentType: 'nasheed' | 'prayer'
  lyrics: string
  chorus: string
  chorusPlacement: 'end' | 'each' | 'alternating'
  promptLanguage: 'ar' | 'en'
  sunoModel: 'v6' | 'v6-mini' | 'v6-wild' | 'custom'
  vocalType: string
  performanceStyle: string
  vocalEnergy: string
  energyCurve: string
  arrangement: string
  tempo: string
  voiceTexture: string
  pronunciation: string
  chunkSize: number
  prayerProfile: string
  voiceAge: string
  prayerRegister: string
  meaningExpression: string
  recordingProfile: string
  prayerReverb: string
  endingReverb: string
  preventWords: boolean
  customDirections: string
  customExclusions: string
  softHumanIntro: boolean
  dynamicRise: boolean
  humanRepeat: boolean
  heldEnding: boolean
  softGroupEnding: boolean
}

export const defaultNasheed: NasheedState = {
  contentType: 'nasheed',
  lyrics: '',
  chorus: '',
  chorusPlacement: 'end',
  promptLanguage: 'ar',
  sunoModel: 'v6',
  vocalType: 'maleSolo',
  performanceStyle: 'school',
  vocalEnergy: 'auto',
  energyCurve: 'auto',
  arrangement: 'unison',
  tempo: 'free',
  voiceTexture: 'auto',
  pronunciation: 'formal',
  chunkSize: 4,
  prayerProfile: 'reference',
  voiceAge: 'middleAged',
  prayerRegister: 'middle',
  meaningExpression: 'natural',
  recordingProfile: 'referenceDry',
  prayerReverb: 'referenceMinimal',
  endingReverb: 'consistent',
  preventWords: false,
  customDirections: '',
  customExclusions: '',
  softHumanIntro: false,
  dynamicRise: false,
  humanRepeat: false,
  heldEnding: false,
  softGroupEnding: false,
}

const map = {
  vocalType: {
    maleSolo: 'رجل — صوت منفرد', maleDuet: 'رجلان — ثنائي متجانس', menChoir: 'رجال — مجموعة صوتية',
    femaleSolo: 'امرأة — صوت منفرد', femaleDuet: 'امرأتان — ثنائي متجانس', womenChoir: 'نساء — مجموعة صوتية',
    boySolo: 'ولد — صوت طفولي منفرد', boysChoir: 'أولاد — مجموعة صوتية',
    girlSolo: 'بنت — صوت طفولي منفرد', girlsChoir: 'بنات — مجموعة صوتية',
  } as Record<string, string>,
  performanceStyle: {
    spiritualSad: 'روحي حزين وخافت', elegy: 'رثاء حزين مؤثر', school: 'نشيد مدرسي واضح',
    reverent: 'خاشع وهادئ', joyful: 'فرِح ومشرق', motivational: 'حماسي ومحفّز',
    heroic: 'بطولي وجهوري وواثق', rally: 'هتافي جماعي متحمّس', hopeful: 'متفائل ومُلهم',
    warm: 'دافئ ووجداني', ceremonial: 'احتفالي رسمي',
  } as Record<string, string>,
  arrangement: { unison: 'أداء موحّد بصوت واحد', leaderResponse: 'قائد ثم ترد المجموعة', soloChorus: 'منفرد مع لازمة جماعية', gentleHarmony: 'تناغم بشري خفيف' } as Record<string, string>,
  tempo: { free: 'إلقاء حر بلا نبض أو إيقاع', slow: 'بطيئة ومتأنية', moderate: 'متوسطة في نطق الكلمات', lively: 'نشيطة ومناسبة للطلاب' } as Record<string, string>,
  texture: { auto: 'تلقائي بما يناسب الطابع', natural: 'طبيعي غير متكلّف', resonant: 'رنان وممتلئ', bright: 'مشرق وحاضر', grain: 'دافئ بخشونة بشرية خفيفة', airy: 'هوائي ورقيق', hushed: 'خافت وحميم', warm: 'دافئ وناعم', clear: 'واضح ومركّز' } as Record<string, string>,
  prayer: { reference: 'مطابق للستايل المُجرّب', natural: 'دعاء خاشع طبيعي', munajat: 'مناجاة هادئة عميقة', ibtihal: 'ابتهال وقور مؤثر', adhkar: 'أذكار واضحة متزنة' } as Record<string, string>,
}

export function generateNasheed(s: NasheedState) {
  const humanBase = 'أصوات بشرية طبيعية فقط؛ لا موسيقى ولا آلات ولا طبول ولا إيقاع فموي ولا تقليد صوتي للآلات.'
  const styleParts = [
    s.contentType === 'prayer' ? `دعاء وابتهال بأسلوب ${map.prayer[s.prayerProfile] ?? s.prayerProfile}` : `إنشاد عربي بأسلوب ${map.performanceStyle[s.performanceStyle] ?? s.performanceStyle}`,
    map.vocalType[s.vocalType] ?? s.vocalType,
    map.arrangement[s.arrangement] ?? s.arrangement,
    map.tempo[s.tempo] ?? s.tempo,
    map.texture[s.voiceTexture] ?? s.voiceTexture,
  ]
  if (s.contentType === 'prayer') {
    styleParts.push(`عمر الصوت: متوسط العمر`, `طبقة صوتية متوسطة واضحة`, `تعبير طبيعي يتبع معنى الدعاء`)
  } else {
    if (s.vocalEnergy !== 'auto') styleParts.push(`قوة الأداء ${s.vocalEnergy} من 5`)
    if (s.energyCurve !== 'auto') styleParts.push(`تدرّج الأداء: ${s.energyCurve}`)
  }
  if (s.customDirections.trim()) styleParts.push(s.customDirections.trim())

  const exclusions = [
    'music', 'instruments', 'drums', 'beats', 'mouth percussion', 'instrument impersonation', 'AI vocals',
  ]
  if (s.customExclusions.trim()) exclusions.push(s.customExclusions.trim())

  let lyrics = s.lyrics.trim()
  if (!lyrics) lyrics = ''
  if (s.contentType === 'prayer') {
    lyrics = lyrics.replace(/^\s*\[?(Verse|Chorus|Bridge)\b.*$/gim, '').trim()
  }
  if (s.chorus.trim() && s.contentType === 'nasheed') {
    const lines = lyrics.split('\n').filter(Boolean)
    if (s.chorusPlacement === 'end') lyrics = [...lines, s.chorus.trim()].join('\n')
    if (s.chorusPlacement === 'alternating') lyrics = lines.map((line, i) => i % 2 === 1 ? `${line}\n${s.chorus.trim()}` : line).join('\n')
  }
  if (s.preventWords) lyrics = `[All] ${lyrics}`

  const chunks: string[] = []
  if (lyrics) {
    const lines = lyrics.split('\n').filter(Boolean)
    for (let i = 0; i < lines.length; i += s.chunkSize) {
      chunks.push(lines.slice(i, i + s.chunkSize).join('\n'))
    }
  }

  return {
    styles: `${humanBase}\n${styleParts.filter(Boolean).join('\n')}`,
    exclusions: exclusions.join(', '),
    lyrics: lyrics || 'أدخل كلمات النشيد أو الدعاء أولًا.',
    chunks,
  }
}
