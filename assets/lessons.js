/* شرح — منهج JavaScript: 54 فصل بنفس ترتيب كيرو */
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
    "title": "ما هي البرمجة؟ (١)",
    "dros": [
     "ما هي البرمجة؟ (١)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "البرمجة أوامر مكتوبة بالترتيب والكمبيوتر بينفذها واحدة ورا التانية.",
     "<code>console.log()</code> بيطبع اللي جواه في وحدة التحكم.",
     "النص بين علامتي تنصيص، وكل أمر بينتهي بفاصلة منقوطة."
    ],
    "example": "console.log(\"مرحباً\");\nconsole.log(\"أنا بتعلم جافاسكريبت\");",
    "task": "اطبع اسمك في سطر، وتحتيه «بدأت أتعلم جافاسكريبت» — كل أمر بفاصلة منقوطة.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "علي\nبدأت أتعلم جافاسكريبت",
    "hints": [
     "كل console.log في سطر لوحده.",
     "console.log(\"علي\");\nconsole.log(\"بدأت أتعلم جافاسكريبت\");"
    ]
   },
   {
    "id": "jsr1b",
    "ch": 1,
    "title": "ما هي البرمجة؟ (٢)",
    "dros": [
     "ما هي البرمجة؟ (٢)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "البرنامج سطور متتالية، والترتيب هو اللي بيحدد الناتج.",
     "لو قدّمت سطر على سطر الناتج بيتغير.",
     "الكمبيوتر بينفذ من فوق لتحت بالظبط."
    ],
    "example": "console.log(\"أول\");\nconsole.log(\"تاني\");",
    "task": "اطبع الأرقام 1 و2 و3 كل واحد في سطر.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n2\n3",
    "hints": [
     "الأرقام بدون تنصيص.",
     "console.log(1);\nconsole.log(2);\nconsole.log(3);"
    ]
   },
   {
    "id": "jsr1c",
    "ch": 1,
    "title": "كيفية استخدام المحرر",
    "dros": [
     "كيفية استخدام المحرر"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "بتكتب الكود في المحرر وبعدها بتضغط تشغيل.",
     "الناتج بيظهر في وحدة التحكم.",
     "لو فيه خطأ، المحرر بيقولك رقم السطر."
    ],
    "example": "console.log(\"Hello\");\nconsole.log(\"World\");",
    "task": "اكتب برنامج يطبع «جاهز» مرتين.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "جاهز\nجاهز",
    "hints": [
     "نفس الأمر مرتين.",
     "console.log(\"جاهز\");\nconsole.log(\"جاهز\");"
    ]
   },
   {
    "id": "jsr1d",
    "ch": 1,
    "title": "وحدة التحكم",
    "dros": [
     "وحدة التحكم"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "وحدة التحكم بتعرض ناتج البرنامج.",
     "كل <code>console.log</code> بيضيف سطر جديد.",
     "<code>console.log(5)</code> و<code>console.log(\"5\")</code> شكلهم واحد في الناتج."
    ],
    "example": "console.log(\"النتيجة\");\nconsole.log(5);",
    "task": "اطبع النص «5» والرقم 5 في سطرين.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "5\n5",
    "hints": [
     "الأول بين تنصيص والتاني لأ.",
     "console.log(\"5\");\nconsole.log(5);"
    ]
   },
   {
    "id": "jsr1e",
    "ch": 1,
    "title": "تعليق",
    "dros": [
     "تعليق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "التعليق في جافاسكريبت بيبدأ بـ <code>//</code>.",
     "المحرك بيتجاهل التعليق تمامًا.",
     "ممكن تكتبه في سطر لوحده أو بعد الكود."
    ],
    "example": "// ده تعليق مش بيتنفذ\nconsole.log(\"شغال\"); // وتعليق تاني",
    "task": "اكتب سطر تعليق وبعده أمر يطبع «تمام».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "تمام",
    "hints": [
     "// في أول السطر.",
     "// تعليقي\nconsole.log(\"تمام\");"
    ]
   },
   {
    "id": "jsr1f",
    "ch": 1,
    "title": "التعليق خارج البرنامج",
    "dros": [
     "التعليق خارج البرنامج"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "لو حطيت <code>//</code> قبل أمر، الأمر مش بيتنفذ.",
     "مفيد لما تجرب وتشيل سطر مؤقتًا.",
     "التعطيل مش بيمسح الكود."
    ],
    "example": "console.log(\"سطر 1\");\n// console.log(\"سطر 2\");\nconsole.log(\"سطر 3\");",
    "task": "عطّل السطر التاني بتعليق عشان يطبع 1 و3 بس.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n3",
    "hints": [
     "// قبل الأمر التاني.",
     "console.log(1);\n// console.log(2);\nconsole.log(3);"
    ]
   },
   {
    "id": "jsr1g",
    "ch": 1,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "اتعلمنا الطباعة والتعليق والترتيب.",
     "<code>console.log</code> بيطبع، و<code>//</code> بيعطّل.",
     "الترتيب من فوق لتحت هو اللي بيحدد الناتج."
    ],
    "example": "// مراجعة الفصل الأول\nconsole.log(\"اسمي علي\");\nconsole.log(2 + 3);",
    "task": "اطبع جملة فيها اسمك، وبعدها ناتج 4 + 6.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "اسمي سارة\n10",
    "hints": [
     "جملة نصية وبعدها حساب.",
     "console.log(\"اسمي سارة\");\nconsole.log(4 + 6);"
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
    "title": "كيف نعرض في وحدة التحكم",
    "dros": [
     "كيف نعرض في وحدة التحكم"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>console.log()</code> بيطبع أي قيمة.",
     "النص بين تنصيص، والرقم بدون.",
     "كل طباعة بتبدأ سطر جديد."
    ],
    "example": "console.log(\"أهلاً\");\nconsole.log(\"بيك\");",
    "task": "اطبع «مرحبا» و«بالعالم» في سطرين.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "مرحبا\nبالعالم",
    "hints": [
     "console.log لكل كلمة.",
     "console.log(\"مرحبا\");\nconsole.log(\"بالعالم\");"
    ]
   },
   {
    "id": "jsr2b",
    "ch": 2,
    "title": "طرق الحساب",
    "dros": [
     "طرق الحساب"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "العمليات: <code>+</code> و<code>-</code> و<code>*</code> و<code>/</code>.",
     "الأقواس بتحدد الترتيب.",
     "<code>%</code> بترجع باقي القسمة."
    ],
    "example": "console.log(7 + 5);\nconsole.log(7 * 5);\nconsole.log(10 / 2);",
    "task": "اطبع ناتج 9 + 3 وناتج 9 * 3 في سطرين.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "12\n27",
    "hints": [
     "جمع وبعدها ضرب.",
     "console.log(9 + 3);\nconsole.log(9 * 3);"
    ]
   },
   {
    "id": "jsr2c",
    "ch": 2,
    "title": "التجميع (١)",
    "dros": [
     "التجميع (١)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>+</code> بين نصين بتلزقهم.",
     "بين رقمين بتجمعهم.",
     "لو نص + رقم، جافاسكريبت بيحوّل الرقم لنص ويلزقهم."
    ],
    "example": "console.log(\"أهلاً \" + \"علي\");\nconsole.log(3 + 4);",
    "task": "اطبع «السن: » ملزوقة بالرقم 15.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "السن: 15",
    "hints": [
     "الرقم بيتحول لنص تلقائيًا.",
     "console.log(\"السن: \" + 15);"
    ]
   },
   {
    "id": "jsr2d",
    "ch": 2,
    "title": "التجميع (٢)",
    "dros": [
     "التجميع (٢)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "ممكن تلزق أكتر من نص بـ +.",
     "الناتج من الشمال لليمين.",
     "<code>5 + \"3\"</code> بتطلع 53 مش 8."
    ],
    "example": "console.log(\"أ\" + \"ب\" + \"ج\");\nconsole.log(\"5\" + 3);",
    "task": "اطبع «لا» 4 مرات باستخدام تكرار النص (نص × رقم) — أو باستخدام + أربع مرات.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "لالالالا",
    "hints": [
     "repeat بتكرر النص.",
     "console.log(\"لا\".repeat(4));"
    ]
   },
   {
    "id": "jsr2e",
    "ch": 2,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الفصل ده جمع الطباعة والحساب والتجميع.",
     "<code>+</code> بين نص ورقم بيلزق مش بيجمع.",
     "<code>repeat</code> بتكرر النص."
    ],
    "example": "console.log(\"المجموع: \" + (8 + 2));\nconsole.log(\"با\".repeat(2));",
    "task": "اطبع «الناتج: » ملزوقة بناتج 6 × 7.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "الناتج: 42",
    "hints": [
     "الأقواس حوالين الحساب.",
     "console.log(\"الناتج: \" + (6 * 7));"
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
    "title": "الإعلانات والإسنادات",
    "dros": [
     "الإعلانات والإسنادات"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>let</code> بتعرّف متغير ممكن تتغير قيمته.",
     "<code>const</code> بتعرّف ثابت مش بيتغير.",
     "<code>=</code> إسناد مش مقارنة."
    ],
    "example": "let name = \"علي\";\nconst age = 16;\nconsole.log(name);\nconsole.log(age);",
    "task": "اعمل متغير city بـ «الجيزة» واطبعه.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "الجيزة",
    "hints": [
     "let للنص.",
     "let city = \"الجيزة\";\nconsole.log(city);"
    ]
   },
   {
    "id": "jsr3b",
    "ch": 3,
    "title": "تدريب على المتغيّرات",
    "dros": [
     "تدريب على المتغيّرات"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "ممكن تغيّر قيمة let في أي سطر.",
     "الحساب على المتغير بيستخدم قيمته الحالية.",
     "<code>+=</code> بتزوّد على القيمة."
    ],
    "example": "let x = 5;\nx = x + 2;\nconsole.log(x);",
    "task": "اعمل price = 20 وزوّد عليه 5 واطبع الناتج.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "25",
    "hints": [
     "price = price + 5.",
     "let price = 20;\nprice = price + 5;\nconsole.log(price);"
    ]
   },
   {
    "id": "jsr3c",
    "ch": 3,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المتغير بيخزن قيمة، والقيمة بتتغير بالسطر.",
     "let للمتغير وconst للثابت.",
     "ممكن تجمع متغيرين."
    ],
    "example": "let a = 3;\nlet b = 4;\nconsole.log(a + b);",
    "task": "اعمل متغيرين a = 5 و b = 7 واطبع مجموعهما.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "12",
    "hints": [
     "جمع المتغيرين.",
     "let a = 5;\nlet b = 7;\nconsole.log(a + b);"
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
    "title": "مراجعة من 1 إلى 3",
    "dros": [
     "مراجعة من 1 إلى 3"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المراجعة بتجمع الطباعة والحساب والمتغيرات.",
     "<code>console.log</code> بيطبع أي تعبير.",
     "التجميع بين نص ورقم محتاج أقواس لو فيه حساب."
    ],
    "example": "let name = \"سارة\";\nconsole.log(\"اسمي \" + name);\nconsole.log((2 + 3) * 4);",
    "task": "اطبع «المجموع: » ملزوقة بناتج 5 + 5.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "المجموع: 10",
    "hints": [
     "أقواس حوالين الجمع.",
     "console.log(\"المجموع: \" + (5 + 5));"
    ]
   },
   {
    "id": "jsr4b",
    "ch": 4,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الاختبار بيسأل في المتغيرات والحساب.",
     "<code>%</code> بترجع باقي القسمة.",
     "الناتج لازم يكون مطابق حرفيًا."
    ],
    "example": "let n = 9;\nconsole.log(n % 2);",
    "task": "اعمل متغير n = 8 واطبع باقي قسمته على 2.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "0",
    "hints": [
     "8 % 2 = 0.",
     "let n = 8;\nconsole.log(n % 2);"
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
    "title": "كيفية كتابة المتغيّرات",
    "dros": [
     "كيفية كتابة المتغيّرات"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المتغير في جافاسكريبت بيتكتب بـ <code>let</code> أو <code>const</code>.",
     "الاسم بيبدأ بحرف ومفيهوش مسافات.",
     "بتستخدم الاسم بعد كده بدون تنصيص."
    ],
    "example": "let name = \"علي\";\nconsole.log(name);",
    "task": "اعمل متغير score = 90 واطبعه.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "90",
    "hints": [
     "let للنص أو الرقم.",
     "let score = 90;\nconsole.log(score);"
    ]
   },
   {
    "id": "jsr5b",
    "ch": 5,
    "title": "جملة if",
    "dros": [
     "جملة if"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>if</code> بتنفذ الكود لو الشرط صح.",
     "الشرط بين أقواس، والكود بين <code>{ }</code>.",
     "لو الشرط غلط، الكود بيتطنش."
    ],
    "example": "let age = 20;\nif (age >= 18) {\n  console.log(\"بالغ\");\n}",
    "task": "لو الرقم 10 أكبر من 5 اطبع «أكبر».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "أكبر",
    "hints": [
     "الشرط بين أقواس.",
     "let n = 10;\nif (n > 5) {\n  console.log(\"أكبر\");\n}"
    ]
   },
   {
    "id": "jsr5c",
    "ch": 5,
    "title": "تدريب على if statement",
    "dros": [
     "تدريب على if statement"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "ممكن تكتب أكتر من if في نفس البرنامج.",
     "كل if بتتفحص لوحدها.",
     "الأقواس المعقوفة بتحدد الكود اللي جوه الشرط."
    ],
    "example": "let x = 7;\nif (x > 5) {\n  console.log(\"كبير\");\n}\nif (x > 6) {\n  console.log(\"أكبر من 6\");\n}",
    "task": "لو الرقم 3 أصغر من 5 اطبع «صغير».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "صغير",
    "hints": [
     "if واحدة كفاية.",
     "let n = 3;\nif (n < 5) {\n  console.log(\"صغير\");\n}"
    ]
   },
   {
    "id": "jsr5d",
    "ch": 5,
    "title": "كيفية عمل if statements",
    "dros": [
     "كيفية عمل if statements"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الشرط بيتحول لـ true أو false.",
     "لو false، اللي بين الأقواس بيتطنش.",
     "الكود اللي بعد if بيتنفذ دايمًا."
    ],
    "example": "let x = 2;\nif (x > 5) {\n  console.log(\"جوه\");\n}\nconsole.log(\"برة\");",
    "task": "اكتب if على 4 > 5 تطبع «صح»، وبعدها اطبع «خلصنا» برة الشرط.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "خلصنا",
    "hints": [
     "«خلصنا» برة الأقواس.",
     "if (4 > 5) {\n  console.log(\"صح\");\n}\nconsole.log(\"خلصنا\");"
    ]
   },
   {
    "id": "jsr5e",
    "ch": 5,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "اتعلمنا if والشرط والأقواس.",
     "<code>%</code> بترجع باقي القسمة.",
     "<code>===</code> مقارنة، <code>=</code> إسناد."
    ],
    "example": "let n = 8;\nif (n % 2 === 0) {\n  console.log(\"زوجي\");\n}",
    "task": "لو الرقم 8 زوجي اطبع «زوجي».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "زوجي",
    "hints": [
     "n % 2 === 0.",
     "let n = 8;\nif (n % 2 === 0) {\n  console.log(\"زوجي\");\n}"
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
    "title": "جملة if-else",
    "dros": [
     "جملة if-else"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>else</code> بتتنفذ لما الشرط يبقى غلط.",
     "واحدة بس من الاتنين بتتنفذ.",
     "else مفيهاش شرط."
    ],
    "example": "let age = 20;\nif (age >= 18) {\n  console.log(\"بالغ\");\n} else {\n  console.log(\"صغير\");\n}",
    "task": "لو الرقم 7 زوجي اطبع «زوجي» وغير كده «فردي».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "فردي",
    "hints": [
     "else بعد قوس الإغلاق.",
     "let n = 7;\nif (n % 2 === 0) {\n  console.log(\"زوجي\");\n} else {\n  console.log(\"فردي\");\n}"
    ]
   },
   {
    "id": "jsr6b",
    "ch": 6,
    "title": "تدريب على جمل if-else",
    "dros": [
     "تدريب على جمل if-else"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "كل if-else بتاخد قرار واحد.",
     "ممكن تكررها على أكتر من متغير.",
     "الشرط بين أقواس والكود بين أقواس معقوفة."
    ],
    "example": "let mark = 40;\nif (mark >= 50) {\n  console.log(\"ناجح\");\n} else {\n  console.log(\"راسب\");\n}",
    "task": "لو الرقم 12 أكبر من 10 اطبع «كبير» وغير كده «صغير».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "كبير",
    "hints": [
     "الشرط n > 10.",
     "let n = 12;\nif (n > 10) {\n  console.log(\"كبير\");\n} else {\n  console.log(\"صغير\");\n}"
    ]
   },
   {
    "id": "jsr6c",
    "ch": 6,
    "title": "المعامل (١)",
    "dros": [
     "المعامل (١)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>===</code> بتسأل: متساويين في القيمة والنوع؟",
     "<code>&gt;</code> و<code>&lt;</code> للمقارنة.",
     "نتيجة المقارنة true أو false."
    ],
    "example": "console.log(5 === 5);\nconsole.log(5 > 3);\nconsole.log(2 < 1);",
    "task": "اطبع نتيجة 4 === 4 ونتيجة 4 > 9.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "true\nfalse",
    "hints": [
     "الأولى true والتانية false.",
     "console.log(4 === 4);\nconsole.log(4 > 9);"
    ]
   },
   {
    "id": "jsr6d",
    "ch": 6,
    "title": "المعامل (٢)",
    "dros": [
     "المعامل (٢)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>&gt;=</code> أكبر من أو يساوي، و<code>&lt;=</code> أصغر من أو يساوي.",
     "<code>!=</code> معناه مختلفين.",
     "<code>==</code> بتقارن القيمة بس، <code>===</code> القيمة والنوع."
    ],
    "example": "console.log(18 >= 18);\nconsole.log(3 != 4);",
    "task": "اطبع نتيجة 10 <= 10.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "true",
    "hints": [
     "تساوي يعني true.",
     "console.log(10 <= 10);"
    ]
   },
   {
    "id": "jsr6e",
    "ch": 6,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الفصل ده كله مقارنات وقرارين.",
     "خد بالك من = و===.",
     "المقارنة بترجع bool."
    ],
    "example": "let x = 10;\nif (x === 10) {\n  console.log(\"عشرة\");\n} else {\n  console.log(\"مش عشرة\");\n}",
    "task": "لو 5 لا يساوي 6 اطبع «مختلفين».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "مختلفين",
    "hints": [
     "استخدم !==.",
     "if (5 !== 6) {\n  console.log(\"مختلفين\");\n}"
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
    "title": "جمل else if",
    "dros": [
     "جمل else if"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>else if</code> بتتفحص لو اللي قبلها غلط.",
     "تقدر تحط أكتر من واحدة.",
     "أول شرط صح بيوقف الباقي."
    ],
    "example": "let score = 75;\nif (score >= 90) {\n  console.log(\"ممتاز\");\n} else if (score >= 70) {\n  console.log(\"جيد\");\n} else {\n  console.log(\"محتاج تحسين\");\n}",
    "task": "لو الدرجة 50: اطبع «ناجح» لو 50 أو أكتر و«راسب» غير كده.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "ناجح",
    "hints": [
     "حالة واحدة كفاية.",
     "let mark = 50;\nif (mark >= 50) {\n  console.log(\"ناجح\");\n} else {\n  console.log(\"راسب\");\n}"
    ]
   },
   {
    "id": "jsr7b",
    "ch": 7,
    "title": "تدريب على else if (1)",
    "dros": [
     "تدريب على else if (1)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "else if بتغطي الحالات الوسط.",
     "الترتيب من الأكبر للأصغر.",
     "كل else if ليها شرطها."
    ],
    "example": "let temp = 24;\nif (temp > 30) {\n  console.log(\"حار\");\n} else if (temp >= 20) {\n  console.log(\"معتدل\");\n} else {\n  console.log(\"بارد\");\n}",
    "task": "لو درجة الحرارة 12 اطبع «بارد» (أقل من 20)، و«معتدل» من 20 لـ 30، و«حار» أكبر من 30.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "بارد",
    "hints": [
     "ابدأ بالأكبر.",
     "let temp = 12;\nif (temp > 30) {\n  console.log(\"حار\");\n} else if (temp >= 20) {\n  console.log(\"معتدل\");\n} else {\n  console.log(\"بارد\");\n}"
    ]
   },
   {
    "id": "jsr7c",
    "ch": 7,
    "title": "تدريب على else if (2)",
    "dros": [
     "تدريب على else if (2)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "تقدر تحط 3 مستويات أو أكتر.",
     "كل مستوى بيغطي نطاق.",
     "else آخر حل."
    ],
    "example": "let n = 0;\nif (n > 0) {\n  console.log(\"موجب\");\n} else if (n < 0) {\n  console.log(\"سالب\");\n} else {\n  console.log(\"صفر\");\n}",
    "task": "لو الرقم -5 اطبع «سالب».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "سالب",
    "hints": [
     "-5 أصغر من صفر.",
     "let n = -5;\nif (n > 0) {\n  console.log(\"موجب\");\n} else if (n < 0) {\n  console.log(\"سالب\");\n} else {\n  console.log(\"صفر\");\n}"
    ]
   },
   {
    "id": "jsr7d",
    "ch": 7,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "else if بتخلي القرار متعدد المستويات.",
     "الترتيب مهم.",
     "لو كل الشروط غلط بيتنفذ else."
    ],
    "example": "let grade = 65;\nif (grade >= 85) {\n  console.log(\"A\");\n} else if (grade >= 65) {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}",
    "task": "لو الدرجة 90 اطبع التقدير بنفس القواعد.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "A",
    "hints": [
     "90 أكبر من 85.",
     "let grade = 90;\nif (grade >= 85) {\n  console.log(\"A\");\n} else if (grade >= 65) {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}"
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
    "title": "مراجعة من الفصل 5 إلى 7",
    "dros": [
     "مراجعة من الفصل 5 إلى 7"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المراجعة بتجمع if وelse if وelse.",
     "المقارنة بـ === والمنطق بـ && و||.",
     "الترتيب بيفرق."
    ],
    "example": "let score = 80;\nlet pass = score >= 50;\nif (pass) {\n  console.log(\"ناجح\");\n}",
    "task": "لو الدرجة 40: اطبع «راسب» لو أقل من 50 و«ناجح» غير كده.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "راسب",
    "hints": [
     "شرط واحد.",
     "let score = 40;\nif (score >= 50) {\n  console.log(\"ناجح\");\n} else {\n  console.log(\"راسب\");\n}"
    ]
   },
   {
    "id": "jsr8b",
    "ch": 8,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الاختبار بيسأل في الشروط المتعددة.",
     "استخدم else if للترتيب.",
     "الناتج لازم يطابق حرفيًا."
    ],
    "example": "let n = 15;\nif (n > 10) {\n  console.log(\"كبير\");\n} else if (n > 5) {\n  console.log(\"وسط\");\n} else {\n  console.log(\"صغير\");\n}",
    "task": "لو الرقم 7 اطبع «وسط» بنفس الشروط.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "وسط",
    "hints": [
     "7 أكبر من 5 وأقل من 10.",
     "let n = 7;\nif (n > 10) {\n  console.log(\"كبير\");\n} else if (n > 5) {\n  console.log(\"وسط\");\n} else {\n  console.log(\"صغير\");\n}"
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
    "title": "المعاملات المنطقية",
    "dros": [
     "المعاملات المنطقية"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>&&</code> بتحتاج الشرطين صح.",
     "<code>||</code> بتكفي واحد صح.",
     "<code>!</code> بتعكس القيمة."
    ],
    "example": "console.log(true && false);\nconsole.log(true || false);",
    "task": "اطبع نتيجة false && true.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "false",
    "hints": [
     "&& بتحتاج الاتنين.",
     "console.log(false && true);"
    ]
   },
   {
    "id": "jsr9b",
    "ch": 9,
    "title": "استخدام العوامل المنطقية",
    "dros": [
     "استخدام العوامل المنطقية"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "تقدر تدمج شرطين في if واحدة.",
     "<code>!</code> بتعكس.",
     "المعاملات بتوفر التداخل."
    ],
    "example": "let age = 16;\nlet hasId = true;\nif (age >= 15 && hasId) {\n  console.log(\"مسموح\");\n}",
    "task": "لو العمر 20 وفيه تصريح اطبع «مسموح» باستخدام &&.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "مسموح",
    "hints": [
     "شرطين بـ &&.",
     "let age = 20;\nlet hasId = true;\nif (age >= 15 && hasId) {\n  console.log(\"مسموح\");\n}"
    ]
   },
   {
    "id": "jsr9c",
    "ch": 9,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المعاملات المنطقية بتربط الشروط.",
     "&& أصعب من || في التحقق.",
     "! بتقلب النتيجة."
    ],
    "example": "let x = 5;\nif (x > 0 && x < 10) {\n  console.log(\"جوه\");\n}\nconsole.log(!false);",
    "task": "اطبع نتيجة !true.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "false",
    "hints": [
     "! بتعكس.",
     "console.log(!true);"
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
    "title": "كسر السطر (في البرنامج)",
    "dros": [
     "كسر السطر (في البرنامج)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "كل <code>console.log</code> بيطبع سطر جديد.",
     "ممكن تطبع سطر فاضي بـ <code>console.log(\"\");</code>.",
     "<code>\\n</code> جوه النص بتنزل سطر جديد."
    ],
    "example": "console.log(\"أول\");\nconsole.log(\"\");\nconsole.log(\"تالت\");",
    "task": "اطبع «أ» و«ب» وبينهم سطر فاضي.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "أ\n\nب",
    "hints": [
     "console.log(\"\").",
     "console.log(\"أ\");\nconsole.log(\"\");\nconsole.log(\"ب\");"
    ]
   },
   {
    "id": "jsr10b",
    "ch": 10,
    "title": "العملية التكرارية",
    "dros": [
     "العملية التكرارية"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>for</code> بتكرر نفس السطور عدد مرات.",
     "<code>for (let i = 0; i < 3; i++)</code> بتلف 3 مرات.",
     "الكود اللي جوه الأقواس بيتنفذ في كل لفة."
    ],
    "example": "for (let i = 0; i < 3; i++) {\n  console.log(i);\n}",
    "task": "اطبع الأرقام 1 و2 و3 باستخدام for.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n2\n3",
    "hints": [
     "ابدأ من 1 بـ <=",
     "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}"
    ]
   },
   {
    "id": "jsr10c",
    "ch": 10,
    "title": "تدريب على for (1)",
    "dros": [
     "تدريب على for (1)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "البداية والشرط والزيادة كلهم في سطر for.",
     "الشرط بيتفحص قبل كل لفة.",
     "لو الشرط غلط من الأول، الحلقة مش بتتنفذ."
    ],
    "example": "for (let i = 2; i < 6; i++) {\n  console.log(i);\n}",
    "task": "اطبع الأرقام من 5 لـ 8 باستخدام for.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "5\n6\n7\n8",
    "hints": [
     "النهاية 8 بـ <=",
     "for (let i = 5; i <= 8; i++) {\n  console.log(i);\n}"
    ]
   },
   {
    "id": "jsr10d",
    "ch": 10,
    "title": "الزيادة (Increment)",
    "dros": [
     "الزيادة (Increment)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>i++</code> معناها زوّد واحد.",
     "<code>i += 2</code> معناها زوّد اتنين.",
     "الزيادة بتحصل بعد كل لفة."
    ],
    "example": "for (let i = 0; i < 6; i += 2) {\n  console.log(i);\n}",
    "task": "اطبع الأرقام من 1 لـ 9 بخطوة 2.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n3\n5\n7\n9",
    "hints": [
     "i += 2.",
     "for (let i = 1; i < 10; i += 2) {\n  console.log(i);\n}"
    ]
   },
   {
    "id": "jsr10e",
    "ch": 10,
    "title": "تدريب (2)",
    "dros": [
     "تدريب (2)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "تقدر تجمع في متغير جوه الحلقة.",
     "المتغير بيتعمل قبل الحلقة.",
     "النتيجة بتتجمع مع كل لفة."
    ],
    "example": "let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total = total + i;\n}\nconsole.log(total);",
    "task": "اجمع الأرقام من 1 لـ 4 واطبع الناتج.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "10",
    "hints": [
     "1+2+3+4 = 10.",
     "let total = 0;\nfor (let i = 1; i <= 4; i++) {\n  total = total + i;\n}\nconsole.log(total);"
    ]
   },
   {
    "id": "jsr10f",
    "ch": 10,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الحلقة بتعيد التنفيذ، والشرط بيوقفها.",
     "الزيادة بتحدد الخطوة.",
     "المتغير اللي برة الحلقة بيتجمع فيه."
    ],
    "example": "let sum = 0;\nfor (let i = 2; i <= 6; i += 2) {\n  sum += i;\n}\nconsole.log(sum);",
    "task": "اجمع الأرقام الزوجية من 2 لـ 6 واطبع الناتج.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "12",
    "hints": [
     "2+4+6 = 12.",
     "let sum = 0;\nfor (let i = 2; i <= 6; i += 2) {\n  sum += i;\n}\nconsole.log(sum);"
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
    "title": "مراجعة من 9 إلى 10",
    "dros": [
     "مراجعة من 9 إلى 10"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المراجعة بتجمع الشروط المنطقية والحلقات.",
     "&& و|| بيربطوا الشروط.",
     "for بتلف بعدد معروف."
    ],
    "example": "let n = 4;\nif (n % 2 === 0 && n > 0) {\n  console.log(\"زوجي موجب\");\n}\nfor (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    "task": "لو الرقم 5 فردي وموجب اطبع «فردي موجب».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "فردي موجب",
    "hints": [
     "% 2 !== 0 معناه فردي.",
     "let n = 5;\nif (n % 2 !== 0 && n > 0) {\n  console.log(\"فردي موجب\");\n}"
    ]
   },
   {
    "id": "jsr11b",
    "ch": 11,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الاختبار بيسأل في الحلقات والشروط.",
     "ممكن تفلتر جوه الحلقة.",
     "الناتج لازم يطابق."
    ],
    "example": "for (let i = 1; i <= 5; i++) {\n  if (i > 3) {\n    console.log(i);\n  }\n}",
    "task": "اطبع الأرقام الأكبر من 2 من 1 لـ 5.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "3\n4\n5",
    "hints": [
     "الشرط i > 2.",
     "for (let i = 1; i <= 5; i++) {\n  if (i > 2) {\n    console.log(i);\n  }\n}"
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
    "title": "ما هي الدالة؟",
    "dros": [
     "ما هي الدالة؟"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الدالة مجموعة أوامر تحت اسم واحد.",
     "بتنفذ لما تنده عليها.",
     "<code>Math.max</code> و<code>Math.min</code> دوال جاهزة."
    ],
    "example": "console.log(Math.max(3, 9, 2));\nconsole.log(Math.min(3, 9, 2));",
    "task": "اطبع أكبر رقم في 4 و8 باستخدام Math.max.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "8",
    "hints": [
     "Math.max.",
     "console.log(Math.max(4, 8));"
    ]
   },
   {
    "id": "jsr12b",
    "ch": 12,
    "title": "ممارسة استخدام الدوال",
    "dros": [
     "ممارسة استخدام الدوال"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الدوال الجاهزة بترجع قيمة.",
     "تقدر تخزنها في متغير.",
     "<code>Math.abs</code> بتشيل الإشارة."
    ],
    "example": "let n = Math.abs(-7);\nconsole.log(n);",
    "task": "اطبع Math.abs(-3) + 1.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "4",
    "hints": [
     "abs(-3) = 3.",
     "console.log(Math.abs(-3) + 1);"
    ]
   },
   {
    "id": "jsr12c",
    "ch": 12,
    "title": "ما هي الدالة؟ (٢)",
    "dros": [
     "ما هي الدالة؟ (٢)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الدالة اللي بتعملها بنفسك بتتعرف بـ <code>function</code>.",
     "بترجع قيمة بـ <code>return</code>.",
     "لازم تتنادى بعد التعريف."
    ],
    "example": "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));",
    "task": "اعمل دالة اسمها sub ترجع الفرق، واطبع sub(9, 4).",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "5",
    "hints": [
     "return a - b.",
     "function sub(a, b) {\n  return a - b;\n}\nconsole.log(sub(9, 4));"
    ]
   },
   {
    "id": "jsr12d",
    "ch": 12,
    "title": "ممارسة استخدام الدوال (2)",
    "dros": [
     "ممارسة استخدام الدوال (2)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الوسائط بتتكتب بين الأقواس.",
     "الدالة ممكن ترجع نص.",
     "الترتيب مهم."
    ],
    "example": "function greet(name) {\n  return \"أهلاً \" + name;\n}\nconsole.log(greet(\"علي\"));",
    "task": "اعمل دالة اسمها double ترجع ضعف الرقم، واطبع double(7).",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "14",
    "hints": [
     "return n * 2.",
     "function double(n) {\n  return n * 2;\n}\nconsole.log(double(7));"
    ]
   },
   {
    "id": "jsr12e",
    "ch": 12,
    "title": "ممارسة استخدام الدوال (٣)",
    "dros": [
     "ممارسة استخدام الدوال (٣)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "ممكن الدالة تطبع بدل ما ترجع.",
     "الدالة اللي مش بترجع بترجع undefined.",
     "الأفضل ترجع القيمة."
    ],
    "example": "function show(n) {\n  console.log(\"الرقم: \" + n);\n}\nshow(5);",
    "task": "اعمل دالة اسمها square تطبع مربع الرقم، وناديها على 4.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "16",
    "hints": [
     "الطباعة جوه الدالة.",
     "function square(n) {\n  console.log(n * n);\n}\nsquare(4);"
    ]
   },
   {
    "id": "jsr12f",
    "ch": 12,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الدالة بتجمع منطق متكرر.",
     "return بترجع وprint/console.log بتطبع.",
     "الوسائط بتدخل القيم."
    ],
    "example": "function avg(a, b) {\n  return (a + b) / 2;\n}\nconsole.log(avg(10, 20));",
    "task": "اعمل دالة اسمها area ترجع مساحة مستطيل، واطبع area(4, 5).",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "20",
    "hints": [
     "return w * h.",
     "function area(w, h) {\n  return w * h;\n}\nconsole.log(area(4, 5));"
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
    "title": "مراجعة الدوال",
    "dros": [
     "مراجعة الدوال"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الدالة بتتعرف بـ function وترجع بـ return.",
     "الوسائط بين أقواس.",
     "النداء بالاسم والأقواس."
    ],
    "example": "function mult(a, b) {\n  return a * b;\n}\nconsole.log(mult(6, 7));",
    "task": "اعمل دالة ترجع مجموع 3 أرقام، واطبعها على (1, 2, 3).",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "3 وسائط.",
     "function total(a, b, c) {\n  return a + b + c;\n}\nconsole.log(total(1, 2, 3));"
    ]
   },
   {
    "id": "jsr13b",
    "ch": 13,
    "title": "قطع الكسر",
    "dros": [
     "قطع الكسر"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>Math.floor</code> بتنزل لأقرب صحيح تحت.",
     "<code>Math.ceil</code> بتطلع لأقرب صحيح فوق.",
     "<code>Math.round</code> بتقرب لأقرب صحيح."
    ],
    "example": "console.log(Math.floor(4.9));\nconsole.log(Math.ceil(4.1));\nconsole.log(Math.round(4.5));",
    "task": "اطبع Math.floor(7.8).",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "7",
    "hints": [
     "floor بتنزل.",
     "console.log(Math.floor(7.8));"
    ]
   },
   {
    "id": "jsr13c",
    "ch": 13,
    "title": "كيفية إنشاء أعداد عشوائية",
    "dros": [
     "كيفية إنشاء أعداد عشوائية"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>Math.random()</code> بترجع رقم من 0 لأقل من 1.",
     "للحصول على رقم من 1 لـ 6: <code>Math.floor(Math.random() * 6) + 1</code>.",
     "العشوائي بيتغير في كل تشغيل."
    ],
    "example": "let n = Math.floor(Math.random() * 10) + 1;\nconsole.log(n >= 1 && n <= 10);",
    "task": "اطبع نتيجة true/false: هل رقم عشوائي من 1 لـ 6 بين 1 و6؟",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "true",
    "hints": [
     "الشرط دايمًا true.",
     "let n = Math.floor(Math.random() * 6) + 1;\nconsole.log(n >= 1 && n <= 6);"
    ]
   },
   {
    "id": "jsr13d",
    "ch": 13,
    "title": "تدريب على استخدام الدوال",
    "dros": [
     "تدريب على استخدام الدوال"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "تقدر تدمج دوال جوه بعض.",
     "الترتيب من الداخل للخارج.",
     "<code>parseInt</code> بتحول النص لرقم صحيح."
    ],
    "example": "console.log(parseInt(\"42\") + 8);",
    "task": "اطبع parseInt(\"7\") × 3.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "21",
    "hints": [
     "parseInt بتحول النص.",
     "console.log(parseInt(\"7\") * 3);"
    ]
   },
   {
    "id": "jsr13e",
    "ch": 13,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الدوال الجاهزة بتوفر وقت.",
     "Math فيها floor وrandom وmax.",
     "parseInt بتحول النص لرقم."
    ],
    "example": "console.log(Math.max(Math.floor(4.9), 3));",
    "task": "اطبع Math.min(5, 2) + Math.max(1, 4).",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "2 + 4 = 6.",
     "console.log(Math.min(5, 2) + Math.max(1, 4));"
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
    "title": "مراجعة من الفصلين 12 إلى 13",
    "dros": [
     "مراجعة من الفصلين 12 إلى 13"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المراجعة بتجمع الدوال والعشوائي والتقريب.",
     "الدالة بترجع قيمة.",
     "Math.floor مع random بتديك رقم صحيح."
    ],
    "example": "function dice() {\n  return Math.floor(Math.random() * 6) + 1;\n}\nlet n = dice();\nconsole.log(n >= 1 && n <= 6);",
    "task": "اعمل دالة ترجع مربع الرقم واطبع نتيجتها على 5.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "25",
    "hints": [
     "25.",
     "function square(n) {\n  return n * n;\n}\nconsole.log(square(5));"
    ]
   },
   {
    "id": "jsr14b",
    "ch": 14,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الاختبار بيسأل في الدوال والحساب.",
     "رجع القيمة بـ return.",
     "النداء بعد التعريف."
    ],
    "example": "function half(n) {\n  return n / 2;\n}\nconsole.log(half(20));",
    "task": "اعمل دالة ترجع ضعف الرقم واطبعها على 9.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "18",
    "hints": [
     "18.",
     "function double(n) {\n  return n * 2;\n}\nconsole.log(double(9));"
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
    "title": "إسناد الأحرف",
    "dros": [
     "إسناد الأحرف"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "النص بيتكتب بين علامتي تنصيص مفردة أو مزدوجة.",
     "تقدر تلزق نصوص بـ +.",
     "النص الطويل ممكن يتقسم على أكتر من سطر بـ +."
    ],
    "example": "let first = \"علي\";\nlet last = \"أحمد\";\nconsole.log(first + \" \" + last);",
    "task": "اعمل متغيرين a = \"برمجها\" و b = \"صح\" واطبعهم بينهم مسافة.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "برمجها صح",
    "hints": [
     "a + \" \" + b.",
     "let a = \"برمجها\";\nlet b = \"صح\";\nconsole.log(a + \" \" + b);"
    ]
   },
   {
    "id": "jsr15b",
    "ch": 15,
    "title": "أنواع البيانات",
    "dros": [
     "أنواع البيانات"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الأنواع الأساسية: number وstring وboolean.",
     "<code>typeof</code> بتقولك النوع.",
     "النوع بيفرق في المقارنة."
    ],
    "example": "console.log(typeof 15);\nconsole.log(typeof \"15\");\nconsole.log(typeof true);",
    "task": "اطبع نوع القيمة 3.5.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "number",
    "hints": [
     "كل الأرقام number.",
     "console.log(typeof 3.5);"
    ]
   },
   {
    "id": "jsr15c",
    "ch": 15,
    "title": "تحديد النوع",
    "dros": [
     "تحديد النوع"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>typeof</code> بترجع نص فيه اسم النوع.",
     "ممكن تخزنها في متغير.",
     "بتساعدك تعرف سبب الأخطاء."
    ],
    "example": "let t = typeof \"مرحبا\";\nconsole.log(t);",
    "task": "اطبع نوع القيمة false.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "boolean",
    "hints": [
     "boolean.",
     "console.log(typeof false);"
    ]
   },
   {
    "id": "jsr15d",
    "ch": 15,
    "title": "مقارنة القيم والأنواع",
    "dros": [
     "مقارنة القيم والأنواع"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>==</code> بتقارن القيمة بعد التحويل.",
     "<code>===</code> بتقارن القيمة والنوع مع بعض.",
     "الأفضل تستخدم ===."
    ],
    "example": "console.log(5 == \"5\");\nconsole.log(5 === \"5\");",
    "task": "اطبع نتيجة 0 == \"0\" ونتيجة 0 === \"0\".",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "true\nfalse",
    "hints": [
     "الأولى true والتانية false.",
     "console.log(0 == \"0\");\nconsole.log(0 === \"0\");"
    ]
   },
   {
    "id": "jsr15e",
    "ch": 15,
    "title": "التحويل بين الأنواع",
    "dros": [
     "التحويل بين الأنواع"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>Number()</code> بتحول النص لرقم.",
     "<code>String()</code> بتحول الرقم لنص.",
     "<code>parseInt</code> بتاخد الجزء الصحيح."
    ],
    "example": "console.log(Number(\"42\") + 8);\nconsole.log(String(42) + 8);",
    "task": "اطبع Number(\"10\") × 2.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "20",
    "hints": [
     "Number بتحول النص.",
     "console.log(Number(\"10\") * 2);"
    ]
   },
   {
    "id": "jsr15f",
    "ch": 15,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الأنواع: number وstring وboolean.",
     "=== بيفرق عن ==.",
     "التحويل بيغير النوع."
    ],
    "example": "let x = Number(\"5\");\nconsole.log(typeof x);\nconsole.log(x + 1);",
    "task": "اطبع String(7) + 3.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "73",
    "hints": [
     "الناتج 73 كنص.",
     "console.log(String(7) + 3);"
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
    "title": "ما هي المصفوفة؟",
    "dros": [
     "ما هي المصفوفة؟"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المصفوفة بتخزن أكتر من قيمة في متغير واحد.",
     "بتتكتب بين أقواس مربعة.",
     "الفهرس يبدأ من 0."
    ],
    "example": "let nums = [10, 20, 30];\nconsole.log(nums[0]);\nconsole.log(nums[2]);",
    "task": "اعمل مصفوفة فيها \"أ\" و\"ب\" واطبع أول عنصر.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "أ",
    "hints": [
     "الفهرس 0.",
     "let items = [\"أ\", \"ب\"];\nconsole.log(items[0]);"
    ]
   },
   {
    "id": "jsr16b",
    "ch": 16,
    "title": "ممارسة المصفوفات (1)",
    "dros": [
     "ممارسة المصفوفات (1)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "ممكن تعدل عنصر بفهرسه.",
     "<code>push</code> بتضيف في الآخر.",
     "المصفوفة بتحفظ الترتيب."
    ],
    "example": "let nums = [1, 2, 3];\nnums.push(4);\nconsole.log(nums);",
    "task": "اعمل مصفوفة [5, 6] وزوّد عليها 7 واطبعها.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "[ 5, 6, 7 ]",
    "hints": [
     "push.",
     "let nums = [5, 6];\nnums.push(7);\nconsole.log(nums);"
    ]
   },
   {
    "id": "jsr16c",
    "ch": 16,
    "title": "المصفوفات وجمل for",
    "dros": [
     "المصفوفات وجمل for"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>for (let x of list)</code> بيلف على العناصر.",
     "أو بـ for عادية على الفهارس.",
     "اللي جوه الحلقة بيتنفذ لكل عنصر."
    ],
    "example": "let nums = [2, 4, 6];\nfor (let n of nums) {\n  console.log(n);\n}",
    "task": "اطبع كل عنصر في [\"أ\", \"ب\"] في سطر.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "أ\nب",
    "hints": [
     "for of.",
     "let items = [\"أ\", \"ب\"];\nfor (let x of items) {\n  console.log(x);\n}"
    ]
   },
   {
    "id": "jsr16d",
    "ch": 16,
    "title": "ممارسة المصفوفات (2)",
    "dros": [
     "ممارسة المصفوفات (2)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "ممكن تجمع العناصر في متغير.",
     "وممكن تضرب كل عنصر في رقم.",
     "الحلقة بتشتغل على أي طول."
    ],
    "example": "let nums = [1, 2, 3];\nlet total = 0;\nfor (let n of nums) {\n  total += n;\n}\nconsole.log(total);",
    "task": "اعمل [2, 4, 6] واطبع كل عنصر مضروب في 2.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "4\n8\n12",
    "hints": [
     "n * 2 جوه الحلقة.",
     "let nums = [2, 4, 6];\nfor (let n of nums) {\n  console.log(n * 2);\n}"
    ]
   },
   {
    "id": "jsr16e",
    "ch": 16,
    "title": "طول المصفوفة",
    "dros": [
     "طول المصفوفة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>nums.length</code> بترجع عدد العناصر.",
     "آخر فهرس = length - 1.",
     "ممكن تستخدمها في شرط الحلقة."
    ],
    "example": "let nums = [3, 6, 9];\nconsole.log(nums.length);\nconsole.log(nums[nums.length - 1]);",
    "task": "اطبع طول المصفوفة [1, 2, 3, 4, 5].",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "5",
    "hints": [
     "length.",
     "let nums = [1, 2, 3, 4, 5];\nconsole.log(nums.length);"
    ]
   },
   {
    "id": "jsr16f",
    "ch": 16,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المصفوفة بتخزن مجموعة قيم.",
     "الفهرس من 0، وlength بترجع العدد.",
     "for of بتلف على العناصر."
    ],
    "example": "let nums = [4, 8];\nnums[1] = 10;\nconsole.log(nums);\nconsole.log(nums.length);",
    "task": "اعمل مصفوفة [1, 2] واطبع مجموع عناصرها.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "3",
    "hints": [
     "3.",
     "let nums = [1, 2];\nconsole.log(nums[0] + nums[1]);"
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
    "title": "مراجعة من 15 إلى 16",
    "dros": [
     "مراجعة من 15 إلى 16"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المراجعة بتجمع الأنواع والمصفوفات.",
     "=== بيفرق عن ==.",
     "length والفهرس أساس المصفوفات."
    ],
    "example": "let arr = [5, 10, 15];\nlet total = 0;\nfor (let n of arr) {\n  total += n;\n}\nconsole.log(total);",
    "task": "اجمع [1, 2, 3] واطبع الناتج.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "6.",
     "let arr = [1, 2, 3];\nlet total = 0;\nfor (let n of arr) {\n  total += n;\n}\nconsole.log(total);"
    ]
   },
   {
    "id": "jsr17b",
    "ch": 17,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الاختبار بيسأل في المصفوفات والأنواع.",
     "عدد العناصر بـ length.",
     "الفهرس يبدأ من 0."
    ],
    "example": "let arr = [\"أ\", \"ب\", \"ج\"];\nconsole.log(arr[1]);\nconsole.log(arr.length);",
    "task": "اعمل مصفوفة [7, 8] واطبع آخر عنصر.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "8",
    "hints": [
     "آخر فهرس 1.",
     "let arr = [7, 8];\nconsole.log(arr[1]);"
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
    "title": "ما هو HTML؟",
    "dros": [
     "ما هو HTML؟"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "HTML لغة توصيف بتوصف شكل الصفحة بعناصر (tags).",
     "كل عنصر ليه فتح <code>&lt;p&gt;</code> وقفل <code>&lt;/p&gt;</code>.",
     "المتصفح بيقرا العناصر ويعرضها."
    ],
    "example": "console.log(\"<h1>مرحباً</h1>\");\nconsole.log(\"<p>ده أول سطر في الصفحة</p>\");",
    "task": "اطبع عنصر <p> فيه «أهلاً بالعالم» باستخدام console.log.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<p>أهلاً بالعالم</p>",
    "hints": [
     "العنصر بين تنصيص جوه console.log.",
     "console.log(\"<p>أهلاً بالعالم</p>\");"
    ]
   },
   {
    "id": "jsr18b",
    "ch": 18,
    "title": "عرض النص",
    "dros": [
     "عرض النص"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>&lt;h1&gt;</code> عنوان كبير، و<code>&lt;p&gt;</code> فقرة.",
     "العناوين من h1 لأكبر حجم لـ h6.",
     "النص بيتكتب بين الفتح والقفل."
    ],
    "example": "console.log(\"<h1>عنوان</h1>\");\nconsole.log(\"<h2>عنوان أصغر</h2>\");",
    "task": "اطبع عنصر <h2> فيه «الفصل الأول».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<h2>الفصل الأول</h2>",
    "hints": [
     "h2 للعنوان المتوسط.",
     "console.log(\"<h2>الفصل الأول</h2>\");"
    ]
   },
   {
    "id": "jsr18c",
    "ch": 18,
    "title": "القوائم",
    "dros": [
     "القوائم"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>&lt;ul&gt;</code> قائمة نقط، و<code>&lt;ol&gt;</code> قائمة أرقام.",
     "كل عنصر جوه القائمة <code>&lt;li&gt;</code>.",
     "القائمة بتتقفل بعد آخر عنصر."
    ],
    "example": "console.log(\"<ul>\");\nconsole.log(\"  <li>أول</li>\");\nconsole.log(\"  <li>تاني</li>\");\nconsole.log(\"</ul>\");",
    "task": "اطبع قائمة نقط فيها عنصر واحد «بايثون» باستخدام ul وli.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<ul>\n  <li>بايثون</li>\n</ul>",
    "hints": [
     "ul ثم li ثم قفل ul.",
     "console.log(\"<ul>\");\nconsole.log(\"  <li>بايثون</li>\");\nconsole.log(\"</ul>\");"
    ]
   },
   {
    "id": "jsr18d",
    "ch": 18,
    "title": "عرض الصور",
    "dros": [
     "عرض الصور"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>&lt;img&gt;</code> عنصر مفرد ومش بيتقفل.",
     "السمة <code>src</code> بتحدد مسار الصورة.",
     "السمة <code>alt</code> بتوصف الصورة."
    ],
    "example": "console.log(\"<img src=\\\"logo.png\\\" alt=\\\"اللوجو\\\">\");",
    "task": "اطبع عنصر img مساره \"cat.png\" ووصفه \"قطة\" — استخدم صيغة العنصر المفرد.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<img src=\"cat.png\" alt=\"قطة\">",
    "hints": [
     "src و alt.",
     "console.log(\"<img src=\\\"cat.png\\\" alt=\\\"قطة\\\">\");"
    ]
   },
   {
    "id": "jsr18e",
    "ch": 18,
    "title": "تعليق",
    "dros": [
     "تعليق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "التعليق في HTML بيتكتب بين <code>&lt;!--</code> و<code>--&gt;</code>.",
     "المتصفح مش بيعرضه.",
     "مفيد لتوثيق الأجزاء."
    ],
    "example": "console.log(\"<!-- ده تعليق -->\");\nconsole.log(\"<p>نص ظاهر</p>\");",
    "task": "اطبع تعليق HTML فيه «ملاحظة» وبعده عنصر p فيه «تمام».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<!-- ملاحظة -->\n<p>تمام</p>",
    "hints": [
     "التعليق بين &lt;!-- --&gt;.",
     "console.log(\"<!-- ملاحظة -->\");\nconsole.log(\"<p>تمام</p>\");"
    ]
   },
   {
    "id": "jsr18f",
    "ch": 18,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "اتعلمنا h1 وp وul وli وimg والتعليق.",
     "كل عنصر ليه فتح وقفل ما عدا img.",
     "السمات بتتكتب جوه العنصر."
    ],
    "example": "console.log(\"<h1>صفحتي</h1>\");\nconsole.log(\"<p>أهلاً</p>\");",
    "task": "اطبع عنوان h1 فيه «برمجها صح» وفقرة فيها «جافاسكريبت».",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<h1>برمجها صح</h1>\n<p>جافاسكريبت</p>",
    "hints": [
     "عنصرين.",
     "console.log(\"<h1>برمجها صح</h1>\");\nconsole.log(\"<p>جافاسكريبت</p>\");"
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
    "title": "لون الحروف",
    "dros": [
     "لون الحروف"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "CSS بتتكتب جوه <code>&lt;style&gt;</code> أو في ملف خارجي.",
     "<code>color</code> بتغير لون النص.",
     "المحدد بيحدد العنصر اللي هيتلون."
    ],
    "example": "console.log(\"<style>h1 { color: red; }</style>\");",
    "task": "اكتب قاعدة CSS بتخلي لون h1 أزرق (blue).",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<style>h1 { color: blue; }</style>",
    "hints": [
     "color: blue.",
     "console.log(\"<style>h1 { color: blue; }</style>\");"
    ]
   },
   {
    "id": "jsr19b",
    "ch": 19,
    "title": "سماكة وحجم الأحرف",
    "dros": [
     "سماكة وحجم الأحرف"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>font-weight: bold</code> بتخلي الخط عريض.",
     "<code>font-size</code> بتحدد الحجم بالبكسل.",
     "القواعد بتتفصل بفاصلة منقوطة."
    ],
    "example": "console.log(\"<style>p { font-size: 20px; font-weight: bold; }</style>\");",
    "task": "اكتب قاعدة CSS بتخلي حجم h2 = 24px.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<style>h2 { font-size: 24px; }</style>",
    "hints": [
     "font-size: 24px.",
     "console.log(\"<style>h2 { font-size: 24px; }</style>\");"
    ]
   },
   {
    "id": "jsr19c",
    "ch": 19,
    "title": "الفئة (class)",
    "dros": [
     "الفئة (class)"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "<code>class</code> بتدي اسم لعنصر عشان تنسقه.",
     "في CSS بتتنادى بنقطة قبل الاسم: <code>.title</code>.",
     "أكتر من عنصر ممكن يشترك في نفس الكلاس."
    ],
    "example": "console.log(\"<style>.title { color: green; }</style>\");\nconsole.log(\"<h2 class=\\\"title\\\">عنوان</h2>\");",
    "task": "اعمل كلاس اسمه main لونه أحمر (red) واستخدمه في عنصر p.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<style>.main { color: red; }</style>\n<p class=\"main\">نص</p>",
    "hints": [
     ".main في CSS وclass في العنصر.",
     "console.log(\"<style>.main { color: red; }</style>\");\nconsole.log(\"<p class=\\\"main\\\">نص</p>\");"
    ]
   },
   {
    "id": "jsr19d",
    "ch": 19,
    "title": "تعليق",
    "dros": [
     "تعليق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "التعليق في CSS بيتكتب بين <code>/*</code> و<code>*/</code>.",
     "المتصفح بيتجاهله.",
     "مفيد لتقسيم الملف."
    ],
    "example": "console.log(\"<style>/* لون العنوان */ h1 { color: navy; }</style>\");",
    "task": "اكتب تعليق CSS فيه «ملاحظة» قبل قاعدة p.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<style>/* ملاحظة */ p { color: black; }</style>",
    "hints": [
     "/* ... */.",
     "console.log(\"<style>/* ملاحظة */ p { color: black; }</style>\");"
    ]
   },
   {
    "id": "jsr19e",
    "ch": 19,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "CSS بتنسق العناصر: لون وحجم وسماكة.",
     "الكلاس بيتنادى بنقطة.",
     "التعليق بين /* */."
    ],
    "example": "console.log(\"<style>.big { font-size: 30px; }</style>\");\nconsole.log(\"<p class=\\\"big\\\">كبير</p>\");",
    "task": "اعمل كلاس اسمه small حجمه 12px واستخدمه في عنصر p.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<style>.small { font-size: 12px; }</style>\n<p class=\"small\">صغير</p>",
    "hints": [
     "font-size: 12px.",
     "console.log(\"<style>.small { font-size: 12px; }</style>\");\nconsole.log(\"<p class=\\\"small\\\">صغير</p>\");"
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
    "title": "مراجعة من 18 إلى 19",
    "dros": [
     "مراجعة من 18 إلى 19"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "المراجعة بتجمع HTML وCSS.",
     "العنصر بيفتح ويقفل، والكلاس بينسق.",
     "الأنماط جوه style."
    ],
    "example": "console.log(\"<style>.t { color: blue; }</style>\");\nconsole.log(\"<h1 class=\\\"t\\\">عنوان</h1>\");\nconsole.log(\"<p>فقرة</p>\");",
    "task": "اطبع عنوان h2 فيه «درس» ولونه أخضر (green) باستخدام كلاس اسمه g.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<style>.g { color: green; }</style>\n<h2 class=\"g\">درس</h2>",
    "hints": [
     "كلاس g.",
     "console.log(\"<style>.g { color: green; }</style>\");\nconsole.log(\"<h2 class=\\\"g\\\">درس</h2>\");"
    ]
   },
   {
    "id": "jsr20b",
    "ch": 20,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "js",
    "xp": 10,
    "intro": [
     "الاختبار بيسأل في عناصر HTML وقواعد CSS.",
     "العناصر بتتقفل ما عدا img.",
     "الكلاس بيتنادى بنقطة."
    ],
    "example": "console.log(\"<ul><li>أ</li><li>ب</li></ul>\");",
    "task": "اطبع قائمة أرقام (ol) فيها عنصر واحد «1» — استخدم ol وli.",
    "starter": "// اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<ol><li>1</li></ol>",
    "hints": [
     "ol بدل ul.",
     "console.log(\"<ol><li>1</li></ol>\");"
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
