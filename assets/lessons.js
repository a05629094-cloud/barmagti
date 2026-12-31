/* برمجها صح — منهج JavaScript: فصول ودروس كورس كيرو بالترتيب (54 فصل) */
window.UNITS = [
 {
  "id": "ju1",
  "title": "مقدمة",
  "subtitle": "الفصل 1",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc1",
    "ch": 1,
    "title": "مقدمة",
    "dros": [
     "ما هي البرمجة؟ (١)",
     "ما هي البرمجة؟ (٢)",
     "كيفية استخدام المحرر",
     "وحدة التحكم",
     "تعليق",
     "التعليق خارج البرنامج"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "البرمجة هي إنك تكتب أوامر للكمبيوتر بالترتيب، والكمبيوتر ينفذها واحد ورا التاني من فوق لتحت، من غير ما يخمّن ولا يصلّح.",
     "أول أمر في جافاسكريبت هو <code>console.log</code> ومعناه «اطبع اللي بين الأقواس في وحدة التحكم». لازم يكون بحروف صغيرة كلها.",
     "كل أمر بينتهي بفاصلة منقوطة <code>;</code> وده اللي بيقول للكمبيوتر «الأمر ده خلص»."
    ],
    "example": "console.log(\"أهلاً بيك في جافاسكريبت\");\nconsole.log(\"ده أول برنامج ليك\");",
    "task": "اطبع سطرين: <b>أهلاً بيك في جافاسكريبت</b> وبعده <b>ده أول برنامج ليك</b>",
    "starter": "// اكتب الأمرين تحت\n\n",
    "mode": "output",
    "expected": "أهلاً بيك في جافاسكريبت\nده أول برنامج ليك",
    "hints": [
     "كل أمر console.log في سطر لوحده، وبعده فاصلة منقوطة.",
     "console.log(\"أهلاً بيك في جافاسكريبت\");\nconsole.log(\"ده أول برنامج ليك\");"
    ]
   }
  ]
 },
 {
  "id": "ju2",
  "title": "الحسابات والنصوص",
  "subtitle": "الفصل 2",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc2",
    "ch": 2,
    "title": "الحسابات والنصوص",
    "dros": [
     "كيف نعرض في وحدة التحكم",
     "طرق الحساب",
     "التجميع (١)",
     "التجميع (٢)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "جافاسكريبت بيحسب زي الآلة الحاسبة: <code>+</code> جمع، <code>-</code> طرح، <code>*</code> ضرب، <code>/</code> قسمة.",
     "الأولوية زي الرياضيات: الضرب والقسمة قبل الجمع والطرح، ولو عايز ترتيب مختلف حط أقواس.",
     "لو حطيت العملية بين علامتي تنصيص، جافاسكريبت هيطبعها كنص مش هيحسبها."
    ],
    "example": "console.log(7 + 5);\nconsole.log(10 * 3);\nconsole.log((7 + 5) * 2);",
    "task": "اطبع ناتج <b>7 + 5</b> وناتج <b>10 * 3</b> وناتج <b>(7 + 5) * 2</b>",
    "starter": "console.log(7 + 5);\n\n",
    "mode": "output",
    "expected": "12\n30\n24",
    "hints": [
     "كل عملية جوه console.log لوحدها.",
     "console.log(7 + 5);\nconsole.log(10 * 3);\nconsole.log((7 + 5) * 2);"
    ]
   }
  ]
 },
 {
  "id": "ju3",
  "title": "المتغيرات",
  "subtitle": "الفصل 3",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc3",
    "ch": 3,
    "title": "المتغيرات",
    "dros": [
     "الإعلانات والإسنادات",
     "تدريب على المتغيّرات"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المتغيّر صندوق في الذاكرة بتحط فيه قيمة وتديله اسم، وبعدين تستخدم الاسم ده بدل القيمة.",
     "بنعرّفه بـ <code>let</code> (قيمته تتغير) أو <code>const</code> (قيمته ثابتة)، وبنحط القيمة بعلامة <code>=</code>.",
     "اسم المتغيّر بحروف إنجليزي وأرقام وشرطة سفلية، ومايبدأش برقم، وبيتكتب بنفس الشكل في كل مكان."
    ],
    "example": "let name = \"علي\";\nlet age = 15;\nconsole.log(name);\nconsole.log(age + 1);",
    "task": "عرّف متغيّر <b>name</b> فيه <b>علي</b> ومتغيّر <b>age</b> فيه <b>15</b>، واطبع الاسم، واطبع العمر بعد ما تزوّد عليه 1",
    "starter": "let name = \"علي\";\nlet age = 15;\n",
    "mode": "output",
    "expected": "علي\n16",
    "hints": [
     "let ثم اسم المتغيّر ثم = ثم القيمة.",
     "let name = \"علي\";\nlet age = 15;\nconsole.log(name);\nconsole.log(age + 1);"
    ]
   }
  ]
 },
 {
  "id": "ju4",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 4",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc4",
    "ch": 4,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة من 1 إلى 3"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 1 لـ 3: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "let name = \"علي\";\nlet age = 15;\nconsole.log(name);\nconsole.log(age + 1);",
    "task": "مراجعة: عرّف متغيّر <b>name</b> فيه <b>علي</b> ومتغيّر <b>age</b> فيه <b>15</b>، واطبع الاسم، واطبع العمر بعد ما تزوّد عليه 1",
    "starter": "let name = \"علي\";\nlet age = 15;\n",
    "mode": "output",
    "expected": "علي\n16",
    "hints": [
     "let ثم اسم المتغيّر ثم = ثم القيمة.",
     "let name = \"علي\";\nlet age = 15;\nconsole.log(name);\nconsole.log(age + 1);"
    ]
   }
  ]
 },
 {
  "id": "ju5",
  "title": "جملة if",
  "subtitle": "الفصل 5",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc5",
    "ch": 5,
    "title": "جملة if",
    "dros": [
     "كيفية كتابة المتغيّرات",
     "جملة if",
     "تدريب على if statement",
     "كيفية عمل if statements"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "جملة <code>if</code> بتخلي الكود يتنفذ بشرط: لو الشرط صح ينفذ اللي بين الأقواس، لو غلط يتجاهله.",
     "الشرط بينكتب بين قوسين، والكود اللي هيتنفذ بين قوسين مجعّدين <code>{ }</code>.",
     "المقارنة بتستخدم <code>===</code> (يساوي) و<code>&gt;</code> (أكبر) و<code>&lt;</code> (أصغر)."
    ],
    "example": "let score = 15;\nif (score >= 10) {\n  console.log(\"ناجح\");\n}",
    "task": "لو المتغيّر <b>score</b> قيمته 15، اطبع <b>ناجح</b> لو الدرجة 10 أو أكتر",
    "starter": "let score = 15;\n",
    "mode": "output",
    "expected": "ناجح",
    "hints": [
     "استخدم if (score >= 10) { ... }",
     "let score = 15;\nif (score >= 10) {\n  console.log(\"ناجح\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju6",
  "title": "جمل if - else",
  "subtitle": "الفصل 6",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc6",
    "ch": 6,
    "title": "جمل if - else",
    "dros": [
     "جملة if-else",
     "تدريب على جمل if-else",
     "المعامل (١)",
     "المعامل (٢)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "جملة <code>if-else</code> بتديك طريقين: لو الشرط صح ينفذ الأول، ولو غلط ينفذ اللي بعد <code>else</code>.",
     "مستحيل الاتنين يتنفذوا مع بعض، واحد بس اللي بيشتغل حسب الشرط.",
     "<code>else</code> مابياخدش شرط بين قوسين."
    ],
    "example": "let age = 12;\nif (age >= 18) {\n  console.log(\"بالغ\");\n} else {\n  console.log(\"صغير\");\n}",
    "task": "لو <b>age</b> = 12، اطبع <b>بالغ</b> لو 18 أو أكتر، وغير كده اطبع <b>صغير</b>",
    "starter": "let age = 12;\n",
    "mode": "output",
    "expected": "صغير",
    "hints": [
     "else بيتكتب بعد قوس if المقفول من غير شرط.",
     "let age = 12;\nif (age >= 18) {\n  console.log(\"بالغ\");\n} else {\n  console.log(\"صغير\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju7",
  "title": "Else if",
  "subtitle": "الفصل 7",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc7",
    "ch": 7,
    "title": "Else if",
    "dros": [
     "جمل else if",
     "تدريب على else if (1)",
     "تدريب على else if (2)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "لما يكون عندك أكتر من احتمال، بتستخدم <code>else if</code> بين if وelse.",
     "الكمبيوتر بيختبر الشروط بالترتيب، وأول شرط صح هو اللي بيتنفذ وبس، والباقي بيتجاهله.",
     "الترتيب مهم: لو حطيت الشرط الأوسع الأول، الشروط اللي بعده مش هتوصلها."
    ],
    "example": "let g = 85;\nif (g >= 90) {\n  console.log(\"A\");\n} else if (g >= 80) {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}",
    "task": "لو <b>g</b> = 85: اطبع <b>A</b> لو 90 أو أكتر، <b>B</b> لو 80 أو أكتر، وغير كده <b>C</b>",
    "starter": "let g = 85;\n",
    "mode": "output",
    "expected": "B",
    "hints": [
     "else if (g >= 80) بيتكتب بين الشرطين.",
     "let g = 85;\nif (g >= 90) {\n  console.log(\"A\");\n} else if (g >= 80) {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju8",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 8",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc8",
    "ch": 8,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة من الفصل 5 إلى 7"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 5 لـ 7: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "let g = 85;\nif (g >= 90) {\n  console.log(\"A\");\n} else if (g >= 80) {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}",
    "task": "مراجعة: لو <b>g</b> = 85: اطبع <b>A</b> لو 90 أو أكتر، <b>B</b> لو 80 أو أكتر، وغير كده <b>C</b>",
    "starter": "let g = 85;\n",
    "mode": "output",
    "expected": "B",
    "hints": [
     "else if (g >= 80) بيتكتب بين الشرطين.",
     "let g = 85;\nif (g >= 90) {\n  console.log(\"A\");\n} else if (g >= 80) {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju9",
  "title": "العامل المنطقي",
  "subtitle": "الفصل 9",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc9",
    "ch": 9,
    "title": "العامل المنطقي",
    "dros": [
     "المعاملات المنطقية",
     "استخدام العوامل المنطقية"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "العوامل المنطقية بتربط شرطين: <code>&&</code> معناها «و» (الاتنين لازم صح)، و<code>||</code> معناها «أو» (واحد يكفي).",
     "و<code>!</code> معناها «نفي»: بتحوّل الصح غلط والغلط صح.",
     "استخدمهم عشان تكتب شرط مركّب في سطر واحد بدل if جوه if."
    ],
    "example": "let age = 20, hasId = true;\nif (age >= 18 && hasId) {\n  console.log(\"مسموح\");\n} else {\n  console.log(\"ممنوع\");\n}",
    "task": "لو <b>age</b> = 20 و<b>hasId</b> = true، اطبع <b>مسموح</b> لو السن 18 أو أكتر ومعه بطاقة",
    "starter": "let age = 20, hasId = true;\n",
    "mode": "output",
    "expected": "مسموح",
    "hints": [
     "استخدم && بين الشرطين.",
     "let age = 20, hasId = true;\nif (age >= 18 && hasId) {\n  console.log(\"مسموح\");\n} else {\n  console.log(\"ممنوع\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju10",
  "title": "العملية التكرارية",
  "subtitle": "الفصل 10",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc10",
    "ch": 10,
    "title": "العملية التكرارية",
    "dros": [
     "كسر السطر (في البرنامج)",
     "العملية التكرارية",
     "تدريب على for (1)",
     "الزيادة (Increment)",
     "تدريب (2)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الحلقة <code>for</code> بتكرر الكود عدد مرات معروف من غير ما تكتبه كذا مرة.",
     "فيها تلات حاجات: البداية، الشرط اللي بيفضل يشتغل طول ما هو صح، والزيادة بعد كل لفة.",
     "بنستخدم <code>console.log</code> جوه الحلقة عشان نشوف كل لفة."
    ],
    "example": "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    "task": "اطبع الأرقام من <b>1</b> لـ <b>3</b> باستخدام حلقة for",
    "starter": "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    "mode": "output",
    "expected": "1\n2\n3",
    "hints": [
     "i++ معناها زوّد واحد بعد كل لفة.",
     "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}"
    ]
   }
  ]
 },
 {
  "id": "ju11",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 11",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc11",
    "ch": 11,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة من 9 إلى 10"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 9 لـ 10: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    "task": "مراجعة: اطبع الأرقام من <b>1</b> لـ <b>3</b> باستخدام حلقة for",
    "starter": "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    "mode": "output",
    "expected": "1\n2\n3",
    "hints": [
     "i++ معناها زوّد واحد بعد كل لفة.",
     "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}"
    ]
   }
  ]
 },
 {
  "id": "ju12",
  "title": "الدالة (1)",
  "subtitle": "الفصل 12",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc12",
    "ch": 12,
    "title": "الدالة (1)",
    "dros": [
     "ما هي الدالة؟",
     "ممارسة استخدام الدوال",
     "ما هي الدالة؟",
     "ممارسة استخدام الدوال (2)",
     "ممارسة استخدام الدوال (٣)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الدالة مجموعة أوامر ليها اسم، بتكتبها مرة وتستدعيها كل ما تحتاجها — بدل ما تكرر نفس الكود.",
     "بنعرّفها بكلمة <code>function</code> ثم الاسم ثم قوسين ثم الكود بين قوسين مجعّدين، وبنستدعيها بكتابة اسمها وقوسين."
    ],
    "example": "function greet() {\n  console.log(\"أهلاً\");\n}\ngreet();\ngreet();",
    "task": "اعمل دالة اسمها <b>greet</b> تطبع <b>أهلاً</b>، واستدعيها مرتين",
    "starter": "function greet() {\n}\n",
    "mode": "output",
    "expected": "أهلاً\nأهلاً",
    "hints": [
     "التعريف الأول، وبعدين الاستدعاء greet();",
     "function greet() {\n  console.log(\"أهلاً\");\n}\ngreet();\ngreet();"
    ]
   }
  ]
 },
 {
  "id": "ju13",
  "title": "الدالة (2)",
  "subtitle": "الفصل 13",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc13",
    "ch": 13,
    "title": "الدالة (2)",
    "dros": [
     "مراجعة الدوال",
     "قطع الكسر",
     "كيفية إنشاء أعداد عشوائية",
     "تدريب على استخدام الدوال"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الدالة تقدر تاخد قيم من بره اسمها «معاملات»، وبترجّع نتيجة بكلمة <code>return</code>.",
     "المعاملات بتتكتب بين القوسين وقت التعريف، والقيم بتتبعت وقت الاستدعاء."
    ],
    "example": "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));",
    "task": "اعمل دالة <b>add</b> بتجمع رقمين وترجّعهم، واطبع ناتج <b>add(3, 4)</b>",
    "starter": "function add(a, b) {\n}\n",
    "mode": "output",
    "expected": "7",
    "hints": [
     "استخدم return a + b;",
     "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));"
    ]
   }
  ]
 },
 {
  "id": "ju14",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 14",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc14",
    "ch": 14,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة من الفصلين 12 إلى 13"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 12 لـ 13: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));",
    "task": "مراجعة: اعمل دالة <b>add</b> بتجمع رقمين وترجّعهم، واطبع ناتج <b>add(3, 4)</b>",
    "starter": "function add(a, b) {\n}\n",
    "mode": "output",
    "expected": "7",
    "hints": [
     "استخدم return a + b;",
     "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));"
    ]
   }
  ]
 },
 {
  "id": "ju15",
  "title": "الأنواع",
  "subtitle": "الفصل 15",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc15",
    "ch": 15,
    "title": "الأنواع",
    "dros": [
     "إسناد الأحرف",
     "أنواع البيانات",
     "تحديد النوع",
     "مقارنة القيم والأنواع",
     "التحويل بين الأنواع"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "في جافاسكريبت أنواع للقيم: رقم <code>number</code>، نص <code>string</code>، منطقي <code>boolean</code>، و<code>undefined</code> لما القيمة مش موجودة.",
     "<code>typeof</code> بيقولك نوع القيمة، و<code>Number()</code> و<code>String()</code> بيحولوا بين الأنواع."
    ],
    "example": "console.log(typeof 5);\nconsole.log(typeof \"5\");\nconsole.log(Number(\"5\") + 1);",
    "task": "اطبع نوع الرقم <b>5</b>، ونوع النص <b>\"5\"</b>، وناتج <b>Number(\"5\") + 1</b>",
    "starter": "console.log(typeof 5);\n\n",
    "mode": "output",
    "expected": "number\nstring\n6",
    "hints": [
     "typeof بيتكتب قبل القيمة أو المتغيّر.",
     "console.log(typeof 5);\nconsole.log(typeof \"5\");\nconsole.log(Number(\"5\") + 1);"
    ]
   }
  ]
 },
 {
  "id": "ju16",
  "title": "المصفوفة",
  "subtitle": "الفصل 16",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc16",
    "ch": 16,
    "title": "المصفوفة",
    "dros": [
     "ما هي المصفوفة؟",
     "ممارسة المصفوفات (1)",
     "المصفوفات وجمل for",
     "ممارسة المصفوفات (2)",
     "طول المصفوفة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المصفوفة (Array) بتحفظ كذا قيمة في متغيّر واحد، وبتتكتب بين قوسين مربعين وبينهم فاصلة.",
     "كل عنصر ليه رقم مكان (index) يبدأ من <b>0</b>، و<code>length</code> بيقولك عدد العناصر."
    ],
    "example": "let fruits = [\"تفاح\", \"موز\", \"عنب\"];\nconsole.log(fruits[0]);\nconsole.log(fruits.length);",
    "task": "اعمل مصفوفة <b>fruits</b> فيها <b>تفاح</b> و<b>موز</b> و<b>عنب</b>، واطبع أول عنصر وعدد العناصر",
    "starter": "let fruits = [];\n",
    "mode": "output",
    "expected": "تفاح\n3",
    "hints": [
     "أول عنصر رقمه 0 مش 1.",
     "let fruits = [\"تفاح\", \"موز\", \"عنب\"];\nconsole.log(fruits[0]);\nconsole.log(fruits.length);"
    ]
   }
  ]
 },
 {
  "id": "ju17",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 17",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc17",
    "ch": 17,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة من 15 إلى 16"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 15 لـ 16: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "let fruits = [\"تفاح\", \"موز\", \"عنب\"];\nconsole.log(fruits[0]);\nconsole.log(fruits.length);",
    "task": "مراجعة: اعمل مصفوفة <b>fruits</b> فيها <b>تفاح</b> و<b>موز</b> و<b>عنب</b>، واطبع أول عنصر وعدد العناصر",
    "starter": "let fruits = [];\n",
    "mode": "output",
    "expected": "تفاح\n3",
    "hints": [
     "أول عنصر رقمه 0 مش 1.",
     "let fruits = [\"تفاح\", \"موز\", \"عنب\"];\nconsole.log(fruits[0]);\nconsole.log(fruits.length);"
    ]
   }
  ]
 },
 {
  "id": "ju18",
  "title": "HTML(1)",
  "subtitle": "الفصل 18",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc18",
    "ch": 18,
    "title": "HTML(1)",
    "dros": [
     "ما هو HTML؟",
     "عرض النص",
     "القوائم",
     "عرض الصور",
     "تعليق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "HTML هو هيكل الصفحة: بتحط النص بين وسوم زي <code>&lt;h1&gt;</code> للعنوان الكبير و<code>&lt;p&gt;</code> للفقرة.",
     "كل وسم بيتقفل بوسم إغلاق فيه <code>/</code>، والقوائم بتتبني بـ <code>&lt;ul&gt;</code> و<code>&lt;li&gt;</code>."
    ],
    "example": "console.log(\"<h1>عنوان</h1>\");\nconsole.log(\"<p>فقرة</p>\");",
    "task": "اطبع وسم عنوان <b>h1</b> فيه كلمة <b>عنوان</b>، وبعده وسم فقرة <b>p</b> فيه كلمة <b>فقرة</b>",
    "starter": "console.log(\"\");\n",
    "mode": "output",
    "expected": "<h1>عنوان</h1>\n<p>فقرة</p>",
    "hints": [
     "اكتب الوسم كـ نص جوه علامتي تنصيص.",
     "console.log(\"<h1>عنوان</h1>\");\nconsole.log(\"<p>فقرة</p>\");"
    ]
   }
  ]
 },
 {
  "id": "ju19",
  "title": "CSS(1)",
  "subtitle": "الفصل 19",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc19",
    "ch": 19,
    "title": "CSS(1)",
    "dros": [
     "لون الحروف",
     "سماكة وحجم الأحرف",
     "الفئة (class)",
     "تعليق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "CSS بيلوّن ويظبّط الشكل: لون الحروف <code>color</code>، السماكة <code>font-weight</code>، والحجم <code>font-size</code>.",
     "القاعدة بتتكتب: المحدد ثم <code>{ }</code> جواه الخاصية وقيمتها."
    ],
    "example": "console.log(\"h1 { color: red; }\");\nconsole.log(\".title { font-size: 20px; }\");",
    "task": "اطبع قاعدة CSS بتلوّن <b>h1</b> بالأحمر، وقاعدة تكلّس <b>title</b> بحجم 20px",
    "starter": "console.log(\"\");\n",
    "mode": "output",
    "expected": "h1 { color: red; }\n.title { font-size: 20px; }",
    "hints": [
     "الكلاس بيبدأ بنقطة . في CSS.",
     "console.log(\"h1 { color: red; }\");\nconsole.log(\".title { font-size: 20px; }\");"
    ]
   }
  ]
 },
 {
  "id": "ju20",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 20",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc20",
    "ch": 20,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة من 18 إلى 19"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 18 لـ 19: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "console.log(\"h1 { color: red; }\");\nconsole.log(\".title { font-size: 20px; }\");",
    "task": "مراجعة: اطبع قاعدة CSS بتلوّن <b>h1</b> بالأحمر، وقاعدة تكلّس <b>title</b> بحجم 20px",
    "starter": "console.log(\"\");\n",
    "mode": "output",
    "expected": "h1 { color: red; }\n.title { font-size: 20px; }",
    "hints": [
     "الكلاس بيبدأ بنقطة . في CSS.",
     "console.log(\"h1 { color: red; }\");\nconsole.log(\".title { font-size: 20px; }\");"
    ]
   }
  ]
 },
 {
  "id": "ju21",
  "title": "الشروط (4)",
  "subtitle": "الفصل 21",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc21",
    "ch": 21,
    "title": "الشروط (4)",
    "dros": [
     "مراجعة الشروط",
     "تدريب على العوامل",
     "نطاق جمل if",
     "التفرعات الشرطية المتداخلة",
     "ممارسة كتابة جملة if متداخلة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الشروط المتداخلة يعني if جوه if: الشرط التاني بيتفحص بس لو الأول صح.",
     "ده بيخلينا نتعامل مع حالات مركّبة، بس خلي بالك من التداخل الزيادة عن اللزوم."
    ],
    "example": "let age = 20, hasCard = true;\nif (age >= 18) {\n  if (hasCard) {\n    console.log(\"دخول مسموح\");\n  }\n}",
    "task": "لو <b>age</b> = 20 و<b>hasCard</b> = true، اطبع <b>دخول مسموح</b> باستخدام if جوه if",
    "starter": "let age = 20, hasCard = true;\n",
    "mode": "output",
    "expected": "دخول مسموح",
    "hints": [
     "حط if (hasCard) جوه if (age >= 18).",
     "let age = 20, hasCard = true;\nif (age >= 18) {\n  if (hasCard) {\n    console.log(\"دخول مسموح\");\n  }\n}"
    ]
   }
  ]
 },
 {
  "id": "ju22",
  "title": "التكرار (2)",
  "subtitle": "الفصل 22",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc22",
    "ch": 22,
    "title": "التكرار (2)",
    "dros": [
     "مراجعة الحلقات",
     "نطاق جملة for",
     "الحلقات المتداخلة والشرطية",
     "ممارسة التداخل",
     "كيفية كتابة العوامل"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الحلقة جوه حلقة: الحلقة الخارجية بتلف مرة، والداخلية بتلف كل لفاتها جواها.",
     "عدد مرات التنفيذ = حاصل ضرب عدد لفات الاتنين، فخد بالك من الأداء."
    ],
    "example": "for (let i = 1; i <= 2; i++) {\n  for (let j = 1; j <= 2; j++) {\n    console.log(i + \"-\" + j);\n  }\n}",
    "task": "اطبع <b>1-1</b> و<b>1-2</b> و<b>2-1</b> و<b>2-2</b> باستخدام حلقتين متداخلتين",
    "starter": "for (let i = 1; i <= 2; i++) {\n}\n",
    "mode": "output",
    "expected": "1-1\n1-2\n2-1\n2-2",
    "hints": [
     "الحلقة الداخلية جوه قوسين الخارجية.",
     "for (let i = 1; i <= 2; i++) {\n  for (let j = 1; j <= 2; j++) {\n    console.log(i + \"-\" + j);\n  }\n}"
    ]
   }
  ]
 },
 {
  "id": "ju23",
  "title": "الدوال (3)",
  "subtitle": "الفصل 23",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc23",
    "ch": 23,
    "title": "الدوال (3)",
    "dros": [
     "مراجعة الدوال",
     "نطاق في الدوال",
     "الدوال بدون معاملات",
     "الوظائف ذات المعاملات المتعددة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "كل متغيّر جوه الدالة ليه نطاق خاص، يعني مش بيتشاف من بره الدالة.",
     "دالة من غير معاملات بتشتغل بالمتغيّرات اللي جواها، ودالة بمعاملات متعددة بتاخد قيم بالترتيب."
    ],
    "example": "function total(a, b, c) {\n  return a + b + c;\n}\nconsole.log(total(1, 2, 3));",
    "task": "اعمل دالة <b>total</b> بتجمع تلات أرقام، واطبع ناتج <b>total(1, 2, 3)</b>",
    "starter": "function total(a, b, c) {\n}\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "القيم بتتبعت بالترتيب a ثم b ثم c.",
     "function total(a, b, c) {\n  return a + b + c;\n}\nconsole.log(total(1, 2, 3));"
    ]
   }
  ]
 },
 {
  "id": "ju24",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 24",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc24",
    "ch": 24,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة الدروس 21–23"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 21 لـ 23: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "function total(a, b, c) {\n  return a + b + c;\n}\nconsole.log(total(1, 2, 3));",
    "task": "مراجعة: اعمل دالة <b>total</b> بتجمع تلات أرقام، واطبع ناتج <b>total(1, 2, 3)</b>",
    "starter": "function total(a, b, c) {\n}\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "القيم بتتبعت بالترتيب a ثم b ثم c.",
     "function total(a, b, c) {\n  return a + b + c;\n}\nconsole.log(total(1, 2, 3));"
    ]
   }
  ]
 },
 {
  "id": "ju25",
  "title": "التكرار (3)",
  "subtitle": "الفصل 25",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc25",
    "ch": 25,
    "title": "التكرار (3)",
    "dros": [
     "تكرار العمليات الحسابية",
     "تمرين تكرار العمليات الحسابية",
     "استخدام عدّاد الحلقة for i"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الحلقة for بتقدر تجمع أو تعدّ: بتعرّف متغيّر مجموع قبلها، وبتزوّد عليه جواها.",
     "بعد الحلقة بتطبع المجموع النهائي."
    ],
    "example": "let sum = 0;\nfor (let i = 1; i <= 4; i++) {\n  sum = sum + i;\n}\nconsole.log(sum);",
    "task": "اجمع الأرقام من <b>1</b> لـ <b>4</b> بحلقة for واطبع المجموع",
    "starter": "let sum = 0;\n",
    "mode": "output",
    "expected": "10",
    "hints": [
     "sum = sum + i جوه الحلقة.",
     "let sum = 0;\nfor (let i = 1; i <= 4; i++) {\n  sum = sum + i;\n}\nconsole.log(sum);"
    ]
   }
  ]
 },
 {
  "id": "ju26",
  "title": "المصفوفات (2)",
  "subtitle": "الفصل 26",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc26",
    "ch": 26,
    "title": "المصفوفات (2)",
    "dros": [
     "مراجعة المصفوفات",
     "دمج الحلقات مع المصفوفات",
     "استخدام طول المصفوفة",
     "المصفوفات مع الحلقات و If"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "أقوى استخدام للمصفوفة إنك تلف عليها بحلقة for وتطبع أو تحسب كل عنصر.",
     "الشرط بيكتب <code>i &lt; arr.length</code> عشان الحلقة تقف عند آخر عنصر."
    ],
    "example": "let nums = [2, 4, 6];\nfor (let i = 0; i < nums.length; i++) {\n  console.log(nums[i]);\n}",
    "task": "اطبع كل عناصر المصفوفة <b>[2, 4, 6]</b> باستخدام for",
    "starter": "let nums = [2, 4, 6];\n",
    "mode": "output",
    "expected": "2\n4\n6",
    "hints": [
     "جوه الحلقة اطبع nums[i].",
     "let nums = [2, 4, 6];\nfor (let i = 0; i < nums.length; i++) {\n  console.log(nums[i]);\n}"
    ]
   }
  ]
 },
 {
  "id": "ju27",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 27",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc27",
    "ch": 27,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة الفصلين 25 و26"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 25 لـ 26: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "let nums = [2, 4, 6];\nfor (let i = 0; i < nums.length; i++) {\n  console.log(nums[i]);\n}",
    "task": "مراجعة: اطبع كل عناصر المصفوفة <b>[2, 4, 6]</b> باستخدام for",
    "starter": "let nums = [2, 4, 6];\n",
    "mode": "output",
    "expected": "2\n4\n6",
    "hints": [
     "جوه الحلقة اطبع nums[i].",
     "let nums = [2, 4, 6];\nfor (let i = 0; i < nums.length; i++) {\n  console.log(nums[i]);\n}"
    ]
   }
  ]
 },
 {
  "id": "ju28",
  "title": "for of",
  "subtitle": "الفصل 28",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc28",
    "ch": 28,
    "title": "for of",
    "dros": [
     "مراجعة الحلقات التكرارية",
     "for of",
     "التدرب على for...of"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>for of</code> بيلف على قيم المصفوفة واحدة واحدة من غير ما تكتب رقم ولا شرط.",
     "بيتكتب: <code>for (const item of array)</code> وبعدين الكود اللي عايزه يتكرر."
    ],
    "example": "let names = [\"علي\", \"سارة\"];\nfor (const n of names) {\n  console.log(\"أهلاً \" + n);\n}",
    "task": "اطبع <b>أهلاً علي</b> و<b>أهلاً سارة</b> باستخدام for of",
    "starter": "let names = [\"علي\", \"سارة\"];\n",
    "mode": "output",
    "expected": "أهلاً علي\nأهلاً سارة",
    "hints": [
     "استخدم for (const n of names) واطبع \"أهلاً \" + n.",
     "let names = [\"علي\", \"سارة\"];\nfor (const n of names) {\n  console.log(\"أهلاً \" + n);\n}"
    ]
   }
  ]
 },
 {
  "id": "ju29",
  "title": "الشروط (5)",
  "subtitle": "الفصل 29",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc29",
    "ch": 29,
    "title": "الشروط (5)",
    "dros": [
     "مراجعة التفرع الشرطي",
     "الرياضيات في التفرعات الشرطية",
     "تطبيق الشروط المتداخلة",
     "التدرب على الشروط المتداخلة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "تقدر تستخدم العمليات الحسابية جوه الشرط مباشرة، زي <code>x % 2 === 0</code> لمعرفة لو الرقم زوجي.",
     "الشرط بيتحسب الأول، وبعدين يتقارن، وبعدها يتنفذ الكود أو يتجاهله."
    ],
    "example": "let n = 7;\nif (n % 2 === 0) {\n  console.log(\"زوجي\");\n} else {\n  console.log(\"فردي\");\n}",
    "task": "لو <b>n</b> = 7، اطبع <b>زوجي</b> لو الرقم يقبل القسمة على 2، وغير كده <b>فردي</b>",
    "starter": "let n = 7;\n",
    "mode": "output",
    "expected": "فردي",
    "hints": [
     "n % 2 === 0 معناها الباقي صفر.",
     "let n = 7;\nif (n % 2 === 0) {\n  console.log(\"زوجي\");\n} else {\n  console.log(\"فردي\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju30",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 30",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc30",
    "ch": 30,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة 28-29"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 28 لـ 29: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "let n = 7;\nif (n % 2 === 0) {\n  console.log(\"زوجي\");\n} else {\n  console.log(\"فردي\");\n}",
    "task": "مراجعة: لو <b>n</b> = 7، اطبع <b>زوجي</b> لو الرقم يقبل القسمة على 2، وغير كده <b>فردي</b>",
    "starter": "let n = 7;\n",
    "mode": "output",
    "expected": "فردي",
    "hints": [
     "n % 2 === 0 معناها الباقي صفر.",
     "let n = 7;\nif (n % 2 === 0) {\n  console.log(\"زوجي\");\n} else {\n  console.log(\"فردي\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju31",
  "title": "الدوال (4)",
  "subtitle": "الفصل 31",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc31",
    "ch": 31,
    "title": "الدوال (4)",
    "dros": [
     "دالة لجمع قيمتين",
     "دالة تجمع 3 قيم",
     "دالة، تقارن 3 قيم"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الدالة بتقدر تقارن قيم وترجّع نتيجة منطقية (true أو false)، وده مفيد جوه الشروط.",
     "لو عايز ترجّع أكبر رقم، بتقارن وتشيل الأكبر."
    ],
    "example": "function max(a, b) {\n  if (a > b) return a;\n  return b;\n}\nconsole.log(max(9, 4));",
    "task": "اعمل دالة <b>max</b> بترجّع الأكبر من رقمين، واطبع ناتج <b>max(9, 4)</b>",
    "starter": "function max(a, b) {\n}\n",
    "mode": "output",
    "expected": "9",
    "hints": [
     "قارن a و b وارجع الأكبر.",
     "function max(a, b) {\n  if (a > b) return a;\n  return b;\n}\nconsole.log(max(9, 4));"
    ]
   }
  ]
 },
 {
  "id": "ju32",
  "title": "المخطط الانسيابي",
  "subtitle": "الفصل 32",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc32",
    "ch": 32,
    "title": "المخطط الانسيابي",
    "dros": [
     "‏if + العمليات",
     "المخطط الانسيابي (1)",
     "المخطط الانسيابي (2)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المخطط الانسيابي رسم بيوضح ترتيب الخطوات والقرارات: نجمع بيانات، نسأل سؤال، وبحسب الإجابة نكمل في طريق.",
     "أي شكل معيّن (معين) معناه قرار، والمستطيل معناه عملية."
    ],
    "example": "let grade = 55;\nlet result = grade >= 50 ? \"ناجح\" : \"راسب\";\nconsole.log(result);",
    "task": "لو <b>grade</b> = 55، اطبع <b>ناجح</b> لو الدرجة 50 أو أكتر وغير كده <b>راسب</b>",
    "starter": "let grade = 55;\n",
    "mode": "output",
    "expected": "ناجح",
    "hints": [
     "استخدم if-else أو العامل الثلاثي ? :",
     "let grade = 55;\nif (grade >= 50) {\n  console.log(\"ناجح\");\n} else {\n  console.log(\"راسب\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju33",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 33",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc33",
    "ch": 33,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة الفصلين 31 و32"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 31 لـ 32: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "let grade = 55;\nlet result = grade >= 50 ? \"ناجح\" : \"راسب\";\nconsole.log(result);",
    "task": "مراجعة: لو <b>grade</b> = 55، اطبع <b>ناجح</b> لو الدرجة 50 أو أكتر وغير كده <b>راسب</b>",
    "starter": "let grade = 55;\n",
    "mode": "output",
    "expected": "ناجح",
    "hints": [
     "استخدم if-else أو العامل الثلاثي ? :",
     "let grade = 55;\nif (grade >= 50) {\n  console.log(\"ناجح\");\n} else {\n  console.log(\"راسب\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju34",
  "title": "HTML(2)",
  "subtitle": "الفصل 34",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc34",
    "ch": 34,
    "title": "HTML(2)",
    "dros": [
     "مراجعة HTML",
     "تحديد النطاقات",
     "حقول الإدخال وعرض الأزرار"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الحقول والأزرار في HTML: <code>&lt;input&gt;</code> بياخد بيانات من المستخدم، و<code>&lt;button&gt;</code> بيعمل زرار.",
     "وبنستخدم <code>id</code> عشان نمسك العنصر من جافاسكريبت."
    ],
    "example": "console.log(\"<input id=\\\"name\\\">\");\nconsole.log(\"<button>إرسال</button>\");",
    "task": "اطبع حقل إدخال <b>id=\"name\"</b> وزرار مكتوب عليه <b>إرسال</b>",
    "starter": "console.log(\"\");\n",
    "mode": "output",
    "expected": "<input id=\"name\">\n<button>إرسال</button>",
    "hints": [
     "الـ id بيتكتب جوه الوسم كخاصية.",
     "console.log(\"<input id=\\\"name\\\">\");\nconsole.log(\"<button>إرسال</button>\");"
    ]
   }
  ]
 },
 {
  "id": "ju35",
  "title": "CSS(2)",
  "subtitle": "الفصل 35",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc35",
    "ch": 35,
    "title": "CSS(2)",
    "dros": [
     "مراجعة CSS",
     "تزيين الأزرار ①",
     "تزيين الأزرار ②",
     "إضافة الحدود"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "تزيين الأزرار: <code>background</code> للون الخلفية، <code>padding</code> للمساحة الداخلية، <code>border</code> للإطار.",
     "بنجمع الخواص في قاعدة واحدة عشان الزرار يبان شكل واحد."
    ],
    "example": "console.log(\"button { background: #C89B45; padding: 8px 14px; border: none; }\");",
    "task": "اطبع قاعدة CSS للزرار: خلفية <b>#C89B45</b>، مساحة داخلية <b>8px 14px</b>، ومن غير إطار",
    "starter": "console.log(\"\");\n",
    "mode": "output",
    "expected": "button { background: #C89B45; padding: 8px 14px; border: none; }",
    "hints": [
     "افصل بين الخواص بفاصلة منقوطة.",
     "console.log(\"button { background: #C89B45; padding: 8px 14px; border: none; }\");"
    ]
   }
  ]
 },
 {
  "id": "ju36",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 36",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc36",
    "ch": 36,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة الفصلين 34 و35"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 34 لـ 35: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "console.log(\"button { background: #C89B45; padding: 8px 14px; border: none; }\");",
    "task": "مراجعة: اطبع قاعدة CSS للزرار: خلفية <b>#C89B45</b>، مساحة داخلية <b>8px 14px</b>، ومن غير إطار",
    "starter": "console.log(\"\");\n",
    "mode": "output",
    "expected": "button { background: #C89B45; padding: 8px 14px; border: none; }",
    "hints": [
     "افصل بين الخواص بفاصلة منقوطة.",
     "console.log(\"button { background: #C89B45; padding: 8px 14px; border: none; }\");"
    ]
   }
  ]
 },
 {
  "id": "ju37",
  "title": "جمل switch",
  "subtitle": "الفصل 37",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc37",
    "ch": 37,
    "title": "جمل switch",
    "dros": [
     "مراجعة عبارات if",
     "كيفية استخدام عبارات switch",
     "تدرّب على switch statements"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>switch</code> بيختار من بين احتمالات كتير بناءً على قيمة واحدة، وكل احتمال اسمه <code>case</code>.",
     "<code>break</code> بيوقف التنفيذ بعد الحالة المطابقة، و<code>default</code> بيتنفذ لو مفيش حالة طابقت."
    ],
    "example": "let day = 2;\nswitch (day) {\n  case 1: console.log(\"سبت\"); break;\n  case 2: console.log(\"حد\"); break;\n  default: console.log(\"يوم تاني\");\n}",
    "task": "لو <b>day</b> = 2، اطبع اسم اليوم باستخدام switch مع <b>default</b>",
    "starter": "let day = 2;\nswitch (day) {\n}\n",
    "mode": "output",
    "expected": "حد",
    "hints": [
     "case 2: console.log(\"حد\"); break;",
     "let day = 2;\nswitch (day) {\n  case 1: console.log(\"سبت\"); break;\n  case 2: console.log(\"حد\"); break;\n  default: console.log(\"يوم تاني\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju38",
  "title": "المتبقي (Modulo)",
  "subtitle": "الفصل 38",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc38",
    "ch": 38,
    "title": "المتبقي (Modulo)",
    "dros": [
     "ما هو Modulo (باقي القسمة)؟",
     "الـ Modulo وجمل if",
     "Modulo و switch statements"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>%</code> في البرمجة معناه باقي القسمة، مش النسبة المئوية.",
     "بنستخدمه كتير عشان نعرف لو رقم يقبل القسمة على رقم تاني (الباقي صفر)."
    ],
    "example": "console.log(10 % 3);\nconsole.log(12 % 4);",
    "task": "اطبع باقي قسمة <b>10 على 3</b>، وباقي قسمة <b>12 على 4</b>",
    "starter": "console.log(10 % 3);\n\n",
    "mode": "output",
    "expected": "1\n0",
    "hints": [
     "استخدم % بين الرقمين.",
     "console.log(10 % 3);\nconsole.log(12 % 4);"
    ]
   }
  ]
 },
 {
  "id": "ju39",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 39",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc39",
    "ch": 39,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة الدرسين 37 و38"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 37 لـ 38: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "console.log(10 % 3);\nconsole.log(12 % 4);",
    "task": "مراجعة: اطبع باقي قسمة <b>10 على 3</b>، وباقي قسمة <b>12 على 4</b>",
    "starter": "console.log(10 % 3);\n\n",
    "mode": "output",
    "expected": "1\n0",
    "hints": [
     "استخدم % بين الرقمين.",
     "console.log(10 % 3);\nconsole.log(12 % 4);"
    ]
   }
  ]
 },
 {
  "id": "ju40",
  "title": "const / عدم المساواة",
  "subtitle": "الفصل 40",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc40",
    "ch": 40,
    "title": "const / عدم المساواة",
    "dros": [
     "كيفية استخدام const",
     "التدرّب على const",
     "علامة عدم المساواة (!=)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>const</code> بيعرّف متغيّر قيمته مابتتغيرش، ولو حاولت تغيّرها بيطلع خطأ.",
     "و<code>!=</code> معناها «مش يساوي» بمقارنة مرنة، و<code>!==</code> مقارنة صارمة في النوع كمان."
    ],
    "example": "const pi = 3.14;\nconsole.log(pi);\nconsole.log(5 != 3);",
    "task": "عرّف ثابت <b>pi</b> قيمته <b>3.14</b>، اطبعه، واطبع نتيجة <b>5 != 3</b>",
    "starter": "const pi = 3.14;\n",
    "mode": "output",
    "expected": "3.14\ntrue",
    "hints": [
     "const زي let بس القيمة ثابتة.",
     "const pi = 3.14;\nconsole.log(pi);\nconsole.log(5 != 3);"
    ]
   }
  ]
 },
 {
  "id": "ju41",
  "title": "جمل while",
  "subtitle": "الفصل 41",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc41",
    "ch": 41,
    "title": "جمل while",
    "dros": [
     "مراجعة عبارات for",
     "ما هي عبارة while",
     "تدريب على عبارات while"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "حلقة <code>while</code> بتلف طول ما الشرط صح، وبتستخدمها لما مش عارف عدد اللفات مقدّمًا.",
     "لازم تغيّر المتغيّر جوه الحلقة، وإلا الحلقة هتفضل تلف للأبد."
    ],
    "example": "let i = 1;\nwhile (i <= 3) {\n  console.log(i);\n  i++;\n}",
    "task": "اطبع <b>1</b> و<b>2</b> و<b>3</b> باستخدام while",
    "starter": "let i = 1;\n",
    "mode": "output",
    "expected": "1\n2\n3",
    "hints": [
     "زوّد i جوه الحلقة بـ i++.",
     "let i = 1;\nwhile (i <= 3) {\n  console.log(i);\n  i++;\n}"
    ]
   }
  ]
 },
 {
  "id": "ju42",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 42",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc42",
    "ch": 42,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة الفصلين 40 و41"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 40 لـ 41: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "let i = 1;\nwhile (i <= 3) {\n  console.log(i);\n  i++;\n}",
    "task": "مراجعة: اطبع <b>1</b> و<b>2</b> و<b>3</b> باستخدام while",
    "starter": "let i = 1;\n",
    "mode": "output",
    "expected": "1\n2\n3",
    "hints": [
     "زوّد i جوه الحلقة بـ i++.",
     "let i = 1;\nwhile (i <= 3) {\n  console.log(i);\n  i++;\n}"
    ]
   }
  ]
 },
 {
  "id": "ju43",
  "title": "CSS(3)",
  "subtitle": "الفصل 43",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc43",
    "ch": 43,
    "title": "CSS(3)",
    "dros": [
     "RGB",
     "أكواد الألوان",
     "العتامة (Opacity)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الألوان في CSS بتتكتب بعدة طرق: اسم زي <code>red</code>، كود هيكس زي <code>#C89B45</code>، أو <code>rgb(200, 155, 69)</code>.",
     "<code>opacity</code> بتحدد الشفافية من 0 (شفاف تمامًا) لـ 1 (معتم)."
    ],
    "example": "console.log(\"body { background: rgb(200, 155, 69); opacity: 0.9; }\");",
    "task": "اطبع قاعدة CSS: خلفية <b>rgb(200, 155, 69)</b> وشفافية <b>0.9</b>",
    "starter": "console.log(\"\");\n",
    "mode": "output",
    "expected": "body { background: rgb(200, 155, 69); opacity: 0.9; }",
    "hints": [
     "rgb بتاخد تلات قيم بين قوسين.",
     "console.log(\"body { background: rgb(200, 155, 69); opacity: 0.9; }\");"
    ]
   }
  ]
 },
 {
  "id": "ju44",
  "title": "إنشاء موقع ويب",
  "subtitle": "الفصل 44",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc44",
    "ch": 44,
    "title": "إنشاء موقع ويب",
    "dros": [
     "وسم header في HTML",
     "وسم header في CSS",
     "المحتوى الرئيسي",
     "وسم footer في HTML",
     "وسم footer في CSS"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الموقع بيتقسم لثلاث أجزاء: <code>header</code> فوق، محتوى رئيسي في النص، و<code>footer</code> تحت.",
     "كل جزء ليه وسم في HTML وقاعدة في CSS بتظبط شكله."
    ],
    "example": "console.log(\"<header>القائمة</header>\");\nconsole.log(\"<main>المحتوى</main>\");\nconsole.log(\"<footer>حقوق</footer>\");",
    "task": "اطبع وسم <b>header</b> فيه <b>القائمة</b>، و<b>main</b> فيه <b>المحتوى</b>، و<b>footer</b> فيه <b>حقوق</b>",
    "starter": "console.log(\"\");\n",
    "mode": "output",
    "expected": "<header>القائمة</header>\n<main>المحتوى</main>\n<footer>حقوق</footer>",
    "hints": [
     "كل جزء في سطر console.log.",
     "console.log(\"<header>القائمة</header>\");\nconsole.log(\"<main>المحتوى</main>\");\nconsole.log(\"<footer>حقوق</footer>\");"
    ]
   }
  ]
 },
 {
  "id": "ju45",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 45",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc45",
    "ch": 45,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة الفصلين 43-44"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 43 لـ 44: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "console.log(\"<header>القائمة</header>\");\nconsole.log(\"<main>المحتوى</main>\");\nconsole.log(\"<footer>حقوق</footer>\");",
    "task": "مراجعة: اطبع وسم <b>header</b> فيه <b>القائمة</b>، و<b>main</b> فيه <b>المحتوى</b>، و<b>footer</b> فيه <b>حقوق</b>",
    "starter": "console.log(\"\");\n",
    "mode": "output",
    "expected": "<header>القائمة</header>\n<main>المحتوى</main>\n<footer>حقوق</footer>",
    "hints": [
     "كل جزء في سطر console.log.",
     "console.log(\"<header>القائمة</header>\");\nconsole.log(\"<main>المحتوى</main>\");\nconsole.log(\"<footer>حقوق</footer>\");"
    ]
   }
  ]
 },
 {
  "id": "ju46",
  "title": "الدوال / for of / الباقي",
  "subtitle": "الفصل 46",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc46",
    "ch": 46,
    "title": "الدوال / for of / الباقي",
    "dros": [
     "مراجعة for of",
     "if، for، و modulo",
     "مراجعة الدوال"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة مركّبة: دالة بتاخد مصفوفة، وحلقة for of بتلف عليها، وشرط if مع modulo بيفلتر القيم.",
     "ده شكل البرامج الحقيقية: أكتر من فكرة مع بعض في نفس الكود."
    ],
    "example": "function even(nums) {\n  for (const n of nums) {\n    if (n % 2 === 0) console.log(n);\n  }\n}\neven([1, 2, 4, 5]);",
    "task": "اعمل دالة <b>even</b> بتاخد مصفوفة وتطبع الأرقام الزوجية بس، وجربها على <b>[1, 2, 4, 5]</b>",
    "starter": "function even(nums) {\n}\n",
    "mode": "output",
    "expected": "2\n4",
    "hints": [
     "استخدم for of و if (n % 2 === 0).",
     "function even(nums) {\n  for (const n of nums) {\n    if (n % 2 === 0) console.log(n);\n  }\n}\neven([1, 2, 4, 5]);"
    ]
   }
  ]
 },
 {
  "id": "ju47",
  "title": "جمل switch(2)",
  "subtitle": "الفصل 47",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc47",
    "ch": 47,
    "title": "جمل switch(2)",
    "dros": [
     "مراجعة switch statements",
     "Switch و for و modulo",
     "نفي الشروط"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مع switch تقدر تجمع حالات: لو أكتر من قيمة ليها نفس النتيجة، تكتبهم ورا بعض من غير break.",
     "وتقدر تنفي شرط بـ <code>!</code> أو تقارن بـ <code>!==</code>."
    ],
    "example": "let n = 3;\nswitch (n) {\n  case 1:\n  case 3:\n    console.log(\"فردي\"); break;\n  default: console.log(\"زوجي\");\n}",
    "task": "لو <b>n</b> = 3، اطبع <b>فردي</b> باستخدام switch بجمع الحالتين 1 و3",
    "starter": "let n = 3;\nswitch (n) {\n}\n",
    "mode": "output",
    "expected": "فردي",
    "hints": [
     "اكتب case 1: ثم case 3: وبعدهم الكود.",
     "let n = 3;\nswitch (n) {\n  case 1:\n  case 3:\n    console.log(\"فردي\"); break;\n  default: console.log(\"زوجي\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju48",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 48",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc48",
    "ch": 48,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة الفصلين 46–47"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 46 لـ 47: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "let n = 3;\nswitch (n) {\n  case 1:\n  case 3:\n    console.log(\"فردي\"); break;\n  default: console.log(\"زوجي\");\n}",
    "task": "مراجعة: لو <b>n</b> = 3، اطبع <b>فردي</b> باستخدام switch بجمع الحالتين 1 و3",
    "starter": "let n = 3;\nswitch (n) {\n}\n",
    "mode": "output",
    "expected": "فردي",
    "hints": [
     "اكتب case 1: ثم case 3: وبعدهم الكود.",
     "let n = 3;\nswitch (n) {\n  case 1:\n  case 3:\n    console.log(\"فردي\"); break;\n  default: console.log(\"زوجي\");\n}"
    ]
   }
  ]
 },
 {
  "id": "ju49",
  "title": "جمل while(2)",
  "subtitle": "الفصل 49",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc49",
    "ch": 49,
    "title": "جمل while(2)",
    "dros": [
     "مراجعة while statements",
     "while و if statements",
     "Continue"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مع while تقدر تحط if جوه الحلقة، وتستخدم <code>continue</code> عشان تعدّي اللفة الحالية وتكمل اللي بعدها.",
     "<code>break</code> بيخرج من الحلقة كلها."
    ],
    "example": "let i = 0;\nwhile (i < 5) {\n  i++;\n  if (i === 3) continue;\n  console.log(i);\n}",
    "task": "اطبع الأرقام من <b>1</b> لـ <b>5</b> ما عدا <b>3</b> باستخدام while وcontinue",
    "starter": "let i = 0;\nwhile (i < 5) {\n}\n",
    "mode": "output",
    "expected": "1\n2\n4\n5",
    "hints": [
     "زوّد i الأول، وبعدين if (i === 3) continue;",
     "let i = 0;\nwhile (i < 5) {\n  i++;\n  if (i === 3) continue;\n  console.log(i);\n}"
    ]
   }
  ]
 },
 {
  "id": "ju50",
  "title": "Arrays (3)",
  "subtitle": "الفصل 50",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc50",
    "ch": 50,
    "title": "Arrays (3)",
    "dros": [
     "مراجعة المصفوفات",
     "مراجعة for of",
     "كيفية معرفة طول المصفوفة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة: المصفوفة بتحفظ قيم كتير، و<code>for of</code> بيلف على القيم نفسها من غير أرقام.",
     "<code>length</code> بيقولك عدد العناصر، وده بيشتغل مع أي مصفوفة."
    ],
    "example": "let colors = [\"أحمر\", \"أخضر\"];\nfor (const c of colors) {\n  console.log(c);\n}\nconsole.log(colors.length);",
    "task": "اطبع كل عناصر <b>[\"أحمر\", \"أخضر\"]</b> بـ for of، وبعدهم عدد العناصر",
    "starter": "let colors = [\"أحمر\", \"أخضر\"];\n",
    "mode": "output",
    "expected": "أحمر\nأخضر\n2",
    "hints": [
     "for (const c of colors) { console.log(c); }",
     "let colors = [\"أحمر\", \"أخضر\"];\nfor (const c of colors) {\n  console.log(c);\n}\nconsole.log(colors.length);"
    ]
   }
  ]
 },
 {
  "id": "ju51",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 51",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc51",
    "ch": 51,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة الفصلين 49 و50"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 49 لـ 50: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "let colors = [\"أحمر\", \"أخضر\"];\nfor (const c of colors) {\n  console.log(c);\n}\nconsole.log(colors.length);",
    "task": "مراجعة: اطبع كل عناصر <b>[\"أحمر\", \"أخضر\"]</b> بـ for of، وبعدهم عدد العناصر",
    "starter": "let colors = [\"أحمر\", \"أخضر\"];\n",
    "mode": "output",
    "expected": "أحمر\nأخضر\n2",
    "hints": [
     "for (const c of colors) { console.log(c); }",
     "let colors = [\"أحمر\", \"أخضر\"];\nfor (const c of colors) {\n  console.log(c);\n}\nconsole.log(colors.length);"
    ]
   }
  ]
 },
 {
  "id": "ju52",
  "title": "عمليات المصفوفات (1)",
  "subtitle": "الفصل 52",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc52",
    "ch": 52,
    "title": "عمليات المصفوفات (1)",
    "dros": [
     "تحقق من القيم المحددة",
     "تحقق من ترتيب قيم المصفوفة",
     "فرز قيم المصفوفة",
     "عكس قيم المصفوفة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المصفوفة عندها دوال جاهزة: <code>includes</code> بتسأل لو القيمة موجودة، و<code>indexOf</code> بترجّع مكانها، و<code>sort</code> بترتب، و<code>reverse</code> بتعكس الترتيب.",
     "كلها بتتكتب بعد اسم المصفوفة بنقطة."
    ],
    "example": "let a = [3, 1, 2];\nconsole.log(a.includes(2));\nconsole.log(a.indexOf(1));\nconsole.log(a.sort());",
    "task": "اعمل مصفوفة <b>[3, 1, 2]</b>: اطبع هل فيها <b>2</b>، ومكان <b>1</b>، وبعد الترتيب",
    "starter": "let a = [3, 1, 2];\n",
    "mode": "output",
    "expected": "true\n1\n[1,2,3]",
    "hints": [
     "includes بترجّع true/false، و indexOf بترجّع رقم المكان.",
     "let a = [3, 1, 2];\nconsole.log(a.includes(2));\nconsole.log(a.indexOf(1));\nconsole.log(a.sort());"
    ]
   }
  ]
 },
 {
  "id": "ju53",
  "title": "عمليات المصفوفات (2)",
  "subtitle": "الفصل 53",
  "emoji": "📘",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc53",
    "ch": 53,
    "title": "عمليات المصفوفات (2)",
    "dros": [
     "كيفية إضافة قيم إلى المصفوفات",
     "حذف القيمة الأخيرة",
     "احذف القيمة الأولى",
     "إضافة قيم إلى البداية"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "لتعديل المصفوفة: <code>push</code> بتضيف في الآخر، <code>pop</code> بتحذف الآخر، <code>shift</code> بتحذف الأول، و<code>unshift</code> بتضيف في الأول.",
     "كل واحدة بتغيّر المصفوفة نفسها وبترجّع نتيجة."
    ],
    "example": "let a = [2, 3];\na.push(4);\na.unshift(1);\nconsole.log(a);\na.pop();\nconsole.log(a);",
    "task": "ابدأ بـ <b>[2, 3]</b>: ضيف <b>4</b> في الآخر و<b>1</b> في الأول، اطبع المصفوفة، احذف الآخر، واطبع تاني",
    "starter": "let a = [2, 3];\n",
    "mode": "output",
    "expected": "[1,2,3,4]\n[1,2,3]",
    "hints": [
     "push للآخر و unshift للأول.",
     "let a = [2, 3];\na.push(4);\na.unshift(1);\nconsole.log(a);\na.pop();\nconsole.log(a);"
    ]
   }
  ]
 },
 {
  "id": "ju54",
  "title": "مراجعة الفهم",
  "subtitle": "الفصل 54",
  "emoji": "🔁",
  "color": "#C89B45",
  "lessons": [
   {
    "id": "jsc54",
    "ch": 54,
    "title": "مراجعة الفهم",
    "dros": [
     "مراجعة الفصلين 52-53"
    ],
    "emoji": "🔁",
    "lang": "js",
    "xp": 10,
    "intro": [
     "مراجعة الفصول من 52 لـ 53: افتكر أهم حاجة في كل فصل، وبعدين حلّ التمرين ده لوحدك.",
     "لو نسيت فكرة، ارجع للفصل بتاعها الأول، وبعدها اكتب الحل هنا وشغّله."
    ],
    "example": "let a = [2, 3];\na.push(4);\na.unshift(1);\nconsole.log(a);\na.pop();\nconsole.log(a);",
    "task": "مراجعة: ابدأ بـ <b>[2, 3]</b>: ضيف <b>4</b> في الآخر و<b>1</b> في الأول، اطبع المصفوفة، احذف الآخر، واطبع تاني",
    "starter": "let a = [2, 3];\n",
    "mode": "output",
    "expected": "[1,2,3,4]\n[1,2,3]",
    "hints": [
     "push للآخر و unshift للأول.",
     "let a = [2, 3];\na.push(4);\na.unshift(1);\nconsole.log(a);\na.pop();\nconsole.log(a);"
    ]
   }
  ]
 }
];
