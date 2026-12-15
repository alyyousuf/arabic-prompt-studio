export type RestorationState = {
  photoType: string
  peopleCount: string
  focusArea: string
  backgroundImportance: string
  restorationLevel: string
  sharpnessLevel: string
  customNotes: string
  damageSeverity: number
  colorMode: string
  colorStyle: string
  promptLength: 'balanced' | 'short' | 'long' | 'ultra'
  promptLang: 'ar' | 'en' | 'both'
  toneMode: 'professional' | 'strict' | 'natural' | 'studio'
  finalLook: string
  priorityIdentity: boolean
  selected: Record<string, string[]>
}

export const restorationGroups: Record<string, [string, string][]> = {
  damageQuality: [['noise','تشويش رقمي'],['blur','ضبابية'],['grain','تحبّب واضح'],['pixel','بكسلة'],['compression','ضغط صورة'],['lowres','ضعف دقة'],['soft','ضعف حدة'],['motion','اهتزاز أو حركة'],['screenlines','خطوط شاشة'],['moire','تموجات أو مواريه'],['video','آثار فيديو'],['scan','آثار مسح ضوئي']],
  damagePhysical: [['scratches','خدوش'],['stains','بقع'],['dust','غبار واتساخ'],['tears','تمزقات'],['folds','ثنيات وتجاعيد'],['edgewear','تآكل الأطراف'],['missing','أجزاء مفقودة'],['faded','بهتان قديم'],['yellow','اصفرار الورق'],['burn','حروق ضوئية'],['water','آثار رطوبة'],['backgrounddamage','تلف الخلفية']],
  damageText: [['writing','كتابات على الصورة'],['date','تاريخ أو أرقام'],['logos','شعارات أو علامات'],['stamps','أختام'],['scribbles','خربشات بالقلم'],['stickers','ملصقات أو رموز'],['ui','أشرطة تشغيل أو واجهة'],['watermark','علامة مائية مشوهة']],
  damageLight: [['badlight','إضاءة ضعيفة'],['overexposed','إضاءة زائدة'],['shadows','ظلال مزعجة'],['colorcast','انحراف لوني'],['lowcontrast','تباين منخفض'],['washed','ألوان باهتة'],['reds','احمرار أو اصفرار زائد'],['uneven','إضاءة غير متوازنة']],
  repairClean: [['denoise','إزالة التشويش'],['deblur','إزالة الضبابية'],['depixel','تقليل البكسلة'],['removeCompression','إزالة ضغط الصورة'],['removeScratches','إزالة الخدوش'],['removeStains','إزالة البقع'],['removeTears','إصلاح التمزقات'],['removeText','إزالة الكتابات والخربشات'],['removeUi','إزالة عناصر الواجهة والتاريخ والرموز'],['cleanBg','تنظيف الخلفية']],
  repairRebuild: [['rebuildFace','إعادة بناء تفاصيل الوجه'],['rebuildMissing','استرجاع التفاصيل المفقودة'],['restoreEdges','إصلاح الحواف'],['restoreTexture','استعادة الملمس الطبيعي'],['improveClothes','تحسين تفاصيل الملابس'],['improveHair','تحسين تفاصيل الشعر'],['recoverEyes','استعادة وضوح العينين'],['recoverSkin','استعادة تفاصيل البشرة الطبيعية']],
  repairEnhance: [['lighting','تحسين الإضاءة'],['contrast','تحسين التباين'],['whiteBalance','تصحيح توازن الأبيض'],['naturalSharp','حدة طبيعية'],['upscale','رفع الدقة'],['depth','إبراز العمق الطبيعي'],['softLight','إضاءة ناعمة'],['photoReal','واقعية فوتوغرافية']],
  repairOutput: [['cleanFinal','إخراج نظيف جدًا'],['modernCamera','كأنها ملتقطة بكاميرا حديثة'],['noAiLook','بدون مظهر ذكاء اصطناعي'],['highDetail','تفاصيل عالية'],['balancedFinal','نتيجة متوازنة وطبيعية'],['printReady','صالحة للطباعة أو الأرشفة']],
  faceDetails: [['eyes','توضيح العينين والحدقات'],['eyebrows','تحسين الحاجبين'],['nose','توضيح الأنف'],['mouth','توضيح الفم والشفاه'],['faceContour','توضيح حدود الوجه'],['skin','تحسين البشرة'],['hair','تحسين الشعر'],['ears','تحسين الأذن'],['teeth','تحسين الأسنان إن ظهرت'],['lashes','تحسين الرموش إن ظهرت']],
  faceNatural: [['skinPores','الحفاظ على مسام وتفاصيل البشرة'],['noPlastic','منع البشرة البلاستيكية'],['softSkin','تنعيم لطيف فقط'],['naturalEyes','لمعان عيون طبيعي'],['sameExpression','الحفاظ على التعبير'],['sameGaze','الحفاظ على اتجاه النظرة'],['sameAge','الحفاظ على العمر الظاهر'],['babySoft','لطف خاص لملامح الأطفال']],
  colorOptions: [['correctColors','تصحيح الألوان'],['restoreColors','إحياء الألوان الباهتة'],['realColorization','تلوين واقعي كامل'],['skinTone','موازنة لون البشرة'],['clothesColor','تحسين ألوان الملابس'],['backgroundColor','تحسين ألوان الخلفية'],['removeYellow','إزالة الاصفرار'],['colorHarmony','تناغم لوني طبيعي']],
  colorGuards: [['noOversat','عدم زيادة التشبع'],['noFakeColor','منع الألوان المصطنعة'],['realSkin','لون بشرة واقعي'],['historical','ألوان مناسبة لزمن الصورة'],['neutralWhite','أبيض وأسود متوازن عند عدم التلوين'],['colorRespect','عدم تغيير الألوان الحقيقية إن كانت واضحة']],
  preserve: [['identity','الهوية الأصلية'],['samePerson','نفس الشخص تمامًا'],['age','العمر الظاهر'],['expression','التعبير والانطباع'],['faceShape','شكل الوجه'],['features','الملامح الأساسية'],['gaze','اتجاه النظرة'],['pose','الوضعية والزاوية'],['skinColor','لون البشرة الطبيعي'],['clothes','الملابس الأصلية'],['background','الخلفية قدر الإمكان'],['photoFeel','الإحساس العام للصورة']],
  avoid: [['changeIdentity','تغيير الهوية'],['invent','اختراع ملامح جديدة'],['beautify','تجميل مبالغ'],['plastic','تنعيم بلاستيكي'],['changeAge','تغيير العمر'],['changeSmile','تغيير الابتسامة'],['changeEyes','تغيير العينين'],['changeSkin','تغيير لون البشرة'],['addObjects','إضافة عناصر جديدة'],['changeClothes','تغيير الملابس'],['hardSharp','حدة قاسية'],['overColor','تلوين مبالغ']],
}

export const restorationPresets = [
  {id:'baby',icon:'👶',title:'صورة طفل منخفضة الجودة',desc:'حفظ الملامح الطفولية وتوضيح الوجه بلطف.',state:{photoType:'صورة طفل',focusArea:'الوجه والملامح',restorationLevel:'قوي',sharpnessLevel:'واضح جدًا',selected:{damageQuality:['noise','blur','lowres','soft','compression'],repairClean:['denoise','deblur','removeCompression'],repairRebuild:['rebuildFace','recoverEyes','recoverSkin'],repairEnhance:['lighting','whiteBalance','naturalSharp','upscale','softLight','photoReal'],repairOutput:['cleanFinal','noAiLook'],faceDetails:['eyes','skin','hair','faceContour'],faceNatural:['skinPores','noPlastic','softSkin','naturalEyes','sameExpression','sameGaze','sameAge','babySoft'],colorOptions:['correctColors','skinTone','colorHarmony'],colorGuards:['noOversat','noFakeColor','realSkin'],preserve:['identity','samePerson','age','expression','features','gaze','skinColor'],avoid:['changeIdentity','invent','beautify','plastic','changeAge','changeEyes','changeSkin','hardSharp']}}},
  {id:'oldbw',icon:'🕰️',title:'صورة قديمة أبيض وأسود',desc:'ترميم أرشيفي مع تلوين واقعي طبيعي.',state:{photoType:'صورة أبيض وأسود',restorationLevel:'أرشيفي احترافي',colorMode:'الصورة أبيض وأسود وتحتاج تلوينًا واقعيًا كاملًا',colorStyle:'ألوان طبيعية واقعية',selected:{damagePhysical:['scratches','stains','dust','tears','folds','edgewear','missing','faded','yellow'],repairClean:['removeScratches','removeStains','removeTears'],repairRebuild:['rebuildMissing','restoreEdges','restoreTexture'],repairEnhance:['lighting','contrast','upscale'],repairOutput:['cleanFinal','printReady'],faceDetails:['eyes','faceContour','skin','hair'],faceNatural:['sameExpression','sameGaze','sameAge','noPlastic'],colorOptions:['realColorization','skinTone','clothesColor','backgroundColor','removeYellow','colorHarmony'],colorGuards:['noOversat','noFakeColor','realSkin','historical'],preserve:['identity','samePerson','age','expression','faceShape','features','gaze','pose','skinColor','clothes','photoFeel'],avoid:['changeIdentity','invent','beautify','plastic','changeAge','changeSmile','changeEyes','changeSkin','hardSharp','overColor']}}},
  {id:'video',icon:'📼',title:'لقطة من فيديو أو شاشة',desc:'إزالة خطوط الشاشة وآثار الفيديو والواجهة.',state:{photoType:'صورة من فيديو أو شاشة',restorationLevel:'عميق جدًا',selected:{damageQuality:['noise','blur','pixel','compression','screenlines','moire','video'],damageText:['ui','date'],repairClean:['denoise','deblur','depixel','removeCompression','removeUi'],repairRebuild:['rebuildFace','recoverEyes'],repairEnhance:['lighting','whiteBalance','naturalSharp','upscale','photoReal'],repairOutput:['cleanFinal','modernCamera','noAiLook']}}},
  {id:'text',icon:'✒️',title:'صورة بها كتابات وخربشات',desc:'إزالة الكتابات وإعادة بناء ما تحتها.',state:{restorationLevel:'قوي',selected:{damageText:['writing','date','logos','stamps','scribbles','stickers','ui','watermark'],repairClean:['removeText','removeUi','removeStains'],repairRebuild:['rebuildMissing','restoreTexture'],repairOutput:['cleanFinal','balancedFinal']}}},
  {id:'portrait',icon:'🙂',title:'بورتريه وجه وملامح',desc:'إبراز الوجه والعينين دون تغيير الهوية.',state:{photoType:'صورة شخصية',focusArea:'الوجه والملامح',restorationLevel:'متوازن',sharpnessLevel:'دقيق للغاية دون مبالغة',selected:{damageQuality:['blur','soft','lowres','noise'],repairClean:['denoise','deblur'],repairRebuild:['rebuildFace','recoverEyes','recoverSkin'],faceDetails:['eyes','eyebrows','nose','mouth','faceContour','skin','hair'],faceNatural:['skinPores','noPlastic','softSkin','naturalEyes','sameExpression','sameGaze','sameAge']}}},
  {id:'family',icon:'👨‍👩‍👧‍👦',title:'صورة عائلية أو جماعية',desc:'تحسين عدة أشخاص بتوازن دون تغيير الوجوه.',state:{photoType:'صورة عائلية',peopleCount:'عدة أشخاص',focusArea:'المشهد كاملًا',restorationLevel:'قوي',selected:{damageQuality:['noise','blur','grain','lowres'],damageLight:['faded','badlight','lowcontrast'],repairClean:['denoise','deblur'],repairRebuild:['rebuildFace','restoreTexture','improveClothes']}}},
  {id:'scan',icon:'🖨️',title:'صورة ممسوحة ضوئيًا',desc:'تنظيف آثار المسح والغبار والبقع والحواف.',state:{photoType:'صورة ممسوحة ضوئيًا',restorationLevel:'قوي',selected:{damageQuality:['scan','noise'],damagePhysical:['dust','stains','scratches','folds','yellow'],repairClean:['denoise','removeScratches','removeStains'],repairRebuild:['restoreEdges','restoreTexture','cleanBg']}}},
  {id:'archival',icon:'🏛️',title:'ترميم أرشيفي عميق',desc:'للصور شديدة التلف مع الحفاظ على زمنها.',state:{photoType:'صورة وثائقية أو أرشيفية',restorationLevel:'أرشيفي احترافي',finalLook:'ترميم أرشيفي طبيعي يحافظ على زمن الصورة',selected:{damageQuality:['noise','grain'],damagePhysical:['scratches','stains','tears','folds','edgewear','missing','faded','yellow','backgrounddamage'],repairClean:['denoise','removeScratches','removeStains','removeTears'],repairRebuild:['rebuildMissing','restoreEdges','restoreTexture','cleanBg'],repairOutput:['highDetail','printReady']}}},
  {id:'oldphone',icon:'📱',title:'صورة هاتف قديمة',desc:'تحسين صورة الهاتف الملتقطة بجودة محدودة.',state:{photoType:'صورة هاتف قديمة',restorationLevel:'قوي',selected:{damageQuality:['noise','blur','pixel','compression','lowres'],repairClean:['denoise','deblur','depixel','removeCompression'],repairEnhance:['naturalSharp','upscale','photoReal'],repairOutput:['modernCamera','noAiLook']}}},
  {id:'wedding',icon:'💍',title:'صورة زفاف قديمة',desc:'ترميم الأزياء والملامح والدهانات الباهتة.',state:{photoType:'صورة عائلية',restorationLevel:'أرشيفي احترافي',selected:{damagePhysical:['faded','scratches','stains','yellow'],repairClean:['removeScratches','removeStains'],repairRebuild:['restoreTexture','improveClothes','recoverEyes'],repairEnhance:['lighting','contrast','whiteBalance'],repairOutput:['cleanFinal','balancedFinal'],faceDetails:['eyes','faceContour','skin','hair'],faceNatural:['sameExpression','sameGaze','sameAge','noPlastic']}}},
  {id:'babybw',icon:'🍼',title:'طفل قديم أبيض وأسود',desc:'ترميم لطيف يحافظ على الطفولة والهوية.',state:{photoType:'صورة طفل',restorationLevel:'قوي',colorMode:'الصورة أبيض وأسود وتحتاج تلوينًا واقعيًا كاملًا',selected:{damageQuality:['noise','blur','soft','grain'],damagePhysical:['scratches','stains','faded'],repairClean:['denoise','deblur','removeScratches','removeStains'],repairRebuild:['rebuildFace','recoverEyes','recoverSkin'],faceNatural:['babySoft','skinPores','sameAge','noPlastic']}}},
  {id:'graduation',icon:'🎓',title:'صورة تخرج جماعية',desc:'وضوح عدة أشخاص وخلفية احتفالية متوازنة.',state:{photoType:'صورة جماعية',peopleCount:'عدة أشخاص',restorationLevel:'قوي',selected:{damageQuality:['noise','blur','lowres','badlight'],repairClean:['denoise','deblur'],repairRebuild:['rebuildFace','restoreTexture','improveClothes'],repairEnhance:['lighting','contrast','upscale'],repairOutput:['balancedFinal','printReady']}}},
  {id:'document',icon:'📄',title:'صورة وثائق رسمية قديمة',desc:'وضوح الخطوط والطابع التاريخي دون تشويه النص.',state:{photoType:'صورة وثائقية أو أرشيفية',focusArea:'المشهد كاملًا',restorationLevel:'أرشيفي احترافي',selected:{damageQuality:['scan','noise','lowcontrast'],damagePhysical:['yellow','folds','dust','edgewear'],damageText:['writing','stamps','date'],repairClean:['denoise','removeStains','cleanBg'],repairRebuild:['restoreEdges','restoreTexture'],repairEnhance:['contrast','whiteBalance','upscale'],repairOutput:['printReady','balancedFinal']}}},
  {id:'passport',icon:'🪪',title:'صورة هوية قديمة',desc:'حفظ ملامح الوجه وسلامة المقاس والتعبير.',state:{photoType:'صورة شخصية',focusArea:'الوجه والملامح',restorationLevel:'متوازن',selected:{damageQuality:['blur','soft','lowres','faded'],repairClean:['denoise','deblur'],repairRebuild:['rebuildFace','recoverEyes','recoverSkin'],faceDetails:['eyes','nose','mouth','faceContour','skin'],faceNatural:['sameExpression','sameGaze','sameAge','noPlastic'],repairOutput:['cleanFinal','noAiLook']}}},
  {id:'poster',icon:'🎞️',title:'ملصق أو صورة سينمائية',desc:'تنظيف الملصقات مع إبقاء الهوية والجرافيك الأصلي.',state:{photoType:'صورة قديمة جدًا',focusArea:'المشهد كاملًا',restorationLevel:'قوي',selected:{damageQuality:['grain','faded','noise','scratches'],damagePhysical:['folds','tears','edgewear'],damageText:['logos','writing','stamps'],repairClean:['denoise','removeScratches','removeTears','removeText'],repairRebuild:['restoreEdges','restoreTexture'],repairEnhance:['contrast','colorHarmony','upscale']}}},
  {id:'nature',icon:'🌅',title:'خلفية قديمة أو صورة طبيعة',desc:'تحسين المنظر مع الحفاظ على تكوين المشهد.',state:{photoType:'صورة وثائقية أو أرشيفية',focusArea:'المشهد كاملًا',restorationLevel:'قوي',selected:{damageQuality:['grain','blur','lowcontrast','faded'],damagePhysical:['scratches','dust','stains'],repairClean:['denoise','deblur','removeScratches','cleanBg'],repairEnhance:['contrast','depth','lighting','naturalSharp'],repairOutput:['cleanFinal','balancedFinal','printReady']}}},
  {id:'sepia',icon:'🎨',title:'صورة سيبيا تراثية',desc:'توازن الألوان التراثية دون تحويلها إلى حديثة.',state:{photoType:'صورة قديمة جدًا',restorationLevel:'أرشيفي احترافي',colorMode:'الصورة قديمة وتحتاج ألوانًا تاريخية واقعية',colorStyle:'ألوان دافئة طبيعية',selected:{damageQuality:['grain','faded','washed'],damagePhysical:['yellow','scratches','dust'],repairClean:['removeScratches','removeStains'],repairEnhance:['whiteBalance','contrast','restoreTexture'],colorOptions:['restoreColors','removeYellow','colorHarmony'],colorGuards:['historical','noOversat','colorRespect']}}},
  {id:'polaroid',icon:'📸',title:'صورة بولارويد متغيرة الألوان',desc:'تصحيح الانحراف اللوني مع الحفاظ على طابعها المميز.',state:{photoType:'صورة قديمة جدًا',restorationLevel:'قوي',selected:{damageQuality:['faded','colorcast','uneven','grain'],damagePhysical:['stains','edgewear','yellow'],repairClean:['removeStains'],repairEnhance:['whiteBalance','lighting','contrast','restoreTexture'],colorOptions:['restoreColors','skinTone','colorHarmony'],colorGuards:['historical','noOversat','colorRespect']}}},
  {id:'damagedface',icon:'🩹',title:'وجه متضرر بشدة',desc:'إعادة بناء جزء ضعيف دون اختراع ملامح جديدة.',state:{photoType:'صورة شخصية',focusArea:'الوجه والملامح',restorationLevel:'عميق جدًا',selected:{damageQuality:['blur','soft','missing'],damagePhysical:['missing','scratches','stains','tears'],repairClean:['removeScratches','removeStains','removeTears'],repairRebuild:['rebuildFace','rebuildMissing','recoverEyes','recoverSkin','restoreTexture'],repairEnhance:['lighting','naturalSharp','photoReal'],faceDetails:['eyes','faceContour','skin','hair'],faceNatural:['sameExpression','sameGaze','sameAge','noPlastic']}}},
  {id:'printready',icon:'🖨️',title:'صورة جاهزة للطباعة',desc:'رفع الدقة والحواف واللون لإخراج ورقي احترافي.',state:{photoType:'صورة ممسوحة ضوئيًا',restorationLevel:'أرشيفي احترافي',selected:{damageQuality:['lowres','blur','scan','soft'],damagePhysical:['dust','scratches','folds'],repairClean:['denoise','deblur','removeScratches','removeStains'],repairRebuild:['restoreEdges','restoreTexture'],repairEnhance:['lighting','contrast','whiteBalance','naturalSharp','upscale','depth'],repairOutput:['cleanFinal','highDetail','printReady']}}},
] as const

export function defaultRestoration(): RestorationState {
  return {
    photoType: 'صورة شخصية', peopleCount: 'شخص واحد', focusArea: 'الوجه والملامح',
    backgroundImportance: 'الحفاظ عليها قدر الإمكان', restorationLevel: 'متوازن',
    sharpnessLevel: 'طبيعي ومتوازن', customNotes: '', damageSeverity: 3,
    colorMode: 'الصورة ملونة وتحتاج تصحيحًا طبيعيًا', colorStyle: 'ألوان طبيعية واقعية',
    promptLength: 'balanced', promptLang: 'ar', toneMode: 'professional',
    finalLook: 'صورة فوتوغرافية حديثة وواضحة', priorityIdentity: true,
    selected: {
      damageQuality: ['noise','blur'], repairClean: ['denoise','deblur'],
      repairRebuild: ['rebuildFace','recoverEyes'], repairEnhance: ['lighting','naturalSharp','upscale'],
      repairOutput: ['cleanFinal','noAiLook'], faceDetails: ['eyes','faceContour','skin'],
      faceNatural: ['noPlastic','sameExpression','sameGaze','sameAge'],
      colorOptions: ['correctColors','skinTone'], colorGuards: ['noOversat','noFakeColor','realSkin'],
      preserve: ['identity','samePerson','age','expression','faceShape','features','gaze','skinColor'],
      avoid: ['changeIdentity','invent','plastic','changeAge','changeEyes','changeSkin','hardSharp','addObjects'],
    },
  }
}

const labels = (state: RestorationState, group: string) => {
  const ids = state.selected[group] || []
  return ids.map(id => restorationGroups[group]?.find(([value]) => value === id)?.[1] || id)
}
const join = (items: string[]) => items.join('، ')

export function generateRestoration(s: RestorationState) {
  const level: Record<string,string> = {
    'خفيف': 'قم بترميم خفيف يحافظ على الطابع الأصلي للصورة.',
    'متوازن': 'قم بترميم متوازن واحترافي يجمع التنظيف وتوضيح الملامح وتحسين الألوان والحفاظ على الواقعية.',
    'قوي': 'قم بترميم قوي يعالج ضعف الصورة ويعيد بناء التفاصيل الضعيفة دون تغيير الهوية.',
    'عميق جدًا': 'قم بترميم عميق جدًا للصورة، مع معالجة التلف الشديد وإعادة بناء التفاصيل ورفع الجودة.',
    'أرشيفي احترافي': 'قم بترميم أرشيفي احترافي يحافظ على زمن الصورة وروحها الأصلية.',
  }
  const severity = s.damageSeverity <= 2 ? 'خفيفة' : s.damageSeverity <= 3 ? 'متوسطة' : 'شديدة'
  const tone = s.toneMode === 'strict'
    ? 'التزم حرفيًا بالتعليمات دون اجتهاد أو إضافة غير مطلوبة.'
    : s.toneMode === 'natural'
      ? 'اعمَل بهدوء وطبيعية تامة كأن الصورة تُرمم على يد مختص يحترم روحها.'
      : s.toneMode === 'studio'
        ? 'تعامل مع الصورة كجلسة استوديو فوتوغرافي احترافية بإضاءة متوازنة وعمق طبيعي.'
        : 'نفّذ الترميم باحترافية مباشرة وواضحة.'
  const noColor = s.colorMode.startsWith('لا أريد تلوينًا')
  const arabic = [
    tone,
    `رمّم هذه ${s.photoType} بدقة عالية مع الحفاظ الكامل على هوية الأشخاص وملامحهم الأصلية دون تغيير.`,
    `الصورة تحتوي على ${s.peopleCount} ومنطقة التركيز الأساسية هي ${s.focusArea}.`,
    level[s.restorationLevel] || '',
    `شدة الضرر العامة: ${severity}.`,
    `المشكلة المرئية: ${join([...labels(s,'damageQuality'),...labels(s,'damagePhysical'),...labels(s,'damageText'),...labels(s,'damageLight')]) || 'غير محددة'}.`,
    `نفّذ المعالجات التالية: ${join([...labels(s,'repairClean'),...labels(s,'repairRebuild'),...labels(s,'repairEnhance'),...labels(s,'repairOutput')]) || 'تنظيف وتحسين طبيعي'}.`,
    `وضّح الملامح التالية بدقة طبيعية: ${join([...labels(s,'faceDetails'),...labels(s,'faceNatural')]) || 'الملامح الأصلية'}.`,
    noColor
      ? 'لا تقم بأي تلوين أو إعادة تلوين؛ حافظ على الحالة اللونية الأصلية واقتصر على التنظيف والوضوح والتباين والإضاءة.'
      : `حالة الألوان المطلوبة: ${s.colorMode}. نمط الألوان: ${s.colorStyle}. طبّق: ${join([...labels(s,'colorOptions'),...labels(s,'colorGuards')])}.`,
    `حافظ بدقة على: ${join(labels(s,'preserve')) || 'الهوية والملامح والعمر والتعبير والوضعية والخلفية'}.`,
    `تجنّب تمامًا: ${join(labels(s,'avoid')) || 'تغيير الهوية واختراع ملامح وتجميل مبالغ فيه'}.`,
    s.priorityIdentity ? 'الأولوية القصوى للحفاظ على الهوية والملامح الأصلية، قبل تحسين الجودة أو الألوان.' : '',
    s.customNotes.trim() ? `ملاحظات إضافية: ${s.customNotes.trim()}.` : '',
    `اجعل المظهر النهائي: ${s.finalLook}. اجعل مستوى وضوح الملامح ${s.sharpnessLevel}. الخلفية: ${s.backgroundImportance}.`,
    'النتيجة المطلوبة: صورة نظيفة وواضحة وطبيعية وعالية الدقة، خالية من التلف والكتابات والتشوهات، دون مظهر اصطناعي أو مولد.',
  ].filter(Boolean).join('\n\n')

  const english = [
    'Professionally restore this image while fully preserving the original identity, facial features, age, expression, pose, gaze, skin tone, clothing, and overall composition.',
    `Photo type: ${s.photoType}. People: ${s.peopleCount}. Primary focus: ${s.focusArea}.`,
    `Restoration level: ${s.restorationLevel}. General damage severity: ${severity}.`,
    `Repair and restoration actions: ${join([...labels(s,'repairClean'),...labels(s,'repairRebuild'),...labels(s,'repairEnhance'),...labels(s,'repairOutput')])}.`,
    `Natural facial enhancement: ${join([...labels(s,'faceDetails'),...labels(s,'faceNatural')])}.`,
    noColor ? 'Do not colorize or recolor. Preserve the original color state and limit work to cleaning, clarity, contrast, and lighting.' : `Color handling: ${s.colorMode}. Style: ${s.colorStyle}. Apply: ${join([...labels(s,'colorOptions'),...labels(s,'colorGuards')])}.`,
    `Strictly preserve: ${join(labels(s,'preserve'))}.`,
    `Avoid completely: ${join(labels(s,'avoid'))}.`,
    s.priorityIdentity ? 'Top priority: preserve the original identity and facial features before any quality enhancement.' : '',
    s.customNotes.trim() ? `Additional user notes: ${s.customNotes.trim()}.` : '',
    `Final look: ${s.finalLook}. Facial clarity: ${s.sharpnessLevel}. Background: ${s.backgroundImportance}.`,
  ].filter(Boolean).join('\n\n')

  if (s.promptLang === 'en') return english
  if (s.promptLang === 'both') return `النص العربي:\n\n${arabic}\n\n------------------------------\n\nEnglish Prompt:\n\n${english}`
  return arabic
}
