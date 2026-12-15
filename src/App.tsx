import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Archive, Copy, Download, Edit3, FileText, Github, Home, Image as ImageIcon,
  Moon, Music, Music2, Plus, Printer, RotateCcw, Save, Settings, Sun, Trash2, Upload,
} from 'lucide-react'
import { defaultNasheed, generateNasheed, NasheedState } from './engines/nasheed'
import {
  arabicInstruments, defaultSong, generateSong, songOptions, SongState, westernInstruments,
} from './engines/song'
import {
  defaultRestoration, generateRestoration, restorationGroups, restorationPresets,
  RestorationState,
} from './engines/restoration'

type Route = 'home' | 'nasheed' | 'song' | 'restoration' | 'saved' | 'settings' | 'about'
type Experience = 'enhanced' | 'original'
type SavedPrompt = {
  id: string
  title: string
  generator: 'nasheed' | 'song' | 'restoration'
  text: string
  payload: unknown
  createdAt: string
}

const routeFromHash = (): Route => {
  const hash = location.hash.replace('#/', '')
  return (['home','nasheed','song','restoration','saved','settings','about'].includes(hash) ? hash : 'home') as Route
}

const navItems: {route: Route; label: string; icon: typeof Home}[] = [
  { route: 'home', label: 'الرئيسية', icon: Home },
  { route: 'nasheed', label: 'مولد الإنشاد', icon: Music2 },
  { route: 'song', label: 'الأغاني', icon: Music },
  { route: 'restoration', label: 'ترميم الصور', icon: ImageIcon },
  { route: 'saved', label: 'المحفوظات', icon: Archive },
  { route: 'settings', label: 'الإعدادات', icon: Settings },
]

function Select({label, value, onChange, options, dir}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: [string,string][]
  dir?: 'ltr'
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={e => onChange(e.target.value)} dir={dir}>
        {options.map(([v,t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  )
}

function TextArea({label, value, onChange, placeholder, rows=5}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} />
    </label>
  )
}

async function copyText(text: string) {
  if (!text) throw new Error('لا يوجد نص للنسخ')
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    if (!ok) throw new Error('تعذّر النسخ')
  }
}

function OutputPanel({title, text, onSave, generator}: {
  title: string
  text: string
  onSave: (text: string) => void
  generator: 'nasheed' | 'song' | 'restoration'
}) {
  const [notice, setNotice] = useState('')
  const [titleInput, setTitleInput] = useState(title)
  const copy = async () => {
    try { await copyText(text); setNotice('تم النسخ') } catch (e) { setNotice((e as Error).message) }
  }
  const download = () => {
    if (!text) return
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${generator}-prompt.txt`
    a.click()
    URL.revokeObjectURL(url)
  }
  const save = () => onSave(titleInput.trim() || title)
  return (
    <aside className="output-panel">
      <div className="output-head">
        <div>
          <span className="eyebrow">المخرجات</span>
          <h2>{title}</h2>
        </div>
        <span className="count">{text.length.toLocaleString('ar-EG')} حرف</span>
      </div>
      <textarea className="prompt-output" value={text} readOnly aria-label="النص الناتج" />
      {notice && <p className="notice" role="status">{notice}</p>}
      <input className="save-title" value={titleInput} onChange={e => setTitleInput(e.target.value)} aria-label="عنوان الحفظ" />
      <div className="output-actions">
        <button className="primary" onClick={copy}><Copy size={17}/>نسخ</button>
        <button onClick={save}><Save size={17}/>حفظ</button>
        <button onClick={download}><Download size={17}/>تصدير</button>
        {generator === 'restoration' && <button onClick={() => window.print()}><Printer size={17}/>طباعة</button>}
      </div>
    </aside>
  )
}

function NasheedTool({experience, savePrompt}: {experience: Experience; savePrompt: (generator: SavedPrompt['generator'], title: string, text: string, payload: unknown) => void}) {
  const [s, setS] = useState<NasheedState>(() => {
    try { return JSON.parse(localStorage.getItem('nasheed-state') || 'null') || defaultNasheed } catch { return defaultNasheed }
  })
  const set = <K extends keyof NasheedState>(key: K, value: NasheedState[K]) => setS(old => ({...old,[key]:value}))
  useEffect(() => { localStorage.setItem('nasheed-state', JSON.stringify(s)) }, [s])
  const result = useMemo(() => generateNasheed(s), [s])
  const fullText = `الأسلوب Styles:\n${result.styles}\n\nالموانع Exclude Styles:\n${result.exclusions}\n\nالكلمات Lyrics:\n${result.lyrics}`

  const presets: [string,string,string][] = s.contentType === 'nasheed'
    ? [
      ['energetic','مدرسي حماسي قوي','صوت بارز · تصاعد'],
      ['heroic','بطولي جهوري','مجموعة · ذروة قوية'],
      ['spiritual','روحي بلا إيقاع','منفرد · تنفس مسموع'],
      ['elegy','رثاء حزين مؤثر','تهدّج · وقفات صمت'],
      ['boys','أولاد مدرسي نشيط','مجموعة · سريع'],
      ['girls','بنات مدرسي مشرق','مجموعة · موحّد'],
    ] : [
      ['reference','دعاء خاشع — القالب المُجرّب','مرجعي · قريب وجاف'],
      ['natural','دعاء خاشع طبيعي','يتبع المعنى'],
      ['munajat','مناجاة هادئة عميقة','حميمي · أبطأ'],
      ['ibtihal','ابتهال وقور مؤثر','بلا غناء لحني'],
      ['adhkar','أذكار واضحة متزنة','نطق دقيق'],
    ]
  const applyPreset = (id: string) => {
    if (id === 'heroic') setS({...s, performanceStyle:'heroic', vocalEnergy:'5', energyCurve:'finalPeak', arrangement:'menChoir' as any})
    else if (id === 'spiritual') setS({...s, performanceStyle:'spiritualSad', tempo:'free', voiceTexture:'hushed'})
    else if (id === 'elegy') setS({...s, performanceStyle:'elegy', vocalEnergy:'2', energyCurve:'soften'})
    else if (id === 'boys') setS({...s, vocalType:'boysChoir', performanceStyle:'school', tempo:'lively', arrangement:'leaderResponse'})
    else if (id === 'girls') setS({...s, vocalType:'girlsChoir', performanceStyle:'joyful', tempo:'moderate', arrangement:'unison'})
    else if (id === 'reference') setS({...s, prayerProfile:'reference', voiceAge:'middleAged', prayerRegister:'middle', recordingProfile:'referenceDry'})
    else if (id === 'natural') setS({...s, prayerProfile:'natural', meaningExpression:'natural', prayerReverb:'subtle'})
    else if (id === 'munajat') setS({...s, prayerProfile:'munajat', meaningExpression:'deep', prayerReverb:'gentleSpacious'})
    else setS({...s, prayerProfile:'reference', performanceStyle:'school', vocalEnergy:'auto'})
  }

  return (
    <main className={`tool-layout ${experience}`}>
      <section className="form-panel">
        <header className="tool-header">
          <div><span className="eyebrow">Suno Prompt Generator</span><h1>مولد الإنشاد والدعاء</h1></div>
          <button className="icon-button" title="إعادة الضبط" onClick={() => setS(defaultNasheed)}><RotateCcw size={18}/></button>
        </header>
        <div className="mode-box">
          <div><b>اختر نوع المشروع</b><small>تظهر إعدادات كل نوع فقط.</small></div>
          <Select label="" value={s.contentType} onChange={v => set('contentType', v as NasheedState['contentType'])} options={[['nasheed','إنشاد وقصائد'],['prayer','دعاء وابتهال']]}/>
        </div>
        <section>
          <h2>قوالب الأداء الجاهزة</h2>
          <div className="preset-grid">
            {presets.map(([id,title,desc]) =>
              <button className="preset-card" key={id} onClick={() => applyPreset(id)}><b>{title}</b><small>{desc}</small></button>
            )}
          </div>
        </section>
        <TextArea label="كلمات النشيد أو الدعاء" value={s.lyrics} onChange={v => set('lyrics',v)} placeholder="اكتب الكلمات هنا..." rows={7}/>
        {s.contentType === 'nasheed' && (
          <div className="grid-two">
            <TextArea label="نص اللازمة الاختيارية" value={s.chorus} onChange={v => set('chorus',v)} rows={3}/>
            <Select label="موضع اللازمة" value={s.chorusPlacement} onChange={v => set('chorusPlacement',v as NasheedState['chorusPlacement'])} options={[['end','بعد المقطع الأخير'],['each','بعد كل مقطع'],['alternating','بعد كل مقطعين وفي الختام']]}/>
          </div>
        )}
        <div className="grid-two">
          <Select label="لغة توجيهات الأسلوب والموانع" value={s.promptLanguage} onChange={v => set('promptLanguage',v as NasheedState['promptLanguage'])} options={[['ar','العربية'],['en','الإنجليزية']]}/>
          <Select label="النموذج في Suno" value={s.sunoModel} onChange={v => set('sunoModel',v as NasheedState['sunoModel'])} options={[['v6','v6 — Pro / Premier'],['v6-mini','v6-mini — كل الخطط'],['v6-wild','v6-wild — Pro / Premier'],['custom','Custom Model']]} dir="ltr"/>
          <Select label="الفئة والأداء البشري" value={s.vocalType} onChange={v => set('vocalType',v)} options={[
            ['maleSolo','رجل — صوت منفرد'],['maleDuet','رجلان — ثنائي متجانس'],['menChoir','رجال — مجموعة صوتية'],
            ['femaleSolo','امرأة — صوت منفرد'],['femaleDuet','امرأتان — ثنائي متجانس'],['womenChoir','نساء — مجموعة صوتية'],
            ['boySolo','ولد — صوت طفولي منفرد'],['boysChoir','أولاد — مجموعة صوتية'],
            ['girlSolo','بنت — صوت طفولي منفرد'],['girlsChoir','بنات — مجموعة صوتية'],
          ]}/>
          <Select label="ملمس الصوت" value={s.voiceTexture} onChange={v => set('voiceTexture',v)} options={[['auto','تلقائي'],['natural','طبيعي غير متكلّف'],['resonant','رنان وممتلئ'],['bright','مشرق وحاضر'],['grain','دافئ بخشونة خفيفة'],['airy','هوائي ورقيق'],['hushed','خافت وحميم'],['warm','دافئ وناعم'],['clear','واضح ومركّز']]}/>
        </div>
        {s.contentType === 'nasheed' ? (
          <div className="grid-two">
            <Select label="طابع الأداء" value={s.performanceStyle} onChange={v => set('performanceStyle',v)} options={[['spiritualSad','روحي حزين وخافت'],['elegy','رثاء حزين مؤثر'],['school','نشيد مدرسي واضح'],['reverent','خاشع وهادئ'],['joyful','فرِح ومشرق'],['motivational','حماسي ومحفّز'],['heroic','بطولي وجهوري وواثق'],['rally','هتافي جماعي متحمّس'],['hopeful','متفائل ومُلهم'],['warm','دافئ ووجداني'],['ceremonial','احتفالي رسمي']]}/>
            <Select label="قوة الأداء" value={s.vocalEnergy} onChange={v => set('vocalEnergy',v)} options={[['auto','تلقائي'],['1','1 — خافت'],['2','2 — لطيف'],['3','3 — واضح'],['4','4 — قوي'],['5','5 — شديد الحماس']]}/>
            <Select label="تدرّج الأداء" value={s.energyCurve} onChange={v => set('energyCurve',v)} options={[['auto','تلقائي'],['steady','ثابت'],['build','تصاعد تدريجي'],['contrast','تباين'],['finalPeak','ذروة ختامية'],['soften','يهدأ في النهاية']]}/>
            <Select label="طريقة التوزيع" value={s.arrangement} onChange={v => set('arrangement',v)} options={[['unison','أداء موحّد'],['leaderResponse','قائد وردّ المجموعة'],['soloChorus','منفرد مع لازمة جماعية'],['gentleHarmony','تناغم بشري خفيف']]}/>
            <Select label="سرعة الإنشاد" value={s.tempo} onChange={v => set('tempo',v)} options={[['free','إلقاء حر بلا إيقاع'],['slow','بطيئة'],['moderate','متوسطة'],['lively','نشيطة']]}/>
            <Select label="حجم المقطع" value={String(s.chunkSize)} onChange={v => set('chunkSize',Number(v))} options={[['2','سطران'],['4','4 أسطر'],['6','6 أسطر'],['8','8 أسطر']]}/>
          </div>
        ) : (
          <div className="grid-two">
            <Select label="نمط الدعاء" value={s.prayerProfile} onChange={v => set('prayerProfile',v)} options={[['reference','مطابق للستايل المُجرّب'],['natural','دعاء خاشع طبيعي'],['munajat','مناجاة هادئة'],['ibtihal','ابتهال وقور'],['adhkar','أذكار واضحة']]}/>
            <Select label="العمر الصوتي" value={s.voiceAge} onChange={v => set('voiceAge',v)} options={[['auto','تلقائي'],['youngAdult','شاب بالغ'],['middleAged','متوسط العمر'],['mature','ناضج']]}/>
            <Select label="طبقة الصوت" value={s.prayerRegister} onChange={v => set('prayerRegister',v)} options={[['comfortable','مريحة'],['low','منخفضة'],['middle','متوسطة واضحة'],['high','أعلى بإشراق طبيعي']]}/>
            <Select label="التعبير بحسب المعنى" value={s.meaningExpression} onChange={v => set('meaningExpression',v)} options={[['restrained','مقيّد وهادئ'],['natural','طبيعي'],['deep','عميق ومتضرع'],['dynamic','متدرّج']]}/>
            <Select label="طابع التسجيل" value={s.recordingProfile} onChange={v => set('recordingProfile',v)} options={[['referenceDry','قريب وجاف'],['intimateDry','قريب جدًا'],['subtleRoom','أجواء غرفة خفيفة'],['warmRoom','دافئ']]}/>
            <Select label="قوة الصدى" value={s.prayerReverb} onChange={v => set('prayerReverb',v)} options={[['veryDry','جاف جدًا'],['referenceMinimal','خفيف جدًا'],['subtle','خفيف طبيعي'],['gentleSpacious','متوسط وقور']]}/>
          </div>
        )}
        <details className="advanced"><summary>توجيهات وموانع إضافية</summary>
          <div className="grid-two">
            <TextArea label="توجيهات أداء إضافية" value={s.customDirections} onChange={v => set('customDirections',v)} rows={3}/>
            <TextArea label="موانع إضافية" value={s.customExclusions} onChange={v => set('customExclusions',v)} rows={3}/>
          </div>
        </details>
      </section>
      <OutputPanel title="ملف Suno جاهز" text={fullText} generator="nasheed" onSave={(title) => savePrompt('nasheed',title,fullText,s)} />
    </main>
  )
}

const songPresets: {id: string; title: string; description: string; state: Partial<SongState>}[] = [
  {
    id: 'tarab',
    title: 'طرب عربي',
    description: 'عود وقانون ومقام بياتي مع أداء طربي.',
    state: {genre:'tarab', mood:'nostalgic', maqam:'bayati', rhythm:'free', tempo:'free', delivery:'tarab', structure:'tarab', production:'classic', instruments:['oud','qanun','ney','arabicViolin']},
  },
  {
    id: 'khaleeji',
    title: 'أغنية خليجية',
    description: 'إيقاع مقسوم وآلات عربية بطابع معاصر.',
    state: {genre:'khaleeji', mood:'joyful', dialect:'gulf', rhythm:'maqsum', tempo:'upbeat', delivery:'expressive', instruments:['oud','darbuka','duff','piano']},
  },
  {
    id: 'fusion',
    title: 'مزيج عربي وغربي',
    description: 'عود وبيانو وغيتار مع توزيع حديث.',
    state: {genre:'fusion', mood:'energetic', maqam:'hijaz', rhythm:'fourFour', tempo:'moderate', production:'modern', instruments:['oud','piano','electricGuitar','strings','drumKit']},
  },
]

function toSelectOptions(items: [string,string,string][]): [string,string][] {
  return items.map(([id,label]) => [id,label])
}

function SongTool({experience, savePrompt}: {experience: Experience; savePrompt: (generator: SavedPrompt['generator'], title: string, text: string, payload: unknown) => void}) {
  const [s, setS] = useState<SongState>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('song-state') || 'null') as Partial<SongState> | null
      return stored ? {
        ...defaultSong,
        ...stored,
        instruments: Array.isArray(stored.instruments) ? stored.instruments : defaultSong.instruments,
      } : defaultSong
    } catch { return defaultSong }
  })
  const set = <K extends keyof SongState>(key: K, value: SongState[K]) => setS(old => ({...old,[key]:value}))
  useEffect(() => { localStorage.setItem('song-state', JSON.stringify(s)) }, [s])
  const result = useMemo(() => generateSong(s), [s])
  const fullText = `الأسلوب Styles:\n${result.styles}\n\nالموانع Exclude Styles:\n${result.exclusions}\n\nالكلمات Lyrics:\n${result.lyrics}`
  const instrumentGroup = (items: [string,string,string][], title: string) => (
    <fieldset className="check-group">
      <legend>{title}</legend>
      <div className="check-grid">
        {items.map(([id,label]) => (
          <label className="check" key={id}>
            <input
              type="checkbox"
              checked={s.instruments.includes(id)}
              onChange={() => setS(old => ({
                ...old,
                instruments: old.instruments.includes(id)
                  ? old.instruments.filter(item => item !== id)
                  : [...old.instruments,id],
              }))}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )

  return (
    <main className={`tool-layout ${experience}`}>
      <section className="form-panel">
        <header className="tool-header">
          <div><span className="eyebrow">Arabic Song Prompt Generator</span><h1>مولد الأغاني العربية</h1></div>
          <button className="icon-button" title="إعادة الضبط" onClick={() => setS(defaultSong)}><RotateCcw size={18}/></button>
        </header>
        <section>
          <h2>قوالب موسيقية جاهزة</h2>
          <div className="preset-grid">
            {songPresets.map(preset => (
              <button className="preset-card" key={preset.id} onClick={() => setS(old => ({...old,...preset.state}))}>
                <b>{preset.title}</b><small>{preset.description}</small>
              </button>
            ))}
          </div>
        </section>
        {s.vocal !== 'instrumental' && <>
          <TextArea label="كلمات الأغنية" value={s.lyrics} onChange={v=>set('lyrics',v)} placeholder="اكتب كلمات الأغنية، ويمكنك إضافة عناوين مثل [Verse] و[Chorus]..." rows={8}/>
          <div className="grid-two">
            <TextArea label="نص اللازمة الاختيارية" value={s.chorus} onChange={v=>set('chorus',v)} rows={3}/>
            <Select label="موضع اللازمة" value={s.chorusPlacement} onChange={v=>set('chorusPlacement',v as SongState['chorusPlacement'])} options={[
              ['end','في نهاية الكلمات'],['eachVerse','بعد كل مقطع شعري'],['none','لا تضفها تلقائيًا'],
            ]}/>
          </div>
        </>}
        <h2>الطابع الموسيقي والصوت</h2>
        <div className="grid-two">
          <Select label="لغة توجيهات الأسلوب" value={s.promptLanguage} onChange={v=>set('promptLanguage',v as SongState['promptLanguage'])} options={[['ar','العربية'],['en','الإنجليزية']]}/>
          <Select label="النوع الموسيقي" value={s.genre} onChange={v=>set('genre',v)} options={toSelectOptions(songOptions.genre)}/>
          <Select label="المزاج" value={s.mood} onChange={v=>set('mood',v)} options={toSelectOptions(songOptions.mood)}/>
          <Select label="اللهجة الغنائية" value={s.dialect} onChange={v=>set('dialect',v)} options={toSelectOptions(songOptions.dialect)}/>
          <Select label="المقام (اختياري)" value={s.maqam} onChange={v=>set('maqam',v)} options={toSelectOptions(songOptions.maqam)}/>
          <Select label="الإيقاع / الإيقاع العربي (اختياري)" value={s.rhythm} onChange={v=>set('rhythm',v)} options={toSelectOptions(songOptions.rhythm)}/>
          <Select label="السرعة" value={s.tempo} onChange={v=>set('tempo',v)} options={toSelectOptions(songOptions.tempo)}/>
          <label className="field"><span>سرعة تقريبية BPM (اختياري)</span><input type="number" min="40" max="220" value={s.bpm} onChange={e=>set('bpm',e.target.value)} placeholder="مثال: 96"/></label>
          <Select label="نوع الصوت" value={s.vocal} onChange={v=>set('vocal',v)} options={toSelectOptions(songOptions.vocal)}/>
          <Select label="أسلوب الأداء" value={s.delivery} onChange={v=>set('delivery',v)} options={toSelectOptions(songOptions.delivery)}/>
          <Select label="بنية الأغنية" value={s.structure} onChange={v=>set('structure',v)} options={toSelectOptions(songOptions.structure)}/>
          <Select label="طابع الإنتاج" value={s.production} onChange={v=>set('production',v)} options={toSelectOptions(songOptions.production)}/>
        </div>
        <h2>اختيار الآلات</h2>
        <p className="muted">يمكن الجمع بين الآلات العربية والغربية أو إلغاء تحديدها جميعًا.</p>
        {instrumentGroup(arabicInstruments,'آلات عربية')}
        {instrumentGroup(westernInstruments,'آلات غربية')}
        <details className="advanced"><summary>توجيهات وموانع إضافية</summary>
          <div className="grid-two">
            <TextArea label="توجيهات إضافية" value={s.customDirections} onChange={v=>set('customDirections',v)} rows={3}/>
            <TextArea label="أصوات أو عناصر يجب تجنبها" value={s.exclusions} onChange={v=>set('exclusions',v)} rows={3}/>
          </div>
        </details>
      </section>
      <OutputPanel title="برومبت الأغنية" text={fullText} generator="song" onSave={title=>savePrompt('song',title,fullText,s)}/>
    </main>
  )
}

function RestorationTool({experience, savePrompt}: {experience: Experience; savePrompt: (generator: SavedPrompt['generator'], title: string, text: string, payload: unknown) => void}) {
  const [s, setS] = useState<RestorationState>(() => {
    try { return JSON.parse(localStorage.getItem('restoration-state') || 'null') || defaultRestoration() } catch { return defaultRestoration() }
  })
  useEffect(() => { localStorage.setItem('restoration-state', JSON.stringify(s)) }, [s])
  const set = <K extends keyof RestorationState>(key: K, value: RestorationState[K]) => setS(old => ({...old,[key]:value}))
  const toggle = (group: string, id: string) => setS(old => {
    const current = old.selected[group] || []
    const next = current.includes(id) ? current.filter(v => v !== id) : [...current,id]
    return {...old, selected:{...old.selected,[group]:next}}
  })
  const applyPreset = (preset: typeof restorationPresets[number]) => setS(old => ({
    ...old,
    ...preset.state,
    selected: {
      ...old.selected,
      ...((preset.state as unknown as {selected?: Record<string,string[]>}).selected || {}),
    },
  }))
  const text = useMemo(() => generateRestoration(s), [s])

  const checkGroup = (group: string, title: string) => (
    <fieldset className="check-group">
      <legend>{title}</legend>
      <div className="check-grid">
        {restorationGroups[group].map(([id,label]) =>
          <label className="check" key={id}>
            <input type="checkbox" checked={(s.selected[group] || []).includes(id)} onChange={() => toggle(group,id)} />
            <span>{label}</span>
          </label>
        )}
      </div>
    </fieldset>
  )

  return (
    <main className={`tool-layout ${experience}`}>
      <section className="form-panel">
        <header className="tool-header">
          <div><span className="eyebrow">Professional Restoration</span><h1>مولد برومبت ترميم الصور</h1></div>
          <button className="icon-button" title="إعادة الضبط" onClick={() => setS(defaultRestoration())}><RotateCcw size={18}/></button>
        </header>
        <section>
          <h2>قوالب جاهزة ذكية</h2>
          <p className="muted">اختر قالبًا مناسبًا، ثم عدّل أي خيار يدويًا قبل التوليد.</p>
          <div className="preset-grid">
            {restorationPresets.map(p => (
              <button className="preset-card" key={p.id} onClick={() => applyPreset(p)}>
                <b>{p.icon} {p.title}</b><small>{p.desc}</small>
              </button>
            ))}
          </div>
        </section>
        <h2>بيانات الصورة</h2>
        <div className="grid-two">
          <Select label="نوع الصورة" value={s.photoType} onChange={v=>set('photoType',v)} options={[
            ['صورة شخصية','صورة شخصية'],['صورة طفل','صورة طفل'],['صورة عائلية','صورة عائلية'],['صورة جماعية','صورة جماعية'],
            ['صورة قديمة جدًا','صورة قديمة جدًا'],['صورة أبيض وأسود','صورة أبيض وأسود'],['صورة من فيديو أو شاشة','صورة من فيديو أو شاشة'],
            ['صورة ممسوحة ضوئيًا','صورة ممسوحة ضوئيًا'],['صورة وثائقية أو أرشيفية','صورة وثائقية أو أرشيفية'],['صورة هاتف قديمة','صورة هاتف قديمة'],
          ]}/>
          <Select label="عدد الأشخاص" value={s.peopleCount} onChange={v=>set('peopleCount',v)} options={[['شخص واحد','شخص واحد'],['شخصان','شخصان'],['عدة أشخاص','عدة أشخاص'],['غير محدد','غير محدد']]}/>
          <Select label="منطقة التركيز" value={s.focusArea} onChange={v=>set('focusArea',v)} options={[['الوجه والملامح','الوجه والملامح'],['الوجه والصدر','الوجه والصدر'],['الجسم كاملًا','الجسم كاملًا'],['المشهد كاملًا','المشهد كاملًا'],['الخلفية والعناصر المحيطة','الخلفية والعناصر المحيطة']]}/>
          <Select label="مستوى الترميم" value={s.restorationLevel} onChange={v=>set('restorationLevel',v)} options={[['متوازن','متوازن'],['خفيف','خفيف'],['قوي','قوي'],['عميق جدًا','عميق جدًا'],['أرشيفي احترافي','أرشيفي احترافي']]}/>
        </div>
        <TextArea label="وصف إضافي اختياري" value={s.customNotes} onChange={v=>set('customNotes',v)} rows={3}/>

        <h2>نوع الضرر والتشوهات</h2>
        {checkGroup('damageQuality','أضرار الجودة والوضوح')}
        {checkGroup('damagePhysical','أضرار قديمة ومادية')}
        {checkGroup('damageText','كتابات وعناصر مشوهة')}
        {checkGroup('damageLight','مشكلات الإضاءة والألوان')}
        <label className="range-field"><span>شدة الضرر العامة: {['خفيفة','متوسطة','متوسطة','شديدة','شديدة جدًا'][s.damageSeverity-1]}</span><input type="range" min="1" max="5" value={s.damageSeverity} onChange={e=>set('damageSeverity',Number(e.target.value))}/></label>

        <h2>المعالجات المطلوبة</h2>
        {checkGroup('repairClean','تنظيف وإزالة عيوب')}
        {checkGroup('repairRebuild','إعادة بناء وتحسين تفاصيل')}
        {checkGroup('repairEnhance','تحسين فني وإخراجي')}
        {checkGroup('repairOutput','إخراج نهائي')}

        <h2>تفاصيل الوجه والملامح</h2>
        {checkGroup('faceDetails','تفاصيل الوجه')}
        {checkGroup('faceNatural','الطبيعية والواقعية')}

        <h2>الألوان والتلوين الواقعي</h2>
        <div className="grid-two">
          <Select label="حالة الألوان" value={s.colorMode} onChange={v=>set('colorMode',v)} options={[
            ['الصورة ملونة وتحتاج تصحيحًا طبيعيًا','الصورة ملونة وتحتاج تصحيحًا طبيعيًا'],
            ['الصورة باهتة وتحتاج إحياء الألوان','الصورة باهتة وتحتاج إحياء الألوان'],
            ['الصورة أبيض وأسود وتحتاج تلوينًا واقعيًا كاملًا','الصورة أبيض وأسود وتحتاج تلوينًا واقعيًا كاملًا'],
            ['الصورة قديمة وتحتاج ألوانًا تاريخية واقعية','الصورة قديمة وتحتاج ألوانًا تاريخية واقعية'],
            ['لا أريد تلوينًا، فقط تنظيف ووضوح','لا أريد تلوينًا، فقط تنظيف ووضوح'],
          ]}/>
          <Select label="نمط الألوان" value={s.colorStyle} onChange={v=>set('colorStyle',v)} options={[['ألوان طبيعية واقعية','ألوان طبيعية واقعية'],['ألوان محايدة ومتوازنة','ألوان محايدة ومتوازنة'],['ألوان دافئة طبيعية','ألوان دافئة طبيعية'],['ألوان هادئة غير مشبعة','ألوان هادئة غير مشبعة']]}/>
        </div>
        {checkGroup('colorOptions','تحسينات الألوان')}
        {checkGroup('colorGuards','ضوابط التلوين')}

        <h2>الحفاظ الإجباري والمنع</h2>
        {checkGroup('preserve','يجب الحفاظ على')}
        {checkGroup('avoid','تجنّب تمامًا')}
        <label className="check priority"><input type="checkbox" checked={s.priorityIdentity} onChange={e=>set('priorityIdentity',e.target.checked)} /><span>إضافة جملة الأولوية القصوى للحفاظ على الهوية والملامح الأصلية</span></label>

        <h2>إعدادات الإخراج</h2>
        <div className="grid-two">
          <Select label="طول البرومبت" value={s.promptLength} onChange={v=>set('promptLength',v as RestorationState['promptLength'])} options={[['balanced','متوازن احترافي'],['short','مختصر قوي'],['long','مطول شامل'],['ultra','فائق التفصيل']]}/>
          <Select label="لغة البرومبت" value={s.promptLang} onChange={v=>set('promptLang',v as RestorationState['promptLang'])} options={[['ar','عربي'],['en','إنجليزي'],['both','عربي + إنجليزي']]}/>
          <Select label="أسلوب الصياغة" value={s.toneMode} onChange={v=>set('toneMode',v as RestorationState['toneMode'])} options={[['professional','احترافي مباشر'],['strict','صارم ودقيق'],['natural','طبيعي وهادئ'],['studio','فوتوغرافي استوديو']]}/>
          <Select label="المظهر النهائي" value={s.finalLook} onChange={v=>set('finalLook',v)} options={[['صورة فوتوغرافية حديثة وواضحة','صورة فوتوغرافية حديثة وواضحة'],['ترميم أرشيفي طبيعي يحافظ على زمن الصورة','ترميم أرشيفي طبيعي يحافظ على زمن الصورة'],['صورة بورتريه نظيفة وواقعية','صورة بورتريه نظيفة وواقعية'],['صورة ناعمة الإضاءة وحادة الملامح طبيعيًا','صورة ناعمة الإضاءة وحادة الملامح طبيعيًا']]}/>
        </div>
      </section>
      <OutputPanel title="البرومبت النهائي" text={text} generator="restoration" onSave={(title)=>savePrompt('restoration',title,text,s)} />
    </main>
  )
}

function SavedPage({items,setItems}: {items: SavedPrompt[]; setItems:(items:SavedPrompt[])=>void}) {
  const [filter,setFilter] = useState<'all'|'nasheed'|'song'|'restoration'>('all')
  const fileRef = useRef<HTMLInputElement>(null)
  const shown = items.filter(i => filter==='all' || i.generator===filter)
  const copy = async (text:string) => { try { await copyText(text) } catch {} }
  const remove = (id:string) => setItems(items.filter(i=>i.id!==id))
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(items,null,2)],{type:'application/json'})
    const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='prompt-backup.json'; a.click(); URL.revokeObjectURL(url)
  }
  const importJson = async (file:File) => {
    try {
      const parsed = JSON.parse(await file.text())
      if (!Array.isArray(parsed)) throw new Error()
      const valid = parsed.filter((i): i is SavedPrompt => i && typeof i.id==='string' && typeof i.title==='string' && typeof i.text==='string' && ['nasheed','song','restoration'].includes(i.generator))
      setItems([...items,...valid])
    } catch { alert('ملف النسخة الاحتياطية غير صالح') }
  }
  return (
    <main className="page">
      <header className="page-header"><div><span className="eyebrow">المحفوظات</span><h1>البرومبتات المحفوظة</h1></div><p>يُحفظ في المتصفح فقط ولا يُزامن بين الأجهزة.</p></header>
      <div className="toolbar">
        <Select label="تصفية" value={filter} onChange={v=>setFilter(v as typeof filter)} options={[['all','الكل'],['nasheed','الإنشاد'],['song','الأغاني'],['restoration','ترميم الصور']]}/>
        <div className="toolbar-actions">
          <button onClick={exportJson} disabled={!items.length}><Download size={17}/>تصدير JSON</button>
          <button onClick={()=>fileRef.current?.click()}><Upload size={17}/>استيراد JSON</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={e=>e.target.files?.[0] && importJson(e.target.files[0])}/>
        </div>
      </div>
      {!shown.length ? <div className="empty"><Archive/><h2>لا توجد محفوفظات بعد</h2><p>احفظ برومبتًا من أي مولّد ليظهر هنا.</p></div> :
        <div className="saved-grid">
          {shown.map(item => (
            <article className="saved-card" key={item.id}>
              <div className="saved-meta"><span>{item.generator==='nasheed'?'الإنشاد':item.generator==='song'?'الأغاني':'ترميم الصور'}</span><time>{new Date(item.createdAt).toLocaleDateString('ar-EG')}</time></div>
              <h2>{item.title}</h2>
              <p>{item.text.slice(0,180)}...</p>
              <div className="saved-actions">
                <button onClick={()=>copy(item.text)}><Copy size={16}/>نسخ</button>
                <button onClick={()=>remove(item.id)} className="danger"><Trash2 size={16}/>حذف</button>
              </div>
            </article>
          ))}
        </div>
      }
    </main>
  )
}

export default function App() {
  const [route,setRoute] = useState<Route>(routeFromHash)
  const [experience,setExperience] = useState<Experience>(()=>localStorage.getItem('experience') as Experience || 'enhanced')
  const [theme,setTheme] = useState<'light'|'dark'>(()=>localStorage.getItem('theme') as 'light'|'dark' || 'light')
  const [saved,setSaved] = useState<SavedPrompt[]>(()=>{ try{return JSON.parse(localStorage.getItem('saved-prompts')||'[]')}catch{return[]} })

  useEffect(() => {
    const onHash=()=>setRoute(routeFromHash())
    addEventListener('hashchange',onHash)
    return ()=>removeEventListener('hashchange',onHash)
  },[])
  useEffect(() => { document.documentElement.dataset.theme=theme; localStorage.setItem('theme',theme) },[theme])
  useEffect(() => { localStorage.setItem('experience',experience) },[experience])
  useEffect(() => { localStorage.setItem('saved-prompts',JSON.stringify(saved.slice(-200))) },[saved])

  const navigate=(r:Route)=>{ location.hash=`/${r}`; setRoute(r); window.scrollTo({top:0,behavior:'smooth'}) }
  const savePrompt=(generator:SavedPrompt['generator'],title:string,text:string,payload:unknown)=>{
    setSaved(old=>[{id:crypto.randomUUID?.()||String(Date.now()),title,generator,text,payload,createdAt:new Date().toISOString()},...old].slice(0,200))
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={()=>navigate('home')} aria-label="الرئيسية">
          <span className="brand-mark"><FileText size={21}/></span><span>استوديو البرومبتات</span>
        </button>
        <nav aria-label="التنقل الرئيسي">
          {navItems.map(({route:r,label,icon:Icon}) =>
            <button key={r} className={route===r?'active':''} onClick={()=>navigate(r)}><Icon size={19}/><span>{label}</span></button>
          )}
          <button onClick={()=>navigate('about')} className={route==='about'?'active':''}><Github size={19}/><span>المصادر</span></button>
        </nav>
        <button className="theme-button" onClick={()=>setTheme(theme==='light'?'dark':'light')}>
          {theme==='light'?<Moon size={18}/>:<Sun size={18}/>}<span>{theme==='light'?'المظهر الداكن':'المظهر الفاتح'}</span>
        </button>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="experience-switch" role="group" aria-label="وضع العرض">
            <button className={experience==='enhanced'?'active':''} onClick={()=>setExperience('enhanced')}>محسّن</button>
            <button className={experience==='original'?'active':''} onClick={()=>setExperience('original')}>أصلي</button>
          </div>
          <button className="mobile-theme" onClick={()=>setTheme(theme==='light'?'dark':'light')} aria-label="تبديل المظهر">{theme==='light'?<Moon size={18}/>:<Sun size={18}/>}</button>
        </header>
        {route==='home' && (
          <main className="home page">
            <header className="hero">
              <span className="eyebrow">منصة إنتاج موحدة</span>
              <h1>أداة واحدة، برومبتات احترافية</h1>
              <p>جهّز أوامر الإنشاد والدعاء وترميم الصور العربية دون إرسال بياناتك إلى خادم.</p>
            </header>
            <div className="tool-cards">
              <article className="tool-card nasheed-card">
                <div className="card-icon"><Music2/></div>
                <span>المولد الأول</span><h2>مولد الإنشاد والدعاء</h2>
                <p>إنشاد وقصائد ودعاء بقوالب صوتية بشرية وحقول إعداد Suno v6.</p>
                <button onClick={()=>navigate('nasheed')}>فتح المولد <Plus size={17}/></button>
              </article>
              <article className="tool-card song-card">
                <div className="card-icon"><Music/></div>
                <span>المولد الثاني</span><h2>مولد الأغاني العربية</h2>
                <p>أنشئ برومبتات لأغانٍ عربية تمزج المقامات والإيقاعات والآلات العربية والغربية.</p>
                <button onClick={()=>navigate('song')}>فتح المولد <Plus size={17}/></button>
              </article>
              <article className="tool-card restoration-card">
                <div className="card-icon"><ImageIcon/></div>
                <span>المولد الثالث</span><h2>مولد ترميم الصور الاحترافي</h2>
                <p>ثمانية قوالب ذكية وخيارات تفصيلية للحفاظ على الهوية وجودة الإخراج.</p>
                <button onClick={()=>navigate('restoration')}>فتح المولد <Plus size={17}/></button>
              </article>
            </div>
          </main>
        )}
        {route==='nasheed' && <NasheedTool experience={experience} savePrompt={savePrompt}/>}
        {route==='song' && <SongTool experience={experience} savePrompt={savePrompt}/>}
        {route==='restoration' && <RestorationTool experience={experience} savePrompt={savePrompt}/>}
        {route==='saved' && <SavedPage items={saved} setItems={setSaved}/>}
        {route==='settings' && (
          <main className="page">
            <header className="page-header"><div><span className="eyebrow">الإعدادات</span><h1>تفضيلات التطبيق</h1></div></header>
            <section className="settings-card">
              <h2>المظهر</h2>
              <button onClick={()=>setTheme(theme==='light'?'dark':'light')}>{theme==='light'?<Moon size={18}/>:<Sun size={18}/>} تبديل إلى المظهر {theme==='light'?'الداكن':'الفاتح'}</button>
              <h2>واجهة الأدوات</h2>
              <Select label="طريقة العرض" value={experience} onChange={v=>setExperience(v as Experience)} options={[['enhanced','الوضع المحسّن'],['original','الوضع الأصلي']]}/>
              <p className="muted">يتحكم الوضعان في طريقة العرض فقط؛ محركات التوليد والحفظ تبقى واحدة.</p>
            </section>
          </main>
        )}
        {route==='about' && (
          <main className="page">
            <header className="page-header"><div><span className="eyebrow">المصادر والإسناد</span><h1>المصادر</h1></div></header>
            <div className="source-grid">
              <article><h2>Nasheed / Suno Prompt Generator</h2><p><a href="https://github.com/ensanbinadam/nasheed-suno-generator" target="_blank" rel="noreferrer">المستودع الأصلي</a></p><p><a href="https://ensanbinadam.github.io/nasheed-suno-generator/" target="_blank" rel="noreferrer">التطبيق الأصلي</a></p><p>تم فحص ملف `index.html` العام وخياراته الوظيفية. لا يوجد ملف ترخيص ظاهر في المستودع، لذا يجب مراجعة حقوق الاستخدام قبل إعادة نشر البرمجيات المقتبسة.</p></article>
              <article><h2>Photo Restoration Prompt Generator Pro</h2><p><a href="https://github.com/ithraok/photo_restoration_prompt_generator_pro" target="_blank" rel="noreferrer">المستودع الأصلي</a></p><p><a href="https://ithraok.github.io/photo_restoration_prompt_generator_pro/" target="_blank" rel="noreferrer">التطبيق الأصلي</a></p><p>تم فحص ملف `index.html` العام والقوالب والخيارات. لا يوجد ملف ترخيص ظاهر، ويجب التحقق من شروط إعادة الاستخدام.</p></article>
              <article><h2>Suno Prompt Engineering Guide</h2><p><a href="https://github.com/suno-ai-farm/suno-prompt-engineering-guide" target="_blank" rel="noreferrer">الدليل الأصلي — MIT</a></p><p>استُخدمت مبادئ عامة في تنظيم البرومبت، مع تكييف الخيارات للأغاني العربية. لم يُنسخ كود أو محتوى الدليل حرفيًا.</p></article>
            </div>
            <p className="disclaimer">هذه المنصة تُنشئ أوامر ونصوصًا فقط. لا تتصل بحساب Suno ولا تؤدي ترميم صور فعليًا ولا توجد مفاتيح API أو قاعدة بيانات في التطبيق.</p>
          </main>
        )}
      </div>
    </div>
  )
}
