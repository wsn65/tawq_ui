/* TAWQ reporter app strings. Add a language by adding one block with the same keys. */
window.TAWQ_I18N = {
  langs: [
    { code: 'ar', name: 'العربية', dir: 'rtl' },
    { code: 'en', name: 'English', dir: 'ltr' }
  ],
  s: {
    ar: {
      tag: 'البحث والإنقاذ البحري', heroT: 'بلّغ عن مفقود في البحر', heroS: 'تحدّث أو اكتب بلغتك، ويصل بلاغك لفريق الإنقاذ مباشرة مع منطقة بحث محسوبة.',
      agent: 'تحدّث مع مساعد طَوْق', agentS: 'بالصوت أو الكتابة — يسألك ما يحتاجه المنقذون', form: 'نموذج سريع', track: 'تتبّع بلاغي', emerg: 'طوارئ: 911 · حرس الحدود 994',
      lang: 'اللغة', back: 'رجوع', chatT: 'مساعد طَوْق', chatPh: 'اكتب أو اضغط الميكروفون…', send: 'إرسال', listening: 'أستمع…', addPin: 'حدّد الموقع',
      greet: 'أنا مساعد الإنقاذ في طَوْق. أخبرني ماذا حدث: من المفقود، وأين شوهد آخر مرة؟', noAgent: 'المساعد غير متاح هنا. استخدم النموذج السريع.',
      formT: 'بلاغ جديد', describe: 'صف ما حدث', describePh: 'مثال: سقط شخص من القارب قرب العوامة الحمراء قبل ٢٠ دقيقة، يلبس سترة نجاة برتقالية',
      evType: 'نوع الحادثة', ev_mob: 'سقوط من قارب', ev_swimmer: 'سبّاح مفقود', ev_diver: 'غوّاص مفقود', ev_boat: 'قارب معطّل', ev_jetski: 'جت سكي', ev_other: 'أخرى',
      people: 'عدد الأشخاص', flot: 'سترة نجاة؟', yes: 'نعم', no: 'لا', unk: 'لا أعرف', lastSeen: 'آخر ظهور (دقائق مضت)', loc: 'آخر موقع معروف', locNone: 'لم يُحدَّد بعد', pickMap: 'حدّد على الخريطة', pinT: 'اضغط على الخريطة لتحديد آخر موقع', ok: 'تم', cancel: 'إلغاء',
      contact: 'رقم التواصل', analyze: 'حلّل البلاغ', analyzing: 'جارٍ التحليل…', reviewT: 'راجع التفاصيل', reviewS: 'استخرجها طَوْق من بلاغك — عدّل أي خطأ قبل الإرسال.',
      f_event: 'الحادثة', f_target: 'المفقود', f_desc: 'الوصف', f_last: 'آخر ظهور', f_loc: 'الموقع', f_refs: 'أجسام مرجعية', f_people: 'الأشخاص', f_flot: 'سترة نجاة',
      edit: 'تعديل', confirm: 'تأكيد وإرسال', needWhere: 'باقي خطوة: حدّد وين آخر مرة شفته', needWhat: 'باقي خطوة: اختر وش صار', sending: 'جارٍ الإرسال…', trackT: 'بلاغك', live: 'فريق الإنقاذ يرى بلاغك مباشرة', none: 'لا يوجد بلاغ من هذا الجهاز بعد.',
      st_new: 'استلام البلاغ', st_confirmed: 'تأكيد فريق الإنقاذ', st_dispatched: 'إطلاق الدرون', st_searching: 'البحث بالصور', st_found: 'تم العثور', st_closed: 'أُغلق البلاغ',
      addInfo: 'أضف معلومة للفريق', addPh: 'معلومة جديدة…', safety: 'ابقَ قرب هاتفك. لا تدخل الماء بنفسك. لوّح بشيء ملوّن إن رأيت الدرون.', team: 'رسائل الفريق', filed: 'تم إرسال البلاغ', minAgo: 'دقيقة', speak: 'استمع'
    },
    en: {
      tag: 'Maritime search & rescue', heroT: 'Report someone missing at sea', heroS: 'Speak or type in your language. Your report reaches the rescue team instantly, with a calculated search area.',
      agent: 'Talk to the TAWQ assistant', agentS: 'Voice or text — it asks what rescuers need', form: 'Quick form', track: 'Track my report', emerg: 'Emergency: 911 · Border Guard 994',
      lang: 'Language', back: 'Back', chatT: 'TAWQ assistant', chatPh: 'Type or tap the mic…', send: 'Send', listening: 'Listening…', addPin: 'Pin location',
      greet: "I'm TAWQ's rescue assistant. Tell me what happened: who is missing, and where were they last seen?", noAgent: 'The assistant is not available here. Please use the quick form.',
      formT: 'New report', describe: 'Describe what happened', describePh: 'e.g. A man fell off our boat near the red buoy 20 minutes ago, orange life jacket',
      evType: 'Type of incident', ev_mob: 'Man overboard', ev_swimmer: 'Missing swimmer', ev_diver: 'Missing diver', ev_boat: 'Disabled boat', ev_jetski: 'Jet ski', ev_other: 'Other',
      people: 'People involved', flot: 'Life jacket?', yes: 'Yes', no: 'No', unk: "Don't know", lastSeen: 'Last seen (minutes ago)', loc: 'Last known position', locNone: 'Not set yet', pickMap: 'Pick on map', pinT: 'Tap the map at the last known position', ok: 'Done', cancel: 'Cancel',
      contact: 'Contact number', analyze: 'Analyze report', analyzing: 'Analyzing…', reviewT: 'Check the details', reviewS: 'TAWQ extracted these from your report — fix anything wrong before sending.',
      f_event: 'Incident', f_target: 'Missing', f_desc: 'Description', f_last: 'Last seen', f_loc: 'Position', f_refs: 'Reference objects', f_people: 'People', f_flot: 'Life jacket',
      edit: 'Edit', confirm: 'Confirm & send', needWhere: 'One step left: mark where they were last seen', needWhat: 'One step left: choose what happened', sending: 'Sending…', trackT: 'Your report', live: 'The rescue team sees your report live', none: 'No report from this device yet.',
      st_new: 'Report received', st_confirmed: 'Confirmed by rescue team', st_dispatched: 'Drone launched', st_searching: 'Searching imagery', st_found: 'Person found', st_closed: 'Case closed',
      addInfo: 'Add information for the team', addPh: 'New information…', safety: 'Stay by your phone. Do not enter the water yourself. Wave something bright if you see the drone.', team: 'Team messages', filed: 'Report sent', minAgo: 'min', speak: 'Listen'
    }
  }
};
/* App flow strings */
(function () {
  const add = {
    ar: { reportBtn: 'أبلغ عن حالة طارئة', reportS: 'أقل من دقيقة — ٤ خطوات بسيطة', whereT: 'أين شوهد آخر مرة؟', whereS: 'حرّك الخريطة ليقع الدبوس على المكان، أو اضغط على أي نقطة.', searchPh: 'ابحث عن شاطئ أو مدينة أو ميناء', precise: 'مدى الدقة', confirmLoc: 'تأكيد هذا المكان', whatT: 'ماذا حدث؟', detT: 'تفاصيل قليلة', optional: 'اختياري', whenT: 'متى شوهد آخر مرة؟', justNow: 'الآن', review: 'مراجعة', skip: 'تخطَّ', navHome: 'الرئيسية', navAgent: 'المساعد', navMine: 'بلاغاتي', noResults: 'لا توجد نتائج', stepOf: 'الخطوة', of: 'من', area: 'منطقة البحث', change: 'تغيير', zoomIn: 'تكبير', zoomOut: 'تصغير' },
    en: { reportBtn: 'Report an emergency', reportS: 'Under a minute — 4 simple steps', whereT: 'Where were they last seen?', whereS: 'Move the map so the pin sits on the spot, or tap any point.', searchPh: 'Search a beach, city or port', precise: 'How precise?', confirmLoc: 'Confirm this spot', whatT: 'What happened?', detT: 'A few details', optional: 'optional', whenT: 'When were they last seen?', justNow: 'Just now', review: 'Review', skip: 'Skip', navHome: 'Home', navAgent: 'Assistant', navMine: 'My reports', noResults: 'No place found', stepOf: 'Step', of: 'of', area: 'Search area', change: 'Change', zoomIn: 'Zoom in', zoomOut: 'Zoom out' }
  };
  Object.keys(add).forEach((k) => Object.assign(window.TAWQ_I18N.s[k], add[k]));
})();
/* v3 strings: voice agent, location access, live search, team chat */
(function () {
  const add = {
    ar: { talkT: 'تحدّث مع طَوْق', talkS: 'قل وش صار بلغتك ولهجتك — وطَوْق يعبّي البلاغ عنك', tapSpeak: 'اضغط وتكلّم', tapStop: 'اضغط إذا خلّصت', connecting: 'جارٍ الاتصال…', listeningV: 'أسمعك…', thinking: 'لحظة…', speaking: 'طَوْق يتكلّم', endV: 'إنهاء', typeHere: 'أو اكتب هنا…', filled: 'البلاغ حتى الآن', sendNow: 'راجع وأرسل', myLoc: 'استخدم موقعي الحالي', locating: 'جارٍ تحديد موقعك…', locOk: 'تم تحديد الموقع من جوالك', locBlocked: 'الوصول للموقع غير متاح هنا. ابحث عن مكان أو حرّك الخريطة.', locDenied: 'تم رفض إذن الموقع. ابحث عن مكان أو حرّك الخريطة.', locWhy: 'يُستخدم موقعك لهذا البلاغ فقط.', liveT: 'البحث المباشر', dronesN: 'درون يبحث', covered: 'من المنطقة تمت تغطيتها', sighting: 'رصد محتمل — الفريق يتحقق منه الآن', foundMsg: 'الفريق عثر على الشخص. المساعدة في الطريق.', chatT: 'رسائل فريق الإنقاذ', chatPh2: 'اكتب لفريق الإنقاذ…', voiceBy: 'الصوت: ElevenLabs', voiceByC: 'الصوت: Claude', noVoice: 'الصوت غير متاح هنا — اكتب بدلاً منه.', navTalk: 'طَوْق', you: 'أنت', team: 'الفريق' },
    en: { talkT: 'Talk to Tawq', talkS: 'Say what happened in your language — Tawq fills in the report for you', tapSpeak: 'Tap and speak', tapStop: 'Tap when you finish', connecting: 'Connecting…', listeningV: 'Listening…', thinking: 'One moment…', speaking: 'Tawq is speaking', endV: 'End', typeHere: 'Or type here…', filled: 'Report so far', sendNow: 'Review & send', myLoc: 'Use my current location', locating: 'Finding your location…', locOk: 'Location set from your phone', locBlocked: "Location access isn't allowed here. Search a place or drag the map.", locDenied: 'Location permission was denied. Search a place or drag the map.', locWhy: 'Used only for this report.', liveT: 'Live search', dronesN: 'drones searching', covered: 'of the area covered', sighting: 'Possible sighting — the team is checking it now', foundMsg: 'The team found the person. Help is on the way.', chatT: 'Messages with the rescue team', chatPh2: 'Write to the rescue team…', voiceBy: 'Voice: ElevenLabs', voiceByC: 'Voice: Claude', noVoice: "Voice isn't available here — type instead.", navTalk: 'Tawq', you: 'You', team: 'Team' }
  };
  Object.keys(add).forEach((k) => Object.assign(window.TAWQ_I18N.s[k], add[k]));
})();
/* hands-free voice keys */
(function () {
  const S = window.TAWQ_I18N.s;
  Object.assign(S.ar, { alwaysOn: 'طَوْق يسمعك — تكلّم في أي وقت', micOff: 'الميكروفون مقفل — اضغط لتشغيله', tapAny: 'اضغط أي مكان ليبدأ طَوْق بالاستماع', micBlocked: 'الميكروفون محجوب. افتح قائمة «الأذونات» في هذه الصفحة واسمح بالإملاء، أو اسمح للمتصفح باستخدام الميكروفون.', micUnavail: 'الإملاء الصوتي غير متاح لحسابك أو لهذه اللغة — اكتب بدلاً منه.', micBrowser: 'الصوت لا يعمل في هذا العرض. افتح الصفحة في Chrome أو Edge على الكمبيوتر (أو النافذة الرئيسية لتطبيق Claude) — أو اكتب.', micBusy: 'الميكروفون مشغول الآن — حاول بعد لحظة.', micFail: 'تعذّر تشغيل الميكروفون — اضغط للمحاولة مرة أخرى.', tapResume: 'توقف الاستماع — اضغط أي مكان للمتابعة', micPaused: 'أوقفت الاستماع — اضغط للمتابعة', muteMic: 'إيقاف الاستماع', unmuteMic: 'تشغيل الاستماع' });
  Object.assign(S.en, { alwaysOn: 'Tawq is listening — speak any time', micOff: 'Microphone off — tap to turn on', tapAny: 'Tap anywhere and Tawq starts listening', micBlocked: "The microphone is blocked. Open this page's Permissions menu and allow dictation, or let the browser use the microphone.", micUnavail: "Voice dictation isn't available for this account or language — type instead.", micBrowser: "Voice doesn't work in this view. Open the page in Chrome or Edge on a computer (or the Claude app's main window) — or type.", micBusy: 'The microphone is busy — try again in a moment.', micFail: "Couldn't start the microphone — tap to try again.", tapResume: 'Listening paused — tap anywhere to continue', micPaused: 'You stopped listening — tap to continue', muteMic: 'Stop listening', unmuteMic: 'Start listening' });
})();
(function () {
  const S = window.TAWQ_I18N.s;
  Object.assign(S.ar, { callT: 'تكلّم مع طَوْق بمكالمة صوتية', callS: 'الميكروفون ما يشتغل داخل هذه المعاينة. افتح مكالمة طَوْق (بنفس الصوت واللهجة) في تبويب جديد، وبعد ما تخلص ارجع هنا وخلّ التطبيق يعبّي البلاغ من المكالمة.', callGo: 'ابدأ مكالمة صوتية مع طَوْق', callFill: 'عبّي بلاغي من المكالمة', callBack: 'بعد ما تنهي المكالمة ارجع واضغط «عبّي بلاغي من المكالمة».', callLoading: 'جارٍ قراءة المكالمة…', callNoConn: 'ربط ElevenLabs غير متاح هنا — افتح الصفحة على claude.ai مع ربط ElevenLabs في الإعدادات.', callFail: 'تعذّر قراءة المكالمة — حاول مرة ثانية.', callNone: 'ما لقيت مكالمة جديدة. ابدأ المكالمة أولاً ثم ارجع.', callWait: 'المكالمة لسه تُعالج — انتظر ثواني وحاول مرة ثانية.', callDone: 'تم تعبئة البلاغ من المكالمة. راجعه وأرسله.' });
  Object.assign(S.en, { callT: 'Talk to Tawq in a voice call', callS: "The microphone can't run inside this preview. Open a Tawq voice call (same voice and dialects) in a new tab; when you finish, come back and let the app fill the report from the call.", callGo: 'Start a voice call with Tawq', callFill: 'Fill my report from the call', callBack: 'When the call ends, come back and tap “Fill my report from the call”.', callLoading: 'Reading the call…', callNoConn: 'The ElevenLabs connection isn’t available here — open the page on claude.ai with ElevenLabs connected in Settings.', callFail: "Couldn't read the call — try again.", callNone: 'No new call found. Start the call first, then come back.', callWait: 'The call is still being processed — wait a few seconds and try again.', callDone: 'Report filled from the call. Check it and send.' });
})();
(function () {
  const S = window.TAWQ_I18N.s;
  Object.assign(S.ar, { hostT: 'الصوت يشتغل في نسخة التطبيق المستضافة', hostS: 'معاينة Claude تمنع الميكروفون. في النسخة المستضافة طَوْق (صوت منى من ElevenLabs) يسمعك طول الوقت داخل التطبيق ويعبّي البلاغ وأنت تتكلم.', hostGo: 'افتح تطبيق طَوْق' });
  Object.assign(S.en, { hostT: 'Voice works in the hosted app', hostS: "Claude's preview blocks the microphone. In the hosted app, Tawq (the ElevenLabs Mona voice) listens the whole time inside the app and fills the report while you talk.", hostGo: 'Open the Tawq app' });
})();
(function () {
  const S = window.TAWQ_I18N.s;
  Object.assign(S.ar, { chatLog: 'المحادثة', tapOrb: 'اضغط على طَوْق', moreInfo: 'تفاصيل إضافية' });
  Object.assign(S.en, { chatLog: 'Conversation', tapOrb: 'Tap Tawq', moreInfo: 'More details' });
})();
