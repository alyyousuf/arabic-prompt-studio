import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Archive, Copy, Download, Edit3, FileText, Github, Home, Image as ImageIcon,
  Moon, Music2, Plus, Printer, RotateCcw, Save, Settings, Sun, Trash2, Upload, Mic2,
} from 'lucide-react'
import { defaultNasheed, generateNasheed, NasheedState } from './engines/nasheed'
import {
  defaultRestoration, generateRestoration, restorationGroups, restorationPresets,
  RestorationState,
} from './engines/restoration'

type Route = 'home' | 'nasheed' | 'songs' | 'restoration' | 'saved' | 'settings' | 'about'
type Experience = 'enhanced' | 'original'
type SavedPrompt = {
  id: string
  title: string
  generator: 'nasheed' | 'songs' | 'restoration'
  text: string
  payload: unknown
  createdAt: string
}

const routeFromHash = (): Route => {
  const hash = location.hash.replace('#/', '')
  return (['home','nasheed','songs','restoration','saved','settings','about'].includes(hash) ? hash : 'home') as Route
}

const navItems: {route: Route; label: string; icon: typeof Home}[] = [
  { route: 'home', label: 'الرئيسية', icon: Home },
  { route: 'nasheed', label: 'مولد الإنشاد', icon: Music2 },
  { route: 'songs', label: 'برومبت الأغاني', icon: Mic2 },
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
  generator: 'nasheed' | 'songs' | 'restoration'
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
  type NasheedTab = 'lyrics' | 'voice' | 'structure' | 'extras' | 'presets'
  const [tab,setTab] = useState<NasheedTab>('lyrics')
  const [s, setS] = useState<NasheedState>(() => {
    try { return JSON.parse(localStorage.getItem('nasheed-state') || 'null') || defaultNasheed } catch { return defaultNasheed }
  })
  const set = <K extends keyof NasheedState>(key: K, value: NasheedState[K]) => setS(old => ({...old,[key]:value}))
  useEffect(() => { localStorage.setItem('nasheed-state', JSON.stringify(s)) }, [s])
  const result = useMemo(() => generateNasheed(s), [s])
  const fullText = `الأسلوب Styles:\n${result.styles}\n\nالموانع Exclude Styles:\n${result.exclusions}\n\nالكلمات Lyrics:\n${result.lyrics}`

  const presets: [string,string,string][] = [
    ['energetic','حماسي قوي','صوت بارز · تصاعد'],
    ['heroic','بطولي جهوري','مجموعة · ذروة قوية'],
    ['spiritual','روحي بلا إيقاع','منفرد · تنفس مسموع'],
    ['elegy','رثاء حزين مؤثر','تهدّج · وقفات صمت'],
    ['elegygroup','رثاء جماعي وقور','مجموعة · مواساة'],
    ['boys','أولاد نشيط','مجموعة · إيقاع حر'],
    ['girls','بنات مشرق','مجموعة · موحّد'],
    ['reverent','رجالي خاشع','مجموعة · تناغم خفيف'],
    ['warm','نسائي دافئ','مجموعة · ووجداني'],
    ['ceremonial','احتفال رسمي','مجموعة · افتتاحي'],
    ['patriotic','وطني حماسي','ردود جماعية بشرية'],
    ['ramadan','رمضاني روحاني','هدوء · خشوع'],
    ['mourning','فجيعة وقورة','صوت منفرد · وقفات'],
    ['joyful','فرح اجتماعي','تصفيق بشري مختوم'],
    ['calls','نداء ورد حماسي','قائد ومجموعة'],
    ['whisper','همس مقاطع','مسافة قريبة وطبيعية'],
    ['children','أطفال إنشادي','ملمس طفولي آمن'],
    ['choir','جوقة حية','طبقات بشرية واسعة'],
    ['acapella','أداء بلا موسيقى','أصوات فقط'],
    ['reference','دعاء خاشع مرجعي','قريب وجاف'],
  ]
  const applyPreset = (id: string) => {
    if (id === 'heroic' || id==='patriotic') setS({...s, contentType:'nasheed', performanceStyle:'heroic', vocalEnergy:'5', energyCurve:'finalPeak', arrangement:'menChoir'})
    else if (id === 'spiritual') setS({...s, performanceStyle:'spiritualSad', tempo:'free', voiceTexture:'hushed'})
    else if (id === 'elegy') setS({...s, performanceStyle:'elegy', vocalEnergy:'2', energyCurve:'soften'})
    else if (id === 'boys') setS({...s, vocalType:'boysChoir', performanceStyle:'school', tempo:'lively', arrangement:'leaderResponse'})
    else if (id === 'girls') setS({...s, vocalType:'girlsChoir', performanceStyle:'joyful', tempo:'moderate', arrangement:'unison'})
    else if (id === 'reference') setS({...s, prayerProfile:'reference', voiceAge:'middleAged', prayerRegister:'middle', recordingProfile:'referenceDry'})
    else if (id === 'natural') setS({...s, prayerProfile:'natural', meaningExpression:'natural', prayerReverb:'subtle'})
    else if (id === 'munajat') setS({...s, prayerProfile:'munajat', meaningExpression:'deep', prayerReverb:'gentleSpacious'})
    else setS({...s, prayerProfile:'reference', performanceStyle:'reverent', vocalEnergy:'auto'})
  }

  return (
    <main className={`tool-layout ${experience}`}>
      <section className="form-panel">
        <header className="tool-header">
          <div><span className="eyebrow">Suno Prompt Generator</span><h1>مولد الإنشاد والأداء البشري</h1></div>
          <button className="icon-button" title="إعادة الضبط" onClick={() => setS(defaultNasheed)}><RotateCcw size={18}/></button>
        </header>
        <div className="project-types" role="radiogroup" aria-label="نوع المشروع">
          <button type="button" className={s.contentType==='nasheed'?'active':''} onClick={()=>set('contentType','nasheed')}>إنشاد وقصائد</button>
          <button type="button" className={s.contentType==='prayer'?'active':''} onClick={()=>set('contentType','prayer')}>دعاء وأذكار</button>
          <button type="button" className={s.contentType==='song'?'active':''} onClick={()=>set('contentType','song')}>أغنية بدون موسيقى</button>
        </div>
        <nav className="rest-tabs nasheed-tabs" aria-label="تبويبات مولد الإنشاد">
          {([
            ['lyrics','الكلمات'],['voice','الأداء والصوت'],['structure','بنية الأداء'],
            ['extras','التوجيهات الإضافية'],['presets','القوالب'],
          ] as [NasheedTab,string][]).map(([id,label])=>
            <button type="button" key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}>{label}</button>
          )}
        </nav>
        <div style={{display:tab==='presets'?'block':'none'}}>
          <h2>20 قالبًا إنشاديًا ودينيًا وإنسانيًا</h2>
          <div className="preset-grid">{presets.map(([id,title,desc]) =>
            <button className="preset-card" key={id} onClick={() => applyPreset(id)}><b>{title}</b><small>{desc}</small></button>
          )}</div>
        </div>
        <div style={{display:tab==='lyrics'?'block':'none'}}>
        <div className="lyrics-side-layout">
        <TextArea label="كلمات النشيد أو الدعاء" value={s.lyrics} onChange={v => set('lyrics',v)} placeholder="اكتب الكلمات هنا..." rows={7}/>
        {s.contentType === 'nasheed' && (
          <div className="grid-four">
            <TextArea label="نص اللازمة الاختيارية" value={s.chorus} onChange={v => set('chorus',v)} rows={3}/>
            <Select label="موضع اللازمة" value={s.chorusPlacement} onChange={v => set('chorusPlacement',v as NasheedState['chorusPlacement'])} options={[['end','بعد المقطع الأخير'],['each','بعد كل مقطع'],['alternating','بعد كل مقطعين وفي الختام']]}/>
          </div>
        )}
        </div>
        </div>
        <div style={{display:tab==='voice'?'block':'none'}}>
        <div className="grid-four">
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
          <div className="grid-four">
            <Select label="طابع الأداء" value={s.performanceStyle} onChange={v => set('performanceStyle',v)} options={[['spiritualSad','روحي حزين وخافت'],['elegy','رثاء حزين مؤثر'],['school','واضح ومتزن بدون موسيقى'],['reverent','خاشع وهادئ'],['joyful','فرِح ومشرق'],['motivational','حماسي ومحفّز'],['heroic','بطولي وجهوري وواثق'],['rally','هتافي جماعي متحمّس'],['hopeful','متفائل ومُلهم'],['warm','دافئ ووجداني'],['ceremonial','احتفالي رسمي']]}/>
            <Select label="قوة الأداء" value={s.vocalEnergy} onChange={v => set('vocalEnergy',v)} options={[['auto','تلقائي'],['1','1 — خافت'],['2','2 — لطيف'],['3','3 — واضح'],['4','4 — قوي'],['5','5 — شديد الحماس']]}/>
            <Select label="تدرّج الأداء" value={s.energyCurve} onChange={v => set('energyCurve',v)} options={[['auto','تلقائي'],['steady','ثابت'],['build','تصاعد تدريجي'],['contrast','تباين'],['finalPeak','ذروة ختامية'],['soften','يهدأ في النهاية']]}/>
            <Select label="طريقة التوزيع" value={s.arrangement} onChange={v => set('arrangement',v)} options={[['unison','أداء موحّد'],['leaderResponse','قائد وردّ المجموعة'],['soloChorus','منفرد مع لازمة جماعية'],['gentleHarmony','تناغم بشري خفيف']]}/>
            <Select label="سرعة الإنشاد" value={s.tempo} onChange={v => set('tempo',v)} options={[['free','إلقاء حر بلا إيقاع'],['slow','بطيئة'],['moderate','متوسطة'],['lively','نشيطة']]}/>
            <Select label="حجم المقطع" value={String(s.chunkSize)} onChange={v => set('chunkSize',Number(v))} options={[['2','سطران'],['4','4 أسطر'],['6','6 أسطر'],['8','8 أسطر']]}/>
          </div>
        ) : (
          <div className="grid-four">
            <Select label="نمط الدعاء" value={s.prayerProfile} onChange={v => set('prayerProfile',v)} options={[['reference','مطابق للستايل المُجرّب'],['natural','دعاء خاشع طبيعي'],['munajat','مناجاة هادئة'],['ibtihal','ابتهال وقور'],['adhkar','أذكار واضحة']]}/>
            <Select label="العمر الصوتي" value={s.voiceAge} onChange={v => set('voiceAge',v)} options={[['auto','تلقائي'],['youngAdult','شاب بالغ'],['middleAged','متوسط العمر'],['mature','ناضج']]}/>
            <Select label="طبقة الصوت" value={s.prayerRegister} onChange={v => set('prayerRegister',v)} options={[['comfortable','مريحة'],['low','منخفضة'],['middle','متوسطة واضحة'],['high','أعلى بإشراق طبيعي']]}/>
            <Select label="التعبير بحسب المعنى" value={s.meaningExpression} onChange={v => set('meaningExpression',v)} options={[['restrained','مقيّد وهادئ'],['natural','طبيعي'],['deep','عميق ومتضرع'],['dynamic','متدرّج']]}/>
            <Select label="طابع التسجيل" value={s.recordingProfile} onChange={v => set('recordingProfile',v)} options={[['referenceDry','قريب وجاف'],['intimateDry','قريب جدًا'],['subtleRoom','أجواء غرفة خفيفة'],['warmRoom','دافئ']]}/>
            <Select label="قوة الصدى" value={s.prayerReverb} onChange={v => set('prayerReverb',v)} options={[['veryDry','جاف جدًا'],['referenceMinimal','خفيف جدًا'],['subtle','خفيف طبيعي'],['gentleSpacious','متوسط وقور']]}/>
          </div>
        )}
        </div>
        <div style={{display:tab==='structure'?'block':'none'}}>
        {s.contentType === 'nasheed' && (
          <details className="advanced" open><summary>بنية Suno v6 والأداء البشري</summary>
            <div className="grid-four">
              <Select label="توجيه داخل المقطع" value={s.sectionCue} onChange={v=>set('sectionCue',v as NasheedState['sectionCue'])} options={[['light','توجيه قصير بعد الوسم'],['off','بلا توجيه إضافي']]}/>
              <Select label="أرقام المقاطع" value={s.barCounts} onChange={v=>set('barCounts',v as NasheedState['barCounts'])} options={[['off','بلا أرقام'],['4','4 مقاييس'],['8','8 مقاييس']]}/>
              <Select label="وسم الخاتمة" value={s.endTag} onChange={v=>set('endTag',v as NasheedState['endTag'])} options={[['end','End — خاتمة صريحة'],['fadeOut','Fade Out'],['bigFinish','Big Finish'],['none','بلا وسم']]}/>
              <Select label="كثافة وصف الأسلوب" value={s.styleDensity} onChange={v=>set('styleDensity',v as NasheedState['styleDensity'])} options={[['compact','مركّزة'],['detailed','موسّعة']]}/>
              <Select label="حجم الموانع" value={s.excludeMode} onChange={v=>set('excludeMode',v as NasheedState['excludeMode'])} options={[['focused','مركّزة'],['broad','موسّعة']]}/>
              <Select label="إعدادات التوليد" value={s.maxMode} onChange={v=>set('maxMode',v as NasheedState['maxMode'])} options={[['auto','تلقائي'],['on','Max Mode دائمًا'],['off','الوضع القياسي']]}/>
              <Select label="طريقة إخراج الصوت" value={s.vocalTechnique} onChange={v=>set('vocalTechnique',v as NasheedState['vocalTechnique'])} options={[['auto','تلقائي'],['natural','طبيعي متزن'],['projected','جهر بارز'],['chest','رنين صدري'],['declamatory','إلقاء جهوري'],['soft','لين وحميم'],['whisper','همس واضح']]}/>
              <Select label="تشكيل العبارات" value={s.articulation} onChange={v=>set('articulation',v as NasheedState['articulation'])} options={[['auto','تلقائي'],['clear','نطق واضح'],['accented','تأكيد الكلمات'],['connected','عبارات متصلة'],['short','عبارات قصيرة']]}/>
              <Select label="المجال الصوتي" value={s.vocalRegister} onChange={v=>set('vocalRegister',v as NasheedState['vocalRegister'])} options={[['comfortable','مريح وطبيعي'],['low','منخفض وممتلئ'],['middle','متوسط واضح'],['high','أعلى بإشراق']]}/>
              <Select label="نبرة الرثاء" value={s.elegyTone} onChange={v=>set('elegyTone',v as NasheedState['elegyTone'])} options={[['auto','تلقائي'],['dignified','حزن وقور'],['tearful','تهدج خفيف'],['yearning','حنين ووجع'],['consoling','مواساة ورجاء'],['grave','جلال عميق']]}/>
              <Select label="وقفات الصمت" value={s.silencePauses} onChange={v=>set('silencePauses',v as NasheedState['silencePauses'])} options={[['auto','تلقائي'],['none','بلا وقفات'],['brief','وقفات قصيرة'],['long','وقفات أطول']]}/>
              <Select label="حجم المجموعة" value={s.ensembleSize} onChange={v=>set('ensembleSize',v as NasheedState['ensembleSize'])} options={[['auto','تلقائي'],['small','مجموعة صغيرة'],['medium','مجموعة متوسطة'],['large','مجموعة كبيرة']]}/>
              <Select label="قوة ردّ المجموعة" value={s.responsePower} onChange={v=>set('responsePower',v as NasheedState['responsePower'])} options={[['auto','تلقائي'],['gentle','هادئ'],['firm','واضح وحازم'],['rousing','جهوري ومتحمس']]}/>
              <Select label="بداية النشيد" value={s.vocalEntrance} onChange={v=>set('vocalEntrance',v as NasheedState['vocalEntrance'])} options={[['auto','تلقائي'],['direct','دخول مباشر'],['gentle','دخول هادئ'],['ah','افتتاح بآه']]}/>
              <Select label="خاتمة النشيد" value={s.vocalEnding} onChange={v=>set('vocalEnding',v as NasheedState['vocalEnding'])} options={[['auto','تلقائية'],['decisive','ختام حاسم'],['hold','مدّ الكلمة'],['group','ختام جماعي'],['softGroup','ختام هادئ'],['fade','تلاشٍ بشري'],['mournfulHold','مدّ حزين وهدوء']]}/>
              <Select label="وضوح التنفس" value={s.breathLevel} onChange={v=>set('breathLevel',v as NasheedState['breathLevel'])} options={[['natural','طبيعي خفيف'],['audible','التنفّس مسموع']]}/>
              <Select label="موضع الآهات" value={s.hummingPlacement} onChange={v=>set('hummingPlacement',v as NasheedState['hummingPlacement'])} options={[['between','بين العبارات'],['background','خلفية بشرية']]}/>
              <Select label="امتداد الآهات" value={s.hummingLength} onChange={v=>set('hummingLength',v as NasheedState['hummingLength'])} options={[['short','قصيرة وواضحة'],['extended','ممتدة وانسيابية']]}/>
            </div>
            <div className="check-grid compact-checks">
              <label className="check"><input type="checkbox" checked={s.lockLyrics} onChange={e=>set('lockLyrics',e.target.checked)} /><span>منع تغيير الكلمات</span></label>
              <label className="check"><input type="checkbox" checked={s.groupTags} onChange={e=>set('groupTags',e.target.checked)} /><span>وسم ردّ المجموعة [All]</span></label>
              <label className="check"><input type="checkbox" checked={s.useVoice} onChange={e=>set('useVoice',e.target.checked)} /><span>استخدام Voice محفوظ</span></label>
              <label className="check"><input type="checkbox" checked={s.clearDiction} onChange={e=>set('clearDiction',e.target.checked)} /><span>وضوح الكلمات والحروف</span></label>
              <label className="check"><input type="checkbox" checked={s.naturalBreaths} onChange={e=>set('naturalBreaths',e.target.checked)} /><span>تنفس بشري طبيعي</span></label>
              <label className="check"><input type="checkbox" checked={s.humming} onChange={e=>set('humming',e.target.checked)} /><span>آهات بشرية طبيعية</span></label>
              <label className="check"><input type="checkbox" checked={s.naturalRoom} onChange={e=>set('naturalRoom',e.target.checked)} /><span>صدى غرفة طبيعي خفيف</span></label>
            </div>
          </details>
        )}
        </div>
        <div style={{display:tab==='extras'?'block':'none'}}>
        <details className="advanced"><summary>توجيهات وموانع إضافية</summary>
          <div className="grid-four">
            <TextArea label="توجيهات أداء إضافية" value={s.customDirections} onChange={v => set('customDirections',v)} rows={3}/>
            <TextArea label="موانع إضافية" value={s.customExclusions} onChange={v => set('customExclusions',v)} rows={3}/>
          </div>
        </details>
        </div>
      </section>
      <OutputPanel title="ملف Suno جاهز" text={fullText} generator="nasheed" onSave={(title) => savePrompt('nasheed',title,fullText,s)} />
    </main>
  )
}

function SongsTool({experience, savePrompt}: {experience: Experience; savePrompt: (generator: SavedPrompt['generator'], title: string, text: string, payload: unknown) => void}) {
  type SongState = {
    title:string; lyrics:string; genre:string; mood:string; language:string; vocals:string;
    tempo:string; structure:string; instruments:string; energy:string; exclusions:string;
    bpm:string; key:string; production:string; vocalEffects:string; harmony:string;
    breathing:boolean; adlibs:boolean; moodEvolution:string; lyricsLanguage:string;
  }
  const defaults: SongState = {title:'',lyrics:'',genre:'بوب عربي حديث',mood:'ملهم',language:'العربية',vocals:'صوت مغني منفرد',tempo:'متوسط الإيقاع',structure:'مقدمة · مقطع · لازمة · مقطع · لازمة · خاتمة',instruments:'أوركسترا إلكترونية متوازنة',energy:'متوازن',exclusions:'صوت إلكتروني للمغني، كلمات إنجليزية، تكرار غير مقصود',bpm:'120',key:'C Major',production:'إنتاج راديو حديث ونظيف',vocalEffects:'صوت جاف للـVerse وصدى خفيف للـChorus',harmony:'تناغم بشري طبقي في اللازمة',breathing:true,adlibs:true,moodEvolution:'افتتاح هادئ → تصاعد → ذروة → خاتمة مهدئة',lyricsLanguage:'en'}
  const [s,setS] = useState<SongState>(()=>{try{return JSON.parse(localStorage.getItem('songs-state')||'null')||defaults}catch{return defaults}})
  const set=<K extends keyof SongState>(key:K,value:SongState[K])=>setS(old=>({...old,[key]:value}))
  useEffect(()=>localStorage.setItem('songs-state',JSON.stringify(s)),[s])
  type SongTab = 'lyrics'|'templates'|'voice'|'production'|'directives'
  const [songTab,setSongTab] = useState<SongTab>('lyrics')
  const presets: [string,string][] = [
    ['بوب عربي عصري','بوب · مقام راست'],['رومانسي','رومانسي · ريتش ترحيبي'],
    ['طرب خليجي','طرب خليجي · عود'],['شعبي حديث','شعبي حديث · رقص'],
    ['دراما عاطفية','دراما · مقام حجاز'],['حماسي وطني','وطني · إيقاع حماسي'],
    ['بيانو أصيل','بيانو · نقاء وكمان'],['مقام عراقي','ماهور · إيقاع شرقي'],
    ['مقام كردي','كردي · هدوء عميق'],['مقام نهاوند','نهاوند · حزين'],
    ['مقام سيكا','سيكا · شرقي دافئ'],['مقام بياتي','بياتي · غناء قديم'],
    ['مقام صبا','صبا · تأمل وحنين'],['روك عربي','روك · مطرقع'],
    ['راب عربي','راب · أنفاس وبمب'],['تراثي','تراثي · إنساني'],
    ['مهرجاني راقص','رقص · طبول بشرية'],['خروج حزين','بداية هادئة · ذروة'],
    ['أغنية أطفال','أطفال · مرح آمن'],['فيلم سينمائي','سينمائي · أوركسترا'],
  ]
  const applyPreset=(kind:string)=>{
    if(kind==='رومانسي') setS({...s,genre:'رومانسي عربي',mood:'رومانسي وحنون',energy:'هادئ متدرّج'})
    else if(kind==='طرب خليجي') setS({...s,genre:'طرب خليجي',mood:'دافئ وقور',instruments:'عود مع إيقاع شرقي متزن'})
    else if(kind==='شعبي حديث') setS({...s,genre:'شعبي عربي حديث',mood:'اجتماعي مرح',tempo:'سريع للرقص'})
    else if(kind==='دراما عاطفية') setS({...s,genre:'دراما عاطفية',mood:'حزين وواضح',energy:'قوي في الختام'})
    else if(kind==='حماسي وطني') setS({...s,genre:'وطني حماسي',mood:'فخور وواثق',energy:'قوي وجهوري'})
    else if(kind==='مقام عراقي') setS({...s,genre:'طرب عربي عراقي',mood:'دافئ وتراثي',key:'D Minor',instruments:'عود مع إيقاع شرقي وتراثي'})
    else if(kind==='مقام كردي') setS({...s,genre:'مقام كردي عربي',mood:'عميق وتأملي',key:'A Minor',instruments:'عود وكمان وأثر بشري'})
    else if(kind==='مقام نهاوند') setS({...s,genre:'مقام نهاوند',mood:'حزين وواضح',key:'E Minor',instruments:'كمان وناي وإيقاع شرقي'})
    else if(kind==='مقام سيكا') setS({...s,genre:'مقام سيكا',mood:'دافئ وملهم',key:'C Major',instruments:'عود وكمان ودف بشري'})
    else if(kind==='مقام بياتي') setS({...s,genre:'مقام بياتي',mood:'حنين وتراثي',key:'G Major',instruments:'عود وربابة وإيقاع طبيعي'})
    else if(kind==='مقام صبا') setS({...s,genre:'مقام صبا',mood:'تأملي وحزين',key:'D Minor',instruments:'عود وكمان وريح بشرية'})
    else if(kind==='روك عربي') setS({...s,genre:'روك عربي حديث',mood:'فخور وواثق',bpm:'140',instruments:'غيتار كهربائي وطبل حي وأورغ طبقي'})
    else if(kind==='راب عربي') setS({...s,genre:'راب عربي حديث',mood:'حازم وواثق',bpm:'95',instruments:'808 طبقي وطبول سريعة وتأثيرات محلية'})
    else if(kind==='تراثي') setS({...s,genre:'تراث عربي أصيل',mood:'وقور ووجداني',instruments:'عود وربابة وأدوات إنسانية'})
    else if(kind==='مهرجاني راقص') setS({...s,genre:'شعبي مهرجاني راقص',mood:'اجتماعي مرح',bpm:'128',instruments:'طبول بشرية وإيقاع رقص وإيقاعات مزمار'})
    else if(kind==='خروج حزين') setS({...s,genre:'بلاد عاطفية',mood:'حزين ثم متعافٍ',energy:'قوي في الختام',moodEvolution:'مقطع حزين → جسر متوتر → الكورس قوي'})
    else if(kind==='أغنية أطفال') setS({...s,genre:'أغنية أطفال عربية',mood:'مرح وآمن',bpm:'120',vocals:'مجموعة كروية',instruments:'إيقاع بسيط بيانو وأصوات بشرية'})
    else if(kind==='فيلم سينمائي') setS({...s,genre:'أغنية فيلم سينمائية',mood:'ملحمي وملهم',bpm:'95',production:'تسجيل أوركسترا سينمائية دافئ',instruments:'أوركسترا وكمان وأصوات بشرية'})
    else setS({...s,genre:'بوب عربي حديث',mood:'ملهم',tempo:'متوسط الإيقاع'})
  }
  const text = s.lyricsLanguage === 'en' ? [
    `Arabic Song Prompt: ${s.title||'Untitled Arabic song'}`,
    `Genre and style: ${s.genre}`,
    `Mood: ${s.mood}`,
    `Song language: ${s.language}`,
    `Vocal style: ${s.vocals}. Natural human voice, clear Arabic diction, visible breathing, warm phrasing, and authentic Arabic pronunciation.`,
    `Instrumentation: ${s.instruments}`,
    `Production: ${s.production}`,
    `Technical specs: BPM ${s.bpm}, key ${s.key}`,
    `Energy arc: ${s.moodEvolution}`,
    `Structure: ${s.structure}`,
    `Vocal processing: ${s.vocalEffects}`,
    `Human harmonies and layers: ${s.harmony}`,
    s.breathing ? 'Natural human breaths between phrases; do not use robotic or pitch-locked breath sounds.' : '',
    s.adlibs ? 'Add subtle human ad-libs and responses only where they support the meaning; keep the lead lyrics exact.' : 'No ad-libs or added lyrics.',
    `Negative prompt: ${s.exclusions}`,
    '',
    'Lyrics:',
    s.lyrics.trim()||'[Enter Arabic lyrics or a short story outline here]',
  ].filter(Boolean).join('\n') : [
    `عنوان الأغنية المقترح: ${s.title||'أغنية عربية جديدة'}`,
    `النوع والأسلوب: ${s.genre}`,
    `المزاج: ${s.mood}`,
    `لغة الأغنية: ${s.language}`,
    `الأداء الصوتي: ${s.vocals}`,
    `الإيقاع والسرعة: ${s.tempo}`,
    `المواصفات: BPM ${s.bpm}، المفتاح ${s.key}`,
    `الآلات والإنتاج: ${s.instruments}؛ ${s.production}`,
    `مسار المزاج: ${s.moodEvolution}`,
    `بنية الأغنية: ${s.structure}`,
    `معالجة الصوت والأنفاس: ${s.vocalEffects}؛ أنفاس بشرية طبيعية في مواضعها`,
    `الموانع: ${s.exclusions}`,
    '',
    'الكلمات:',
    s.lyrics.trim()||'[أدخل كلمات الأغنية أو فكرة القصة هنا]',
  ].join('\n')
  return (
    <main className={`tool-layout ${experience}`}>
      <section className="form-panel">
        <header className="tool-header">
          <div><span className="eyebrow">Arabic Song Prompt Generator</span><h1>مولد برومبت الأغاني العربية</h1></div>
          <button className="icon-button" title="إعادة الضبط" onClick={()=>setS(defaults)}><RotateCcw size={18}/></button>
        </header>
        <nav className="rest-tabs nasheed-tabs" aria-label="تبويبات مولد الأغاني">
          {([
            ['lyrics','الكلمات'],['templates','القوالب والمقامات'],['voice','الأداء والصوت'],
            ['production','الإنتاج والآلات'],['directives','التوجيهات المتقدمة'],
          ] as [SongTab,string][]).map(([id,label])=>
            <button type="button" key={id} className={songTab===id?'active':''} onClick={()=>setSongTab(id)}>{label}</button>
          )}
        </nav>
        <div style={{display:songTab==='templates'?'block':'none'}}>
          <h2>20 قالبًا وأسلوبًا ومقامًا</h2>
          <div className="preset-grid">{presets.map(([id,title])=><button className="preset-card" key={id} onClick={()=>applyPreset(id)}><b>{title}</b><small>تطبيق إعدادات القالب</small></button>)}</div>
        </div>
        <div style={{display:songTab==='lyrics'?'block':'none'}} className="lyrics-side-layout">
          <TextArea label="عنوان الأغنية" value={s.title} onChange={v=>set('title',v)} rows={2}/>
          <TextArea label="كلمات الأغنية أو الفكرة" value={s.lyrics} onChange={v=>set('lyrics',v)} placeholder="اكتب الكلمات أو ملخص القصة..." rows={12}/>
        </div>
        <div style={{display:songTab==='voice'?'block':'none'}} className="grid-four">
          <Select label="نوع الأغنية" value={s.genre} onChange={v=>set('genre',v)} options={[['بوب عربي حديث','بوب عربي حديث'],['رومانسي عربي','رومانسي عربي'],['طرب خليجي','طرب خليجي'],['شعبي عربي حديث','شعبي عربي حديث'],['دراما عاطفية','دراما عاطفية'],['وطني حماسي','وطني حماسي'],['روك عربي','روك عربي'],['راب عربي','راب عربي']]}/>
          <Select label="المزاج" value={s.mood} onChange={v=>set('mood',v)} options={[['ملهم','ملهم'],['رومانسي وحنون','رومانسي وحنون'],['حزين وواضح','حزين وواضح'],['مرح واجتماعي','مرح واجتماعي'],['فخور وواثق','فخور وواثق'],['هادئ وتأملي','هادئ وتأملي']]}/>
          <Select label="لغة الأداء" value={s.language} onChange={v=>set('language',v)} options={[['العربية','العربية'],['العربية + الإنجليزية','العربية + الإنجليزية'],['الخليجية','خليجي'],['المصرية','مصرى'],['الشامية','شامي']]}/>
          <Select label="الصوت" value={s.vocals} onChange={v=>set('vocals',v)} options={[['صوت مغني منفرد','صوت مغني منفرد'],['ثنائي صوتي','ثنائي صوتي'],['مجموعة كروية','مجموعة كروية'],['صوت ذكوري عميق','صوت ذكوري عميق'],['صوت أنثوي دافئ','صوت أنثوي دافئ']]}/>
        </div>
        <div style={{display:songTab==='production'?'block':'none'}} className="grid-four">
          <Select label="سرعة الإيقاع" value={s.tempo} onChange={v=>set('tempo',v)} options={[['بطيء وحزين','بطيء وحزين'],['متوسط الإيقاع','متوسط الإيقاع'],['سريع للرقص','سريع للرقص'],['تصاعد تدريجي','تصاعد تدريجي']]}/>
          <Select label="بنية الأغنية" value={s.structure} onChange={v=>set('structure',v)} options={[['مقدمة · مقطع · لازمة · مقطع · لازمة · خاتمة','مقدمة · مقطع · لازمة · مقطع · لازمة · خاتمة'],['مقطع · لازمة · مقطع · جسر · لازمة ختامية','مقطع · لازمة · مقطع · جسر · لازمة ختامية'],['فقرة كلامية · لازمة · جسر · خاتمة','فقرة كلامية · لازمة · جسر · خاتمة']]}/>
          <Select label="الآلات والإنتاج" value={s.instruments} onChange={v=>set('instruments',v)} options={[['أوركسترا إلكترونية متوازنة','أوركسترا إلكترونية متوازنة'],['بيانو وأوتار','بيانو وأوتار'],['عود وإيقاع شرقي','عود وإيقاع شرقي'],['جيتار وبوب حديث','جيتار وبوب حديث'],['إيقاع راب وطبول','إيقاع راب وطبول']]}/>
          <Select label="مستوى الطاقة" value={s.energy} onChange={v=>set('energy',v)} options={[['هادئ متوازن','هادئ متوازن'],['متدرّج','متدرّج'],['قوي في الختام','قوي في الختام'],['قوي وجهوري','قوي وجهوري']]}/>
        </div>
        <div style={{display:songTab==='directives'?'block':'none'}} className="grid-four">
          <Select label="لغة ملف المخرجات" value={s.lyricsLanguage} onChange={v=>set('lyricsLanguage',v)} options={[['en','إنجليزي — Suno Ready'],['ar','عربي']]}/>
          <Select label="سرعة BPM" value={s.bpm} onChange={v=>set('bpm',v)} options={[['72','72 — بطيء'],['95','95 — متوسط هادئ'],['120','120 — متوسط'],['128','128 — بوب ورقص'],['140','140 — سريع'],['160','160 — حماسي']]}/>
          <Select label="المفتاح الموسيقي" value={s.key} onChange={v=>set('key',v)} options={[['C Major','C Major'],['A Minor','A Minor'],['G Major','G Major'],['D Minor','D Minor'],['F Minor','F Minor'],['E Minor','E Minor']]}/>
          <Select label="الإنتاج" value={s.production} onChange={v=>set('production',v)} options={[['إنتاج راديو حديث ونظيف','راديو حديث ونظيف'],['تسجيل استوديو دافئ','استوديو دافئ'],['توسيع صوتي في الكورس','توسيع الكورس'],['تسجيل حي عضوي','تسجيل حي عضوي'],['إنتاج طبقات عميقة','إنتاج طبقات عميقة']]}/>
          <Select label="معالجة الصوت" value={s.vocalEffects} onChange={v=>set('vocalEffects',v)} options={[['صوت جاف للـVerse وصدى خفيف للـChorus','جاف في المقطع وصدى خفيف'],['صوت قريب وحميم','قريب وحميم'],['طبقات أصوات في الكورس','طبقات كروسية'],['إعادة صدى متحكم بها','صدى متحكم به'],['صوت خام عاطفي','خام وعاطفي']]}/>
          <Select label="التناغم والردود" value={s.harmony} onChange={v=>set('harmony',v)} options={[['تناغم بشري طبقي في اللازمة','تناغم طبقي'],['ردود بشرية خفيفة','ردود خفيفة'],['كرو بصوت بشري طبيعي','كرو بشري'],['لا توجد طبقات إضافية','بدون طبقات إضافية']]}/>
          <Select label="تطور المزاج" value={s.moodEvolution} onChange={v=>set('moodEvolution',v)} options={[['افتتاح هادئ → تصاعد → ذروة → خاتمة مهدئة','تصاعد وانتهاء هادئ'],['مقطع حزين → جسر متوتر → الكورس قوي','حزن ثم ذروة'],['بداية مرحبة → تصاعد سريع → قمة حماسية','مرح وتصاعد'],['مستوى موحد مع ذروة ختامية','مستوى موحد']]}/>
        </div>
        <div style={{display:songTab==='directives'?'block':'none'}}>
        <div className="check-grid compact-checks">
          <label className="check"><input type="checkbox" checked={s.breathing} onChange={e=>set('breathing',e.target.checked)} /><span>أنفاس بشرية طبيعية</span></label>
          <label className="check"><input type="checkbox" checked={s.adlibs} onChange={e=>set('adlibs',e.target.checked)} /><span>ردود وAd-libs بشرية خفيفة</span></label>
        </div>
        <TextArea label="موانع وإرشادات إضافية" value={s.exclusions} onChange={v=>set('exclusions',v)} rows={3}/>
        </div>
      </section>
      <OutputPanel title="برومبت الأغنية العربية" text={text} generator="songs" onSave={(title)=>savePrompt('songs',title,text,s)}/>
    </main>
  )
}

function RestorationTool({experience, savePrompt}: {experience: Experience; savePrompt: (generator: SavedPrompt['generator'], title: string, text: string, payload: unknown) => void}) {
  const [restTab,setRestTab] = useState<'presets'|'image'|'damage'|'repair'|'face'|'color'|'identity'|'output'>('presets')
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
        <nav className="rest-tabs" aria-label="تبويبات ترميم الصور">
          {[
            ['presets','القوالب'],['image','بيانات الصورة'],['damage','الضرر والتشوهات'],
            ['repair','المعالجات'],['face','الملامح'],['color','الألوان'],
            ['identity','الحفظ والمنع'],['output','الإخراج'],
          ].map(([id,label])=><button key={id} type="button" className={restTab===id?'active':''} data-tab={id} onClick={()=>setRestTab(id as typeof restTab)}>{label}</button>)}
        </nav>
        <section style={{display:restTab==='presets'?'block':'none'}}>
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
        <div style={{display:restTab==='image'?'block':'none'}}>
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
        </div>

        <div style={{display:restTab==='damage'?'block':'none'}}>
        <h2>نوع الضرر والتشوهات</h2>
        {checkGroup('damageQuality','أضرار الجودة والوضوح')}
        {checkGroup('damagePhysical','أضرار قديمة ومادية')}
        {checkGroup('damageText','كتابات وعناصر مشوهة')}
        {checkGroup('damageLight','مشكلات الإضاءة والألوان')}
        <label className="range-field"><span>شدة الضرر العامة: {['خفيفة','متوسطة','متوسطة','شديدة','شديدة جدًا'][s.damageSeverity-1]}</span><input type="range" min="1" max="5" value={s.damageSeverity} onChange={e=>set('damageSeverity',Number(e.target.value))}/></label>
        </div>

        <div style={{display:restTab==='repair'?'block':'none'}}>
        <h2>المعالجات المطلوبة</h2>
        {checkGroup('repairClean','تنظيف وإزالة عيوب')}
        {checkGroup('repairRebuild','إعادة بناء وتحسين تفاصيل')}
        {checkGroup('repairEnhance','تحسين فني وإخراجي')}
        {checkGroup('repairOutput','إخراج نهائي')}
        </div>

        <div style={{display:restTab==='face'?'block':'none'}}>
        <h2>تفاصيل الوجه والملامح</h2>
        {checkGroup('faceDetails','تفاصيل الوجه')}
        {checkGroup('faceNatural','الطبيعية والواقعية')}
        </div>

        <div style={{display:restTab==='color'?'block':'none'}}>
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
        </div>

        <div style={{display:restTab==='identity'?'block':'none'}}>
        <h2>الحفاظ الإجباري والمنع</h2>
        {checkGroup('preserve','يجب الحفاظ على')}
        {checkGroup('avoid','تجنّب تمامًا')}
        <label className="check priority"><input type="checkbox" checked={s.priorityIdentity} onChange={e=>set('priorityIdentity',e.target.checked)} /><span>إضافة جملة الأولوية القصوى للحفاظ على الهوية والملامح الأصلية</span></label>
        </div>

        <div style={{display:restTab==='output'?'block':'none'}}>
        <h2>إعدادات الإخراج</h2>
        <div className="grid-two">
          <Select label="طول البرومبت" value={s.promptLength} onChange={v=>set('promptLength',v as RestorationState['promptLength'])} options={[['balanced','متوازن احترافي'],['short','مختصر قوي'],['long','مطول شامل'],['ultra','فائق التفصيل']]}/>
          <Select label="لغة البرومبت" value={s.promptLang} onChange={v=>set('promptLang',v as RestorationState['promptLang'])} options={[['ar','عربي'],['en','إنجليزي'],['both','عربي + إنجليزي']]}/>
          <Select label="أسلوب الصياغة" value={s.toneMode} onChange={v=>set('toneMode',v as RestorationState['toneMode'])} options={[['professional','احترافي مباشر'],['strict','صارم ودقيق'],['natural','طبيعي وهادئ'],['studio','فوتوغرافي استوديو']]}/>
          <Select label="المظهر النهائي" value={s.finalLook} onChange={v=>set('finalLook',v)} options={[['صورة فوتوغرافية حديثة وواضحة','صورة فوتوغرافية حديثة وواضحة'],['ترميم أرشيفي طبيعي يحافظ على زمن الصورة','ترميم أرشيفي طبيعي يحافظ على زمن الصورة'],['صورة بورتريه نظيفة وواقعية','صورة بورتريه نظيفة وواقعية'],['صورة ناعمة الإضاءة وحادة الملامح طبيعيًا','صورة ناعمة الإضاءة وحادة الملامح طبيعيًا']]}/>
        </div>
        </div>
      </section>
      <OutputPanel title="البرومبت النهائي" text={text} generator="restoration" onSave={(title)=>savePrompt('restoration',title,text,s)} />
    </main>
  )
}

function SavedPage({items,setItems}: {items: SavedPrompt[]; setItems:(items:SavedPrompt[])=>void}) {
  const [filter,setFilter] = useState<'all'|'nasheed'|'songs'|'restoration'>('all')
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
      const valid = parsed.filter((i): i is SavedPrompt => i && typeof i.id==='string' && typeof i.title==='string' && typeof i.text==='string' && ['nasheed','songs','restoration'].includes(i.generator))
      setItems([...items,...valid])
    } catch { alert('ملف النسخة الاحتياطية غير صالح') }
  }
  return (
    <main className="page">
      <header className="page-header"><div><span className="eyebrow">المحفوظات</span><h1>البرومبتات المحفوظة</h1></div><p>يُحفظ في المتصفح فقط ولا يُزامن بين الأجهزة.</p></header>
      <div className="toolbar">
        <Select label="تصفية" value={filter} onChange={v=>setFilter(v as typeof filter)} options={[['all','الكل'],['nasheed','الإنشاد'],['songs','الأغاني'],['restoration','ترميم الصور']]}/>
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
              <div className="saved-meta"><span>{item.generator==='nasheed'?'الإنشاد':item.generator==='songs'?'الأغاني':'ترميم الصور'}</span><time>{new Date(item.createdAt).toLocaleDateString('ar-EG')}</time></div>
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
          <span className="brand-mark"><FileText size={21}/></span><span>استوديو البرومبت<br/><small>فكرة وتنفيذ علي يوسف</small></span>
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
              <h1>استوديو البرومبت</h1>
              <p>جهّز أوامر الأغاني والإنشاد وترميم الصور العربية دون إرسال بياناتك إلى خادم.</p>
            </header>
            <div className="tool-cards">
              <article className="tool-card nasheed-card">
                <div className="card-icon"><Music2/></div>
                <span>المولد الأول</span><h2>مولد الإنشاد والدعاء</h2>
                <p>إنشاد وقصائد ودعاء بقوالب صوتية بشرية وحقول إعداد Suno v6.</p>
                <button onClick={()=>navigate('nasheed')}>فتح المولد <Plus size={17}/></button>
              </article>
              <article className="tool-card songs-card">
                <div className="card-icon"><Mic2/></div>
                <span>المولد الثاني</span><h2>مولد برومبت الأغاني العربية</h2>
                <p>كلمات وإيقاع ومزاج وأدوات وإخراج متكامل للأغاني العربية.</p>
                <button onClick={()=>navigate('songs')}>فتح المولد <Plus size={17}/></button>
              </article>
              <article className="tool-card restoration-card">
                <div className="card-icon"><ImageIcon/></div>
                <span>المولد الثالث</span><h2>مولد ترميم الصور الاحترافي</h2>
                <p>20 قالبًا ذكيًا وخيارات تفصيلية للحفاظ على الهوية وجودة الإخراج.</p>
                <button onClick={()=>navigate('restoration')}>فتح المولد <Plus size={17}/></button>
              </article>
            </div>
          </main>
        )}
        {route==='nasheed' && <NasheedTool experience={experience} savePrompt={savePrompt}/>}
        {route==='songs' && <SongsTool experience={experience} savePrompt={savePrompt}/>}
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
              <article><h2>Suno Prompt Engineering Guide</h2><p><a href="https://github.com/suno-ai-farm/suno-prompt-engineering-guide" target="_blank" rel="noreferrer">المكتبة والمذكرة الأصلية</a></p><p>License: MIT. استفدنا من تشريح العناصر السبعة، والبناء التدريجي، والتقنيات السلبية والتحديدات التقنية مع تعريبها وتطبيقها على مولدي الإنشاد والأغاني.</p></article>
            </div>
            <p className="disclaimer">هذه المنصة تُنشئ أوامر ونصوصًا فقط. لا تتصل بحساب Suno ولا تؤدي ترميم صور فعليًا ولا توجد مفاتيح API أو قاعدة بيانات في التطبيق.</p>
          </main>
        )}
      </div>
      <footer className="site-footer">استوديو البرومبت - فكرة وتنفيذ علي يوسف</footer>
    </div>
  )
}
