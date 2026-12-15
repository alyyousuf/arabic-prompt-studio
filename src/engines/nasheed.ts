export type NasheedState = {
  contentType: 'nasheed' | 'prayer' | 'song'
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
  sectionCue: 'light' | 'off'
  barCounts: 'off' | '4' | '8'
  endTag: 'end' | 'fadeOut' | 'bigFinish' | 'none'
  styleDensity: 'compact' | 'detailed'
  excludeMode: 'focused' | 'broad'
  maxMode: 'auto' | 'on' | 'off'
  lockLyrics: boolean
  groupTags: boolean
  useVoice: boolean
  clearDiction: boolean
  naturalBreaths: boolean
  humming: boolean
  naturalRoom: boolean
  vocalTechnique: 'auto' | 'natural' | 'projected' | 'chest' | 'declamatory' | 'soft' | 'whisper'
  articulation: 'auto' | 'clear' | 'accented' | 'connected' | 'short'
  vocalRegister: 'comfortable' | 'low' | 'middle' | 'high'
  elegyTone: 'auto' | 'dignified' | 'tearful' | 'yearning' | 'consoling' | 'grave'
  silencePauses: 'auto' | 'none' | 'brief' | 'long'
  ensembleSize: 'auto' | 'small' | 'medium' | 'large'
  responsePower: 'auto' | 'gentle' | 'firm' | 'rousing'
  vocalEntrance: 'auto' | 'direct' | 'gentle' | 'ah'
  vocalEnding: 'auto' | 'decisive' | 'hold' | 'group' | 'softGroup' | 'fade' | 'mournfulHold'
  breathLevel: 'natural' | 'audible'
  hummingPlacement: 'between' | 'background'
  hummingLength: 'short' | 'extended'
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
  sectionCue: 'light',
  barCounts: 'off',
  endTag: 'end',
  styleDensity: 'compact',
  excludeMode: 'focused',
  maxMode: 'auto',
  lockLyrics: true,
  groupTags: true,
  useVoice: false,
  clearDiction: true,
  naturalBreaths: true,
  humming: false,
  naturalRoom: false,
  vocalTechnique: 'auto',
  articulation: 'auto',
  vocalRegister: 'comfortable',
  elegyTone: 'auto',
  silencePauses: 'auto',
  ensembleSize: 'auto',
  responsePower: 'auto',
  vocalEntrance: 'auto',
  vocalEnding: 'auto',
  breathLevel: 'natural',
  hummingPlacement: 'between',
  hummingLength: 'short',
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
  const english = s.promptLanguage === 'en'
  const humanBase = english
    ? 'Natural human vocals only; no music, instruments, drums, mouth percussion, or instrumental vocal imitation.'
    : 'أصوات بشرية طبيعية فقط؛ لا موسيقى ولا آلات ولا طبول ولا إيقاع فموي ولا تقليد صوتي للآلات.'
  const styleParts = [
    english
      ? (s.contentType === 'prayer' ? 'Arabic prayer and supplication style' : `Arabic vocal ${map.performanceStyle[s.performanceStyle] ?? s.performanceStyle}`)
      : (s.contentType === 'prayer' ? `دعاء وابتهال بأسلوب ${map.prayer[s.prayerProfile] ?? s.prayerProfile}` : `إنشاد عربي بأسلوب ${map.performanceStyle[s.performanceStyle] ?? s.performanceStyle}`),
    english ? 'Natural human voice, clear Arabic diction' : (map.vocalType[s.vocalType] ?? s.vocalType),
    english ? '' : (map.arrangement[s.arrangement] ?? s.arrangement),
    english ? '' : (map.tempo[s.tempo] ?? s.tempo),
    english ? '' : (map.texture[s.voiceTexture] ?? s.voiceTexture),
  ]
  if (s.contentType === 'prayer') {
    styleParts.push(
      english ? 'Middle-aged mature voice, clear middle register' : 'عمر الصوت: متوسط العمر',
      english ? 'Natural expression follows the meaning of the supplication' : 'طبقة صوتية متوسطة واضحة',
      english ? 'Dry close recording, subtle reverb, reverent restrained delivery' : 'تعبير طبيعي يتبع معنى الدعاء',
    )
  } else {
    if (s.vocalEnergy !== 'auto') styleParts.push(english ? `Vocal energy ${s.vocalEnergy}/5` : `قوة الأداء ${s.vocalEnergy} من 5`)
    if (s.energyCurve !== 'auto') styleParts.push(english ? `Progression: ${s.energyCurve}` : `تدرّج الأداء: ${s.energyCurve}`)
    if (s.naturalBreaths) styleParts.push(english ? 'Natural human breaths between phrases' : 'تنفس بشري طبيعي بين العبارات')
    if (s.clearDiction) styleParts.push(english ? 'Clear precise Arabic diction' : 'وضوح الكلمات والحروف')
    if (s.humming) styleParts.push(english ? `Natural human humming, ${s.hummingLength} and ${s.hummingPlacement}` : `آهات بشرية طبيعية ${s.hummingLength === 'extended' ? 'ممتدة' : 'قصيرة'} ${s.hummingPlacement === 'background' ? 'خلفية' : 'بين العبارات'}`)
    if (s.naturalRoom) styleParts.push(english ? 'Subtle natural room reverb' : 'صدى غرفة طبيعي خفيف')
    if (s.vocalTechnique !== 'auto') styleParts.push(english ? `Vocal technique: ${s.vocalTechnique}` : `طريقة الإخراج: ${s.vocalTechnique}`)
    if (s.articulation !== 'auto') styleParts.push(english ? `Articulation: ${s.articulation}` : `تشكيل العبارات: ${s.articulation}`)
    if (s.vocalRegister !== 'comfortable') styleParts.push(english ? `Vocal register: ${s.vocalRegister}` : `المجال الصوتي: ${s.vocalRegister}`)
    if (s.ensembleSize !== 'auto') styleParts.push(english ? `Human ensemble size: ${s.ensembleSize}` : `حجم المجموعة: ${s.ensembleSize}`)
    if (s.vocalEntrance !== 'auto') styleParts.push(english ? `Vocal entrance: ${s.vocalEntrance}` : `بداية النشيد: ${s.vocalEntrance}`)
    if (s.vocalEnding !== 'auto') styleParts.push(english ? `Vocal ending: ${s.vocalEnding}` : `خاتمة النشيد: ${s.vocalEnding}`)
  }
  if (s.customDirections.trim()) styleParts.push(s.customDirections.trim())

  const exclusions = [
    'music', 'instruments', 'drums', 'beats', 'mouth percussion', 'instrument impersonation', 'AI vocals',
  ]
  if (s.excludeMode === 'broad') exclusions.push('synthesized instruments', 'auto-tuned vocals', 'spoken-voice effects', 'distortion', 'clapping', 'footsteps')
  if (english) exclusions.push('chanting', 'background singing')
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
      const section = lines.slice(i, i + s.chunkSize).join('\n')
      const index = Math.floor(i / s.chunkSize) + 1
      let cue = ''
      if (s.contentType === 'nasheed' && s.sectionCue === 'light') cue = `[Verse ${index} - clear, projected]\n`
      if (s.barCounts !== 'off') cue += `[Verse ${index} ${s.barCounts}]\n`
      chunks.push(cue + section)
    }
  }
  if (s.endTag !== 'none' && chunks.length) {
    const tags: Record<string,string> = { end:'[End]', fadeOut:'[Fade Out]', bigFinish:'[Big Finish]' }
    chunks[chunks.length - 1] += `\n${tags[s.endTag] || ''}`
  }
  if (s.useVoice) styleParts.push(english ? 'Use the saved voice identity; preserve its natural gender and register.' : 'استخدم بصمة الصوت المحفوظة واحتفظ بخصائص الجنس والطبقة.')
  if (s.lockLyrics) styleParts.push(english ? 'Preserve the lyrics exactly; do not add or replace words.' : 'لا تغيّر الكلمات ولا تضف أسطرًا أو نصًا جديدًا.')
  if (s.groupTags && s.arrangement !== 'unison') lyrics = `[All]\n${lyrics}`
  if (s.maxMode === 'on') styleParts.push(english ? 'Max Mode recommended for performances longer than two minutes.' : 'Max Mode موصى به للأعمال الأطول من دقيقتين.')

  return {
    styles: `${humanBase}\n${styleParts.filter(Boolean).join('\n')}`,
    exclusions: exclusions.join(', '),
    lyrics: lyrics || 'أدخل كلمات النشيد أو الدعاء أولًا.',
    chunks,
  }
}
