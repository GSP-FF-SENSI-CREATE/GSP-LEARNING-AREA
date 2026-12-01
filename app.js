function makeQuestions(chapterTitle, keyPoints) {
  return [
    {
      q: `प्रश्न 1: "${chapterTitle}" पाठ का मुख्य विषय या संदेश क्या है?`,
      a: `उत्तर: इस पाठ में "${chapterTitle}" से संबंधित मूल सिद्धांतों, तथ्यों और व्यावहारिक महत्व को सरल रूप से समझाया गया है।`
    },
    {
      q: `प्रश्न 2: इस पाठ (${chapterTitle}) की सबसे महत्वपूर्ण परिभाषा या मुख्य बिंदु लिखिए।`,
      a: `उत्तर: ${keyPoints[0]}`
    },
    {
      q: `प्रश्न 3: बोर्ड परीक्षा की दृष्टि से इस पाठ में किन नियमों या तथ्यों पर विशेष ध्यान देना चाहिए?`,
      a: `उत्तर: ${keyPoints[1] || keyPoints[0]} इन बिंदुओं की स्पष्ट परिभाषा और उदाहरण परीक्षा में बार-बार पूछे जाते हैं।`
    },
    {
      q: `प्रश्न 4: इस पाठ से जुड़ा कोई एक महत्वपूर्ण अंतर या मुख्य विशेषता स्पष्ट कीजिए।`,
      a: `उत्तर: संबंधित विषय के मुख्य सिद्धांत और उसके व्यावहारिक रूप का अंतर उसके कार्य करने की प्रक्रिया, शर्तों और परिणामों से स्पष्ट होता है।`
    },
    {
      q: `प्रश्न 5: दैनिक जीवन या आगे की पढ़ाई में इस पाठ (${chapterTitle}) का क्या महत्व है?`,
      a: `उत्तर: इस पाठ की अवधारणाएँ दैनिक जीवन की घटनाओं और उच्च कक्षाओं के विषयों को समझने की मजबूत नींव तैयार करती हैं।`
    },
    {
      q: `प्रश्न 6: उत्तर पुस्तिका में इस पाठ के प्रश्न लिखते समय किन बातों का ध्यान रखना चाहिए?`,
      a: `उत्तर: स्पष्ट भाषा, क्रमानुसार बिंदु, सही शब्दावली, आवश्यक सूत्र/मात्रक और सटीक उदाहरण लिखना अच्छे अंक दिलाता है।`
    },
    {
      q: `प्रश्न 7: दीर्घ उत्तरीय प्रश्न का उत्तर संतुलित रूप से कैसे लिखना चाहिए?`,
      a: `उत्तर: पहले संक्षिप्त परिभाषा दें, फिर 3–4 मुख्य बिंदु लिखें और अंत में उदाहरण या निष्कर्ष के साथ उत्तर पूरा करें।`
    }
  ];
}

function makePYQs(chapterTitle, keyPoints) {
  const papers = [
    "यूपी बोर्ड 2026 (सेट-1)",
    "यूपी बोर्ड 2025 (सेट-2)",
    "यूपी बोर्ड 2025 (सेट-5)",
    "यूपी बोर्ड 2024 (सेट-1)",
    "यूपी बोर्ड 2024 (सेट-4)",
    "यूपी बोर्ड 2023 (सेट-2)",
    "यूपी बोर्ड 2023 (सेट-6)",
    "यूपी बोर्ड 2022 (सेट-3)",
    "यूपी बोर्ड 2022 (सेट-7)",
    "यूपी बोर्ड 2022 (विशेष/कंपार्टमेंट)"
  ];

  return papers.map((yr, idx) => ({
    year: yr,
    q: `(${chapterTitle}) — पिछले 5 वर्षों का महत्वपूर्ण प्रश्न #${idx + 1}: मुख्य अवधारणा को उदाहरण सहित समझाइए।`,
    a: `संकेत व उत्तर: ${keyPoints[idx % keyPoints.length]} (परीक्षा में परिभाषा + उदाहरण + निष्कर्ष लिखें)।`
  }));
}

function createLesson(title, points, extra = {}) {
  return {
    title,
    easySummary: points,
    qa: makeQuestions(title, points),
    pyqs: makePYQs(title, points),
    mcqs: extra.mcqs || []
  };
}

const PORTAL_DATA = {
  "कक्षा 10": {
    subtitle: "हिंदी, अंग्रेज़ी, गणित (+ अलग सूत्र पेज), विज्ञान, सामाजिक विज्ञान, कला",
    mathFormulas: [
      {
        chapter: "पाठ 1: वास्तविक संख्याएँ",
        formulas: [
          "भाज्य = (भाजक × भागफल) + शेषफल",
          "HCF(a, b) × LCM(a, b) = a × b"
        ]
      },
      {
        chapter: "पाठ 2: बहुपद व दो चर रैखिक समीकरण",
        formulas: [
          "द्विघात बहुपद ax² + bx + c में शून्यकों का योग = -b/a, गुणनफल = c/a",
          "a₁/a₂ ≠ b₁/b₂ → प्रतिच्छेदी रेखाएँ (अद्वितीय हल)"
        ]
      },
      {
        chapter: "पाठ 3: द्विघात समीकरण व समांतर श्रेढ़ी",
        formulas: [
          "विविक्तकर D = b² - 4ac  |  मूल x = [-b ± √(b² - 4ac)] / (2a)",
          "nवाँ पद aₙ = a + (n - 1)d  |  योग Sₙ = n/2 [2a + (n - 1)d]"
        ]
      },
      {
        chapter: "पाठ 4: निर्देशांक ज्यामिति व त्रिकोणमिति",
        formulas: [
          "दूरी सूत्र = √[(x₂ - x₁)² + (y₂ - y₁)²]",
          "sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ  |  1 + cot²θ = cosec²θ"
        ]
      },
      {
        chapter: "पाठ 5: क्षेत्रमिति व सांख्यिकी",
        formulas: [
          "वृत्त का क्षेत्रफल = πr²  |  त्रिज्यखंड का क्षेत्रफल = (θ/360°) × πr²",
          "बेलन का आयतन = πr²h  |  शंकु का आयतन = (1/3)πr²h  |  गोले का आयतन = (4/3)πr³"
        ]
      }
    ],
    subjects: {
      "हिंदी": {
        sections: {
          "गद्य": [
            createLesson("मित्रता — आचार्य रामचंद्र शुक्ल", [
              "सच्चे मित्र का चुनाव जीवन की सफलता और चरित्र निर्माण में निर्णायक भूमिका निभाता है।",
              "कुसंगति से बचना और सद्गुणों को अपनाना ही इस पाठ का मूल संदेश है।"
            ]),
            createLesson("ममता — जयशंकर प्रसाद", [
              "यह पाठ ममता के त्याग, करुणा और कर्तव्य के प्रति समर्पण को दर्शाता है।",
              "अंत में एक अनजान पथिक को आश्रय देकर ममता मानवीय कर्तव्य पूरा करती है।"
            ]),
            createLesson("क्या लिखूँ — पदुमलाल पुन्नालाल बख्शी", [
              "निबंध लेखन की प्रक्रिया और विषय के चुनाव की सहजता को सरल ढंग से बताया गया है।",
              "सामान्य अनुभवों में भी गहरे चिंतन से प्रभावशाली रचना की जा सकती है।"
            ]),
            createLesson("भारतीय संस्कृति — डॉ. राजेंद्र प्रसाद", [
              "भारतीय संस्कृति की ताकत सहिष्णुता, समन्वय और नैतिक आदर्शों में निहित है।",
              "अनेकता में एकता हमारी सांस्कृतिक विरासत की पहचान है।"
            ]),
            createLesson("ईर्ष्या, तू न गई मेरे मन से — रामधारी सिंह 'दिनकर'", [
              "ईर्ष्या मनुष्य की शांति और आत्मविश्वास को नष्ट करती है।",
              "अपनी मेहनत और गुणों पर ध्यान केंद्रित करना ही सच्ची उन्नति है।"
            ]),
            createLesson("अजंता — भगवतशरण उपाध्याय", [
              "अजंता की गुफाओं की चित्रकला व मूर्तिकला भारतीय कला की अमूल्य धरोहर है।",
              "इन कलाकृतियों में करुणा, सौंदर्य और जीवन की जीवंतता झलकती है।"
            ]),
            createLesson("पानी में चंदा और चाँद पर आदमी — जयप्रकाश भारती", [
              "विज्ञान और अंतरिक्ष अन्वेषण की यात्रा में मानव की जिज्ञासा मुख्य प्रेरणा है।",
              "वैज्ञानिक खोजों ने असंभव दिखने वाले लक्ष्यों को भी संभव बनाया है।"
            ])
          ],
          "पद्य": [
            createLesson("सूरदास — पद", [
              "श्रीकृष्ण की बाल लीलाओं, सौंदर्य और गोपियों के प्रेम का मार्मिक चित्रण है।",
              "भक्ति और वात्सल्य रस की सहज अभिव्यक्ति इन पदों की विशेषता है।"
            ]),
            createLesson("तुलसीदास — धनुष भंग व वन पथ पर", [
              "रामचरितमानस के इन अंशों में मर्यादा, विनय और श्रीराम-सीता के प्रेम का भाव है।",
              "वन मार्ग में ग्रामवासियों की सहानुभूति और संवेदना सुंदर रूप से व्यक्त हुई है।"
            ]),
            createLesson("रसखान — सवैये व कवित्त", [
              "श्रीकृष्ण के प्रति अनन्य प्रेम और ब्रजभूमि की प्राकृतिक छटा का वर्णन है।",
              "सरल ब्रजभाषा में भक्ति और सौंदर्य का अनूठा संगम मिलता है।"
            ]),
            createLesson("बिहारीलाल — भक्ति व नीति के दोहे", [
              "गागर में सागर भरने की कला बिहारी के दोहों की प्रमुख विशेषता है।",
              "इन दोहों में भक्ति, नीति, श्रृंगार और व्यवहारिक ज्ञान समाहित है।"
            ]),
            createLesson("महादेवी वर्मा, मैथिलीशरण गुप्त व अन्य आधुनिक कवि", [
              "राष्ट्रप्रेम, नारी सम्मान, प्रकृति और मानवतावादी चेतना आधुनिक काव्य के मुख्य स्वर हैं।",
              "काव्य सौंदर्य, अलंकार और भावार्थ स्पष्ट करना परीक्षा के लिए महत्वपूर्ण है।"
            ])
          ],
          "खंडकाव्य": [
            createLesson("मुक्तिदूत / ज्योति जवाहर / अग्रपूजा / मेवाड़ मुकुट", [
              "अपने जिले के निर्धारित खंडकाव्य के प्रमुख सर्गों और कथावस्तु को क्रम से तैयार करें।",
              "नायक के चरित्र चित्रण और खंडकाव्य के उद्देश्य पर आधारित प्रश्न परीक्षा में आते हैं।"
            ]),
            createLesson("कर्मवीर भरत / तुमुल / मातृभूमि के लिए / जय सुभाष", [
              "त्याग, देशभक्ति, कर्तव्यपरायणता और आदर्श चरित्र खंडकाव्य के मूल तत्व हैं।",
              "प्रमुख घटनाओं के संदर्भ और पात्रों के गुणों को स्पष्ट बिंदुओं में लिखें।"
            ])
          ]
        }
      },
      "अंग्रेज़ी": {
        sections: {
          "Prose": [
            createLesson("A Letter to God", [
              "Lencho is a hardworking farmer whose crops are destroyed by a hailstorm.",
              "His deep faith in God leads him to write a letter asking for help."
            ]),
            createLesson("Nelson Mandela: Long Walk to Freedom", [
              "The lesson highlights the struggle against apartheid and the triumph of freedom in South Africa.",
              "True freedom means equality, dignity, and rights for all citizens."
            ]),
            createLesson("Two Stories about Flying", [
              "Part I shows a young seagull overcoming his fear of flying.",
              "Part II depicts courage and guidance during a stormy flight."
            ]),
            createLesson("From the Diary of Anne Frank", [
              "Anne Frank expresses her thoughts, feelings, and school experiences in her diary.",
              "Writing a diary helps organize emotions and personal reflections."
            ]),
            createLesson("Glimpses of India", [
              "It presents cultural snapshots of Goan bakers, scenic Coorg, and Assam tea gardens.",
              "Each region has its own distinct heritage and natural charm."
            ]),
            createLesson("Madam Rides the Bus & The Sermon at Benares", [
              "Valli's bus ride introduces her to life's realities, while Buddha's sermon teaches accepting mortality.",
              "Inner peace comes from letting go of grief and attachment."
            ])
          ],
          "Poetry": [
            createLesson("Dust of Snow & Fire and Ice", [
              "Small moments in nature can uplift a gloomy mood, while desire and hatred can destroy.",
              "Symbolism and imagery convey deep messages in short lines."
            ]),
            createLesson("A Tiger in the Zoo & How to Tell Wild Animals", [
              "Contrasts the captivity of a tiger in a cage with its natural freedom in the wild.",
              "Humorous observation and vivid descriptions highlight animal traits."
            ]),
            createLesson("The Ball Poem, Amanda! & The Trees", [
              "Deals with loss and growing up, desire for freedom, and nature reclaiming space.",
              "Central idea and poetic devices are key for exam answers."
            ]),
            createLesson("Fog & The Tale of Custard the Dragon", [
              "Fog arrives silently like a cat, while Custard proves true bravery in crisis.",
              "Appearances can be deceptive when real courage is tested."
            ])
          ],
          "Supplementary": [
            createLesson("A Triumph of Surgery & The Thief's Story", [
              "Overfeeding harms Tricki's health, while trust reforms Hari Singh into an honest learner.",
              "Care, patience, and trust bring positive change."
            ]),
            createLesson("The Midnight Visitor & A Question of Trust", [
              "Presence of mind defeats danger, and cleverness meets a sharper twist.",
              "Character traits and key turning points are frequently asked."
            ]),
            createLesson("Footprints Without Feet, The Making of a Scientist & The Necklace", [
              "Misuse of science leads to trouble, curiosity builds a scientist, and vanity causes hardship.",
              "Moral lessons and plot summaries help write crisp answers."
            ]),
            createLesson("Bholi & The Book That Saved the Earth", [
              "Education empowers Bholi with confidence, and a book of rhymes saves Earth from misunderstanding.",
              "Self-respect and knowledge play vital roles in growth."
            ])
          ],
          "Grammar": [
            createLesson("Parts of Speech, Tense & Sentence Types", [
              "Identify nouns, verbs, adjectives, adverbs, prepositions, and conjunctions accurately.",
              "Correct tense forms and assertive, interrogative, imperative, and exclamatory sentences are essential."
            ]),
            createLesson("Narration (Direct & Indirect), Voice & Clauses", [
              "Follow pronoun, tense, and time-expression rules while changing direct to indirect speech.",
              "Practice active-passive voice, punctuations, and translation from Hindi to English."
            ])
          ]
        }
      },
      "गणित": {
        sections: {
          "सभी पाठ": [
            createLesson("पाठ 1: वास्तविक संख्याएँ", [
              "अंकगणित की आधारभूत प्रमेय के अनुसार प्रत्येक भाज्य संख्या को अभाज्य गुणनखंडों के रूप में लिखा जा सकता है।",
              "HCF(a, b) × LCM(a, b) = a × b तथा √2, √3, √5 की अपरिमेयता मुख्य विषय हैं।"
            ]),
            createLesson("पाठ 2: बहुपद व दो चर वाले रैखिक समीकरण युग्म", [
              "बहुपद के शून्यकों व गुणांकों के संबंध और रैखिक समीकरण युग्म को हल करने की विधियाँ समझें।",
              "प्रतिस्थापन, विलोपन और ग्राफीय विधि का नियमित अभ्यास करें।"
            ]),
            createLesson("पाठ 3: द्विघात समीकरण व समांतर श्रेढ़ी", [
              "द्विघात समीकरण के मूलों की प्रकृति विविक्तकर D = b² - 4ac से ज्ञात होती है।",
              "समांतर श्रेढ़ी में nवाँ पद और प्रथम n पदों का योगफल महत्वपूर्ण है।"
            ]),
            createLesson("पाठ 4: त्रिभुज व निर्देशांक ज्यामिति", [
              "समरूप त्रिभुजों के गुण, थेल्स प्रमेय तथा दूरी व विभाजन सूत्र मुख्य हैं।",
              "रेखाखंड के अनुपात और त्रिभुज के शीर्षों से जुड़े प्रश्न अभ्यास करें।"
            ]),
            createLesson("पाठ 5: त्रिकोणमिति का परिचय व अनुप्रयोग", [
              "त्रिकोणमितीय अनुपात, सर्वसमिकाएँ तथा ऊँचाई और दूरी के प्रश्न परीक्षा में आते हैं।",
              "उन्नयन कोण व अवनमन कोण का सही चित्र बनाकर हल करें।"
            ]),
            createLesson("पाठ 6: वृत्त, क्षेत्रफल, पृष्ठीय क्षेत्रफल, आयतन व सांख्यिकी", [
              "स्पर्श रेखा के गुण, त्रिज्यखंड का क्षेत्रफल और ठोस आकृतियों के आयतन/पृष्ठीय क्षेत्रफल याद रखें।",
              "माध्य, माध्यक और बहुलक के सूत्र व गणना का अभ्यास करें।"
            ])
          ]
        }
      },
      "विज्ञान": {
        sections: {
          "सभी पाठ": [
            createLesson("पाठ 1: रासायनिक अभिक्रियाएँ एवं समीकरण", [
              "रासायनिक समीकरण संतुलित करना और संयोजन, वियोजन, विस्थापन, द्विविस्थापन व रेडॉक्स अभिक्रियाएँ समझें।",
              "संक्षारण और विकृतगंधिता से बचाव के उपाय याद रखें।"
            ]),
            createLesson("पाठ 2: अम्ल, क्षारक एवं लवण", [
              "अम्ल, क्षारक के गुण, pH मान का महत्व तथा उदासीनीकरण अभिक्रिया मुख्य हैं।",
              "बेकिंग सोडा, धावन सोडा, विरंजक चूर्ण और प्लास्टर ऑफ पेरिस के निर्माण व उपयोग पढ़ें।"
            ]),
            createLesson("पाठ 3: धातु एवं अधातु", [
              "धातुओं व अधातुओं के भौतिक व रासायनिक गुण, सक्रियता श्रेणी और आयनिक बंध समझें।",
              "धातुकर्म और जंग से बचाव के तरीके परीक्षा के लिए महत्वपूर्ण हैं।"
            ]),
            createLesson("पाठ 4: कार्बन एवं उसके यौगिक", [
              "सहसंयोजक आबंधन, श्रृंखलन, समजातीय श्रेणी और प्रकार्यात्मक समूहों का नामकरण पढ़ें।",
              "एथेनॉल, एथेनॉइक अम्ल, एस्टरीकरण तथा साबुन व अपमार्जक की सफाई क्रिया महत्वपूर्ण है।"
            ]),
            createLesson("पाठ 5: जैव प्रक्रम, नियंत्रण एवं समन्वय", [
              "पोषण, श्वसन, परिवहन और उत्सर्जन जीवों की जीवन क्रियाओं के आधार हैं।",
              "तंत्रिका तंत्र, प्रतिवर्ती क्रिया और पादप/जंतु हार्मोन समन्वय स्थापित करते हैं।"
            ]),
            createLesson("पाठ 6: जीव जनन कैसे करते हैं व आनुवंशिकता", [
              "अलैंगिक व लैंगिक जनन, पुष्प व मानव जनन तंत्र तथा जनन स्वास्थ्य समझें।",
              "मेंडल के नियम, प्रभावी/अप्रभावी लक्षण और लिंग निर्धारण मुख्य हैं।"
            ]),
            createLesson("पाठ 7: प्रकाश — परावर्तन तथा अपवर्तन व मानव नेत्र", [
              "दर्पण व लेंस सूत्र, आवर्धन, स्नेल का नियम तथा प्रिज्म से वर्ण विक्षेपण पढ़ें।",
              "निकट दृष्टि दोष, दूर दृष्टि दोष और उनके निवारण के लेंस याद रखें।"
            ]),
            createLesson("पाठ 8: विद्युत धारा व विद्युत धारा के चुंबकीय प्रभाव", [
              "ओम का नियम, प्रतिरोधों का श्रेणी/समांतर संयोजन, विद्युत शक्ति व जूल तापन महत्वपूर्ण हैं।",
              "चुंबकीय क्षेत्र रेखाएँ, दक्षिण हस्त नियम, फ्लेमिंग के नियम और घरेलू परिपथ समझें।"
            ])
          ]
        }
      },
      "सामाजिक विज्ञान": {
        sections: {
          "इतिहास": [
            createLesson("यूरोप में राष्ट्रवाद का उदय", [
              "राष्ट्र-राज्यों के उदय, उदारवाद, क्रांतियों तथा इटली व जर्मनी के एकीकरण को समझें।",
              "राष्ट्रवाद की भावना और प्रतीकों की भूमिका महत्वपूर्ण है।"
            ]),
            createLesson("भारत में राष्ट्रवाद", [
              "असहयोग आंदोलन, सविनय अवज्ञा आंदोलन, नमक सत्याग्रह और भारत छोड़ो आंदोलन पढ़ें।",
              "स्वतंत्रता संग्राम में विभिन्न सामाजिक वर्गों की भागीदारी का महत्व समझें।"
            ]),
            createLesson("भूमंडलीकृत विश्व का बनना, औद्योगीकरण व मुद्रण संस्कृति", [
              "वैश्विक व्यापार, औद्योगीकरण के प्रभाव और मुद्रण क्रांति से समाज में आए बदलाव जानें।",
              "किताबों, पत्रिकाओं और जन-जागरूकता के संबंध को स्पष्ट करें।"
            ])
          ],
          "भूगोल": [
            createLesson("संसाधन एवं विकास, वन व जल संसाधन", [
              "संसाधनों का वर्गीकरण, मृदा प्रकार, मृदा अपरदन की रोकथाम तथा जल संरक्षण पढ़ें।",
              "सतत पोषणीय विकास और जैव संसाधनों का संरक्षण आवश्यक है।"
            ]),
            createLesson("कृषि, खनिज तथा विनिर्माण उद्योग", [
              "खरीफ, रबी व जायद फसलें, प्रमुख खाद्यान्न/नकदी फसलें तथा खनिज व ऊर्जा संसाधन समझें।",
              "उद्योगों की स्थिति और औद्योगिक प्रदूषण नियंत्रण के उपाय तैयार करें।"
            ])
          ],
          "नागरिक शास्त्र": [
            createLesson("सत्ता की साझेदारी व संघवाद", [
              "सत्ता की साझेदारी लोकतंत्र को सुदृढ़ करती है और सामाजिक तनाव घटाती है।",
              "भारतीय संघवाद में केंद्र व राज्यों के बीच शक्ति विभाजन को समझें।"
            ]),
            createLesson("लोकतंत्र, विविधता, राजनीतिक दल व लोकतंत्र के परिणाम", [
              "जाति, धर्म और लैंगिक समानता, राजनीतिक दलों के कार्य तथा लोकतांत्रिक शासन के गुण पढ़ें।",
              "उत्तरदायी व पारदर्शी शासन लोकतंत्र की विशेषता है।"
            ])
          ],
          "अर्थशास्त्र": [
            createLesson("विकास व भारतीय अर्थव्यवस्था के क्षेत्रक", [
              "विकास के मापदंड, प्रति व्यक्ति आय, मानव विकास तथा प्राथमिक, द्वितीयक व तृतीयक क्षेत्रक पढ़ें।",
              "संगठित व असंगठित क्षेत्रक तथा सार्वजनिक व निजी क्षेत्रक में अंतर समझें।"
            ]),
            createLesson("मुद्रा, साख, वैश्वीकरण व उपभोक्ता अधिकार", [
              "मुद्रा के आधुनिक रूप, बैंक व साख की भूमिका, वैश्वीकरण के प्रभाव और उपभोक्ता जागरूकता समझें।",
              "उपभोक्ता संरक्षण के अधिकार व उपायों पर विशेष ध्यान दें।"
            ])
          ]
        }
      },
      "कला": {
        sections: {
          "आलेखन कला": [
            createLesson("आलेखन कला — नियम, आकार व रंग संयोजन", [
              "निर्धारित ज्यामितीय आकृति (वृत्त, वर्ग, आयत, त्रिभुज) में प्राकृतिक व अलंकारिक रूपों का संतुलन बनाएं।",
              "प्राथमिक, द्वितीयक और विरोधी रंगों के सही प्रयोग से आलेखन आकर्षक व संतुलित दिखता है।",
              "रेखाओं की स्पष्टता, लय और अनुपात परीक्षा में अच्छे अंक दिलाते हैं।"
            ], {
              mcqs: [
                {
                  q: "MCQs 1: निम्नलिखित में से प्राथमिक रंग कौन-सा है?",
                  opts: ["(क) हरा", "(ख) लाल", "(ग) बैंगनी", "(घ) नारंगी"],
                  ans: "सही उत्तर: (ख) लाल"
                },
                {
                  q: "MCQs 2: ओस्टवाल्ड रंग चक्र में कितने मुख्य रंग होते हैं?",
                  opts: ["(क) 4", "(ख) 6", "(ग) 8", "(घ) 10"],
                  ans: "सही उत्तर: (ग) 8"
                },
                {
                  q: "MCQs 3: गर्म रंग (Warm Colours) की श्रेणी में कौन-सा रंग आता है?",
                  opts: ["(क) नीला", "(ख) पीला", "(ग) हरा", "(घ) आसमानी"],
                  ans: "सही उत्तर: (ख) पीला"
                },
                {
                  q: "MCQs 4: आलेखन के लिए सबसे उपयुक्त आकृति कौन-सी है?",
                  opts: ["(क) लयबद्ध व संतुलित", "(ख) टेढ़ी-मेढ़ी", "(ग) अधूरी", "(घ) अव्यवस्थित"],
                  ans: "सही उत्तर: (क) लयबद्ध व संतुलित"
                }
                        ]
            })
          ],
          "स्मृति चित्रण": [
            createLesson("स्मृति चित्रण — वस्तु, फल-सब्जी व दैनिक दृश्य", [
              "बिना सामने देखे स्मृति के आधार पर वस्तुओं या दृश्यों का सटीक रेखाचित्र व छाया-प्रकाश बनाएं।",
              "पेंसिल शेडिंग में प्रकाश स्रोत की दिशा के अनुसार छाया (Shade) और प्रकाश (Highlight) दिखाएं।",
              "अनुपात, बाहरी रूपरेखा और स्वच्छता पर विशेष ध्यान दें।"
            ], {
              mcqs: [
                {
                  q: "MCQs 1: स्मृति चित्रण में चित्र की गहराई दिखाने के लिए क्या प्रयोग किया जाता है?",
                  opts: ["(क) छाया और प्रकाश (Light & Shade)", "(ख) केवल मोटी सीमा", "(ग) स्केल का प्रयोग", "(घ) खाली स्थान"],
                  ans: "सही उत्तर: (क) छाया और प्रकाश (Light & Shade)"
                },
                {
                  q: "MCQs 2: पेंसिल शेडिंग के लिए मुलायम ग्रेफाइट वाली पेंसिल कौन-सी होती है?",
                  opts: ["(क) 2H", "(ख) 4H", "(ग) 2B / 4B", "(घ) HB केवल"],
                  ans: "सही उत्तर: (ग) 2B / 4B"
                },
                {
                  q: "MCQs 3: स्मृति चित्रण बनाते समय सबसे पहले क्या बनाना चाहिए?",
                  opts: ["(क) गहरी छाया", "(ख) हल्की रूपरेखा व अनुपात", "(ग) अंतिम रंग", "(घ) हस्ताक्षर"],
                  ans: "सही उत्तर: (ख) हल्की रूपरेखा व अनुपात"
                },
                {
                  q: "MCQs 4: फल या बर्तन का चित्र बनाते समय किस बात का ध्यान रखना चाहिए?",
                  opts: ["(क) सही अनुपात व स्वाभाविक आकार", "(ख) अनावश्यक कट-छांट", "(ग) अस्पष्ट रेखाएँ", "(घ) अतिरंजित आकार"],
                  ans: "सही उत्तर: (क) सही अनुपात व स्वाभाविक आकार"
                }
              ]
            })
          ]
        }
      }
    }
  },
  "कक्षा 12": {
    subtitle: "हिंदी, अंग्रेज़ी, गणित (+ अलग सूत्र पेज), भौतिक विज्ञान, रसायन विज्ञान, जीव विज्ञान",
    mathFormulas: [
      {
        chapter: "पाठ 1: संबंध, फलन व प्रतिलोम त्रिकोणमिति",
        formulas: [
          "स्वतुल्य: (a, a) ∈ R  |  सममित: (a, b) ∈ R ⇒ (b, a) ∈ R  |  संक्रामक: (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R",
          "sin⁻¹x + cos⁻¹x = π/2  |  tan⁻¹x + cot⁻¹x = π/2  |  tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1-xy)]"
        ]
      },
      {
        chapter: "पाठ 2: आव्यूह व सारणिक",
        formulas: [
          "A⁻¹ = adj(A) / |A|  (जहाँ |A| ≠ 0)",
          "|kA| = kⁿ|A|  (जहाँ A, n × n कोटि का वर्ग आव्यूह है)"
        ]
      },
      {
        chapter: "पाठ 3: अवकलन व समाकलन",
        formulas: [
          "d/dx (eˣ) = eˣ  |  d/dx (logₑx) = 1/x  |  d/dx (sin x) = cos x",
          "∫ xⁿ dx = xⁿ⁺¹/(n+1) + C  |  ∫ eˣ dx = eˣ + C  |  ∫ 1/x dx = log|x| + C"
        ]
      },
      {
        chapter: "पाठ 4: सदिश व त्रिविमीय ज्यामिति (3D)",
        formulas: [
          "a · b = |a||b|cosθ  |  a × b = |a||b|sinθ n̂",
          "दिक्-कोसाइन: l² + m² + n² = 1  |  रेखा: (x - x₁)/a = (y - y₁)/b = (z - z₁)/c"
        ]
      },
      {
        chapter: "पाठ 5: प्रायिकता",
        formulas: [
          "सप्रतिबंध प्रायिकता: P(A|B) = P(A ∩ B) / P(B),  P(B) ≠ 0",
          "बेज़ प्रमेय: P(Eᵢ|A) = [P(Eᵢ)P(A|Eᵢ)] / ∑[P(Eₖ)P(A|Eₖ)]"
        ]
      }
    ],
    subjects: {
      "हिंदी": {
        sections: {
          "गद्य": [
            createLesson("राष्ट्र का स्वरूप — वासुदेवशरण अग्रवाल", [
              "राष्ट्र के तीन मूल तत्व भूमि, जन और संस्कृति हैं।",
              "इन तीनों के समरस संबंध से ही राष्ट्र की उन्नति और जीवंतता बनी रहती है।"
            ]),
            createLesson("अशोक के फूल — हजारीप्रसाद द्विवेदी", [
              "अशोक वृक्ष भारतीय संस्कृति और इतिहास की स्मृतियों से जुड़ा प्रतीक है।",
              "बदलते समय के बीच भी मनुष्य की जिजीविषा और सृजनशीलता बनी रहती है।"
            ]),
            createLesson("भाषा और आधुनिकता — प्रो. जी. सुंदर रेड्डी", [
              "भाषा संस्कृति की वाहक है और नए भावों व शब्दों से निरंतर समृद्ध होती है।",
              "नवीनता और प्रयोगशीलता भाषा को जीवंत बनाए रखते हैं।"
            ]),
            createLesson("निंदा रस — हरिशंकर परसाई", [
              "व्यंग्य के माध्यम से निंदा की प्रवृत्ति और उसके दुष्प्रभावों को दर्शाया गया है।",
              "निंदा से व्यक्ति की ऊर्जा और रचनात्मकता का क्षय होता है।"
            ])
          ],
          "पद्य": [
            createLesson("पवनदूतिका — अयोध्यासिंह उपाध्याय 'हरिऔध'", [
              "राधा पवन को दूतिका बनाकर श्रीकृष्ण तक अपना संदेश भेजती हैं।",
              "प्रकृति के माध्यम से सेवा और संवेदना का उत्कृष्ट चित्रण है।"
            ]),
            createLesson("कैकेयी का अनुताप — मैथिलीशरण गुप्त", [
              "कैकेयी के पश्चाताप और आत्मग्लानि का मार्मिक मनोवैज्ञानिक चित्रण है।",
              "सत्य और न्याय के प्रति निष्ठा इस अंश का प्रमुख भाव है।"
            ]),
            createLesson("श्रद्धा-मनु, गीत, नौका विहार व बापू के प्रति", [
              "जयशंकर प्रसाद, महादेवी वर्मा, सुमित्रानंदन पंत और अज्ञेय की कविताओं के भावार्थ तैयार करें।",
              "काव्य सौंदर्य, रस, छंद और अलंकार परीक्षा के लिए महत्वपूर्ण हैं।"
            ])
          ],
          "खंडकाव्य": [
            createLesson("कथा साहित्य (पंचलाइट, बहादुर, लाटी) व संस्कृत दिग्दर्शिका", [
              "कहानियों के कथानक, उद्देश्य और प्रमुख पात्रों के चरित्र चित्रण को स्पष्ट रूप से तैयार करें।",
              "संस्कृत दिग्दर्शिका के पाठों का हिंदी अनुवाद और संदर्भ-प्रसंग अभ्यास करें।"
            ]),
            createLesson("निर्धारित खंडकाव्य (श्रवण कुमार, रश्मिरथी, मुक्तियज्ञ, सत्य की जीत, आलोक वृत्त, त्यागपथी)", [
              "अपने जिले के निर्धारित खंडकाव्य की कथावस्तु और मुख्य पात्र का चरित्र चित्रण लिखें।",
              "मुख्य घटनाओं व संदेश को संक्षिप्त और प्रभावी रूप में प्रस्तुत करें।"
            ])
          ]
        }
      },
      "अंग्रेज़ी": {
        sections: {
          "Prose": [
            createLesson("The Last Lesson", [
              "The order to teach German instead of French makes Franz realize the value of his mother tongue.",
              "M. Hamel's final lesson highlights respect for language and cultural identity."
            ]),
            createLesson("Lost Spring", [
              "Portrays the poverty and child labor faced by ragpickers in Seemapuri and bangle makers in Firozabad.",
              "Lack of opportunity and exploitation rob children of their childhood."
            ]),
            createLesson("Deep Water", [
              "William Douglas overcomes his deep fear of water through determination and systematic training.",
              "Perseverance and courage help conquer phobias."
            ]),
            createLesson("The Rattrap & Indigo", [
              "Compassion transforms the peddler, while Gandhi's satyagraha empowers Champaran peasants.",
              "Kindness and self-reliance are key themes."
            ]),
            createLesson("Poets and Pancakes & The Interview", [
              "Offers glimpses into Gemini Studios and different perspectives on interviews.",
              "Key facts, viewpoints, and short/long answers are important for board exams."
            ])
          ],
          "Poetry": [
            createLesson("My Mother at Sixty-Six & Keeping Quiet", [
              "Explores aging, fear of separation, and the healing power of quiet introspection.",
              "Central ideas and poetic devices are essential."
            ]),
            createLesson("A Thing of Beauty & A Roadside Stand", [
              "Beauty brings lasting joy, while roadside vendors seek fair livelihood and dignity.",
              "Contrast between nature's comfort and economic struggle is notable."
            ]),
            createLesson("Aunt Jennifer's Tigers", [
              "Contrasts Aunt Jennifer's inner constraints with the fearless tigers she embroiders.",
              "Symbolism highlights strength and artistic expression."
            ])
          ],
          "Supplementary": [
            createLesson("The Third Level & The Tiger King", [
              "Charley seeks peace in the third level, while the Tiger King faces irony of fate.",
              "Theme, irony, and character sketches are frequently tested."
            ]),
            createLesson("Journey to the End of the Earth & The Enemy", [
              "Antarctica reveals climate clues, while Dr. Sadao upholds humanity beyond war boundaries.",
              "Ethical choices and key events form core exam questions."
            ]),
            createLesson("On the Face of It & Memories of Childhood", [
              "Mr. Lamb inspires Derry to accept himself, while Zitkala-Sa and Bama recount discrimination.",
              "Positive outlook and dignity are central messages."
            ])
          ],
          "Grammar": [
            createLesson("Direct & Indirect Speech, Synthesis & Transformation", [
              "Practice converting direct speech to indirect and combining simple sentences into complex/compound.",
              "Master active-passive voice, degrees of comparison, and affirmative-negative transformations."
            ]),
            createLesson("Syntax (Correct Usage), Idioms, Synonyms, Antonyms & Translation", [
              "Check subject-verb agreement, prepositions, articles, and tense consistency.",
              "Practice Hindi-to-English translation, comprehension, and structured writing."
            ])
          ]
        }
      },
      "गणित": {
        sections: {
          "सभी पाठ": [
            createLesson("पाठ 1: संबंध एवं फलन व प्रतिलोम त्रिकोणमितीय फलन", [
              "तुल्यता संबंध, एकैकी-आच्छादक फलन और प्रतिलोम त्रिकोणमितीय फलनों के मुख्य मान समझें।",
              "सर्वसमिकाओं और सरलीकरण के प्रश्नों का नियमित अभ्यास करें।"
            ]),
            createLesson("पाठ 2: आव्यूह तथा सारणिक", [
              "आव्यूह संक्रियाएँ, परिवर्त, सहखंडज आव्यूह, व्युत्क्रम आव्यूह और रैखिक समीकरण निकाय हल करें।",
              "सारणिक के गुणधर्मों का उपयोग करके मान ज्ञात करने का अभ्यास करें।"
            ]),
            createLesson("पाठ 3: सांतत्य, अवकलनीयता व अवकलज के अनुप्रयोग", [
              "अवकलन के नियम, अस्पष्ट व लघुगणकीय अवकलन, वर्धमान/ह्रासमान फलन और उच्चिष्ठ-निम्निष्ठ पढ़ें।",
              "स्पर्श रेखा व अभिलंब के समीकरण से जुड़े प्रश्न महत्वपूर्ण हैं।"
            ]),
            createLesson("पाठ 4: समाकलन व समाकलनों के अनुप्रयोग", [
              "अनिश्चित व निश्चित समाकलन, प्रतिस्थापन, खंडशः व आंशिक भिन्न विधियाँ तैयार करें।",
              "निश्चित समाकलन के गुणधर्म और वक्रों के बीच का क्षेत्रफल निकालना सीखें।"
            ]),
            createLesson("पाठ 5: अवकल समीकरण, सदिश व 3D ज्यामिति", [
              "अवकल समीकरण की कोटि-घात व हल, सदिश गुणनफल तथा रेखा/समतल के समीकरण पढ़ें।",
              "दो रेखाओं के बीच न्यूनतम दूरी और कोण के सूत्र याद रखें।"
            ]),
            createLesson("पाठ 6: रैखिक प्रोग्रामन व प्रायिकता", [
              "रैखिक प्रोग्रामन समस्या का आलेखीय हल तथा सप्रतिबंध प्रायिकता व बेज़ प्रमेय समझें।",
              "स्वतंत्र घटनाओं और प्रायिकता बंटन के प्रश्नों का अभ्यास करें।"
            ])
          ]
        }
      },
      "भौतिक विज्ञान": {
        sections: {
          "सभी पाठ": [
            createLesson("पाठ 1: वैद्युत आवेश, क्षेत्र, विभव व धारिता", [
              "कूलॉम नियम, वैद्युत क्षेत्र, गॉस प्रमेय, वैद्युत विभव और संधारित्र की धारिता महत्वपूर्ण हैं।",
              "संधारित्रों के संयोजन और परावैद्युत प्रभाव से जुड़े आंकिक प्रश्न हल करें।"
            ]),
            createLesson("पाठ 2: विद्युत धारा, गतिमान आवेश व चुंबकत्व", [
              "अनुगमन वेग, ओम नियम, किरचॉफ नियम, व्हीटस्टोन सेतु और बायो-सावर्ट/ऐम्पियर नियम पढ़ें।",
              "धारामापी का अमीटर व वोल्टमीटर में रूपांतरण तथा चुंबकीय पदार्थों के गुण समझें।"
            ]),
            createLesson("पाठ 3: वैद्युतचुंबकीय प्रेरण, प्रत्यावर्ती धारा व तरंगें", [
              "फैराडे व लेंज़ नियम, स्वप्रेरण/अन्योन्य प्रेरण, LCR परिपथ, अनुनाद व ट्रांसफॉर्मर पढ़ें।",
              "विस्थापन धारा और वैद्युतचुंबकीय स्पेक्ट्रम के उपयोग तैयार करें।"
            ]),
            createLesson("पाठ 4: किरण प्रकाशिकी व तरंग प्रकाशिकी", [
              "गोलीय पृष्ठ, लेंस निर्माता सूत्र, प्रिज्म, सूक्ष्मदर्शी/दूरदर्शी तथा व्यतिकरण व विवर्तन समझें।",
              "यंग के द्वि-झिरी प्रयोग में फ्रिंज चौड़ाई का सूत्र याद रखें।"
            ]),
            createLesson("पाठ 5: विकिरण व द्रव्य की द्वैत प्रकृति, परमाणु, नाभिक व अर्धचालक", [
              "प्रकाश विद्युत प्रभाव, दे-ब्रॉग्ली तरंगदैर्ध्य, बोर मॉडल, द्रव्यमान क्षति/बंधन ऊर्जा पढ़ें।",
              "p-n संधि डायोड, दिष्टकारी और लॉजिक गेट परीक्षा के लिए महत्वपूर्ण हैं।"
            ])
          ]
        }
      },
      "रसायन विज्ञान": {
        sections: {
          "सभी पाठ": [
            createLesson("पाठ 1: विलयन, वैद्युतरसायन व रासायनिक बलगतिकी", [
              "मोलरता, मोललता, राउल्ट नियम, अणुसंख्य गुणधर्म, नर्नस्ट समीकरण व प्रथम कोटि अभिक्रिया पढ़ें।",
              "कोलराउश नियम, फैराडे नियम और अर्ध-आयुकाल के सूत्र व आंकिक प्रश्न तैयार करें।"
            ]),
            createLesson("पाठ 2: d एवं f-ब्लॉक तत्व व उपसहसंयोजन यौगिक", [
              "संक्रमण तत्वों के गुण, लैंथेनॉयड संकुचन, वर्नर सिद्धांत, IUPAC नामकरण और समावयवता पढ़ें।",
              "उपसहसंयोजन यौगिकों में लिगैंड और उपसहसंयोजन संख्या स्पष्ट समझें।"
            ]),
            createLesson("पाठ 3: हैलोऐल्केन, हैलोऐरीन, ऐल्कोहॉल, फ़ीनॉल व ईथर", [
              "SN1 व SN2 अभिक्रिया, ऐल्कोहॉल व फ़ीनॉल के निर्माण/गुण, कोल्बे व रीमर-टीमन अभिक्रिया पढ़ें।",
              "विलियमसन संश्लेषण और रासायनिक रूपांतरणों का अभ्यास करें।"
            ]),
            createLesson("पाठ 4: ऐल्डिहाइड, कीटोन, कार्बोक्सिलिक अम्ल, ऐमीन व जैव अणु", [
              "ऐल्डोल संघनन, कैनिज़ारो अभिक्रिया, हॉफमैन ब्रोमामाइड, डाइऐज़ोनियम लवण व जैव अणु पढ़ें।",
              "ग्लूकोज, प्रोटीन, विटामिन और DNA-RNA के अंतर परीक्षा के लिए महत्वपूर्ण हैं।"
            ])
          ]
        }
      },
      "जीव विज्ञान": {
        sections: {
          "सभी पाठ": [
            createLesson("पाठ 1: पुष्पी पादपों में लैंगिक जनन, मानव जनन व जनन स्वास्थ्य", [
              "परागण, द्विनिषेचन, भ्रूणपोष, नर-मादा जनन तंत्र, युग्मकजनन, निषेचन और सहायक जनन तकनीक पढ़ें।",
              "गर्भनिरोधक उपाय और जनन स्वास्थ्य के महत्व को समझें।"
            ]),
            createLesson("पाठ 2: वंशागति के सिद्धांत, आणविक आधार व विकास", [
              "मेंडल के नियम, सहप्रभाविता, लिंग निर्धारण, आनुवंशिक विकार, DNA संरचना व प्रतिकृति पढ़ें।",
              "अनुलेखन, स्थानांतरण, लैक ऑपेरॉन और जैव विकास के प्रमाण महत्वपूर्ण हैं।"
            ]),
            createLesson("पाठ 3: मानव स्वास्थ्य व रोग तथा मानव कल्याण में सूक्ष्मजीव", [
              "रोगजनक, प्रतिरक्षा, टीकाकरण, कैंसर/एड्स तथा घरेलू/औद्योगिक व वाहित मल उपचार में सूक्ष्मजीव पढ़ें।",
              "बायोगैस और जैव उर्वरकों की भूमिका स्पष्ट करें।"
            ]),
            createLesson("पाठ 4: जैव प्रौद्योगिकी, जीव व समष्टियाँ, पारितंत्र व जैव विविधता", [
              "प्रतिबंधन एंजाइम, PCR, पुनर्योगज DNA तकनीक, Bt फसलें व जीन चिकित्सा समझें।",
              "समष्टि पारस्परिक क्रियाएँ, पारितंत्र ऊर्जा प्रवाह और जैव विविधता संरक्षण तैयार करें।"
            ])
          ]
        }
      }
    }
  }
};

let state = {
  className: "कक्षा 10",
  subjectName: "हिंदी",
  subSectionName: "गद्य",
  lessonIndex: 0,
  tabMode: "summary",
  formulaClass: "कक्षा 10",
  isFormulaPage: false
};

function syncSelectionDefaults() {
  const clsObj = PORTAL_DATA[state.className];
  const subjectNames = Object.keys(clsObj.subjects);
  if (!subjectNames.includes(state.subjectName)) {
    state.subjectName = subjectNames[0];
  }

  const subjObj = clsObj.subjects[state.subjectName];
  const sectionNames = Object.keys(subjObj.sections);
  if (!sectionNames.includes(state.subSectionName)) {
    state.subSectionName = sectionNames[0];
  }

  const lessons = subjObj.sections[state.subSectionName];
  if (state.lessonIndex >= lessons.length) {
    state.lessonIndex = 0;
  }

  const currentLesson = lessons[state.lessonIndex];
  if (state.tabMode === "mcq" && (!currentLesson.mcqs || currentLesson.mcqs.length === 0)) {
    state.tabMode = "summary";
  }
}

function renderClasses() {
  const box = document.getElementById("classList");
  box.innerHTML = "";
  Object.keys(PORTAL_DATA).forEach((cls) => {
    const el = document.createElement("div");
    el.className = `class-box ${cls === state.className ? "selected" : ""}`;
    el.innerHTML = `<h3>🎓 ${cls}</h3><p>${PORTAL_DATA[cls].subtitle}</p>`;
    el.onclick = () => {
      state.className = cls;
      state.subjectName = Object.keys(PORTAL_DATA[cls].subjects)[0];
      state.subSectionName = Object.keys(PORTAL_DATA[cls].subjects[state.subjectName].sections)[0];
      state.lessonIndex = 0;
      state.tabMode = "summary";
      renderPortal();
    };
    box.appendChild(el);
  });
}

function renderSubjects() {
  const box = document.getElementById("subjectList");
  box.innerHTML = "";
  const subjects = Object.keys(PORTAL_DATA[state.className].subjects);
  subjects.forEach((subj) => {
    const btn = document.createElement("button");
    btn.className = `select-pill ${subj === state.subjectName ? "selected" : ""}`;
    btn.textContent = subj;
    btn.onclick = () => {
      state.subjectName = subj;
      state.subSectionName = Object.keys(PORTAL_DATA[state.className].subjects[subj].sections)[0];
      state.lessonIndex = 0;
      state.tabMode = "summary";
      renderPortal();
    };
    box.appendChild(btn);
  });
}

function renderSubSections() {
  const block = document.getElementById("subSectionBlock");
  const box = document.getElementById("subSectionList");
  const sections = Object.keys(PORTAL_DATA[state.className].subjects[state.subjectName].sections);

  if (sections.length === 1 && sections[0] === "सभी पाठ") {
    block.classList.add("hidden-view");
    return;
  }

  block.classList.remove("hidden-view");
  box.innerHTML = "";
  sections.forEach((sec) => {
    const btn = document.createElement("button");
    btn.className = `select-pill ${sec === state.subSectionName ? "selected" : ""}`;
    btn.textContent = sec;
    btn.onclick = () => {
      state.subSectionName = sec;
      state.lessonIndex = 0;
      state.tabMode = "summary";
      renderPortal();
    };
    box.appendChild(btn);
  });
}

function renderLessons() {
  const box = document.getElementById("lessonList");
  box.innerHTML = "";
  const lessons = PORTAL_DATA[state.className].subjects[state.subjectName].sections[state.subSectionName];
  lessons.forEach((les, idx) => {
    const btn = document.createElement("button");
    btn.className = `select-pill ${idx === state.lessonIndex ? "selected" : ""}`;
    btn.textContent = les.title;
    btn.onclick = () => {
      state.lessonIndex = idx;
      state.tabMode = "summary";
      renderPortal();
    };
    box.appendChild(btn);
  });
}

function renderViewer() {
  const viewer = document.getElementById("lessonViewer");
  const lesson = PORTAL_DATA[state.className].subjects[state.subjectName].sections[state.subSectionName][state.lessonIndex];

  viewer.classList.remove("anim-3d");
  void viewer.offsetWidth;
  viewer.classList.add("anim-3d");

  let bodyHTML = "";

  if (state.tabMode === "summary") {
    bodyHTML = lesson.easySummary
      .map((pt) => `<div class="note-box">💡 ${pt}</div>`)
      .join("");
  } else if (state.tabMode === "qa") {
    bodyHTML = lesson.qa
      .map((row) => {
        const plain = `${row.q}\n${row.a}`;
        return `
          <div class="item-card">
            <div class="item-top">
              <div class="item-q">${row.q}</div>
              <button class="copy-action" onclick='copyNote(this, ${JSON.stringify(plain)})'>📋 कॉपी करें</button>
            </div>
            <div class="item-a">${row.a}</div>
          </div>
        `;
      })
      .join("");
  } else if (state.tabMode === "pyq") {
    bodyHTML = lesson.pyqs
      .map(
        (pq, i) => `
        <div class="item-card">
          <span class="year-tag">🔥 PYQ #${i + 1} •${pq.year}</span>
          <div class="item-q" style="margin-bottom:8px;">${pq.q}</div>
          <div class="item-a">${pq.a}</div>
        </div>
      `
      )
      .join("");
  } else if (state.tabMode === "mcq") {
    bodyHTML = lesson.mcqs
      .map(
        (m) => `
        <div class="item-card">
          <div class="item-q">${m.q}</div>${m.opts.map((opt) => `<div class="mcq-opt">${opt}</div>`).join("")}
          <div class="mcq-ans">${m.ans}</div>
        </div>
      `
      )
      .join("");
  }

  const hasMCQ = lesson.mcqs && lesson.mcqs.length > 0;
  const isMath = state.subjectName === "गणित";

  viewer.innerHTML = `
    <div class="viewer-head">
      <div class="viewer-meta">${state.className} • ${state.subjectName} •${state.subSectionName}</div>
      <h2 class="viewer-title">${lesson.title}</h2>
    </div>

    <div class="mode-tabs">
      <button class="mode-tab ${state.tabMode === "summary" ? "active" : ""}" onclick="setTab('summary')">
        📖 पूरे पाठ को आसान भाषा में समझें
      </button>
      <button class="mode-tab ${state.tabMode === "qa" ?
                                
       "active" : ""}" onclick="setTab('qa')">
        ✍️ प्रश्न-उत्तर (याद करें व कॉपी में लिखें)
      </button>
      <button class="mode-tab ${state.tabMode === "pyq" ? "active" : ""}" onclick="setTab('pyq')">
        🔥 पिछले 5 वर्षों के 10 PYQs
      </button>
      ${
        hasMCQ
          ? `<button class="mode-tab ${state.tabMode === "mcq" ? "active" : ""}" onclick="setTab('mcq')">✅ MCQs</button>`
          : ""
      }
      ${
        isMath
          ? `<button class="mode-tab" onclick="openFormulaPage()">📐 अलग गणित सूत्र पेज खोलें</button>`
          : ""
      }
    </div>

    <div class="mode-body">${bodyHTML}</div>
  `;
}

function setTab(mode) {
  state.tabMode = mode;
  renderViewer();
}

function copyNote(btn, text) {
  navigator.clipboard.writeText(text);
  const old = btn.textContent;
  btn.textContent = "✅ कॉपी हो गया!";
  setTimeout(() => {
    btn.textContent = old;
  }, 1500);
}

function openFormulaPage() {
  state.isFormulaPage = true;
  state.formulaClass = state.className;
  document.getElementById("studyWorkspace").classList.add("hidden-view");
  document.getElementById("formulaPageView").classList.remove("hidden-view");
  renderFormulaPage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeFormulaPage() {
  state.isFormulaPage = false;
  document.getElementById("formulaPageView").classList.add("hidden-view");
  document.getElementById("studyWorkspace").classList.remove("hidden-view");
  renderPortal();
}

function renderFormulaPage() {
  const tabsBox = document.getElementById("formulaClassTabs");
  const gridBox = document.getElementById("formulaChaptersList");
  tabsBox.innerHTML = "";

  Object.keys(PORTAL_DATA).forEach((cls) => {
    const btn = document.createElement("button");
    btn.className = `select-pill ${cls === state.formulaClass ? "selected" : ""}`;
    btn.textContent = `${cls} के सूत्र`;
    btn.onclick = () => {
      state.formulaClass = cls;
      renderFormulaPage();
    };
    tabsBox.appendChild(btn);
  });

  const list = PORTAL_DATA[state.formulaClass].mathFormulas;
  gridBox.innerHTML = list
    .map(
      (entry) => `
      <div class="formula-box">
        <h3>${entry.chapter}</h3>
        ${entry.formulas.map((f) => `<div class="formula-line">${f}</div>`).join("")}
      </div>
    `
    )
    .join("");
}

function jumpToSection(id) {
  if (state.isFormulaPage) {
    closeFormulaPage();
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function resetToTop() {
  if (state.isFormulaPage) {
    closeFormulaPage();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function init3DTilt() {
  const card = document.getElementById("heroTiltCard");
  if (!card) return;
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -14;
    const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 14;
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  });
}

function renderPortal() {
  syncSelectionDefaults();
  renderClasses();
  renderSubjects();
  renderSubSections();
  renderLessons();
  renderViewer();
}

init3DTilt();
renderPortal();

              
                         
