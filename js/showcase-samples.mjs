export const showcaseLanguages = ["es", "zh-Hans", "zh-Hant", "fr", "de", "ja", "ko", "pt", "vi", "id", "hi", "en"];

export const showcaseSamples = [
  {
    id: "phrasal-take-off",
    topic: "daily",
    source: "Our plane is about to take off, so I look forward to reading on the flight.",
    translations: {
      en: {
        fullTranslation: "Our flight is leaving very soon, so I am excited to spend the trip reading.",
        words: [
          { source: "plane", target: "aircraft" },
          { source: "be about to", target: "be on the point of" },
          { source: "take off", target: "leave the ground (phrasal verb)" },
          { source: "look forward to", target: "feel excited about (phrasal verb)" },
          { source: "reading", target: "the act of reading a book" },
          { source: "on the flight", target: "during the plane journey" }
        ]
      },
      "zh-Hans": {
        fullTranslation: "我们的飞机马上就要起飞了，所以我很期待在航班上看书。",
        words: [
          { source: "plane", target: "飞机（n.）" },
          { source: "is about to", target: "即将、马上要（短语）" },
          { source: "take off", target: "起飞（动词短语）" },
          { source: "look forward to", target: "期待、盼望（动词短语）" },
          { source: "reading", target: "阅读、看书（动名词）" },
          { source: "on the flight", target: "在航班上（介词短语）" }
        ]
      },
      "zh-Hant": {
        fullTranslation: "我們的飛機馬上就要起飛了，所以我很期待在班機上閱讀。",
        words: [
          { source: "plane", target: "飛機（n.）" },
          { source: "is about to", target: "即將、馬上要（片語）" },
          { source: "take off", target: "起飛（動詞片語）" },
          { source: "look forward to", target: "期待、盼望（動詞片語）" },
          { source: "reading", target: "閱讀、看書（動名詞）" },
          { source: "on the flight", target: "在班機上（介系詞片語）" }
        ]
      },
      es: {
        fullTranslation: "Nuestro avión está a punto de despegar, así que tengo ganas de leer durante el vuelo.",
        words: [
          { source: "plane", target: "avión (n.)" },
          { source: "is about to", target: "está a punto de" },
          { source: "take off", target: "despegar (verbo frasal)" },
          { source: "look forward to", target: "tener ganas de / esperar con ilusión" },
          { source: "reading", target: "leer (gerundio)" },
          { source: "on the flight", target: "durante el vuelo" }
        ]
      },
      fr: {
        fullTranslation: "Notre avion est sur le point de décoller, alors j'ai hâte de lire pendant le vol.",
        words: [
          { source: "plane", target: "avion (n.)" },
          { source: "is about to", target: "est sur le point de" },
          { source: "take off", target: "décoller (verbe à particule)" },
          { source: "look forward to", target: "avoir hâte de (locution)" },
          { source: "reading", target: "lire (gérondif)" },
          { source: "on the flight", target: "pendant le vol" }
        ]
      },
      de: {
        fullTranslation: "Unser Flugzeug hebt gleich ab, daher freue ich mich darauf, während des Fluges zu lesen.",
        words: [
          { source: "plane", target: "Flugzeug (n.)" },
          { source: "is about to", target: "ist dabei / gleich" },
          { source: "take off", target: "abheben (trennbares Verb)" },
          { source: "look forward to", target: "sich freuen auf (Wendung)" },
          { source: "reading", target: "zu lesen (Gerundium)" },
          { source: "on the flight", target: "während des Fluges" }
        ]
      },
      ja: {
        fullTranslation: "私たちの飛行機はもうすぐ離陸するので、機内で本を読むのが楽しみです。",
        words: [
          { source: "plane", target: "飛行機（名詞）" },
          { source: "is about to", target: "もうすぐ〜するところだ" },
          { source: "take off", target: "離陸する（句動詞）" },
          { source: "look forward to", target: "〜を楽しみにする（熟語）" },
          { source: "reading", target: "本を読むこと（動名詞）" },
          { source: "on the flight", target: "機内で・フライト中に" }
        ]
      },
      ko: {
        fullTranslation: "우리 비행기가 곧 이륙할 예정이라 비행 중에 책을 읽는 것이 기대됩니다.",
        words: [
          { source: "plane", target: "비행기 (명사)" },
          { source: "is about to", target: "곧 ~하려 하다" },
          { source: "take off", target: "이륙하다 (구동사)" },
          { source: "look forward to", target: "~을 기대하다 (숙어)" },
          { source: "reading", target: "독서하기 (동명사)" },
          { source: "on the flight", target: "비행 중에" }
        ]
      },
      pt: {
        fullTranslation: "Nosso avião está prestes a decolar, então mal posso esperar para ler durante o voo.",
        words: [
          { source: "plane", target: "avião (s.)" },
          { source: "is about to", target: "está prestes a" },
          { source: "take off", target: "decolar (verbo frasal)" },
          { source: "look forward to", target: "aguardar ansiosamente / mal poder esperar" },
          { source: "reading", target: "ler (gerúndio)" },
          { source: "on the flight", target: "durante o voo" }
        ]
      },
      vi: {
        fullTranslation: "Máy bay của chúng tôi sắp cất cánh rồi, nên tôi rất mong được đọc sách trên chuyến bay.",
        words: [
          { source: "plane", target: "máy bay (dt.)" },
          { source: "is about to", target: "sắp sửa (cụm từ)" },
          { source: "take off", target: "cất cánh (cụm động từ)" },
          { source: "look forward to", target: "mong chờ, háo hức (cụm động từ)" },
          { source: "reading", target: "việc đọc sách (danh động từ)" },
          { source: "on the flight", target: "trên chuyến bay" }
        ]
      },
      id: {
        fullTranslation: "Pesawat kami akan segera lepas landas, jadi saya tidak sabar untuk membaca selama penerbangan.",
        words: [
          { source: "plane", target: "pesawat (n.)" },
          { source: "is about to", target: "akan segera (frasa)" },
          { source: "take off", target: "lepas landas (kata kerja frasa)" },
          { source: "look forward to", target: "menantikan / tidak sabar (frasa)" },
          { source: "reading", target: "membaca (gerund)" },
          { source: "on the flight", target: "selama penerbangan" }
        ]
      },
      hi: {
        fullTranslation: "हमारा विमान अभी उड़ान भरने वाला है, इसलिए मैं सफ़र के दौरान पढ़ने के लिए उत्साहित हूँ।",
        words: [
          { source: "plane", target: "विमान (संज्ञा)" },
          { source: "is about to", target: "वाला है (वाक्यांश)" },
          { source: "take off", target: "उड़ान भरना (फ़्रेज़ल वर्ब)" },
          { source: "look forward to", target: "उत्सुकता से इंतज़ार करना" },
          { source: "reading", target: "पढ़ना (जेरंड)" },
          { source: "on the flight", target: "उड़ान के दौरान" }
        ]
      }
    }
  },
  {
    id: "phrasal-pick-up",
    topic: "reading",
    source: "When you read real sentences every day, you naturally pick up useful phrases in context.",
    translations: {
      en: {
        fullTranslation: "Reading authentic sentences daily helps you learn practical expressions without rote study.",
        words: [
          { source: "real sentences", target: "authentic, everyday sentences" },
          { source: "every day", target: "daily" },
          { source: "naturally", target: "without forcing it" },
          { source: "pick up", target: "learn informally (phrasal verb)" },
          { source: "useful phrases", target: "practical expressions" },
          { source: "in context", target: "inside real usage" }
        ]
      },
      "zh-Hans": {
        fullTranslation: "当你每天阅读真实句子时，就会在语境中自然习得实用的短语。",
        words: [
          { source: "real sentences", target: "真实句子（名词短语）" },
          { source: "every day", target: "每天（副词短语）" },
          { source: "naturally", target: "自然地（adv.）" },
          { source: "pick up", target: "自然学会、习得（动词短语）" },
          { source: "useful phrases", target: "实用短语（名词短语）" },
          { source: "in context", target: "在语境中（介词短语）" }
        ]
      },
      "zh-Hant": {
        fullTranslation: "當你每天閱讀真實句子時，就會在情境中自然習得實用的片語。",
        words: [
          { source: "real sentences", target: "真實句子（名詞片語）" },
          { source: "every day", target: "每天（副詞片語）" },
          { source: "naturally", target: "自然地（adv.）" },
          { source: "pick up", target: "自然學會、習得（動詞片語）" },
          { source: "useful phrases", target: "實用片語（名詞片語）" },
          { source: "in context", target: "在情境中（介系詞片語）" }
        ]
      },
      es: {
        fullTranslation: "Cuando lees frases reales cada día, absorbes expresiones útiles en contexto de forma natural.",
        words: [
          { source: "real sentences", target: "frases reales" },
          { source: "every day", target: "cada día / todos los días" },
          { source: "naturally", target: "de forma natural (adv.)" },
          { source: "pick up", target: "aprender sobre la marcha (verbo frasal)" },
          { source: "useful phrases", target: "expresiones útiles" },
          { source: "in context", target: "en contexto" }
        ]
      },
      fr: {
        fullTranslation: "En lisant de vraies phrases chaque jour, vous assimilez naturellement des expressions utiles en contexte.",
        words: [
          { source: "real sentences", target: "vraies phrases" },
          { source: "every day", target: "chaque jour" },
          { source: "naturally", target: "naturellement (adv.)" },
          { source: "pick up", target: "assimiler / apprendre sur le tas" },
          { source: "useful phrases", target: "expressions utiles" },
          { source: "in context", target: "en contexte" }
        ]
      },
      de: {
        fullTranslation: "Wenn du jeden Tag echte Sätze liest, eignest du dir nützliche Wendungen ganz natürlich im Kontext an.",
        words: [
          { source: "real sentences", target: "echte Sätze" },
          { source: "every day", target: "jeden Tag" },
          { source: "naturally", target: "ganz natürlich (adv.)" },
          { source: "pick up", target: "aufschnappen / sich aneignen" },
          { source: "useful phrases", target: "nützliche Wendungen" },
          { source: "in context", target: "im Kontext" }
        ]
      },
      ja: {
        fullTranslation: "毎日自然な英文を読んでいると、文脈の中で役立つフレーズが自然と身につきます。",
        words: [
          { source: "real sentences", target: "自然な文・実際の文" },
          { source: "every day", target: "毎日" },
          { source: "naturally", target: "自然と（副詞）" },
          { source: "pick up", target: "自然と身につける（句動詞）" },
          { source: "useful phrases", target: "役立つフレーズ" },
          { source: "in context", target: "文脈の中で" }
        ]
      },
      ko: {
        fullTranslation: "매일 실제 문장을 읽으면 문맥 속에서 유용한 표현을 자연스럽게 익히게 됩니다.",
        words: [
          { source: "real sentences", target: "실제 문장" },
          { source: "every day", target: "매일" },
          { source: "naturally", target: "자연스럽게 (부사)" },
          { source: "pick up", target: "자연스럽게 익히다 (구동사)" },
          { source: "useful phrases", target: "유용한 표현" },
          { source: "in context", target: "문맥 속에서" }
        ]
      },
      pt: {
        fullTranslation: "Quando você lê frases reais todos os dias, absorve expressões úteis no contexto naturalmente.",
        words: [
          { source: "real sentences", target: "frases reais" },
          { source: "every day", target: "todos os dias" },
          { source: "naturally", target: "naturalmente (adv.)" },
          { source: "pick up", target: "aprender na prática (verbo frasal)" },
          { source: "useful phrases", target: "expressões úteis" },
          { source: "in context", target: "no contexto" }
        ]
      },
      vi: {
        fullTranslation: "Khi đọc những câu thực tế mỗi ngày, bạn sẽ tự nhiên tiếp thu nhiều cụm từ hữu ích theo ngữ cảnh.",
        words: [
          { source: "real sentences", target: "những câu thực tế" },
          { source: "every day", target: "mỗi ngày" },
          { source: "naturally", target: "một cách tự nhiên (trạng từ)" },
          { source: "pick up", target: "tiếp thu tự nhiên (cụm động từ)" },
          { source: "useful phrases", target: "cụm từ hữu ích" },
          { source: "in context", target: "trong ngữ cảnh" }
        ]
      },
      id: {
        fullTranslation: "Saat Anda membaca kalimat nyata setiap hari, Anda secara alami menyerap frasa berguna dalam konteks.",
        words: [
          { source: "real sentences", target: "kalimat nyata" },
          { source: "every day", target: "setiap hari" },
          { source: "naturally", target: "secara alami (adv.)" },
          { source: "pick up", target: "mempelajari secara alami (frasa)" },
          { source: "useful phrases", target: "frasa berguna" },
          { source: "in context", target: "dalam konteks" }
        ]
      },
      hi: {
        fullTranslation: "जब आप रोज़ वास्तविक वाक्य पढ़ते हैं, तो संदर्भ में उपयोगी वाक्यांश स्वाभाविक रूप से सीख जाते हैं।",
        words: [
          { source: "real sentences", target: "वास्तविक वाक्य" },
          { source: "every day", target: "रोज़ / हर दिन" },
          { source: "naturally", target: "स्वाभाविक रूप से" },
          { source: "pick up", target: "सहज ही सीख लेना (फ़्रेज़ल वर्ब)" },
          { source: "useful phrases", target: "उपयोगी वाक्यांश" },
          { source: "in context", target: "संदर्भ में" }
        ]
      }
    }
  },
  {
    id: "phrasal-break-down",
    topic: "technology",
    source: "Good notes break down complex ideas into clear pieces you can review later.",
    translations: {
      en: {
        fullTranslation: "Well-written notes divide difficult concepts into simple parts for future review.",
        words: [
          { source: "Good notes", target: "well-organized notes" },
          { source: "break down", target: "divide into simpler parts (phrasal verb)" },
          { source: "complex ideas", target: "complicated concepts" },
          { source: "clear pieces", target: "easy-to-understand chunks" },
          { source: "review", target: "study again to remember" },
          { source: "later", target: "at a future time" }
        ]
      },
      "zh-Hans": {
        fullTranslation: "好的笔记会把复杂的概念拆解成清晰的模块，方便你以后复习。",
        words: [
          { source: "Good notes", target: "好的笔记" },
          { source: "break down", target: "拆解、分解（动词短语）" },
          { source: "complex ideas", target: "复杂的概念" },
          { source: "clear pieces", target: "清晰的模块" },
          { source: "review", target: "复习（v.）" },
          { source: "later", target: "以后、稍后（adv.）" }
        ]
      },
      "zh-Hant": {
        fullTranslation: "好的筆記會把複雜的概念拆解成清晰的區塊，方便你之後複習。",
        words: [
          { source: "Good notes", target: "好的筆記" },
          { source: "break down", target: "拆解、分解（動詞片語）" },
          { source: "complex ideas", target: "複雜的概念" },
          { source: "clear pieces", target: "清晰的區塊" },
          { source: "review", target: "複習（v.）" },
          { source: "later", target: "之後、稍後（adv.）" }
        ]
      },
      es: {
        fullTranslation: "Las buenas notas dividen las ideas complejas en partes claras que puedes repasar después.",
        words: [
          { source: "Good notes", target: "buenas notas" },
          { source: "break down", target: "desglosar / dividir (verbo frasal)" },
          { source: "complex ideas", target: "ideas complejas" },
          { source: "clear pieces", target: "partes claras" },
          { source: "review", target: "repasar (v.)" },
          { source: "later", target: "más tarde / después" }
        ]
      },
      fr: {
        fullTranslation: "De bonnes notes décomposent les idées complexes en éléments clairs faciles à réviser plus tard.",
        words: [
          { source: "Good notes", target: "de bonnes notes" },
          { source: "break down", target: "décomposer (verbe à particule)" },
          { source: "complex ideas", target: "idées complexes" },
          { source: "clear pieces", target: "éléments clairs" },
          { source: "review", target: "réviser (v.)" },
          { source: "later", target: "plus tard (adv.)" }
        ]
      },
      de: {
        fullTranslation: "Gute Notizen zerlegen komplexe Ideen in klare Bausteine, die du später wiederholen kannst.",
        words: [
          { source: "Good notes", target: "gute Notizen" },
          { source: "break down", target: "zerlegen / aufschlüsseln" },
          { source: "complex ideas", target: "komplexe Ideen" },
          { source: "clear pieces", target: "klare Bausteine" },
          { source: "review", target: "wiederholen (v.)" },
          { source: "later", target: "später (adv.)" }
        ]
      },
      ja: {
        fullTranslation: "良いメモは、複雑な考えをあとで復習しやすい分かりやすい要素に分解してくれます。",
        words: [
          { source: "Good notes", target: "良いメモ" },
          { source: "break down", target: "分解する（句動詞）" },
          { source: "complex ideas", target: "複雑な考え・概念" },
          { source: "clear pieces", target: "分かりやすい要素" },
          { source: "review", target: "復習する（動詞）" },
          { source: "later", target: "あとで（副詞）" }
        ]
      },
      ko: {
        fullTranslation: "좋은 노트는 복잡한 개념을 나중에 복습하기 쉬운 명확한 조각으로 나누어 줍니다.",
        words: [
          { source: "Good notes", target: "좋은 노트" },
          { source: "break down", target: "쪼개다, 분석하다 (구동사)" },
          { source: "complex ideas", target: "복잡한 개념" },
          { source: "clear pieces", target: "명확한 조각" },
          { source: "review", target: "복습하다 (동사)" },
          { source: "later", target: "나중에 (부사)" }
        ]
      },
      pt: {
        fullTranslation: "Boas anotações dividem ideias complexas em partes claras que você pode revisar depois.",
        words: [
          { source: "Good notes", target: "boas anotações" },
          { source: "break down", target: "dividir / decompor (verbo frasal)" },
          { source: "complex ideas", target: "ideias complexas" },
          { source: "clear pieces", target: "partes claras" },
          { source: "review", target: "revisar (v.)" },
          { source: "later", target: "mais tarde / depois" }
        ]
      },
      vi: {
        fullTranslation: "Ghi chú tốt sẽ chia nhỏ các ý tưởng phức tạp thành những phần rõ ràng để bạn ôn lại sau.",
        words: [
          { source: "Good notes", target: "ghi chú tốt" },
          { source: "break down", target: "chia nhỏ, phân tích (cụm động từ)" },
          { source: "complex ideas", target: "ý tưởng phức tạp" },
          { source: "clear pieces", target: "những phần rõ ràng" },
          { source: "review", target: "ôn tập lại (đt.)" },
          { source: "later", target: "về sau (trạng từ)" }
        ]
      },
      id: {
        fullTranslation: "Catatan yang baik memecah ide kompleks menjadi bagian-bagian jelas yang bisa Anda tinjau nanti.",
        words: [
          { source: "Good notes", target: "catatan yang baik" },
          { source: "break down", target: "memecah / menguraikan (frasa)" },
          { source: "complex ideas", target: "ide yang kompleks" },
          { source: "clear pieces", target: "bagian yang jelas" },
          { source: "review", target: "meninjau ulang (v.)" },
          { source: "later", target: "nanti (adv.)" }
        ]
      },
      hi: {
        fullTranslation: "अच्छे नोट्स जटिल विचारों को आसान हिस्सों में बाँट देते हैं जिन्हें आप बाद में दोहरा सकते हैं।",
        words: [
          { source: "Good notes", target: "अच्छे नोट्स" },
          { source: "break down", target: "टुकड़ों में बाँटना (फ़्रेज़ल वर्ब)" },
          { source: "complex ideas", target: "जटिल विचार" },
          { source: "clear pieces", target: "स्पष्ट हिस्से" },
          { source: "review", target: "दोहराना (क्रिया)" },
          { source: "later", target: "बाद में" }
        ]
      }
    }
  },
  {
    id: "phrasal-keep-track",
    topic: "business",
    source: "I keep track of new terms in a small notebook so they never slip my mind.",
    translations: {
      en: {
        fullTranslation: "I record new vocabulary in a compact notebook so I do not forget it.",
        words: [
          { source: "keep track of", target: "monitor and record (idiom)" },
          { source: "new terms", target: "newly learned words or vocabulary" },
          { source: "small notebook", target: "pocket-sized journal" },
          { source: "slip my mind", target: "be forgotten temporarily (idiom)" }
        ]
      },
      "zh-Hans": {
        fullTranslation: "我把新学到的术语记在小本子上，这样就不会把它们忘了。",
        words: [
          { source: "keep track of", target: "记录、持续追踪（习语）" },
          { source: "new terms", target: "新术语、新词汇" },
          { source: "small notebook", target: "小笔记本" },
          { source: "slip my mind", target: "被我忘掉（习语）" }
        ]
      },
      "zh-Hant": {
        fullTranslation: "我把新學到的術語記在小本子上，這樣就不會忘記它們。",
        words: [
          { source: "keep track of", target: "記錄、持續追蹤（習語）" },
          { source: "new terms", target: "新術語、新詞彙" },
          { source: "small notebook", target: "小筆記本" },
          { source: "slip my mind", target: "被我忘掉（習語）" }
        ]
      },
      es: {
        fullTranslation: "Llevo un registro de los términos nuevos en una libreta pequeña para que nunca se me olviden.",
        words: [
          { source: "keep track of", target: "llevar un registro de (modismo)" },
          { source: "new terms", target: "términos nuevos" },
          { source: "small notebook", target: "libreta pequeña" },
          { source: "slip my mind", target: "olvidárseme por completo (modismo)" }
        ]
      },
      fr: {
        fullTranslation: "Je note les nouveaux termes dans un petit carnet pour qu'ils ne me sortent jamais de l'esprit.",
        words: [
          { source: "keep track of", target: "suivre / consigner (expression)" },
          { source: "new terms", target: "nouveaux termes" },
          { source: "small notebook", target: "petit carnet" },
          { source: "slip my mind", target: "me sortir de l'esprit (expression)" }
        ]
      },
      de: {
        fullTranslation: "Ich halte neue Begriffe in einem kleinen Notizbuch fest, damit ich sie nie vergesse.",
        words: [
          { source: "keep track of", target: "festhalten / den Überblick behalten" },
          { source: "new terms", target: "neue Begriffe" },
          { source: "small notebook", target: "kleines Notizbuch" },
          { source: "slip my mind", target: "mir entfallen (Redewendung)" }
        ]
      },
      ja: {
        fullTranslation: "新しい用語をうっかり忘れないように、小さなノートに記録しています。",
        words: [
          { source: "keep track of", target: "記録・把握しておく（熟語）" },
          { source: "new terms", target: "新しい用語" },
          { source: "small notebook", target: "小さなノート" },
          { source: "slip my mind", target: "うっかり忘れる（熟語）" }
        ]
      },
      ko: {
        fullTranslation: "새로 배운 용어를 깜빡 잊지 않도록 작은 수첩에 기록해 둡니다.",
        words: [
          { source: "keep track of", target: "기록하고 관리하다 (숙어)" },
          { source: "new terms", target: "새로운 용어" },
          { source: "small notebook", target: "작은 수첩" },
          { source: "slip my mind", target: "깜빡 잊다 (숙어)" }
        ]
      },
      pt: {
        fullTranslation: "Eu anoto os termos novos em um caderninho para que nunca me escapem da memória.",
        words: [
          { source: "keep track of", target: "acompanhar / anotar (expressão)" },
          { source: "new terms", target: "novos termos" },
          { source: "small notebook", target: "caderninho" },
          { source: "slip my mind", target: "escapar da memória (expressão)" }
        ]
      },
      vi: {
        fullTranslation: "Tôi ghi chép các thuật ngữ mới vào một cuốn sổ nhỏ để chúng không bao giờ bị quên mất.",
        words: [
          { source: "keep track of", target: "theo dõi và ghi chép (thành ngữ)" },
          { source: "new terms", target: "thuật ngữ mới" },
          { source: "small notebook", target: "cuốn sổ nhỏ" },
          { source: "slip my mind", target: "bị quên bẵng đi (thành ngữ)" }
        ]
      },
      id: {
        fullTranslation: "Saya mencatat istilah baru di buku catatan kecil agar tidak pernah terlupa.",
        words: [
          { source: "keep track of", target: "mencatat / memantau (idiom)" },
          { source: "new terms", target: "istilah baru" },
          { source: "small notebook", target: "buku catatan kecil" },
          { source: "slip my mind", target: "terlupa begitu saja (idiom)" }
        ]
      },
      hi: {
        fullTranslation: "मैं नए शब्दों को एक छोटी कॉपी में लिख लेता हूँ ताकि वे मेरे दिमाग से न निकलें।",
        words: [
          { source: "keep track of", target: "हिसाब / रिकॉर्ड रखना (मुहावरा)" },
          { source: "new terms", target: "नए शब्द / पारिभाषिक पद" },
          { source: "small notebook", target: "छोटी कॉपी / नोटबुक" },
          { source: "slip my mind", target: "दिमाग से निकल जाना (मुहावरा)" }
        ]
      }
    }
  },
  {
    id: "idiom-worth-effort",
    topic: "culture",
    source: "Learning a language takes patience, yet every small breakthrough makes the effort pay off.",
    translations: {
      en: {
        fullTranslation: "Mastering a language requires time, but each little milestone makes all your work worthwhile.",
        words: [
          { source: "takes patience", target: "requires steady persistence" },
          { source: "yet", target: "however / but (conj.)" },
          { source: "small breakthrough", target: "meaningful step forward" },
          { source: "pay off", target: "bring good results (phrasal verb)" }
        ]
      },
      "zh-Hans": {
        fullTranslation: "学习一门语言需要耐心，但每一次小小的突破都会让付出得到回报。",
        words: [
          { source: "takes patience", target: "需要耐心（动词搭配）" },
          { source: "yet", target: "然而、但是（conj.）" },
          { source: "small breakthrough", target: "小小的突破（名词短语）" },
          { source: "pay off", target: "得到回报、值得（动词短语）" }
        ]
      },
      "zh-Hant": {
        fullTranslation: "學習一門語言需要耐心，但每一次小小的突破都會讓付出獲得回報。",
        words: [
          { source: "takes patience", target: "需要耐心（動詞搭配）" },
          { source: "yet", target: "然而、但是（conj.）" },
          { source: "small breakthrough", target: "小小的突破（名詞片語）" },
          { source: "pay off", target: "獲得回報、值得（動詞片語）" }
        ]
      },
      es: {
        fullTranslation: "Aprender un idioma requiere paciencia, pero cada pequeño avance hace que el esfuerzo valga la pena.",
        words: [
          { source: "takes patience", target: "requiere paciencia" },
          { source: "yet", target: "sin embargo / pero (conj.)" },
          { source: "small breakthrough", target: "pequeño avance" },
          { source: "pay off", target: "valer la pena / dar frutos (verbo frasal)" }
        ]
      },
      fr: {
        fullTranslation: "Apprendre une langue demande de la patience, mais chaque petite avancée rend l'effort payant.",
        words: [
          { source: "takes patience", target: "demande de la patience" },
          { source: "yet", target: "pourtant / mais (conj.)" },
          { source: "small breakthrough", target: "petite avancée" },
          { source: "pay off", target: "porter ses fruits / être payant" }
        ]
      },
      de: {
        fullTranslation: "Eine Sprache zu lernen braucht Geduld, doch jeder kleine Durchbruch lässt die Mühe sich lohnen.",
        words: [
          { source: "takes patience", target: "braucht Geduld" },
          { source: "yet", target: "doch / dennoch (conj.)" },
          { source: "small breakthrough", target: "kleiner Durchbruch" },
          { source: "pay off", target: "sich auszahlen / sich lohnen" }
        ]
      },
      ja: {
        fullTranslation: "語学の習得には忍耐がいりますが、小さなブレイクスルーのたびに努力が報われます。",
        words: [
          { source: "takes patience", target: "忍耐が必要だ" },
          { source: "yet", target: "それでも・しかし（接続詞）" },
          { source: "small breakthrough", target: "小さな突破口・進歩" },
          { source: "pay off", target: "報われる・成果が出る（句動詞）" }
        ]
      },
      ko: {
        fullTranslation: "언어를 배우는 데는 인내가 필요하지만, 작은 돌파구 하나하나가 노력을 보람 있게 만듭니다.",
        words: [
          { source: "takes patience", target: "인내가 필요하다" },
          { source: "yet", target: "하지만 / 그럼에도 (접속사)" },
          { source: "small breakthrough", target: "작은 돌파구" },
          { source: "pay off", target: "결실을 맺다 / 보람이 있다 (구동사)" }
        ]
      },
      pt: {
        fullTranslation: "Aprender um idioma exige paciência, mas cada pequeno avanço faz o esforço valer a pena.",
        words: [
          { source: "takes patience", target: "exige paciência" },
          { source: "yet", target: "no entanto / mas (conj.)" },
          { source: "small breakthrough", target: "pequeno avanço" },
          { source: "pay off", target: "valer a pena / dar retorno (verbo frasal)" }
        ]
      },
      vi: {
        fullTranslation: "Học một ngôn ngữ đòi hỏi sự kiên nhẫn, nhưng mỗi bước đột phá nhỏ đều khiến nỗ lực trở nên xứng đáng.",
        words: [
          { source: "takes patience", target: "đòi hỏi sự kiên nhẫn" },
          { source: "yet", target: "nhưng / tuy nhiên (liên từ)" },
          { source: "small breakthrough", target: "bước đột phá nhỏ" },
          { source: "pay off", target: "được đền đáp xứng đáng (cụm động từ)" }
        ]
      },
      id: {
        fullTranslation: "Mempelajari bahasa membutuhkan kesabaran, namun setiap terobosan kecil membuat usaha terbayar.",
        words: [
          { source: "takes patience", target: "membutuhkan kesabaran" },
          { source: "yet", target: "namun / tetapi (konj.)" },
          { source: "small breakthrough", target: "terobosan kecil" },
          { source: "pay off", target: "terbayar / membuahkan hasil (frasa)" }
        ]
      },
      hi: {
        fullTranslation: "भाषा सीखने में धैर्य लगता है, फिर भी हर छोटी सफलता मेहनत को सार्थक बना देती है।",
        words: [
          { source: "takes patience", target: "धैर्य लगता है" },
          { source: "yet", target: "फिर भी (समुच्चयबोधक)" },
          { source: "small breakthrough", target: "छोटी सफलता / प्रगति" },
          { source: "pay off", target: "रंग लाना / सार्थक होना (फ़्रेज़ल वर्ब)" }
        ]
      }
    }
  }
];

export function getShowcaseResult(sampleId, targetLanguage) {
  const sample = showcaseSamples.find(entry => entry.id === sampleId) || showcaseSamples[0];
  const target = showcaseLanguages.includes(targetLanguage) ? targetLanguage : "es";
  const translation = sample.translations[target] || sample.translations.es;
  return {
    source: sample.source,
    sourceLanguage: "en",
    targetLanguage: target,
    fullTranslation: translation.fullTranslation,
    words: translation.words.map((word, index) => ({
      index,
      source: word.source,
      target: word.target
    }))
  };
}
